// The files Bark edits, read from content/. Their forms are in content/bark.config.yml.
import { marked } from 'marked';
import { parse } from 'yaml';

const files = import.meta.glob<string>(['/content/posts/*.md', '/content/authors/*.md', '/content/pages/*.yml'], {
	query: '?raw',
	import: 'default',
	eager: true
});

type Section =
	| { type: 'text'; hidden?: boolean; heading?: string; text?: string; image?: string }
	| { type: 'posts'; hidden?: boolean; heading?: string; count?: number };

export type Post = {
	slug: string;
	title: string;
	date: string;
	author?: string;
	cover?: string;
	summary?: string;
	draft?: boolean;
	body: string;
};

/** A folder of Markdown files: front matter and text, by file name. */
function entries<T>(folder: string): (T & { slug: string; body: string })[] {
	return Object.entries(files)
		.filter(([path]) => path.startsWith(`/content/${folder}/`) && path.endsWith('.md'))
		.map(([path, text]) => {
			const [, yaml = '', body = text] = text.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/) ?? [];
			return { slug: path.split('/').pop()!.slice(0, -3), ...parse(yaml), body };
		});
}

/** content/pages/home.yml: the site's name, its introduction and the home page's sections. */
export function home(): { title: string; intro?: string; sections?: Section[] } {
	return parse(files['/content/pages/home.yml'] ?? '') ?? { title: '' };
}

const date = (d: string | Date) =>
	new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

/** The posts on the site, newest first, with the author's name, the date written out and the text as HTML. Drafts stay off. */
export function posts() {
	const authors = new Map(entries<{ title: string }>('authors').map((a) => [a.slug, a.title]));
	return entries<Omit<Post, 'slug' | 'body'>>('posts')
		.filter((post) => !post.draft)
		.sort((a, b) => String(b.date).localeCompare(String(a.date)))
		.map((post) => ({
			...post,
			date: date(post.date),
			author: post.author ? authors.get(post.author) : undefined,
			html: marked.parse(post.body, { async: false })
		}));
}

export const markdown = (text = '') => marked.parse(text, { async: false });
