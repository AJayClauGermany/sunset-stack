<script>
	import SearchButton from './SearchButton.svelte';
	import ThemeToggle from './ThemeToggle.svelte';

	export let segment;

	const links = [
		{ segment: 'tools', label: 'Tools' },
		{ segment: 'successors', label: 'Successors' },
		{ segment: 'guides', label: 'Guides' },
		{ segment: 'audit', label: 'Check a project' }
	];
</script>

<header class="border-b border-rule">
	<div class="page flex flex-wrap items-center gap-x-8 gap-y-2 py-3">
		<a href="." class="wordmark font-bold text-lg mr-auto md:mr-0">Sunset Almanac</a>
		<nav class="order-last w-full md:(order-none w-auto mr-auto)" aria-label="Main">
			<ul class="flex flex-wrap gap-x-5 gap-y-1">
				{#each links as link}
					<li>
						<a
							rel="prefetch"
							href={link.segment}
							class="nav-link block py-1 whitespace-nowrap"
							aria-current={segment === link.segment ? 'page' : undefined}
						>{link.label}</a>
					</li>
				{/each}
			</ul>
		</nav>
		<div class="flex items-center gap-1">
			<SearchButton />
			<ThemeToggle />
		</div>
	</div>
</header>

<style>
	.wordmark { font-stretch: 118%; letter-spacing: -0.01em; }
	.nav-link { border-bottom: 2px solid transparent; }
	.nav-link:hover { border-color: var(--rule); }
	.nav-link[aria-current] { border-color: var(--ember); }
</style>
