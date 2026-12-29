const { test, expect } = require('@playwright/test');
const { visit } = require('./helpers.js');

const PAGES = [
	['/', 'Where retired dev tools went next'],
	['/tools', 'Retired tools'],
	['/tools/snowpack', 'Snowpack'],
	['/successors', 'Successors'],
	['/guides', 'Guides'],
	['/guides/one-tool-at-a-time', 'Migrate one tool at a time'],
	['/audit', 'Check a project']
];

test.describe('without JavaScript', () => {
	test.use({ javaScriptEnabled: false });

	for (const [path, heading] of PAGES) {
		test(`${path} is rendered on the server`, async ({ page }) => {
			const response = await page.goto(path);
			expect(response.status()).toBe(200);
			await expect(page.locator('h1')).toHaveText(heading);
			await expect(page).toHaveTitle(/Sunset Almanac/);
		});
	}

	test('category links filter the list', async ({ page }) => {
		await page.goto('/tools');
		// Assertions cannot retry inside a page whose scripts are off, so wait here.
		await Promise.all([page.waitForNavigation(), page.click('main nav >> text=Styling')]);
		await expect(page.locator('main h2')).toHaveText(['Windi CSS', 'Node Sass']);
	});
});

test('no page logs an error or scrolls sideways on a phone', async ({ page }) => {
	const errors = [];
	page.on('pageerror', error => errors.push(error.message));
	page.on('console', message => message.type() === 'error' && errors.push(message.text()));
	await page.setViewportSize({ width: 360, height: 740 });

	for (const [path] of PAGES) {
		await visit(page, path);
		const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
		expect(overflow, `${path} overflow`).toBeLessThanOrEqual(0);
	}
	expect(errors).toEqual([]);
});

test('links navigate without reloading the document', async ({ page }) => {
	await visit(page, '/');
	await page.evaluate(() => (window.sameDocument = true));
	await page.click('ol >> text=Windi CSS');
	await expect(page.locator('h1')).toHaveText('Windi CSS');
	await expect(page).toHaveURL(/\/tools\/windi-css$/);
	await page.click('text=Earlier: Netlify CMS');
	await expect(page.locator('h1')).toHaveText('Netlify CMS');
	await page.goBack();
	await expect(page.locator('h1')).toHaveText('Windi CSS');
	expect(await page.evaluate(() => window.sameDocument)).toBe(true);
});

test('a tool page states the facts and the successors', async ({ page }) => {
	await page.goto('/tools/snowpack');
	await expect(page.locator('dl')).toContainText('3.8.8, 26 Aug 2021');
	await expect(page.locator('dl')).toContainText('20 Apr 2022');
	await expect(page.locator('blockquote')).toContainText('no longer actively maintained');
	const successors = page.locator('section', { hasText: 'Named successors' }).locator('a');
	await expect(successors).toHaveText(['Vite', 'esbuild', 'Parcel']);
});

test('dates and lifespans follow the calendar', async ({ page }) => {
	// 2 years, 10 months and 25 days: whole months only, never rounded up.
	await page.goto('/tools/sapper');
	await expect(page.locator('dl')).toContainText('11 Dec 2017');
	await expect(page.locator('dl')).toContainText('2 yr 10 mo');
});

test('maintenance mode is not called retirement', async ({ page }) => {
	await page.goto('/tools/moment');
	await expect(page.locator('dl')).toContainText('Maintenance mode');
	await page.goto('/tools/snowpack');
	await expect(page.locator('dl')).toContainText('Retired');
});

test('successors group the tools they replace', async ({ page }) => {
	await page.goto('/successors');
	await expect(page.locator('main li', { hasText: 'Parcel' })).toContainText(/Snowpack, Bower/);
});

test('unknown pages and tools are 404s', async ({ page }) => {
	for (const path of ['/nothing-here', '/tools/nothing-here', '/guides/nothing-here']) {
		const response = await page.goto(path);
		expect(response.status(), path).toBe(404);
		await expect(page.locator('h1')).toHaveText('Page not found');
	}
});

test('theme choice survives a reload', async ({ page }) => {
	await page.emulateMedia({ colorScheme: 'light' });
	await visit(page, '/');
	const background = () => page.evaluate(() => getComputedStyle(document.body).backgroundColor);
	const day = await background();
	const toggle = page.locator('button[aria-label="Night theme"]');

	await toggle.click();
	await expect(toggle).toHaveAttribute('aria-pressed', 'true');
	const night = await background();
	expect(night).not.toBe(day);

	await page.reload();
	await expect(toggle).toHaveAttribute('aria-pressed', 'true');
	expect(await background()).toBe(night);
});
