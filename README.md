# AleksanBrew portfolio

The portfolio is a bilingual static site built with Astro. Install dependencies with `npm ci` using Node.js 24.

- `npm run dev` starts the development server.
- `npm run build` generates the production site in `dist/`.
- `npm run preview` serves the production build locally after `npm run build`.

Open `/` for English and `/vi/` for Vietnamese on either local server.

Local builds default to `https://dankdapancake.me` and base path `/`. Production builds use the origin and base path configured in GitHub Pages.

## Edit the site

- `src/components/Portfolio.astro` sets the section order, and `src/layouts/BaseLayout.astro` provides the document metadata and scroll behavior.
- `src/components/` holds the masthead, five stages, and footer.
- `src/data/profile.json` holds shared English and Vietnamese profile content. Coffee-specific copy lives in `src/themes/coffee/config.json`.
- `src/data/site-settings.json` holds site-wide metadata and the theme preference.
- `src/styles/` contains the design tokens, layouts, scene animations, and responsive, print, and reduced-motion rules.

The Motion button saves the visitor's choice across both languages. With the system's reduced-motion setting and no saved choice, scroll-controlled scenes stay active and looping effects stop.

To use a profile photo, add `src/assets/portrait.jpg`. Astro displays it in the existing 3:4 arch. The illustration appears when the file is absent.

## Release

Before opening a pull request into `master`, run `npm run build` and verify both languages in `npm run preview`. GitHub Actions checks for `dist/index.html` and `dist/vi/index.html`. Merging into `master` publishes the generated `dist/` directory to GitHub Pages.

`RoughShape.astro` uses Rough.js to generate illustration outlines at build time.
