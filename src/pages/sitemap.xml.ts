import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

// Landing and demo in both languages, then every legal doc (English only), so a new doc needs no change here.
export const GET: APIRoute = async ({ site }) => {
  const url = (path: string) => new URL(path, site).href;
  // Each language version, plus x-default (English) for every other language.
  const links = (v: Record<string, string>) =>
    Object.entries({ ...v, 'x-default': v.en })
      .map(([lang, href]) => `<xhtml:link rel="alternate" hreflang="${lang}" href="${href}"/>`)
      .join('');
  const landing = { en: url('/'), fr: url('/fr/') };
  const alternates = links(landing);

  const demo = { en: url('/demo/'), fr: url('/fr/demo/') };
  const demoAlternates = links(demo);

  const legal = (await getCollection('legal')).map((doc) => `<url><loc>${url(`/${doc.id}/`)}</loc></url>`);
  const urls = [
    ...Object.values(landing).map((href) => `<url><loc>${href}</loc>${alternates}</url>`),
    ...Object.values(demo).map((href) => `<url><loc>${href}</loc>${demoAlternates}</url>`),
    ...legal,
  ];

  const xml =
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' +
    urls.join('\n') +
    '\n</urlset>\n';

  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
};
