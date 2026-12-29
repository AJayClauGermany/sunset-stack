const { test, expect } = require('@playwright/test');
const { visit } = require('./helpers.js');

async function openSearch(page) {
	await page.click('header button:has-text("Search")');
	const input = page.locator('role=dialog >> input');
	await expect(input).toBeFocused();
	return input;
}

test.beforeEach(({ page }) => visit(page, '/'));

test('finds a tool by its successor and opens it from the keyboard', async ({ page }) => {
	const input = await openSearch(page);
	await input.fill('vite');
	const options = page.locator('[role=option]');
	await expect(options.first()).toContainText('Snowpack');
	await expect(options.first().locator('mark').first()).toContainText('Vite');

	await input.press('ArrowDown');
	await expect(options.nth(1)).toHaveAttribute('aria-selected', 'true');
	await input.press('ArrowUp');
	await input.press('Enter');
	await expect(page.locator('h1')).toHaveText('Snowpack');
	await expect(page.locator('role=dialog')).toHaveCount(0);
});

test('covers guides as well as tools', async ({ page }) => {
	const input = await openSearch(page);
	await input.fill('trunk');
	const option = page.locator('[role=option]');
	await expect(option).toHaveCount(1);
	await expect(option).toContainText('Guide');
	await option.click();
	await expect(page).toHaveURL(/\/guides\/one-tool-at-a-time$/);
});

test('explains short queries and empty results', async ({ page }) => {
	const input = await openSearch(page);
	const status = page.locator('role=dialog >> [role=status]');
	await input.fill('vi');
	await expect(status).toHaveText('Type at least 3 letters');
	await input.fill('zzzzqqq');
	await expect(status).toHaveText('No results for “zzzzqqq”');
});

test('opens with / and returns focus on Escape', async ({ page }) => {
	const button = page.locator('header button:has-text("Search")');
	await button.focus();
	await page.keyboard.press('/');
	await expect(page.locator('role=dialog >> input')).toBeFocused();
	await page.keyboard.press('Escape');
	await expect(page.locator('role=dialog')).toHaveCount(0);
	await expect(button).toBeFocused();
});

test('works offline after one visit', async ({ page, context }) => {
	await page.evaluate(() => navigator.serviceWorker.ready);
	await page.waitForFunction(() => navigator.serviceWorker.controller);
	await context.setOffline(true);
	const input = await openSearch(page);
	await input.fill('unocss');
	await expect(page.locator('[role=option]').first()).toContainText('Windi CSS');
});
