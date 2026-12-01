// Takes the hero screenshots used to check the build against reference/SAS-founders-hero.png.
// Usage: node scripts/screenshots.mjs [baseUrl]   (default http://localhost:4321)
import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';

const base = process.argv[2] ?? 'http://localhost:4321';
const out = 'screenshots';
await mkdir(out, { recursive: true });

const browser = await chromium.launch();
const shots = [
  { name: 'home-1440', width: 1440, height: 1100, dpr: 2, fullPage: false },
  // Full-page shots at 1x: the page is now taller than a browser can capture at 2x (16,384px limit).
  { name: 'home-1440-full', width: 1440, height: 1100, dpr: 1, fullPage: true },
  { name: 'home-768', width: 768, height: 1024, dpr: 1, fullPage: true },
  { name: 'home-375', width: 375, height: 812, dpr: 1, fullPage: true },
];

for (const s of shots) {
  const page = await browser.newPage({ viewport: { width: s.width, height: s.height }, deviceScaleFactor: s.dpr });
  await page.goto(base + '/', { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  // Scroll through once so below-the-fold sections run their entrance, then return to the top.
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 300) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(1600); // let entrances finish
  await page.screenshot({ path: `${out}/${s.name}.png`, fullPage: s.fullPage });
  console.log('saved', `${out}/${s.name}.png`);
  await page.close();
}
await browser.close();
