# AleksanBrew portfolio

The portfolio is a bilingual static site built with Astro. Install dependencies with `npm ci` using Node.js 24.

- `npm run dev` starts the development server.
- `npm run build` generates the production site in `dist/`.
- `npm run preview` serves the production build locally.

Open `/pancake-portfolio/` for English and `/pancake-portfolio/vi/` for Vietnamese on either local server.

## Edit the site

- `src/components/Portfolio.astro` sets the section order, and `src/layouts/BaseLayout.astro` provides the document metadata and scroll behavior.
- `src/components/` holds the masthead, five stages, and footer.
- `src/data/translations.json` holds the English and Vietnamese copy.
- `src/styles/` contains the design tokens, layouts, scene animations, and responsive, print, and reduced-motion rules.

The Motion button saves the visitor's choice across both languages. With the system's reduced-motion setting and no saved choice, scroll-controlled scenes stay active and looping effects stop.

To use a profile photo, add `src/assets/portrait.jpg`. Astro displays it in the existing 3:4 arch. The illustration appears when the file is absent.

## Release

Open a pull request into `master` for each change. GitHub Actions checks that both localized pages build, and merging into `master` publishes `dist/` to GitHub Pages.

`RoughShape.astro` uses Rough.js to generate illustration outlines at build time.
