import { content } from '../../server/content.js';
import { json } from '../../server/respond.js';

export function get(req, res) {
	const guide = content().guides.find(guide => guide.slug === req.params.slug);
	if (!guide) return json(res, { message: `No guide called "${req.params.slug}"` }, 404);
	json(res, guide);
}
