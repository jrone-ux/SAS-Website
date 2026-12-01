// Edge cases: repeated scrolling (no flicker/restarts), failed images, a failed page script, and the
// interactive pieces (testimonial player, FAQ, count-up).
// Usage: node scripts/resilience-check.mjs [baseUrl]   (default http://localhost:4321)
import { chromium } from 'playwright';

const base = process.argv[2] ?? 'http://localhost:4321';
const browser = await chromium.launch();
let failures = 0;
const check = (ok, msg) => { if (!ok) failures++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${msg}`); };
const settleScroll = (p) => p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 50)); } });

// 1. Scroll the whole page down and up three times: nothing may hide again or restart.
{
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = []; page.on('pageerror', (e) => errors.push(e.message)); page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  await page.goto(base + '/', { waitUntil: 'networkidle' });
  await settleScroll(page); await page.waitForTimeout(1800);
  const before = await page.evaluate(() => ({ shown: document.querySelectorAll('.reveal.is-visible').length, counts: [...document.querySelectorAll('[data-count]')].map((e) => e.textContent) }));
  // Watch for any reveal losing its class while scrolling back and forth.
  await page.evaluate(() => {
    window.__flicker = 0;
    new MutationObserver((ms) => ms.forEach((m) => { if (m.target.classList.contains('reveal') && !m.target.classList.contains('is-visible')) window.__flicker++; }))
      .observe(document.body, { subtree: true, attributes: true, attributeFilter: ['class'] });
  });
  for (let i = 0; i < 3; i++) {
    await page.evaluate(async () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      for (let y = 0; y <= max; y += 140) { scrollTo(0, y); await new Promise((r) => requestAnimationFrame(r)); }
      for (let y = max; y >= 0; y -= 140) { scrollTo(0, y); await new Promise((r) => requestAnimationFrame(r)); }
    });
  }
  const after = await page.evaluate(() => ({ shown: document.querySelectorAll('.reveal.is-visible').length, total: document.querySelectorAll('.reveal').length, counts: [...document.querySelectorAll('[data-count]')].map((e) => e.textContent), flicker: window.__flicker }));
  check(after.shown === after.total && after.shown === before.shown, `after 3 full scrolls down and up, all ${after.total} reveals still shown`);
  check(after.flicker === 0, 'no reveal hid again or restarted while scrolling back and forth');
  check(JSON.stringify(after.counts) === JSON.stringify(['Top 1%', '96%', '200+', '7–10 days']), `proof numbers settled and did not recount: ${after.counts.join(', ')}`);
  check(errors.length === 0, `no script errors during repeated scrolling${errors.length ? ': ' + errors.join(' | ') : ''}`);

  // Interactions: FAQ opens; testimonial player opens, plays a youtube-nocookie embed, closes and stops.
  await page.evaluate(() => document.querySelectorAll('.faq__q')[1].click()); await page.waitForTimeout(500);
  check(await page.evaluate(() => document.querySelectorAll('.faq__item')[1].open), 'FAQ question opens on click');
  await page.evaluate(() => document.querySelector('.results__card').scrollIntoView({ block: 'center' })); await page.waitForTimeout(400);
  await page.evaluate(() => document.querySelector('.results__card').click()); await page.waitForTimeout(800);
  const player = await page.evaluate(() => ({ open: document.querySelector('.player').open, src: document.querySelector('.player iframe')?.src ?? '' }));
  check(player.open && player.src.startsWith('https://www.youtube-nocookie.com/embed/95f1nkghIlQ?autoplay=1'), 'testimonial opens in the on-page player with autoplay');
  await page.keyboard.press('Escape'); await page.waitForTimeout(700);
  check(await page.evaluate(() => !document.querySelector('.player').open && !document.querySelector('.player iframe')), 'player closes and the video is removed (playback stops)');
  await page.close();
}

// 2. Images that fail to load: no script errors, frames keep their size, alt text stands in, no overflow.
{
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = []; page.on('pageerror', (e) => errors.push(e.message));
  await page.route(/team-laptop-portrait|95f1nkghIlQ/, (r) => r.abort());
  await page.goto(base + '/', { waitUntil: 'networkidle' });
  await settleScroll(page); await page.waitForTimeout(1500);
  const r = await page.evaluate(() => {
    const portrait = document.querySelector('.problem__img');
    const thumb = document.querySelector('.results__img');
    return {
      portraitFailed: portrait.classList.contains('is-failed'), thumbFailed: thumb.classList.contains('is-failed'),
      frameH: Math.round(document.querySelector('.problem__photo').getBoundingClientRect().height),
      thumbFrameH: Math.round(document.querySelector('.results__thumb').getBoundingClientRect().height),
      overflow: document.documentElement.scrollWidth - innerWidth,
    };
  });
  check(r.portraitFailed && r.thumbFailed, 'failed images are detected and shown in their failed state (alt text)');
  check(r.frameH > 400 && r.thumbFrameH > 100, `image frames keep their size when an image fails (${r.frameH}px, ${r.thumbFrameH}px)`);
  check(r.overflow <= 0 && errors.length === 0, 'no overflow or script errors when images fail');
  await page.close();
}

// 3. The page script fails to load: content must not stay hidden.
{
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.route(base + '/', async (route) => {
    const res = await route.fetch();
    const html = (await res.text()).replace(/<script type="module">[\s\S]*?<\/script>/g, '');
    await route.fulfill({ response: res, body: html });
  });
  await page.goto(base + '/', { waitUntil: 'load' });
  await page.waitForTimeout(2200);
  const r = await page.evaluate(() => ({
    js: document.documentElement.classList.contains('js'),
    hidden: [...document.querySelectorAll('.reveal')].filter((e) => getComputedStyle(e).opacity !== '1').length,
    hiddenImgs: [...document.querySelectorAll('img')].filter((i) => getComputedStyle(i).opacity === '0').length,
  }));
  check(!r.js && r.hidden === 0 && r.hiddenImgs === 0, `with the page script missing, all content shows (${r.hidden} hidden blocks, ${r.hiddenImgs} hidden images)`);
  await page.close();
}

await browser.close();
console.log(failures ? `\n${failures} check(s) failed` : '\nAll resilience checks passed');
process.exitCode = failures ? 1 : 0;
