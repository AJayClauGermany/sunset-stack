<script>
	import { onMount } from 'svelte';
	import { stores } from '@sapper/app';

	const { session } = stores();

	let dark = $session.theme === 'dark';

	// Without a saved choice the server cannot know, so read what the template decided.
	onMount(() => {
		dark = document.documentElement.classList.contains('dark');
	});

	function toggle() {
		dark = !dark;
		const theme = dark ? 'dark' : 'light';
		document.documentElement.classList.toggle('dark', dark);
		document.cookie = `theme=${theme}; path=/; max-age=31536000; samesite=lax`;
		$session = { ...$session, theme };
	}
</script>

<button
	type="button"
	class="p-2 rounded-sm hover:text-ember"
	aria-pressed={dark}
	aria-label="Night theme"
	on:click={toggle}
>
	<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
		{#if dark}
			<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.500 10.500z" fill="currentColor" />
		{:else}
			<path d="M5 15a7 7 0 0 1 14 0z" fill="currentColor" />
			<path d="M2 18h20M12 2v3M3.500 7.500l2 1.500M20.500 7.500l-2 1.500" stroke="currentColor" stroke-width="2" fill="none" />
		{/if}
	</svg>
</button>
