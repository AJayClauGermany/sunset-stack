const { test, expect } = require('@playwright/test');

test('RSS lists every guide', async ({ request }) => {
	const res = await request.get('/guides/rss.xml');
	expect(res.headers()['content-type']).toContain('application/rss+xml');
	expect((await res.text()).match(/<item>/g)).toHaveLength(3);
});

test('every URL in the sitemap resolves', async ({ request }) => {
	const xml = await (await request.get('/sitemap.xml')).text();
	const paths = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => new URL(match[1]).pathname);
	expect(paths).toHaveLength(20);
	const statuses = await Promise.all(paths.map(async path => (await request.get(path)).status()));
	expect(statuses).toEqual(paths.map(() => 200));
});

test('GET /tools.json filters by category', async ({ request }) => {
	const all = await (await request.get('/tools.json')).json();
	const some = await (await request.get('/tools.json?category=Frameworks')).json();
	expect(all.tools).toHaveLength(12);
	expect(some.tools.map(tool => tool.slug)).toEqual(['angularjs', 'sapper']);
});
