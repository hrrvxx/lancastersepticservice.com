import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { isIndexable } from './src/data/indexedLocal.ts';

export default defineConfig({
  site: 'https://lancastersepticservice.com',
  trailingSlash: 'never',
  build: { format: 'file' },
  // Noindexed town x service pages (src/data/indexedLocal.ts) stay out of the sitemap.
  integrations: [sitemap({ filter: page => !page.includes('/404') && isIndexable(new URL(page).pathname) })],
});
