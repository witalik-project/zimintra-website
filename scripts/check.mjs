import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';

const dist = 'dist';
const base = (process.env.BASE_PATH ?? '/').replace(/\/$/, '');
const target = process.env.SITE_TARGET ?? 'local';
const errors = [];
const fail = (page, msg) => errors.push(`${page}: ${msg}`);

const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
const files = walk(dist);
const pages = files.filter((f) => f.endsWith('.html') && !f.includes('/admin/'));

const titles = new Map(), descs = new Map(), canon = new Map(), alts = new Map();
const text = (html, re) => [...html.matchAll(re)].map((m) => m[1]);

for (const f of pages) {
  const html = readFileSync(f, 'utf8');
  const name = f.replace(dist + '/', '');
  const title = text(html, /<title>([^<]*)<\/title>/g);
  const desc = text(html, /<meta name="description" content="([^"]*)"/g);
  const h1 = text(html, /<h1[ >]/g);
  const can = text(html, /<link rel="canonical" href="([^"]*)"/g);
  if (title.length !== 1 || !title[0]) fail(name, 'missing title');
  if (desc.length !== 1 || !desc[0]) fail(name, 'missing description');
  if (h1.length !== 1) fail(name, `expected one h1, found ${h1.length}`);
  if (can.length !== 1) fail(name, 'missing canonical');
  if (name !== '404.html') {
    if (titles.has(title[0])) fail(name, `duplicate title with ${titles.get(title[0])}`); titles.set(title[0], name);
    if (descs.has(desc[0])) fail(name, `duplicate description with ${descs.get(desc[0])}`); descs.set(desc[0], name);
    canon.set(can[0], name);
    alts.set(can[0], Object.fromEntries(text(html, /<link rel="alternate" hreflang="([^"]*)" href="([^"]*)"/g).length ? [...html.matchAll(/<link rel="alternate" hreflang="([^"]*)" href="([^"]*)"/g)].map((m) => [m[1], m[2]]) : []));
  }
  if (target === 'hostinger') {
    if (name !== '404.html' && /noindex/.test(html)) fail(name, 'noindex in production build');
    if (/unconf-tag/.test(html)) fail(name, 'unconfirmed placeholder in production build');
  }
  for (const m of html.matchAll(/(?:href|src)="([^"#?]+)[^"]*"/g)) {
    const u = m[1];
    if (/^(https?:|mailto:|tel:|data:)/.test(u) || !u.startsWith('/')) continue;
    if (base && !u.startsWith(base + '/') && u !== base) { fail(name, `link ignores base path: ${u}`); continue; }
    const p = u.slice(base.length) || '/';
    const cands = p.endsWith('/') ? [join(dist, p, 'index.html')] : [join(dist, p), join(dist, p + '.html'), join(dist, p, 'index.html')];
    if (!cands.some((c) => existsSync(c) && statSync(c).isFile())) fail(name, `broken internal link: ${u}`);
  }
}
for (const [url, a] of alts) {
  for (const [lang, to] of Object.entries(a)) {
    if (lang === 'x-default') continue;
    const back = alts.get(to);
    if (!back) { fail(canon.get(url), `hreflang ${lang} target not a built page: ${to}`); continue; }
    const own = Object.entries(back).find(([, h]) => h === url);
    if (!own) fail(canon.get(url), `one-sided hreflang (no return link from ${to})`);
  }
}
if (target === 'hostinger') for (const f of files.filter((x) => /\.(js|html)$/.test(x))) if (readFileSync(f, 'utf8').includes('MOCK_SEND_MARKER')) fail(f, 'mock form sender found in production build');
if (target !== 'hostinger') for (const f of pages) if (!/noindex/.test(readFileSync(f, 'utf8'))) fail(f, 'test build page without noindex');

if (errors.length) { console.error(`\n${errors.length} check(s) failed:\n- ` + errors.join('\n- ')); process.exit(1); }
console.log(`Checks passed on ${pages.length} pages.`);
