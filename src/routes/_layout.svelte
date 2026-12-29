<script>
	import { stores } from '@sapper/app';
	import Nav from '../components/Nav.svelte';

	export let segment;

	// Sapper sets <base href>, so a bare #main would point at the home page.
	const { page, preloading } = stores();
</script>

<a href="{$page.path}#main" class="skip">Skip to content</a>

{#if $preloading}
	<div class="progress" role="progressbar" aria-label="Loading page" />
{/if}

<div class="min-h-screen flex flex-col">
	<Nav {segment} />
	<main id="main" class="page w-full flex-1 py-10 md:py-14">
		<slot />
	</main>
	<footer class="border-t border-rule">
		<div class="page py-6 flex flex-wrap gap-x-8 gap-y-2 text-sm text-muted">
			<p class="mr-auto">Edition of June 2023. Built with Snowpack, Sapper, Windi CSS and Stork.</p>
			<a class="link" href="guides/how-this-site-is-built">How it is built</a>
			<a class="link" rel="external" href="guides/rss.xml">RSS</a>
		</div>
	</footer>
</div>

<style windi:preflights:global windi:safelist:global>
	.skip { position: absolute; left: -999px; }
	.skip:focus { left: 1rem; top: 0.5rem; z-index: 10; background: var(--raised); padding: 0.5rem 1rem; }
	.progress { position: fixed; inset: 0 0 auto 0; height: 3px; background: var(--sun); animation: rise 0.4s ease-out 0.15s both; transform-origin: left; z-index: 10; }
	@keyframes rise { from { transform: scaleX(0); } to { transform: scaleX(1); } }
</style>
