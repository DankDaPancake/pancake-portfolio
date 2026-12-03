import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://dankdapancake.github.io',
  base: '/pancake-portfolio',
  trailingSlash: 'always',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'vi'],
    routing: { prefixDefaultLocale: false },
  },
  build: { inlineStylesheets: 'never' },
  compressHTML: false,
});
