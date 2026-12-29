import { audit } from '../server/audit.js';
import { json } from '../server/respond.js';

const LIMIT = 256 * 1024;

// Polka has no body parser of its own.
function readBody(req) {
	return new Promise((fulfil, reject) => {
		const chunks = [];
		let size = 0;
		req.on('data', chunk => {
			size += chunk.length;
			// Past the limit, keep draining so the client still gets its reply.
			if (size <= LIMIT) chunks.push(chunk);
		});
		req.on('end', () => (size > LIMIT ? reject(new RangeError('too large')) : fulfil(Buffer.concat(chunks).toString('utf8'))));
		req.on('error', reject);
	});
}

export async function post(req, res) {
	let manifest;

	try {
		manifest = JSON.parse(await readBody(req));
	} catch (err) {
		return err instanceof RangeError
			? json(res, { message: 'That file is over 256 KB. Paste only the dependency sections.' }, 413)
			: json(res, { message: 'That is not valid JSON. Paste the whole package.json, braces included.' }, 400);
	}

	if (typeof manifest !== 'object' || manifest === null || Array.isArray(manifest)) {
		return json(res, { message: 'Expected a package.json object.' }, 400);
	}

	json(res, audit(manifest));
}
