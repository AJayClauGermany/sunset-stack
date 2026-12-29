export function json(res, data, status = 200) {
	res.writeHead(status, { 'Content-Type': 'application/json' });
	res.end(JSON.stringify(data));
}

export function xml(res, body, type = 'application/xml') {
	res.writeHead(200, { 'Content-Type': type });
	res.end(body);
}

export const escapeXml = value =>
	String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' }[c]));

export const origin = req =>
	`${req.headers['x-forwarded-proto'] || 'http'}://${req.headers.host}`;
