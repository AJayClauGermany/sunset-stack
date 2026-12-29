// Describes the site from the outside only, so the same suite can judge a rebuild:
//   BASE_URL=http://localhost:5173 npm test
const { BASE_URL, CHROMIUM_PATH, CI } = process.env;
const PORT = 3210;

/** @type {import('@playwright/test').PlaywrightTestConfig} */
module.exports = {
	testDir: 'e2e',
	fullyParallel: true,
	forbidOnly: !!CI,
	timeout: 20000,
	reporter: 'list',
	use: {
		baseURL: BASE_URL || `http://localhost:${PORT}`,
		launchOptions: CHROMIUM_PATH ? { executablePath: CHROMIUM_PATH } : {}
	},
	webServer: BASE_URL
		? undefined
		: { command: 'npm start', port: PORT, env: { PORT: String(PORT), NODE_ENV: 'production' }, reuseExistingServer: false }
};
