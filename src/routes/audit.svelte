<script>
	import { onMount } from 'svelte';
	import { loadIsland } from '../island.js';

	const description =
		'Paste a package.json to see which of its packages are retired or in maintenance mode, and what their maintainers suggest instead.';

	let target;
	let state = 'loading';

	onMount(() => {
		let island;
		let gone = false;

		loadIsland('audit').then(
			({ mount }) => {
				if (gone) return;
				island = mount(target, {});
				state = 'ready';
			},
			() => (state = 'failed')
		);

		return () => {
			gone = true;
			if (island) island.destroy();
		};
	});
</script>

<svelte:head>
	<title>Check a project | Sunset Almanac</title>
	<meta name="description" content={description}>
</svelte:head>

<h1 class="text-4xl md:text-5xl font-bold mb-4">Check a project</h1>
<p class="text-lg max-w-prose mb-8">Paste a package.json to see which packages are retired or in maintenance mode, and what their maintainers suggest instead. Nothing is stored.</p>

{#if state === 'loading'}
	<p class="text-muted">Loading the checker. It needs JavaScript.</p>
{:else if state === 'failed'}
	<p>The checker did not load. Reload the page to try again.</p>
{/if}

<div bind:this={target} />
