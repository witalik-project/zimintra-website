import { defineConfig } from 'astro/config';

const target = process.env.SITE_TARGET ?? 'local';
if (!['local', 'github', 'hostinger'].includes(target)) throw new Error(`Unknown SITE_TARGET: ${target}`);

const site = process.env.SITE_URL ?? (target === 'hostinger' ? 'https://www.zimintra.lt' : 'http://localhost:4321');
const base = process.env.BASE_PATH ?? '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'ignore',
  build: { format: 'preserve' },
  vite: { define: { __TARGET__: JSON.stringify(target) } },
});
