import { defineConfig } from 'astro/config';

const pagesOrigin = process.env.PAGES_ORIGIN;

export default defineConfig({
  site: pagesOrigin || 'https://dankdapancake.github.io',
  base: pagesOrigin ? process.env.PAGES_BASE_PATH || '/' : '/pancake-portfolio',
  trailingSlash: 'always',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'vi'],
    routing: { prefixDefaultLocale: false },
  },
  build: { inlineStylesheets: 'never' },
  compressHTML: false,
});
