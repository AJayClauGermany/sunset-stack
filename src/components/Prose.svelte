<script>
	export let html;
</script>

<div class="prose">{@html html}</div>

<style>
	.prose { max-width: 65ch; }
	.prose :global(h2) { font-size: 1.35rem; font-weight: 700; margin: 2.25rem 0 0.6rem; }
	.prose :global(p) { margin: 0 0 1rem; }
	.prose :global(ul), .prose :global(ol) { margin: 0 0 1rem; padding-left: 1.25rem; }
	.prose :global(ul) { list-style: disc; }
	.prose :global(ol) { list-style: decimal; }
	.prose :global(li) { margin-bottom: 0.4rem; }
	.prose :global(li)::marker { color: var(--ember); }
	.prose :global(a) { text-decoration: underline; text-underline-offset: 2px; }
	.prose :global(a:hover) { color: var(--ember); }
	.prose :global(code) { font-family: 'IBM Plex Mono', monospace; font-size: 0.9em; background: var(--raised); border: 1px solid var(--rule); border-radius: 2px; padding: 0 0.25em; overflow-wrap: anywhere; }
</style>
