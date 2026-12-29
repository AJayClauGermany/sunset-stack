// Typed wrapper around the global that static/stork/stork.js defines.
interface Range {
	beginning: number;
	end: number;
}

interface StorkResult {
	entry: { title: string; url: string };
	excerpts: { text: string; highlight_ranges: Range[] }[];
	title_highlight_ranges?: Range[];
}

interface Stork {
	initialize(wasmUrl: string): Promise<void>;
	downloadIndex(name: string, url: string, options?: object): Promise<unknown>;
	search(name: string, query: string): StorkResult[] | { results: StorkResult[] };
}

declare global {
	interface Window {
		stork?: Stork;
	}
}

export interface Hit {
	title: string;
	url: string;
	kind: string;
	excerpt: { text: string; match: boolean }[];
}

const INDEX = 'almanac';
export const MIN_QUERY = 3;

let loading: Promise<Stork> | null = null;

function loadScript(src: string): Promise<void> {
	return new Promise((fulfil, reject) => {
		const script = document.createElement('script');
		script.src = src;
		script.onload = () => fulfil();
		script.onerror = () => {
			script.remove();
			reject(new Error(`Could not load ${src}`));
		};
		document.head.appendChild(script);
	});
}

export function loadStork(): Promise<Stork> {
	if (!loading) {
		loading = (async () => {
			if (!window.stork) await loadScript('/stork/stork.js');
			const stork = window.stork as Stork;
			await Promise.all([
				stork.initialize('/stork/stork.wasm'),
				stork.downloadIndex(INDEX, '/search.st', { minimumQueryLength: MIN_QUERY })
			]);
			return stork;
		})();
		loading.catch(() => (loading = null));
	}
	return loading;
}

// Stork reports ranges as byte offsets into the UTF-8 text.
function segments(text: string, ranges: Range[]) {
	const bytes = new TextEncoder().encode(text);
	const decoder = new TextDecoder();
	const out: { text: string; match: boolean }[] = [];
	let at = 0;
	const push = (from: number, to: number, match: boolean) => {
		if (to > from) out.push({ text: decoder.decode(bytes.slice(from, to)), match });
	};
	for (const { beginning, end } of ranges) {
		push(at, beginning, false);
		push(Math.max(at, beginning), end, true);
		at = Math.max(at, end);
	}
	push(at, bytes.length, false);
	return out;
}

export function search(stork: Stork, query: string): Hit[] {
	const found = stork.search(INDEX, query);
	const results = Array.isArray(found) ? found : found.results;
	return results.map(({ entry, excerpts }) => ({
		title: entry.title,
		url: entry.url,
		kind: entry.url.startsWith('/guides/') ? 'Guide' : 'Tool',
		excerpt: excerpts[0] ? segments(excerpts[0].text, excerpts[0].highlight_ranges) : []
	}));
}
