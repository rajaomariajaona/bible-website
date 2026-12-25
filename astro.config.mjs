// @ts-check
import { defineConfig } from 'astro/config';
import UnoCSS from '@unocss/astro';

const isolation = {
  'Cross-Origin-Opener-Policy': 'same-origin',
  'Cross-Origin-Embedder-Policy': 'require-corp',
};

// https://astro.build/config
export default defineConfig({
  // The only place the site's address is written. SITE_URL (a build variable) overrides it.
  site: process.env.SITE_URL || 'https://bible.tout-est-accompli.site',
  integrations: [UnoCSS()],
  i18n: { locales: ['en', 'fr'], defaultLocale: 'en' },
  // public/_headers only applies on Cloudflare Pages: give dev and preview the same
  // cross-origin isolation, or the demo's storage worker cannot share the wasm memory.
  server: { headers: isolation },
  vite: {
    plugins: [
      {
        // astro dev serves public/app/ files but not its index.html at /app/ (Cloudflare does)
        name: 'app-index',
        configureServer(server) {
          server.middlewares.use((req, _res, next) => {
            const [path, query] = (req.url ?? '').split('?');
            if (path === '/app' || path === '/app/') {
              req.url = '/app/index.html' + (query === undefined ? '' : '?' + query);
            }
            next();
          });
        },
      },
    ],
  },
});
