import sirv from 'sirv';
import polka from 'polka';
import compression from 'compression';
import * as sapper from '@sapper/server';

const { PORT = 3000, NODE_ENV } = process.env;
const dev = NODE_ENV === 'development';

function theme(req) {
	const match = /(?:^|; )theme=(dark|light)/.exec(req.headers.cookie || '');
	return match ? match[1] : null;
}

polka()
	.use(
		compression({ threshold: 0 }),
		sirv('static', { dev }),
		sapper.middleware({
			session: req => ({ theme: theme(req) })
		})
	)
	.listen(PORT, err => {
		if (err) console.log('error', err);
	});
