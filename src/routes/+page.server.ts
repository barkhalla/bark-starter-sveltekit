import { home, markdown, posts } from '#lib/server/content.ts';

export const load = () => {
	const page = home();
	const all = posts();
	return {
		...page,
		sections: (page.sections ?? [])
			.filter((section) => !section.hidden)
			.map((section) =>
				section.type === 'posts'
					? { ...section, posts: all.slice(0, section.count ?? 3) }
					: { ...section, html: markdown(section.text) }
			)
	};
};
