# Bark starter for SvelteKit

A small [SvelteKit](https://svelte.dev/docs/kit) site whose words live in this repository, edited with [Bark](https://bark.barkhallastudios.com) at `/admin`.

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/barkhalla/bark-starter-sveltekit) [![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fbarkhalla%2Fbark-starter-sveltekit)

1. **Deploy.** A button copies this repository into your GitHub account and puts the site online. No settings to fill in.
2. **Connect Bark to GitHub.** Open `/admin` on your new site and press **Create the GitHub App**. Bark shows three values: add them to the host's environment variables, install the app on your repository, and deploy again.
3. **Edit.** Sign in with GitHub at `/admin`. Every save is a commit, and the site builds again.

Anyone you add to the repository with **Write** access can edit; **Maintain** or **Admin** can also change the forms in Settings.

## What's where

```
content/                  what Bark edits
  bark.config.yml         the collections and their fields
  posts/  authors/        Markdown files, one per entry
  pages/home.yml          the home page, built from sections
  public/media/           pictures; uploads from Bark land here
src/lib/server/content.ts reads content/ at build time
src/routes/               the home page and one page per post
src/lib/site.css          the look
vite.config.ts            SvelteKit's settings
```

Every page is prerendered into `dist/` with `adapter-static` and ships without JavaScript; `bark build` then adds the CMS at `dist/admin`. `content/public` is the static folder, so pictures uploaded in Bark are served from `/media`.

## On your computer

```bash
npm install
npm run dev     # the site at http://localhost:5173
npm run cms     # Bark at http://localhost:5175, editing content/ directly, no sign-in
```

Not using a button? Create the site on Netlify or Vercel from your copy of this repository; the build settings are already in `netlify.toml` and `vercel.json`. [Deploying](https://github.com/barkhalla/bark-cms/blob/main/docs/deploying.md) has the details.

The same site also comes [without a framework](https://github.com/barkhalla/bark-starter), and in [Astro](https://github.com/barkhalla/bark-starter-astro).
