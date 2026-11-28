// @ts-check
import { defineConfig } from 'astro/config';
import UnoCSS from '@unocss/astro';

// https://astro.build/config
export default defineConfig({
  site: 'https://bible-by-tout-est-accompli.pages.dev',
  integrations: [UnoCSS()],
  i18n: { locales: ['en', 'fr'], defaultLocale: 'en' },
});
