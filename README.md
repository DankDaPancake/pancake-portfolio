# AleksanBrew portfolio

The site uses static HTML and CSS. Install dependencies with `npm ci`, then run `npm run build`. Open the generated `index.html` to view the site locally. Publish `index.html` and `assets/site.css` as the runtime files.

## Edit the site

- `src/page.html` contains the document metadata and section order.
- `src/sections/` holds the masthead, introduction, selected work, skills, background, and contact markup.
- `assets/tailwind.css` contains the shared styles, including typography, print, and reduced-motion rules.
- `scripts/build.mjs` combines the layout and sections before Tailwind builds the stylesheet.

Add future animation by section ID. Keep the content visible without JavaScript and use `prefers-reduced-motion` to provide a static experience for visitors who request it.
