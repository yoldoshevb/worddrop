import { defineConfig } from 'astro/config';
import preact from '@astrojs/preact';

// SATScholar — statik sayt (Cloudflare Pages). Interaktiv qismlar Preact "orollari".
export default defineConfig({
  site: 'https://sat.worddrop.uz',
  integrations: [preact()],
  build: { assets: 'assets' },
  trailingSlash: 'ignore',
});
