// Full-page screenshots of one page at 1440, 768 and 375 wide, against the preview on :4321.
// Usage: node scripts/page-shots.mjs /roles <outDir>   (Git Bash: prefix MSYS_NO_PATHCONV=1)
import { chromium } from 'playwright';
const [path, out] = process.argv.slice(2);
const browser = await chromium.launch();
const logs = [];
for (const [w, h, name] of [[1440, 900, 'desktop'], [768, 1024, 'tablet'], [375, 812, 'phone']]) {
  const page = await browser.newPage({ viewport: { width: w, height: h } });
  page.on('console', (m) => m.type() === 'error' && logs.push(`${name}: ${m.text().slice(0, 160)}`));
  page.on('pageerror', (e) => logs.push(`${name} pageerror: ${e.message}`));
  await page.goto('http://127.0.0.1:4321' + path, { waitUntil: 'networkidle' });
  await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 300) { scrollTo(0, y); await new Promise(r => setTimeout(r, 90)); } scrollTo(0, document.body.scrollHeight); await new Promise(r => setTimeout(r, 600)); });
  await page.waitForTimeout(1200);
  console.log(name, 'overflow', await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), 'height', await page.evaluate(() => document.body.scrollHeight));
  await page.screenshot({ path: `${out}/${path.replace(/\W+/g, '_')}-${name}.png`, fullPage: true });
  await page.close();
}
console.log(logs.join('\n') || 'no console errors');
await browser.close();
