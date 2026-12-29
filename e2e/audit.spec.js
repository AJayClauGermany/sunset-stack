const { test, expect } = require('@playwright/test');

test('the example lists retired packages with somewhere to go', async ({ page }) => {
	await page.goto('/audit');
	await page.click('text=Try an example');
	await expect(page.locator('#audit-result')).toHaveText('6 of 8 packages have named successors');
	const sass = page.locator('section li', { hasText: 'node-sass' });
	await expect(sass).toContainText('Move to Dart Sass');
	await sass.locator('text=More on Node Sass').click();
	await expect(page.locator('h1')).toHaveText('Node Sass');
});

test('the checker is styled', async ({ page }) => {
	await page.goto('/audit');
	const box = await page.locator('textarea').boundingBox();
	const column = await page.locator('form').boundingBox();
	expect(Math.round(box.width)).toBe(Math.round(column.width));
	await expect(page.locator('input[type=file]')).toHaveCSS('position', 'absolute');
});

test('a chosen file is checked straight away', async ({ page }) => {
	await page.goto('/audit');
	await page.setInputFiles('input[type=file]', {
		name: 'package.json',
		mimeType: 'application/json',
		buffer: Buffer.from(JSON.stringify({ devDependencies: { '@snowpack/plugin-svelte': '3.7.0' } }))
	});
	await expect(page.locator('#audit-result')).toHaveText('1 of 1 packages has named successors');
});

test('bad input gets a message, not a crash', async ({ page }) => {
	await page.goto('/audit');
	await page.fill('textarea', '{ nope');
	await page.click('text=Check packages');
	await expect(page.locator('[role=alert]')).toContainText('not valid JSON');
	await page.fill('textarea', '{}');
	await page.click('text=Check packages');
	await expect(page.locator('#audit-result')).toHaveText('No dependencies found in that file');
	await expect(page.locator('[role=alert]')).toHaveText('');
});

test('POST /audit.json', async ({ request }) => {
	const post = data => request.post('/audit.json', { headers: { 'Content-Type': 'application/json' }, data: Buffer.from(data) });

	const ok = await post(JSON.stringify({ dependencies: { sapper: '1' }, devDependencies: { 'rollup-plugin-terser': '7', vite: '2' } }));
	expect(ok.status()).toBe(200);
	const report = await ok.json();
	expect(report.checked).toBe(3);
	expect(report.flagged.map(item => item.package)).toEqual(['sapper', 'rollup-plugin-terser']);

	expect((await post('[]')).status()).toBe(400);
	expect((await post('null')).status()).toBe(400);
	expect((await post(`{"name":"${'x'.repeat(300 * 1024)}"}`)).status()).toBe(413);
});
