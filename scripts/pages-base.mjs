// Prepares dist/ for the temporary GitHub Pages preview, which lives under a sub-path
// (https://jrone-ux.github.io/SAS-Website/) instead of the domain root.
// - Prefixes every root-relative URL in the HTML and CSS with the base path.
// - Adds <meta name="robots" content="noindex"> so search engines ignore the preview copy.
// Usage: node scripts/pages-base.mjs /SAS-Website
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join, extname } from 'node:path';

const base = (process.argv[2] || '').replace(/\/$/, '');
if (!base.startsWith('/')) throw new Error('Pass the base path, e.g. /SAS-Website');

async function* walk(dir) {
  for (const d of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, d.name);
    if (d.isDirectory()) yield* walk(p);
    else yield p;
  }
}

const rootUrl = /(?<=(?:href|src|poster|action|data-src|data-still|content)=["'])\/(?!\/)/g;
const srcset = /(srcset=["'])([^"']*)/g;
const cssUrl = /url\((["']?)\/(?!\/)/g;

let files = 0;
for await (const file of walk('dist')) {
  const ext = extname(file);
  if (ext !== '.html' && ext !== '.css') continue;
  let s = await readFile(file, 'utf8');
  s = s.replace(cssUrl, `url($1${base}/`);
  if (ext === '.html') {
    s = s.replace(rootUrl, `${base}/`);
    s = s.replace(srcset, (_, a, list) => a + list.replace(/(^|,\s*)\/(?!\/)/g, `$1${base}/`));
    s = s.replace('<head>', '<head><meta name="robots" content="noindex, nofollow">');
  }
  await writeFile(file, s);
  files++;
}
console.log(`Rewrote ${files} files for base ${base}`);
