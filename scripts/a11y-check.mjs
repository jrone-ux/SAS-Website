// Keyboard, mobile menu, no-JS and reduced-motion checks for the header and hero.
// Usage: node scripts/a11y-check.mjs [baseUrl]
import { chromium } from 'playwright';

const base = process.argv[2] ?? 'http://localhost:4321';
const browser = await chromium.launch();
let failures = 0;
const check = (ok, msg) => { console.log(`${ok ? 'PASS' : 'FAIL'}  ${msg}`); if (!ok) failures++; };

const focusInfo = (page) => page.evaluate(() => {
  const el = document.activeElement;
  const cs = getComputedStyle(el);
  return { text: (el.textContent || el.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' '),
           outline: `${cs.outlineStyle} ${cs.outlineWidth}`, visible: el.matches(':focus-visible') };
});

/* ---------- Desktop keyboard ---------- */
{
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  await page.goto(base + '/');
  const order = [];
  for (let i = 0; i < 9; i++) {
    await page.keyboard.press('Tab');
    const f = await focusInfo(page);
    order.push(f.text);
    check(f.visible && f.outline.startsWith('solid'), `focus ring visible on "${f.text}" (${f.outline})`);
  }
  console.log('      tab order:', order.join(' → '));
  check(order[0] === 'Skip to content', 'skip link is the first tab stop');

  for (const label of ['Roles', 'Why SAS', 'About']) {
    const trigger = page.locator('.nav-trigger', { hasText: label });
    await trigger.focus();
    await page.keyboard.press('Enter');
    check(await trigger.getAttribute('aria-expanded') === 'true', `${label}: Enter opens dropdown`);
    const panel = page.locator(`#${await trigger.getAttribute('aria-controls')}`);
    check(await panel.isVisible(), `${label}: panel visible`);
    await page.keyboard.press('Tab');
    const f = await focusInfo(page);
    check(f.visible, `${label}: Tab moves into the panel ("${f.text}")`);
    await page.keyboard.press('Escape');
    check(await trigger.getAttribute('aria-expanded') === 'false', `${label}: Escape closes`);
    check(await trigger.evaluate((el) => el === document.activeElement), `${label}: focus returns to trigger`);
    await page.keyboard.press('ArrowDown');
    check(await trigger.getAttribute('aria-expanded') === 'true', `${label}: ArrowDown opens`);
    await page.mouse.click(5, 900);
    check(await trigger.getAttribute('aria-expanded') === 'false', `${label}: outside click closes`);
  }
  await page.close();
}

/* ---------- Mobile menu, keyboard only ---------- */
{
  const page = await browser.newPage({ viewport: { width: 375, height: 812 } });
  await page.goto(base + '/');
  const btn = page.locator('.menu-btn');
  check(await page.locator('.nav-actions .btn-primary').isVisible(), 'mobile: "Book a call" visible in the bar');
  await btn.focus();
  await page.keyboard.press('Enter');
  check(await btn.getAttribute('aria-expanded') === 'true', 'mobile: Enter opens menu');
  check(await page.locator('#mobile-menu').isVisible(), 'mobile: sheet visible');
  const f = await focusInfo(page);
  check(f.text === 'Sales & Business Development', `mobile: focus moves to first link ("${f.text}")`);
  await page.screenshot({ path: 'screenshots/home-375-menu-open.png' });
  await page.keyboard.press('Escape');
  check(await btn.getAttribute('aria-expanded') === 'false', 'mobile: Escape closes');
  check(await btn.evaluate((el) => el === document.activeElement), 'mobile: focus returns to menu button');
  check(await btn.getAttribute('aria-label') === 'Open menu', 'mobile: label resets to "Open menu"');
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth);
  check(!overflow, 'mobile: no horizontal overflow at 375px');
  await page.close();
}

/* ---------- Reduced motion ---------- */
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 1000 }, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  await page.goto(base + '/');
  const running = await page.evaluate(() => document.getAnimations().length);
  check(running === 0, `reduced motion: ${running} running animations`);
  const hidden = await page.evaluate(() =>
    [...document.querySelectorAll('.hero h1, .hero p, .hero .btn-primary, .hero .btn-ghost, .hero img')]
      .filter((el) => parseFloat(getComputedStyle(el).opacity) < 1 || getComputedStyle(el).visibility === 'hidden').length);
  check(hidden === 0, 'reduced motion: all hero content fully visible');
  await ctx.close();
}

/* ---------- JavaScript disabled ---------- */
{
  const ctx = await browser.newContext({ viewport: { width: 375, height: 812 }, javaScriptEnabled: false });
  const page = await ctx.newPage();
  await page.goto(base + '/');
  check(await page.locator('#mobile-menu').isVisible(), 'no JS (375): nav links shown inline');
  check(await page.locator('.hero h1').isVisible(), 'no JS: hero visible');
  await ctx.close();
}

await browser.close();
console.log(failures ? `\n${failures} check(s) failed` : '\nAll checks passed');
process.exit(failures ? 1 : 0);
