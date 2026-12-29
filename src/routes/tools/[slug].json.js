import { content } from '../../server/content.js';
import { json } from '../../server/respond.js';

const link = tool => tool && { slug: tool.slug, name: tool.name };

export function get(req, res) {
	const { tools } = content();
	const index = tools.findIndex(tool => tool.slug === req.params.slug);

	if (index === -1) return json(res, { message: `No tool called "${req.params.slug}"` }, 404);

	json(res, { tool: tools[index], newer: link(tools[index - 1]), older: link(tools[index + 1]) });
}
