import { content, withoutHtml } from '../../server/content.js';
import { json } from '../../server/respond.js';

export function get(req, res) {
	const { tools } = content();
	const { category } = req.query;

	json(res, {
		categories: [...new Set(tools.map(tool => tool.category))].sort(),
		tools: tools.filter(tool => !category || tool.category === category).map(withoutHtml)
	});
}
