<script context="module">
	export async function preload() {
		const [tools, guides] = await Promise.all(
			['tools.json', 'guides.json'].map(url => this.fetch(url).then(res => res.json()))
		);
		return { tools: tools.tools, guides };
	}
</script>

<script>
	import DaylightChart from '../components/DaylightChart.svelte';

	export let tools;
	export let guides;

	// Bound, not inline: the Windi preprocessor reads every quoted attribute as
	// attributify utilities and would emit CSS for the words in this one.
	const description =
		'Developer tools whose maintainers have called time, when they did, and the successors they named themselves.';
</script>

<svelte:head>
	<title>Sunset Almanac: retired developer tools and what replaced them</title>
	<meta name="description" content={description}>
</svelte:head>

<section class="grid gap-8 lg:grid-cols-3 items-end mb-10">
	<div class="lg:col-span-2">
		<h1 class="headline font-bold">Where retired dev tools went next</h1>
	</div>
	<div>
		<p class="text-lg mb-5">
			{tools.length} tools whose maintainers have called time, and the successors those maintainers named.
		</p>
		<div class="flex flex-wrap gap-3">
			<a class="btn-solid" href="audit">Check a project</a>
			<a class="btn" rel="prefetch" href="tools">Browse tools</a>
		</div>
	</div>
</section>

<section aria-labelledby="chart-title" class="mb-16">
	<h2 id="chart-title" class="text-xl font-bold mb-3">Hours of daylight</h2>
	<DaylightChart {tools} />
</section>

<section aria-labelledby="guides-title">
	<h2 id="guides-title" class="text-xl font-bold mb-3">Guides to leaving</h2>
	<ul class="grid gap-x-8 md:grid-cols-3">
		{#each guides as guide}
			<li class="border-t border-rule py-4">
				<a rel="prefetch" class="text-lg font-medium hover:text-ember" href="guides/{guide.slug}">{guide.title}</a>
				<p class="text-muted mt-1">{guide.summary}</p>
			</li>
		{/each}
	</ul>
</section>

<style>
	.headline { font-size: clamp(2.5rem, 7vw, 5rem); font-stretch: 115%; letter-spacing: -0.025em; line-height: 0.98; }
</style>
