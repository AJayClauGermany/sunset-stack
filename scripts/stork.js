// Finds a Stork 1.6.0 command-line binary, downloading a pinned one if needed.
// Never follows `latest`: the version, URL and checksum are all fixed here.
const { execFileSync, spawnSync } = require('child_process');
const { createHash } = require('crypto');
const fs = require('fs');
const path = require('path');

const VERSION = '1.6.0';
const CDN = `https://files.stork-search.net/releases/v${VERSION}`;
const DIR = path.resolve(__dirname, '../.stork');

const BUILDS = {
	linux: {
		'stork-ubuntu-22-04': '7c2b0979f99353c777dbb5b38a2302161d8835988bdd4e16328a1c989b1d91b6',
		'stork-ubuntu-20-04': 'cce634509194552f63eb4bc7615c65d73930eb029fbd270015facb7fcfc3ff50',
		'stork-amazon-linux': 'dd37c4379a3ab1b9cc3756949dcfba9db047caf0104286b3c04a8a1062bce201'
	},
	darwin: {
		'stork-macos-10-15': '447371b9f4c969ed43c15948dfc8f173911ce146c9a5fb5f7dcc6043902ee17e'
	}
};

function runs(bin) {
	const { stdout } = spawnSync(bin, ['--version'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], timeout: 10000 });
	return (stdout || '').trim() === `Stork ${VERSION}`;
}

function download(name, sha256) {
	const file = path.join(DIR, name);
	const partial = `${file}.partial`;
	fs.mkdirSync(DIR, { recursive: true });
	console.log(`Downloading ${name} ${VERSION}`);
	execFileSync('curl', ['-fsSL', '--retry', '3', '--max-time', '120', '-o', partial, `${CDN}/${name}`], { stdio: 'inherit' });
	const actual = createHash('sha256').update(fs.readFileSync(partial)).digest('hex');
	if (actual !== sha256) {
		fs.unlinkSync(partial);
		throw new Error(`Checksum mismatch for ${name}: expected ${sha256}, got ${actual}`);
	}
	fs.chmodSync(partial, 0o755);
	fs.renameSync(partial, file);
	return file;
}

module.exports = function findStork() {
	if (process.env.STORK_BIN) {
		if (runs(process.env.STORK_BIN)) return process.env.STORK_BIN;
		throw new Error(`STORK_BIN is not a working Stork ${VERSION}: ${process.env.STORK_BIN}`);
	}

	if (runs('stork')) return 'stork';

	const builds = Object.entries(BUILDS[process.platform] || {});
	const cached = builds.map(([name]) => path.join(DIR, name)).find(file => fs.existsSync(file) && runs(file));
	if (cached) return cached;

	// x64 builds also run on Apple silicon through Rosetta.
	for (const [name, sha256] of builds) {
		if (fs.existsSync(path.join(DIR, name))) continue; // present but does not run here
		const file = download(name, sha256);
		if (runs(file)) return file;
	}

	throw new Error(
		`No working Stork ${VERSION} binary for ${process.platform}/${process.arch}.\n` +
		`Build one with: cargo install stork-search --version ${VERSION} --locked\n` +
		`then run again, or point STORK_BIN at it.`
	);
};
