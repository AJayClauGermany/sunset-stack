import { content } from '../server/content.js';
import { escapeXml, origin, xml } from '../server/respond.js';

export function get(req, res) {
	const { tools, guides } = content();
	const paths = [
		'', 'tools', 'successors', 'guides', 'audit',
		...tools.map(tool => `tools/${tool.slug}`),
		...guides.map(guide => `guides/${guide.slug}`)
	];

	xml(res, `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map(path => `	<url><loc>${escapeXml(`${origin(req)}/${path}`)}</loc></url>`).join('\n')}
</urlset>`);
}
