import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import marked from 'marked';

const dev = process.env.NODE_ENV === 'development';
const root = path.join(process.cwd(), 'content');

const readJson = file => JSON.parse(fs.readFileSync(path.join(root, file), 'utf8'));

function readSection(section) {
	return fs.readdirSync(path.join(root, section))
		.filter(file => file.endsWith('.md'))
		.map(file => {
			const { data, content } = matter(fs.readFileSync(path.join(root, section, file), 'utf8'));
			return { slug: file.slice(0, -3), ...data, html: marked.parse(content) };
		});
}

function load() {
	const successors = readJson('successors.json');

	const tools = readSection('tools')
		.map(tool => ({
			registry: 'npm',
			...tool,
			successors: tool.successors.map(id => {
				if (!successors[id]) throw new Error(`${tool.slug}: unknown successor "${id}"`);
				return { id, ...successors[id] };
			})
		}))
		.sort((a, b) => (a.sunset < b.sunset ? 1 : -1));

	const guides = readSection('guides').sort((a, b) => (a.date < b.date ? 1 : -1));

	return { tools, guides, renamed: readJson('renamed.json') };
}

let cache;

// Re-read on every request in development, once in production.
export function content() {
	if (dev || !cache) cache = load();
	return cache;
}

export const withoutHtml = ({ html, ...rest }) => rest;
