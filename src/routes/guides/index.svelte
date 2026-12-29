<script context="module">
	export async function preload() {
		const res = await this.fetch('guides.json');
		return { guides: await res.json() };
	}
</script>

<script>
	import { formatDate } from '../../format.js';

	export let guides;
</script>

<svelte:head>
	<title>Guides | Sunset Almanac</title>
</svelte:head>

<h1 class="text-4xl md:text-5xl font-bold mb-8">Guides</h1>

<ul>
	{#each guides as guide (guide.slug)}
		<li class="border-t border-rule py-5 grid gap-x-8 gap-y-1 md:grid-cols-12">
			<p class="data text-muted md:col-span-2 md:pt-1">{formatDate(guide.date)}</p>
			<div class="md:col-span-10">
				<h2 class="text-xl font-bold"><a rel="prefetch" class="hover:text-ember" href="guides/{guide.slug}">{guide.title}</a></h2>
				<p class="max-w-prose mt-1">{guide.summary}</p>
			</div>
		</li>
	{/each}
</ul>
