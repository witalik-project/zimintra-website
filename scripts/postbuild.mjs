import { readFileSync, mkdirSync, writeFileSync, copyFileSync } from 'node:fs';

if ((process.env.SITE_TARGET ?? 'local') !== 'hostinger') process.exit(0);
const site = JSON.parse(readFileSync('src/data/site.json', 'utf8'));
mkdirSync('dist/api', { recursive: true });
copyFileSync('api/request.php', 'dist/api/request.php');
const q = (s) => `'${String(s).replace(/['\\]/g, '\\$&')}'`;
writeFileSync('dist/api/config.php', `<?php\nreturn ['inbox' => ${q(site.requestInbox)}, 'from' => ${q('Zimintra svetainė <noreply@' + new URL(process.env.SITE_URL ?? 'https://zimintra.lt').hostname.replace(/^www\./, '') + '>')}];\n`);
writeFileSync('dist/api/.htaccess', 'Options -Indexes\n');
