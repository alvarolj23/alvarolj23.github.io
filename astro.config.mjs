// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// The site moves to a custom domain later: change `site` and add public/CNAME.
export default defineConfig({
  site: 'https://alvarolj23.github.io',
  trailingSlash: 'ignore',
  devToolbar: { enabled: false },
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'en', locales: { en: 'en-GB', es: 'es-ES' } },
    }),
  ],
});
