const http = require('http');

const dev = process.env.NODE_ENV !== 'production';

// In `npm run dev:islands` the workbench borrows the search index, the Stork
// runtime and the audit endpoint from the Sapper server.
const sapper = (req, res) => {
	const upstream = http.request(
		{ host: 'localhost', port: process.env.SAPPER_PORT || 3000, path: req.url, method: req.method, headers: req.headers },
		reply => {
			res.writeHead(reply.statusCode, reply.headers);
			reply.pipe(res);
		}
	);
	upstream.on('error', () => {
		res.writeHead(502);
		res.end('Start the Sapper server first: npm run dev');
	});
	req.pipe(upstream);
};

/** @type {import("snowpack").SnowpackUserConfig } */
module.exports = {
	mount: {
		islands: '/islands',
		// The workbench page is for development only.
		...(dev && process.env.WORKBENCH ? { workbench: { url: '/', static: true } } : {})
	},
	plugins: ['@snowpack/plugin-svelte'],
	routes: [
		{ src: '/stork/.*', dest: sapper },
		{ src: '/fonts/.*', dest: sapper },
		{ src: '/search.st', dest: sapper },
		{ src: '/audit.json', dest: sapper }
	],
	devOptions: { port: 8080, open: 'none', output: 'stream' },
	buildOptions: {
		// Mounted at the real public path instead of using `baseUrl: '/islands/'`.
		// In --watch mode Snowpack ignores baseUrl inside package files, and the
		// Svelte runtime then 404s in development only.
		//
		// `optimize` minifies every file under `out`, whoever wrote it, so production
		// must never build into static/. build:islands moves the result there.
		out: dev ? 'static' : '.snowpack',
		metaUrlPath: '/islands/_snowpack',
		clean: !dev
	},
	optimize: dev ? undefined : { minify: true, target: 'es2019' }
};
