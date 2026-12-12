import { getImage } from 'astro:assets';
import type { Lang } from '../../i18n';
import { chapters } from './data';

// Real captures from the app's screenshot test. A missing one simply leaves its section without an image.
const files = import.meta.glob<{ default: ImageMetadata }>('../../assets/screenshots/*.png', { eager: true });
const byName = Object.fromEntries(
  Object.entries(files).map(([path, mod]) => [path.split('/').pop()!.replace('.png', ''), mod.default]),
);
const shotName = (lang: Lang, key: string) => (lang === 'fr' && byName[`${key}-fr`] ? `${key}-fr` : byName[key] ? key : undefined);
export const shot = (lang: Lang, key: string) => byName[shotName(lang, key) ?? ''];

// Texture URLs for the 3D phone, one optimized WebP per shot actually present.
export async function textures(lang: Lang): Promise<Record<string, string>> {
  const keys = [...new Set(['reader', ...chapters.flat().map((s) => s.shot)])].filter((k) => shot(lang, k));
  return Object.fromEntries(
    await Promise.all(keys.map(async (k) => [k, (await getImage({ src: shot(lang, k)!, width: 1080, format: 'webp' })).src])),
  );
}
