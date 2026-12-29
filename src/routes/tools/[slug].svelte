<script context="module">
	export async function preload({ params }) {
		const res = await this.fetch(`tools/${params.slug}.json`);
		const data = await res.json();
		if (res.status !== 200) return this.error(res.status, data.message);
		return data;
	}
</script>

<script>
	import Prose from '../../components/Prose.svelte';
	import { formatDate, lifespan } from '../../format.js';

	export let tool;
	export let newer = undefined;
	export let older = undefined;
</script>

<svelte:head>
	<title>{tool.name} and its successors | Sunset Almanac</title>
	<meta name="description" content={`${tool.summary} Sunset ${formatDate(tool.sunset)}.`}>
</svelte:head>

<a class="link text-sm" href="tools?category={encodeURIComponent(tool.category)}">{tool.category}</a>
<h1 class="text-4xl md:text-6xl font-bold mt-2 mb-3">{tool.name}</h1>
<p class="text-lg max-w-prose mb-10">{tool.summary}</p>

<div class="grid gap-x-12 gap-y-10 lg:grid-cols-3">
	<div class="lg:col-span-2">
		<section aria-labelledby="successors-title" class="mb-8">
			<h2 id="successors-title" class="text-xl font-bold mb-3">Named successors</h2>
			<ul class="flex flex-wrap gap-2">
				{#each tool.successors as successor}
					<li><a class="btn" href={successor.url} rel="external noopener">{successor.name}</a></li>
				{/each}
			</ul>
		</section>
		<Prose html={tool.html} />
	</div>

	<aside>
		<dl class="facts">
			<div><dt>Status</dt><dd>{tool.status}</dd></div>
			<div><dt>First published</dt><dd>{formatDate(tool.firstRelease)}</dd></div>
			<div><dt>Last release</dt><dd>{tool.lastVersion}, {formatDate(tool.lastRelease)}</dd></div>
			<div><dt>Notice given</dt><dd>{formatDate(tool.sunset)}</dd></div>
			<div><dt>Daylight</dt><dd>{lifespan(tool.firstRelease, tool.sunset)}</dd></div>
		</dl>
		<blockquote class="mt-6">
			<p>“{tool.notice}”</p>
			<footer class="mt-2 text-sm"><a class="link" href={tool.source} rel="external noopener">Read the notice</a></footer>
		</blockquote>
		<p class="mt-6 text-sm text-muted">Release dates from {tool.registry}, as of June 2023.</p>
	</aside>
</div>

<nav aria-label="Other tools" class="mt-14 pt-5 border-t border-rule flex flex-wrap justify-between gap-4">
	{#if newer}<a rel="prefetch" class="link" href="tools/{newer.slug}">Later: {newer.name}</a>{/if}
	{#if older}<a rel="prefetch" class="link ml-auto" href="tools/{older.slug}">Earlier: {older.name}</a>{/if}
</nav>

<style>
	.facts div { display: flex; justify-content: space-between; gap: 1rem; border-top: 1px solid var(--rule); padding: 0.5rem 0; }
	.facts dt { color: var(--muted); }
	.facts dd { margin: 0; text-align: right; font-family: 'IBM Plex Mono', monospace; font-size: 0.875rem; }
	blockquote { margin: 1.5rem 0 0; padding: 1rem 1.25rem; background: var(--raised); border: 1px solid var(--rule); border-radius: 2px; }
</style>
