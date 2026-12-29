const sveltePreprocess = require('svelte-preprocess');
const { windi } = require('svelte-windicss-preprocess');

// Read by @snowpack/plugin-svelte directly and by rollup.config.js.
//
// Call windi() once per process. It keeps its state in module-level variables,
// and a second call drops the theme and shortcuts without a warning.
module.exports = {
	preprocess: [
		sveltePreprocess(),
		windi({ configPath: './windi.config.js', silent: true })
	]
};
