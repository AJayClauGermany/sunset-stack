// Snowpack writes islands to static/islands, outside Rollup's module graph.
// Going through a variable keeps Rollup from trying to resolve the import.
export function loadIsland(name) {
	const url = `/islands/${name}/index.js`;
	return import(url);
}
