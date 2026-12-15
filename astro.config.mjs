import { defineConfig } from 'astro/config';

// SITE_URL and BASE_PATH are set at deploy time (see README).
export default defineConfig({
  site: process.env.SITE_URL || 'https://example.github.io',
  base: process.env.BASE_PATH || '/',
});
