import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		sveltekit({
			// Every page is built ahead into dist/; Bark adds itself at dist/admin.
			adapter: adapter({ pages: 'dist' }),
			// Pictures live with the content, where Bark uploads them: content/public/media → /media
			files: { assets: 'content/public' },
			// /admin is Bark, added after this build, so the link to it can't be followed yet
			prerender: {
				handleHttpError: ({ path, message }) => {
					if (path === '/admin' || path.startsWith('/admin/')) return;
					throw new Error(message);
				}
			}
		})
	]
});
