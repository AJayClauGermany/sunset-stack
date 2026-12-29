import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import marked from 'marked';
import moment from 'moment';

const dev = process.env.NODE_ENV === 'development';
const root = path.join(process.cwd(), 'content');

const readJson = file => JSON.parse(fs.readFileSync(path.join(root, file), 'utf8'));

// The editor saves dates unquoted, and YAML then reads them as Date objects.
const normaliseDates = data =>
	Object.fromEntries(
		Object.entries(data).map(([key, value]) => [key, value instanceof Date ? moment.utc(value).format('YYYY-MM-DD') : value])
	);

function readSection(section) {
	return fs.readdirSync(path.join(root, section))
		.filter(file => file.endsWith('.md'))
		.map(file => {
			const { data, content } = matter(fs.readFileSync(path.join(root, section, file), 'utf8'));
			return { slug: file.slice(0, -3), ...normaliseDates(data), html: marked.parse(content) };
		});
}

function load() {
	const successors = Object.fromEntries(readJson('successors.json').items.map(item => [item.id, item]));

	const tools = readSection('tools')
		.map(tool => ({
			...tool,
			successors: tool.successors.map(id => {
				if (!successors[id]) throw new Error(`${tool.slug}: unknown successor "${id}"`);
				return successors[id];
			})
		}))
		.sort((a, b) => (a.sunset < b.sunset ? 1 : -1));

	const guides = readSection('guides').sort((a, b) => (a.date < b.date ? 1 : -1));

	return { tools, guides, renamed: readJson('renamed.json').items };
}

let cache;

// Re-read on every request in development, once in production.
export function content() {
	if (dev || !cache) cache = load();
	return cache;
}

export const withoutHtml = ({ html, ...rest }) => rest;
