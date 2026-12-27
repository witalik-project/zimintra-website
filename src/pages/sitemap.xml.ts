import type { APIRoute } from 'astro';
import { allPages } from '../lib/pages';
import { href } from '../lib/site';

export const GET: APIRoute = ({ site }) => {
  const abs = (p: string) => new URL(href(p), site).href;
  const urls = allPages().flatMap((p) =>
    (['lt', 'en'] as const).map((l) => `<url><loc>${abs(p[l])}</loc><xhtml:link rel="alternate" hreflang="lt" href="${abs(p.lt)}"/><xhtml:link rel="alternate" hreflang="en" href="${abs(p.en)}"/><xhtml:link rel="alternate" hreflang="x-default" href="${abs(p.lt)}"/></url>`),
  );
  const xml = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls.join('')}</urlset>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
};
