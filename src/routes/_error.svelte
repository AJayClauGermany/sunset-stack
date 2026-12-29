<script>
	export let status;
	export let error;

	const dev = process.env.NODE_ENV === 'development';
</script>

<svelte:head>
	<title>{status === 404 ? 'Page not found' : 'Something broke'} | Sunset Almanac</title>
</svelte:head>

<h1 class="text-4xl font-bold mb-4">{status === 404 ? 'Page not found' : 'Something broke'}</h1>
<p class="mb-6 max-w-prose">
	{status === 404 ? error.message : 'The page could not be built. Try again in a moment.'}
</p>
<a class="btn" href="tools">Browse all tools</a>

{#if dev && error.stack}
	<pre class="data mt-8 overflow-x-auto">{error.stack}</pre>
{/if}
