// @ts-check
import { defineConfig } from 'astro/config';
import UnoCSS from '@unocss/astro';

// https://astro.build/config
export default defineConfig({
  integrations: [UnoCSS()],
  i18n: { locales: ['en', 'fr'], defaultLocale: 'en' },
});
