<script>
	import moment from 'moment';
	import { formatDate } from '../format.js';

	export let tools;

	const time = iso => moment.utc(iso).valueOf();
	const yearOf = iso => moment.utc(iso).year();

	$: first = Math.min(...tools.map(tool => yearOf(tool.firstRelease)));
	$: last = Math.max(...tools.flatMap(tool => [yearOf(tool.sunset), yearOf(tool.lastRelease)])) + 1;
	$: start = time(`${first}-01-01`);
	$: span = time(`${last}-01-01`) - start;
	$: position = iso => ((time(iso) - start) / span) * 100;
	$: years = Array.from({ length: last - first }, (_, i) => first + i);

	const later = (a, b) => (a > b ? a : b);
</script>

<figure class="chart">
	<div class="axis data text-muted" aria-hidden="true">
		<div class="scale">
			{#each years as year}
				<span class:minor={(year - first) % 3 !== 0} style="left: {position(`${year}-01-01`)}%">{year}</span>
			{/each}
		</div>
	</div>

	<ol>
		{#each tools as tool (tool.slug)}
			<li>
				<a rel="prefetch" href="tools/{tool.slug}">
					<span class="name font-medium">{tool.name}</span>
					<span class="track" aria-hidden="true">
						<span class="day" style="left: {position(tool.firstRelease)}%; width: {position(tool.sunset) - position(tool.firstRelease)}%" />
						{#if tool.lastRelease > tool.sunset}
							<span class="afterglow" style="left: {position(tool.sunset)}%; width: {position(later(tool.lastRelease, tool.sunset)) - position(tool.sunset)}%" />
						{/if}
						<span class="disc" style="left: {position(tool.sunset)}%" />
					</span>
					<span class="date data text-muted">{formatDate(tool.sunset)}</span>
				</a>
			</li>
		{/each}
	</ol>

	<figcaption class="text-sm text-muted mt-4">
		Each bar runs from a tool's first published version to its sunset notice. A thin line after the disc means releases continued past the notice.
	</figcaption>
</figure>

<style>
	.chart { margin: 0; --label: 11.5rem; --date: 7rem; }
	.axis { display: grid; grid-template-columns: var(--label) 1fr var(--date); }
	.scale { grid-column: 2; position: relative; height: 1.75rem; }
	.scale span { position: absolute; padding-left: 0.35rem; border-left: 1px solid var(--rule); height: 100%; }
	ol { list-style: none; margin: 0; padding: 0; border-top: 1px solid var(--rule); }
	li { border-bottom: 1px solid var(--rule); }
	a { display: grid; grid-template-columns: var(--label) 1fr var(--date); align-items: center; padding: 0.45rem 0; }
	a:hover .name { color: var(--ember); }
	.date { text-align: right; }
	.track { position: relative; height: 1.25rem; }
	.track span { position: absolute; top: 50%; transform: translateY(-50%); }
	.day { height: 0.5rem; background: linear-gradient(90deg, var(--sun), var(--ember)); }
	.afterglow { height: 2px; background: var(--muted); }
	.track .disc { width: 1rem; height: 1rem; border-radius: 50%; background: var(--ember); box-shadow: 0 0 0 3px var(--paper); transform: translate(-50%, -50%); }

	@media (max-width: 700px) {
		.chart { --label: 0; --date: 0; }
		.axis { grid-template-columns: 1fr; }
		.scale { grid-column: 1; }
		.scale .minor { display: none; }
		a { grid-template-columns: 1fr auto; }
		.track { grid-column: 1 / -1; grid-row: 2; }
	}
</style>
