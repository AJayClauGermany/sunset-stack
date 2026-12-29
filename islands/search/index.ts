import SearchPalette from './SearchPalette.svelte';

export interface SearchProps {
	navigate?: (url: string) => unknown;
}

export function mount(target: Element, props: SearchProps) {
	const app = new SearchPalette({ target, props });
	return {
		open: () => app.open(),
		close: () => app.close(),
		destroy: () => app.$destroy()
	};
}
