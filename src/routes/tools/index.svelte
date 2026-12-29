<script context="module">
	export async function preload({ query }) {
		const category = query.category || '';
		const res = await this.fetch(`tools.json${category ? `?category=${encodeURIComponent(category)}` : ''}`);
		return { ...(await res.json()), category };
	}
</script>

<script>
	import SuccessorLinks from '../../components/SuccessorLinks.svelte';
	import { formatDate, plural } from '../../format.js';

	export let categories;
	export let tools;
	export let category;
</script>

<svelte:head>
	<title>{category ? `${category} tools` : 'All tools'} | Sunset Almanac</title>
</svelte:head>

<h1 class="text-4xl md:text-5xl font-bold mb-6">Retired tools</h1>

<nav aria-label="Filter by category" class="mb-8">
	<ul class="flex flex-wrap gap-2 text-sm">
		<li><a sapper:noscroll class="chip" href="tools" aria-current={!category ? 'true' : undefined}>All</a></li>
		{#each categories as name}
			<li>
				<a sapper:noscroll class="chip" href="tools?category={encodeURIComponent(name)}" aria-current={category === name ? 'true' : undefined}>{name}</a>
			</li>
		{/each}
	</ul>
</nav>

{#if tools.length}
	<p class="text-muted mb-3" aria-live="polite">{plural(tools.length, 'tool')}, latest sunset first</p>
	<ul>
		{#each tools as tool (tool.slug)}
			<li class="border-t border-rule py-5 grid gap-x-8 gap-y-2 md:grid-cols-12">
				<div class="md:col-span-3">
					<h2 class="text-xl font-bold"><a rel="prefetch" class="hover:text-ember" href="tools/{tool.slug}">{tool.name}</a></h2>
					<p class="data text-muted">{formatDate(tool.sunset)}</p>
					{#if tool.status !== 'Retired'}<p class="text-sm text-muted">{tool.status}</p>{/if}
				</div>
				<p class="md:col-span-5 max-w-prose">{tool.summary}</p>
				<div class="md:col-span-4"><SuccessorLinks successors={tool.successors} /></div>
			</li>
		{/each}
	</ul>
{:else}
	<p>Nothing is filed under “{category}”. <a class="link" href="tools">Show all tools</a></p>
{/if}

<style>
	.chip { display: block; padding: 0.25rem 0.75rem; border: 1px solid var(--rule); border-radius: 2px; }
	.chip:hover { border-color: var(--ink); }
	.chip[aria-current] { background: var(--ink); border-color: var(--ink); color: var(--paper); }
</style>
