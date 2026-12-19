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

The Café Walkthrough is the default theme at `/` and `/vi/`, and is also available in dev at `/preview/cafe/` and `/vi/preview/cafe/`. Its sections read `src/data/cafe-content.en.json` and `src/data/cafe-content.vi.json`, which are also available in the local CMS. Add gallery images and logos through the corresponding fields. Keep dated entries in each list ordered from earliest to latest, with reserved items at the end.

Café opens in Evening Roastery. The Light and Dark buttons switch between Morning and Evening and save the choice across both languages in `pancake_cafe_theme`. The CMS controls the evening palette. The morning palette and material blends live in `src/themes/cafe/styles/cafe-tokens.css`. Replace the repeating tiles in `public/textures/` using the same filenames to change the surfaces.

The Motion button saves the visitor's choice across both languages. With the system's reduced-motion setting and no saved choice, scroll-controlled scenes stay active and looping effects stop.

To use a profile photo, add `src/assets/portrait.jpg`. Astro displays it in the existing 3:4 arch. The illustration appears when the file is absent.

### Edit content with Sveltia CMS

1. Run `npm run dev` and open `http://localhost:4321/admin/` in Chrome or Edge.
2. Choose **Work with Local Repository** and select the repository root, which contains `package.json` and `.git`. Grant access so the editor can save changes to your working copy.
3. Open **Site settings**, **Profile**, or **Themes**. Save your edits and check the result in the relevant theme preview. New uploads are stored in `public/uploads/`.

The local editor uses a versioned Sveltia script from jsDelivr and needs internet access to load it. It saves directly to the working copy without a GitHub sign-in. The `/admin/` routes are excluded from the production build.

### Deploy the hosted editor

1. Deploy the [Sveltia CMS Authenticator](https://github.com/sveltia/sveltia-cms-auth#how-to-use-it) on Cloudflare Workers. Register a GitHub App with the Worker's `/callback` URL and install it only on `DankDaPancake/pancake-portfolio`. Grant the app write access to Contents and Pull requests. Set `GITHUB_CLIENT_ID` and `GITHUB_CLIENT_SECRET` in the Worker and set `ALLOWED_DOMAINS` to `admin.dankdapancake.me`. Include the Pages hostname during testing if you use it to sign in.
2. Build the editor with the Worker's HTTPS origin and a GitHub branch that contains the CMS-managed JSON files.

   ```sh
   npm run build:admin -- --worker-url "$WORKER_URL" --branch feat/multi-theme-sveltia-cms
   npx wrangler pages deploy dist-admin --project-name "$PAGES_PROJECT"
   ```

3. Add `admin.dankdapancake.me` to the Cloudflare Pages project's **Custom domains**. In Namecheap Advanced DNS, add a CNAME with host `admin` pointing to the project's `pages.dev` hostname.
4. Sign in and save a draft to verify the test branch receives a pull request. After the portfolio changes are merged to `master`, rebuild the editor with `--branch master` and redeploy it. Hosted edits use the editorial workflow and are published through pull requests.

## Release

Before opening a pull request into `master`, run `npm run build` and verify both languages in `npm run preview`. GitHub Actions checks for `dist/index.html` and `dist/vi/index.html`. Merging into `master` publishes the generated `dist/` directory to GitHub Pages.

`RoughShape.astro` uses Rough.js to generate illustration outlines at build time.
