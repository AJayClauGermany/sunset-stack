<script lang="ts">
	import type { AuditReport } from '../shared/types';

	const EXAMPLE = JSON.stringify(
		{
			name: 'a-2020-project',
			dependencies: { moment: '^2.29.0', polka: '^0.5.2', request: '^2.88.0' },
			devDependencies: { bower: '^1.8.8', 'node-sass': '^4.14.1', sapper: '^0.28.0', svelte: '^3.24.0', tslint: '^6.1.3' }
		},
		null,
		2
	);

	let text = '';
	let report: AuditReport | null = null;
	let message = '';
	let busy = false;

	async function check() {
		busy = true;
		message = '';
		report = null;
		try {
			const res = await fetch('/audit.json', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: text
			});
			const data = await res.json();
			if (res.ok) report = data;
			else message = data.message;
		} catch (err) {
			message = 'The check did not go through. Look at your connection and try again.';
		}
		busy = false;
	}

	async function readFile(event: Event) {
		const input = event.target as HTMLInputElement;
		const file = input.files && input.files[0];
		if (!file) return;
		text = await file.text();
		input.value = '';
		check();
	}

	function tryExample() {
		text = EXAMPLE;
		check();
	}
</script>

<form class="grid gap-4 max-w-3xl" on:submit|preventDefault={check}>
	<label class="font-medium" for="manifest">package.json</label>
	<textarea
		id="manifest"
		class="field manifest font-mono text-sm"
		rows="12"
		spellcheck="false"
		bind:value={text}
		aria-describedby="audit-message"
	/>
	<div class="flex flex-wrap items-center gap-3">
		<button class="btn-solid disabled:opacity-60" type="submit" disabled={busy || !text.trim()}>{busy ? 'Checking' : 'Check packages'}</button>
		<label class="btn cursor-pointer">
			Choose a file
			<input class="sr-only" type="file" accept=".json,application/json" on:change={readFile} />
		</label>
		<button class="link" type="button" on:click={tryExample}>Try an example</button>
	</div>
	<p id="audit-message" class="text-ember font-medium" role="alert">{message}</p>
</form>

{#if report}
	<section class="mt-6" aria-labelledby="audit-result" aria-live="polite">
		<h2 id="audit-result" class="text-2xl font-bold mb-4">
			{#if report.flagged.length}
				{report.flagged.length} of {report.checked} packages {report.flagged.length === 1 ? 'has' : 'have'} named successors
			{:else if report.checked}
				None of these {report.checked} packages are in the almanac
			{:else}
				No dependencies found in that file
			{/if}
		</h2>
		<ul>
			{#each report.flagged as item (item.field + item.package)}
				<li class="border-t border-rule py-4 grid gap-x-8 gap-y-2 md:grid-cols-12">
					<div class="md:col-span-4">
						<p class="font-mono font-medium">{item.package}</p>
						<p class="font-mono text-sm text-muted">{item.range} in {item.field}</p>
					</div>
					<div class="md:col-span-8">
						<p class="mb-1">
							Move to
							{#each item.successors as successor, i}{i ? ', ' : ''}<a class="link" href={successor.url}>{successor.name}</a>{/each}
						</p>
						<p class="text-sm text-muted">
							“{item.notice}”
							{#if item.tool}<a class="link" href="/tools/{item.tool.slug}">More on {item.tool.name}</a>{/if}
						</p>
					</div>
				</li>
			{/each}
		</ul>
	</section>
{/if}

<!--
	A component written in TypeScript needs its own style tag. Windi sees the
	markup before TypeScript is stripped, cannot parse it, and then skips every
	utility class without a warning.
-->
<style>
	.manifest { line-height: 1.5; resize: vertical; }
</style>
