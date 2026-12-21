// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://hackspace.flipper.net',
  // Keep the protected site and the direct link for new members out of search.
  integrations: [sitemap({ filter: (page) => !/^\/(hq|welcome)(\/|$)/.test(new URL(page).pathname) })],
  build: { inlineStylesheets: 'auto' },
});
