import { error } from '@sveltejs/kit';
import { posts } from '#lib/server/content.ts';

export const entries = () => posts().map((post) => ({ slug: post.slug }));

export const load = ({ params }) => {
	const post = posts().find((post) => post.slug === params.slug);
	if (!post) error(404, 'Not found');
	return { post };
};
