import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';

// Synced from the app repo on each release; never edit these files here.
const legal = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/legal' }),
});

export const collections = { legal };
