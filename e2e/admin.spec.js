const { test, expect } = require('@playwright/test');

test('the editor loads its configuration and asks for a sign-in', async ({ page }) => {
	const errors = [];
	page.on('pageerror', error => errors.push(error.message));
	await page.goto('/admin/');
	await expect(page.locator('button', { hasText: 'Login' })).toBeVisible();
	await expect(page.locator('text=Error loading the CMS configuration')).toHaveCount(0);
	expect(errors).toEqual([]);
});
