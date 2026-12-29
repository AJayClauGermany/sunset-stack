// Loads a page and waits until its scripts have taken over. The search button
// is disabled until then. `networkidle` would hang on a dev server that keeps a
// live-reload connection open.
exports.visit = async (page, path) => {
	await page.goto(path);
	await page.waitForSelector('header button:has-text("Search"):enabled');
};
