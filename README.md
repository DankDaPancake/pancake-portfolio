# AleksanBrew portfolio

The site uses static HTML and CSS. Run `npm ci` and then `npm run build` with Node.js to generate the page. Open the generated `index.html` to view the site locally. The root is English and `vi/index.html` is Vietnamese. Publish both HTML files and `assets/site.css`. Edit bilingual copy in `src/translations.json`.

## Edit the site

- `src/page.html` contains the document metadata and section order.
- `src/sections/` holds the masthead, introduction, selected work, skills, background, and contact markup.
- `assets/site.css` contains the shared styles, including typography, print, and reduced-motion rules.
- `scripts/build.mjs` combines the layout and sections into the static entry point.

Add future animation by section ID. Keep the content visible without JavaScript and use `prefers-reduced-motion` to provide a static experience for visitors who request it.

## Release

Open a pull request into `master` for each change. Merging into `master` triggers the GitHub Pages workflow.

Illustration outlines marked with `data-rough` in the section templates are generated at build time by Rough.js.
