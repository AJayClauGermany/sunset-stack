// Writes a Stork config from content/ and builds static/search.st with it.
const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');
const findStork = require('./stork.js');

const root = path.resolve(__dirname, '..');
const config = path.join(root, '.stork/config.toml');

// JSON string escapes are a subset of TOML's basic string escapes.
const str = JSON.stringify;

const entries = ['tools', 'guides'].flatMap(section =>
	fs.readdirSync(path.join(root, 'content', section))
		.filter(file => file.endsWith('.md'))
		.map(file => {
			const { data } = matter(fs.readFileSync(path.join(root, 'content', section, file), 'utf8'));
			return { title: data.name || data.title, url: `/${section}/${path.basename(file, '.md')}`, path: `${section}/${file}` };
		})
);

const toml = `[input]
base_directory = ${str(path.join(root, 'content'))}
frontmatter_handling = "Omit"
title_boost = "Ridiculous"
break_on_file_error = true

${entries.map(e => `[[input.files]]
title = ${str(e.title)}
url = ${str(e.url)}
path = ${str(e.path)}
filetype = "Markdown"
`).join('\n')}
[output]
excerpts_per_result = 1
displayed_results_count = 8
`;

fs.mkdirSync(path.dirname(config), { recursive: true });
fs.writeFileSync(config, toml);

// Stork can wait on stdin when it rejects a config, so stdin stays closed.
execFileSync(findStork(), ['build', '--input', config, '--output', path.join(root, 'static/search.st')], {
	stdio: ['ignore', 'inherit', 'inherit'],
	timeout: 60000
});
