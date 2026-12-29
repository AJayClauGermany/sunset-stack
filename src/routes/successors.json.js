import { content } from '../server/content.js';
import { json } from '../server/respond.js';

export function get(req, res) {
	const byId = {};

	for (const tool of content().tools) {
		for (const { id, name, url } of tool.successors) {
			byId[id] = byId[id] || { id, name, url, replaces: [] };
			byId[id].replaces.push({ slug: tool.slug, name: tool.name });
		}
	}

	json(res, Object.values(byId).sort((a, b) => b.replaces.length - a.replaces.length || a.name.localeCompare(b.name)));
}
