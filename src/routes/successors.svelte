<script context="module">
	export async function preload() {
		const res = await this.fetch('successors.json');
		return { successors: await res.json() };
	}
</script>

<script>
	export let successors;
</script>

<svelte:head>
	<title>Successors | Sunset Almanac</title>
</svelte:head>

<h1 class="text-4xl md:text-5xl font-bold mb-4">Successors</h1>
<p class="text-lg max-w-prose mb-8">Every tool a maintainer pointed to on the way out, and what it was named to replace.</p>

<ul class="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
	{#each successors as successor (successor.id)}
		<li class="border-t border-rule py-4">
			<a class="text-lg font-bold hover:text-ember" href={successor.url} rel="external noopener">{successor.name}</a>
			<p class="text-muted">
				replaces
				{#each successor.replaces as tool, i}{i ? ', ' : ''}<a rel="prefetch" class="link" href="tools/{tool.slug}">{tool.name}</a>{/each}
			</p>
		</li>
	{/each}
</ul>
