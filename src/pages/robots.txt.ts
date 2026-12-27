import type { APIRoute } from 'astro';
import { TARGET, href } from '../lib/site';

export const GET: APIRoute = ({ site }) => {
  const body = TARGET === 'hostinger'
    ? `User-agent: *\nAllow: /\n\nSitemap: ${new URL(href('/sitemap.xml'), site).href}\n`
    : 'User-agent: *\nDisallow: /\n';
  return new Response(body, { headers: { 'Content-Type': 'text/plain' } });
};
