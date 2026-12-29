<script lang="ts">
	import { tick } from 'svelte';
	import { loadStork, search, MIN_QUERY } from './stork';
	import type { Hit } from './stork';

	export let navigate: (url: string) => unknown = url => (location.href = url);

	let visible = false;
	let query = '';
	let hits: Hit[] = [];
	let active = 0;
	let error = false;
	let ready = false;
	let input: HTMLInputElement;
	let opener: Element | null = null;

	export async function open() {
		if (visible) return;
		opener = document.activeElement;
		visible = true;
		await tick();
		input.focus();
		input.select();
		try {
			await loadStork();
			ready = true;
			error = false;
			run();
		} catch (err) {
			error = true;
		}
	}

	export function close() {
		visible = false;
		if (opener instanceof HTMLElement) opener.focus();
	}

	async function run() {
		active = 0;
		const term = query.trim();
		if (!ready || term.length < MIN_QUERY) {
			hits = [];
			return;
		}
		hits = search(await loadStork(), term);
	}

	function pick(hit: Hit) {
		close();
		navigate(hit.url);
	}

	function keydown(event: KeyboardEvent) {
		if (event.key === 'Escape') {
			event.preventDefault();
			close();
		} else if (event.key === 'ArrowDown' && hits.length) {
			event.preventDefault();
			active = (active + 1) % hits.length;
		} else if (event.key === 'ArrowUp' && hits.length) {
			event.preventDefault();
			active = (active - 1 + hits.length) % hits.length;
		} else if (event.key === 'Enter' && hits[active]) {
			event.preventDefault();
			pick(hits[active]);
		} else if (event.key === 'Tab') {
			// The input is the only tab stop; arrows move through results.
			event.preventDefault();
		}
	}

	$: status = error
		? 'Search could not load. Close this and try again.'
		: query.trim().length < MIN_QUERY
		? `Type at least ${MIN_QUERY} letters`
		: !ready
		? 'Loading the index'
		: hits.length
		? `${hits.length} ${hits.length === 1 ? 'result' : 'results'}`
		: `No results for “${query.trim()}”`;
</script>

{#if visible}
	<div class="backdrop fixed inset-0 z-50 flex justify-center items-start px-4" on:mousedown|self={close}>
		<div class="w-full max-w-2xl bg-raised text-ink border border-rule rounded-sm shadow-2xl" role="dialog" aria-modal="true" aria-label="Search">
			<input
				bind:this={input}
				bind:value={query}
				on:input={run}
				on:keydown={keydown}
				class="box w-full px-5 py-4 text-lg bg-transparent"
				type="search"
				placeholder="Search tools and guides"
				aria-label="Search tools and guides"
				role="combobox"
				aria-expanded={hits.length > 0}
				aria-controls="search-results"
				aria-activedescendant={hits.length ? `search-hit-${active}` : undefined}
				autocomplete="off"
				spellcheck="false"
			/>
			<p class="px-5 py-2 text-sm text-muted border-t border-rule" role="status">{status}</p>
			<ul id="search-results" role="listbox" aria-label="Results" class="results overflow-y-auto">
				{#each hits as hit, i (hit.url)}
					<li
						id="search-hit-{i}"
						role="option"
						aria-selected={i === active}
						class="hit px-5 py-3 border-t border-rule cursor-pointer"
						on:mousemove={() => (active = i)}
						on:click={() => pick(hit)}
					>
						<span class="flex justify-between gap-4">
							<strong class="font-bold">{hit.title}</strong>
							<span class="text-sm text-muted">{hit.kind}</span>
						</span>
						<span class="block text-sm text-muted">
							{#each hit.excerpt as part}{#if part.match}<mark>{part.text}</mark>{:else}{part.text}{/if}{/each}
						</span>
					</li>
				{/each}
			</ul>
		</div>
	</div>
{/if}

<style>
	.backdrop { background: rgba(6, 14, 18, 0.6); padding-top: 12vh; }
	.box { outline: none; border: 0; color: inherit; }
	.results { max-height: 55vh; }
	.hit[aria-selected='true'] { background: var(--paper); box-shadow: inset 3px 0 0 var(--ember); }
	mark { background: none; color: var(--ink); font-weight: 600; }
</style>
