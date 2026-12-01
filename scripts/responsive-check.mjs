// Checks the homepage across real device sizes: phones, tablets, laptops, desktops and large monitors.
// For each viewport it reports horizontal overflow, elements poking past the screen edge, and where the
// hero CTAs land relative to the fold, then saves a full-page screenshot to screenshots/responsive/.
// Usage: node scripts/responsive-check.mjs [baseUrl]   (default http://localhost:4321)
import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';

const base = process.argv[2] ?? 'http://localhost:4321';
const pagePath = process.env.QA_PATH ?? '/'; // page to test, e.g. QA_PATH=/contact
const out = 'screenshots/responsive';
await mkdir(out, { recursive: true });

const viewports = [
  // Phones (portrait)
  { name: 'phone-320-se1', width: 320, height: 568, mobile: true },
  { name: 'phone-360-android', width: 360, height: 800, mobile: true },
  { name: 'phone-375-iphone-se', width: 375, height: 667, mobile: true },
  { name: 'phone-390-iphone', width: 390, height: 844, mobile: true },
  { name: 'phone-430-iphone-max', width: 430, height: 932, mobile: true },
  // Phones (landscape)
  { name: 'phone-land-667', width: 667, height: 375, mobile: true },
  { name: 'phone-land-844', width: 844, height: 390, mobile: true },
  // Tablets
  { name: 'tablet-600-small', width: 600, height: 960, mobile: true },
  { name: 'tablet-768-ipad-mini', width: 768, height: 1024, mobile: true },
  { name: 'tablet-820-ipad-air', width: 820, height: 1180, mobile: true },
  { name: 'tablet-1024-ipad-pro', width: 1024, height: 1366, mobile: true },
  { name: 'tablet-land-1024', width: 1024, height: 768, mobile: true },
  { name: 'tablet-land-1180', width: 1180, height: 820, mobile: true },
  // Laptops
  { name: 'laptop-1280x720', width: 1280, height: 720 },
  { name: 'laptop-1366x768', width: 1366, height: 768 },
  { name: 'laptop-1440x900', width: 1440, height: 900 },
  { name: 'laptop-1536x864', width: 1536, height: 864 },
  // Desktops and large monitors
  { name: 'desktop-1920x1080', width: 1920, height: 1080 },
  { name: 'desktop-2560x1440', width: 2560, height: 1440 },
];

const only = process.argv[3]; // optional name filter
const browser = await chromium.launch();
let problems = 0;

for (const v of viewports.filter((v) => !only || v.name.includes(only))) {
  const page = await browser.newPage({
    viewport: { width: v.width, height: v.height },
    deviceScaleFactor: 1,
    isMobile: !!v.mobile,
    hasTouch: !!v.mobile,
  });
  await page.goto(base + pagePath, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);

  // Above-the-fold measurements before scrolling.
  const fold = await page.evaluate(() => {
    const r = (s) => document.querySelector(s)?.getBoundingClientRect();
    return {
      ctaBottom: Math.round(r('.hero__ctas')?.bottom ?? 0),
      titleBottom: Math.round(r('.hero__title')?.bottom ?? 0),
      photoHeight: Math.round(r('.hero__photo')?.height ?? 0),
    };
  });

  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 400) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 40)); }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(1300);

  const report = await page.evaluate(() => {
    const vw = document.documentElement.clientWidth;
    const overflow = document.documentElement.scrollWidth - vw;
    // Visible content elements whose box runs past either screen edge (decorative layers excluded).
    const offenders = [];
    for (const el of document.querySelectorAll('main *, header *')) {
      if (el.closest('[aria-hidden="true"]') || el.closest('.hero__atmos')) continue;
      const cs = getComputedStyle(el);
      if (cs.display === 'none' || cs.visibility === 'hidden' || cs.position === 'fixed') continue;
      const b = el.getBoundingClientRect();
      if (!b.width || !b.height) continue;
      // Content cropped by an ancestor (e.g. an image zoomed inside its frame) doesn't reach the screen edge.
      // (Any cropping or sideways-scrolling ancestor that itself sits inside the screen counts.)
      const contained = (() => { for (let a = el.parentElement; a; a = a.parentElement) {
        if (getComputedStyle(a).overflowX === 'visible') continue;
        const r = a.getBoundingClientRect(); if (r.left >= -1 && r.right <= vw + 1) return true; } return false; })();
      if (contained) continue;
      if (b.right > vw + 1 || b.left < -1) {
        offenders.push(`${el.tagName.toLowerCase()}.${[...el.classList].join('.')} [${Math.round(b.left)}..${Math.round(b.right)}]`);
      }
    }
    // Text that is cut off inside its own box.
    const clipped = [];
    for (const el of document.querySelectorAll('main h1, main h2, main h3, main p, main li, main a, main span')) {
      if (el.closest('[aria-hidden="true"]') || el.closest('.visually-hidden')) continue;
      if (el.scrollWidth > el.clientWidth + 1 && getComputedStyle(el).overflow !== 'visible') clipped.push(el.textContent.trim().slice(0, 40));
    }
    // Text smaller than DESIGN.md allows (13px minimum).
    const tiny = [];
    for (const el of document.querySelectorAll('main *')) {
      if (el.children.length || !el.textContent.trim()) continue;
      const fs = parseFloat(getComputedStyle(el).fontSize);
      if (fs < 13) tiny.push(`${el.textContent.trim().slice(0, 30)} (${fs}px)`);
    }
    return { vw, overflow, offenders: offenders.slice(0, 8), clipped: clipped.slice(0, 5), tiny: tiny.slice(0, 5), height: document.documentElement.scrollHeight };
  });

  const issues = [];
  if (report.overflow > 0) issues.push(`horizontal overflow ${report.overflow}px`);
  if (report.offenders.length) issues.push(`past edge: ${report.offenders.join(', ')}`);
  if (report.clipped.length) issues.push(`clipped: ${report.clipped.join(' | ')}`);
  if (report.tiny.length) issues.push(`text < 13px: ${report.tiny.join(' | ')}`);
  problems += issues.length;

  const foldNote = fold.ctaBottom <= v.height ? 'CTAs above fold' : `CTAs ${fold.ctaBottom - v.height}px below fold`;
  console.log(`${issues.length ? 'FAIL' : 'PASS'}  ${v.name.padEnd(22)} ${String(v.width).padStart(4)}×${String(v.height).padEnd(5)} page ${report.height}px, photo ${fold.photoHeight}px, ${foldNote}`);
  for (const i of issues) console.log('      - ' + i);

  await page.screenshot({ path: `${out}/${v.name}.png`, fullPage: true });
  await page.close();
}

await browser.close();
console.log(problems ? `\n${problems} issue(s) found` : '\nNo layout issues found');
process.exitCode = problems ? 1 : 0;
