# AleksanBrew portfolio

The portfolio is a bilingual static site built with Astro. Install dependencies with `npm ci` using Node.js 24.

- `npm run dev` starts the development server.
- `npm run build` generates the production site in `dist/`.
- `npm run preview` serves the production build locally after `npm run build`.

Open `/` for English and `/vi/` for Vietnamese on either local server.

Local builds default to `https://dankdapancake.me` and base path `/`. Production builds use the origin and base path configured in GitHub Pages.

## Edit the site

- `src/themes/registry.ts` selects the theme. `src/layouts/BaseLayout.astro` provides document metadata and theme tokens.
- `src/themes/coffee/` holds Coffee components, styles and scroll behavior. `src/themes/chess/` contains the Chess layout.
- `src/data/profile.json` holds shared English and Vietnamese profile content. Coffee-specific copy lives in `src/themes/coffee/config.json`.
- `src/data/site-settings.json` holds site-wide metadata and the theme preference.

With `npm run dev`, open `/preview/coffee/` and `/preview/chess/` to compare themes without changing the active theme. These previews are available in dev builds only.

The Motion button saves the visitor's choice across both languages. With the system's reduced-motion setting and no saved choice, scroll-controlled scenes stay active and looping effects stop.

To use a profile photo, add `src/assets/portrait.jpg`. Astro displays it in the existing 3:4 arch. The illustration appears when the file is absent.

### Edit content with Sveltia CMS

1. Run `npm run dev` and open `http://localhost:4321/admin/` in Chrome or Edge.
2. Choose **Work with Local Repository** and select the repository root, which contains `package.json` and `.git`. Grant access so the editor can save changes to your working copy.
3. Open **Site settings**, **Profile**, or **Themes**. Save your edits and check the result in the relevant theme preview. New uploads are stored in `public/uploads/`.

The local editor uses a versioned Sveltia script from jsDelivr and needs internet access to load it. It saves directly to the working copy without a GitHub sign-in. The `/admin/` routes are excluded from the production build.

## Release

Before opening a pull request into `master`, run `npm run build` and verify both languages in `npm run preview`. GitHub Actions checks for `dist/index.html` and `dist/vi/index.html`. Merging into `master` publishes the generated `dist/` directory to GitHub Pages.

`RoughShape.astro` uses Rough.js to generate illustration outlines at build time.
