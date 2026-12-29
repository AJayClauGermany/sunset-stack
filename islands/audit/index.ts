import PackageAudit from './PackageAudit.svelte';

export function mount(target: Element, props: Record<string, never>) {
	const app = new PackageAudit({ target, props });
	return { destroy: () => app.$destroy() };
}
