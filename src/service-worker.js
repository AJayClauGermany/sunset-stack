import { timestamp, files, shell } from '@sapper/service-worker';

const ASSETS = `cache${timestamp}`;
const PAGES = `offline${timestamp}`;

// `shell` is everything the bundler made. `files` is everything in static/,
// which includes the Snowpack islands and the Stork index, so search works offline.
// The editor is left out: it is 5 MB, needs the network, and few visitors open it.
const toCache = shell.concat(files.filter(file => !file.startsWith('/admin/')));
const cached = new Set(toCache);

self.addEventListener('install', event => {
	event.waitUntil(
		caches.open(ASSETS)
			.then(cache => cache.addAll(toCache))
			.then(() => self.skipWaiting())
	);
});

self.addEventListener('activate', event => {
	event.waitUntil(
		caches.keys().then(async keys => {
			for (const key of keys) {
				if (key !== ASSETS && key !== PAGES) await caches.delete(key);
			}
			self.clients.claim();
		})
	);
});

async function networkFirst(request) {
	const cache = await caches.open(PAGES);
	try {
		const response = await fetch(request);
		if (response.ok) cache.put(request, response.clone());
		return response;
	} catch (err) {
		const response = await cache.match(request);
		if (response) return response;
		throw err;
	}
}

self.addEventListener('fetch', event => {
	const { request } = event;
	if (request.method !== 'GET' || request.headers.has('range')) return;

	const url = new URL(request.url);
	if (url.origin !== self.location.origin || url.pathname.startsWith('/admin')) return;

	if (cached.has(url.pathname)) {
		event.respondWith(caches.match(request).then(hit => hit || fetch(request)));
	} else if (request.cache !== 'only-if-cached') {
		event.respondWith(networkFirst(request));
	}
});
