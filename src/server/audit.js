import { content } from './content.js';

const FIELDS = ['dependencies', 'devDependencies', 'peerDependencies', 'optionalDependencies'];

const matches = (pattern, name) =>
	pattern.endsWith('/*') ? name.startsWith(pattern.slice(0, -1)) : pattern === name;

const isRecord = value => typeof value === 'object' && value !== null && !Array.isArray(value);

/** Lists the retired packages in a parsed package.json. */
export function audit(manifest) {
	const { tools, renamed } = content();
	const flagged = [];
	let checked = 0;

	for (const field of FIELDS) {
		if (!isRecord(manifest[field])) continue;

		for (const [name, range] of Object.entries(manifest[field])) {
			checked += 1;

			const tool = tools.find(tool => tool.packages.some(pattern => matches(pattern, name)));
			if (tool) {
				flagged.push({
					package: name,
					range: String(range),
					field,
					notice: tool.notice,
					tool: { slug: tool.slug, name: tool.name, sunset: tool.sunset },
					successors: tool.successors.map(({ name, url }) => ({ name, url }))
				});
				continue;
			}

			const rename = renamed.find(entry => entry.package === name);
			if (rename) {
				flagged.push({
					package: name,
					range: String(range),
					field,
					notice: rename.notice,
					tool: null,
					successors: [{ name: rename.successor, url: `https://www.npmjs.com/package/${rename.successor}` }]
				});
			}
		}
	}

	return { checked, flagged };
}
