module.exports = {
	root: true,
	extends: ['eslint:recommended'],
	parserOptions: { ecmaVersion: 2020, sourceType: 'module' },
	env: { es2020: true, node: true, browser: true },
	plugins: ['svelte3'],
	rules: { 'no-unused-vars': ['error', { ignoreRestSiblings: true }] },
	overrides: [
		{ files: ['**/*.svelte'], processor: 'svelte3/svelte3' },
		{ files: ['src/service-worker.js'], env: { serviceworker: true } },
		{
			files: ['islands/**/*.ts', 'islands/**/*.svelte'],
			parser: '@typescript-eslint/parser',
			plugins: ['@typescript-eslint'],
			extends: ['plugin:@typescript-eslint/recommended'],
			settings: { 'svelte3/typescript': () => require('typescript') }
		},
		{ files: ['islands/**/*.d.ts'], rules: { '@typescript-eslint/no-explicit-any': 'off' } }
	],
	settings: {
		// Styles are Windi's business, and the plugin cannot run preprocessors.
		'svelte3/ignore-styles': () => true
	}
};
