import { content, withoutHtml } from '../../server/content.js';
import { json } from '../../server/respond.js';

export function get(req, res) {
	json(res, content().guides.map(withoutHtml));
}
