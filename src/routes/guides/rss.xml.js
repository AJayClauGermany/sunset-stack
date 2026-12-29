import moment from 'moment';
import { content } from '../../server/content.js';
import { escapeXml, origin, xml } from '../../server/respond.js';

export function get(req, res) {
	const base = origin(req);
	const items = content().guides.map(guide => `
		<item>
			<title>${escapeXml(guide.title)}</title>
			<link>${escapeXml(`${base}/guides/${guide.slug}`)}</link>
			<guid>${escapeXml(`${base}/guides/${guide.slug}`)}</guid>
			<description>${escapeXml(guide.summary)}</description>
			<pubDate>${moment.utc(guide.date).format('ddd, DD MMM YYYY HH:mm:ss [GMT]')}</pubDate>
		</item>`).join('');

	xml(res, `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
	<channel>
		<title>The Sunset Almanac: guides</title>
		<link>${escapeXml(`${base}/guides`)}</link>
		<description>Notes on leaving retired developer tools.</description>${items}
	</channel>
</rss>`, 'application/rss+xml');
}
