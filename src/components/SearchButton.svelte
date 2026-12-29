<script>
	import { onMount } from 'svelte';
	import { goto } from '@sapper/app';
	import { loadIsland } from '../island.js';

	let palette;
	let ready = false;
	let failed = false;

	onMount(() => {
		ready = true;
		return () => palette && palette.then(p => p.destroy(), () => {});
	});

	async function open() {
		palette = palette || loadIsland('search').then(({ mount }) => mount(document.body, { navigate: goto }));
		try {
			(await palette).open();
			failed = false;
		} catch (err) {
			palette = null;
			failed = true;
		}
	}

	function shortcut(event) {
		const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(event.target.tagName);
		const slash = event.key === '/' && !typing && !event.metaKey && !event.ctrlKey && !event.altKey;
		const commandK = event.key.toLowerCase() === 'k' && (event.metaKey || event.ctrlKey);
		if (slash || commandK) {
			event.preventDefault();
			open();
		}
	}
</script>

<svelte:window on:keydown={shortcut} />

<button
	type="button"
	class="inline-flex items-center gap-3 px-3 py-1 text-sm border border-rule rounded-sm bg-raised hover:border-ink disabled:opacity-60"
	disabled={!ready}
	on:click={open}
>
	{failed ? 'Search failed, retry' : 'Search'}
	<kbd class="hidden sm:inline font-mono text-xs text-muted" aria-hidden="true">/</kbd>
</button>
