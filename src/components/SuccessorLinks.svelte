<script>
	export let successors;
</script>

<ul class="flex flex-wrap gap-x-4 gap-y-1">
	{#each successors as successor}
		<li><a class="link" href={successor.url} rel="external noopener">{successor.name}</a></li>
	{/each}
</ul>
