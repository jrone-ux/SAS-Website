// Viewport screenshots at several scroll positions (to check scroll-linked motion). Against the preview on :4321.
// Usage: node scripts/scroll-shots.mjs /page <outDir> <width> <height> <y1,y2,...>   (Git Bash: MSYS_NO_PATHCONV=1)
import { chromium } from 'playwright';
const [path, out, w, h, ys] = process.argv.slice(2);
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: +w, height: +h } });
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
await page.goto('http://127.0.0.1:4321' + path, { waitUntil: 'networkidle' });
for (const y of ys.split(',').map(Number)) {
  await page.evaluate((y) => scrollTo(0, y), y);
  await page.waitForTimeout(2600);
  await page.screenshot({ path: `${out}/${w}-y${y}.png` });
}
console.log(errors.join('\n') || 'no console errors');
await browser.close();
