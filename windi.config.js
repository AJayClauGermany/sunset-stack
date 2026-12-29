const { defineConfig } = require('windicss/helpers');

// Shared by both builds: Rollup (Sapper pages) and Snowpack (islands).
module.exports = defineConfig({
	darkMode: 'class',
	attributify: false,
	theme: {
		extend: {
			colors: {
				paper: 'var(--paper)',
				raised: 'var(--raised)',
				ink: 'var(--ink)',
				muted: 'var(--muted)',
				rule: 'var(--rule)',
				ember: 'var(--ember)',
				sun: 'var(--sun)'
			},
			fontFamily: {
				sans: ['Archivo', 'system-ui', 'sans-serif'],
				mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace']
			}
		}
	},
	shortcuts: {
		'page': 'max-w-6xl mx-auto px-5 md:px-8',
		'link': 'underline decoration-1 underline-offset-2 hover:(text-ember)',
		'btn': 'inline-flex items-center gap-2 px-4 py-2 font-medium border border-ink rounded-sm hover:(bg-ink text-paper)',
		'btn-solid': 'inline-flex items-center gap-2 px-4 py-2 font-medium border border-ink rounded-sm bg-ink text-paper hover:(bg-ember border-ember)',
		'field': 'w-full bg-raised text-ink border border-rule rounded-sm px-3 py-2',
		'data': 'font-mono text-sm'
	}
});
