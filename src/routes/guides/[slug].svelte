<script context="module">
	export async function preload({ params }) {
		const res = await this.fetch(`guides/${params.slug}.json`);
		const data = await res.json();
		if (res.status !== 200) return this.error(res.status, data.message);
		return { guide: data };
	}
</script>

<script>
	import Prose from '../../components/Prose.svelte';
	import { formatDate } from '../../format.js';

	export let guide;
</script>

<svelte:head>
	<title>{guide.title} | Sunset Almanac</title>
	<meta name="description" content={guide.summary}>
</svelte:head>

<article>
	<p class="data text-muted mb-2">{formatDate(guide.date)}</p>
	<h1 class="text-4xl md:text-5xl font-bold mb-4 max-w-3xl">{guide.title}</h1>
	<p class="text-lg max-w-prose mb-8">{guide.summary}</p>
	<Prose html={guide.html} />
</article>

<p class="mt-12"><a class="link" href="guides">All guides</a></p>
