// Full-page QA for the homepage: errors, failed requests, markup checks, image health, layout shift,
// LCP, reveal coverage and latency, fonts, internal links, and scroll smoothness under CPU throttling.
// Usage: node scripts/qa-check.mjs [baseUrl]   (default http://localhost:4321)
// Exit code 1 if any hard check fails. Scroll smoothness is reported, not failed (it depends on the machine).
import { chromium } from 'playwright';

const base = process.argv[2] ?? 'http://localhost:4321';
const pagePath = process.env.QA_PATH ?? '/'; // page to test, e.g. QA_PATH=/contact
const browser = await chromium.launch();
let failures = 0;
const fail = (msg) => { failures++; console.log('  FAIL ' + msg); };
const pass = (msg) => console.log('  PASS ' + msg);
const info = (msg) => console.log('  ---- ' + msg);

const profiles = [
  { name: 'desktop 1440×900', viewport: { width: 1440, height: 900 }, dpr: 1, mobile: false },
  { name: 'phone 390×844 (3×)', viewport: { width: 390, height: 844 }, dpr: 3, mobile: true },
];

for (const prof of profiles) {
  console.log(`\n=== ${prof.name} ===`);
  const ctx = await browser.newContext({ viewport: prof.viewport, deviceScaleFactor: prof.dpr, isMobile: prof.mobile, hasTouch: prof.mobile });
  const page = await ctx.newPage();
  const consoleErrors = [];
  const failedRequests = [];
  page.on('console', (m) => { if (m.type() === 'error') consoleErrors.push(m.text()); });
  page.on('pageerror', (e) => consoleErrors.push('pageerror: ' + e.message));
  page.on('requestfailed', (r) => {
    const err = r.failure()?.errorText ?? '';
    // Media range requests are routinely aborted by the browser itself; not a real failure.
    if (r.resourceType() === 'media' && err.includes('ABORTED')) return;
    failedRequests.push(`${r.url()} (${err})`);
  });
  page.on('response', (r) => { if (r.status() >= 400) failedRequests.push(`${r.url()} → ${r.status()}`); });

  // Collect layout shifts and LCP from the very start.
  await page.addInitScript(() => {
    window.__cls = 0; window.__shifts = []; window.__lcp = null;
    new PerformanceObserver((list) => {
      for (const e of list.getEntries()) {
        if (e.hadRecentInput) continue;
        window.__cls += e.value;
        if (e.value > 0.001) window.__shifts.push({ v: +e.value.toFixed(4), t: Math.round(e.startTime), nodes: (e.sources || []).map((s) => s.node?.className || s.node?.nodeName).slice(0, 3) });
      }
    }).observe({ type: 'layout-shift', buffered: true });
    new PerformanceObserver((list) => {
      const e = list.getEntries().at(-1);
      window.__lcp = { t: Math.round(e.startTime), el: e.element ? (e.element.tagName + '.' + e.element.className).slice(0, 60) : e.url };
    }).observe({ type: 'largest-contentful-paint', buffered: true });
  });

  const t0 = Date.now();
  await page.goto(base + pagePath, { waitUntil: 'load' });
  const loadMs = Date.now() - t0;
  await page.waitForLoadState('networkidle');
  info(`load event after ${loadMs} ms (local server)`);

  // ---- Reveal latency: bring an unrevealed element just inside the bottom edge and check it starts at once.
  const latency = await page.evaluate(async () => {
    const frames = (n) => new Promise((r) => { let i = 0; const f = () => (++i >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); });
    const targets = [...document.querySelectorAll('.reveal')].filter((el) => !el.classList.contains('is-visible')).slice(0, 12);
    const late = [];
    for (const el of targets) {
      const r = el.getBoundingClientRect();
      window.scrollBy(0, r.top - innerHeight + 60); // 60px of the element now on screen
      await frames(3);
      if (!el.classList.contains('is-visible')) late.push((el.className || el.tagName).toString().slice(0, 40) + ` (h=${Math.round(r.height)})`);
    }
    window.scrollTo(0, 0);
    return { tested: targets.length, late };
  });
  if (latency.late.length) fail(`reveal not started when 60px on screen: ${latency.late.join(' | ')}`);
  else pass(`reveals start immediately on entering the screen (${latency.tested} sampled)`);

  // ---- Scroll smoothness: 4× CPU slowdown, scroll the whole page down and back up, one step per frame.
  // Measured once the page has settled (images decoded, embeds loaded): measuring straight after load reads
  // the one-off decode work as scroll jank and swings by 2× between runs.
  await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 400) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); } scrollTo(0, 0); });
  await page.waitForTimeout(3000);
  const cdp = await ctx.newCDPSession(page);
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  const smooth = await page.evaluate(async () => {
    const longTasks = [];
    const po = new PerformanceObserver((l) => l.getEntries().forEach((e) => longTasks.push(Math.round(e.duration))));
    try { po.observe({ type: 'longtask', buffered: false }); } catch {}
    const deltas = [];
    const max = document.documentElement.scrollHeight - innerHeight;
    const step = Math.max(24, Math.round(innerHeight / 18));
    await new Promise((resolve) => {
      let last = performance.now(); let dir = 1;
      const tick = (now) => {
        deltas.push(now - last); last = now;
        window.scrollBy(0, step * dir);
        if (dir === 1 && scrollY >= max - 2) dir = -1;
        else if (dir === -1 && scrollY <= 0) return resolve();
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    po.disconnect();
    deltas.shift();
    const sorted = [...deltas].sort((a, b) => a - b);
    const p = (q) => Math.round(sorted[Math.floor(q * (sorted.length - 1))]);
    return {
      frames: deltas.length,
      avgFps: Math.round(1000 / (deltas.reduce((a, b) => a + b, 0) / deltas.length)),
      p50: p(0.5), p95: p(0.95), worst: Math.round(sorted.at(-1)),
      over50: deltas.filter((d) => d > 50).length,
      longTasks: longTasks.length, longestTask: longTasks.length ? Math.max(...longTasks) : 0,
    };
  });
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 });
  info(`scroll at 4× CPU slowdown: ~${smooth.avgFps} fps avg, frame p50 ${smooth.p50} ms, p95 ${smooth.p95} ms, worst ${smooth.worst} ms, ${smooth.over50}/${smooth.frames} frames over 50 ms, ${smooth.longTasks} long tasks (longest ${smooth.longestTask} ms)`);

  // Let lazy images, fades and counters settle after the full scroll.
  await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); } });
  await page.waitForTimeout(1800);

  const audit = await page.evaluate(() => {
    const ids = {}; document.querySelectorAll('[id]').forEach((e) => { ids[e.id] = (ids[e.id] || 0) + 1; });
    const dupIds = Object.entries(ids).filter(([, n]) => n > 1).map(([k]) => k);
    const noAlt = [...document.querySelectorAll('img:not([alt])')].map((i) => i.src.slice(-40));
    const broken = [...document.querySelectorAll('img')].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.currentSrc.slice(-60) || i.src.slice(-60));
    // Images inside display:none (e.g. a desktop-only or phone-only copy of a visual) never load lazily, by design.
    const unloaded = [...document.querySelectorAll('img')].filter((i) => !i.complete && i.getClientRects().length > 0).map((i) => i.src.slice(-50));
    const oversized = [...document.querySelectorAll('img')].filter((i) => i.complete && i.naturalWidth && i.getBoundingClientRect().width > 0)
      .map((i) => ({ src: decodeURIComponent(i.currentSrc).split('/').pop().slice(0, 50), natural: i.naturalWidth, need: Math.round(i.getBoundingClientRect().width * devicePixelRatio) }))
      .filter((x) => x.natural > x.need * 1.8 && x.natural - x.need > 300);
    const headings = [...document.querySelectorAll('h1,h2,h3,h4')].map((h) => +h.tagName[1]);
    const skips = []; headings.forEach((l, i) => { if (i && l > headings[i - 1] + 1) skips.push(`h${headings[i - 1]}→h${l}`); });
    const namelessLinks = [...document.querySelectorAll('a, button')].filter((a) => !(a.getAttribute('aria-label') || a.textContent.trim() || a.querySelector('img[alt]:not([alt=""])'))).map((a) => a.outerHTML.slice(0, 60));
    const hiddenReveals = [...document.querySelectorAll('.reveal')].filter((r) => !r.classList.contains('is-visible')).map((r) => r.className.slice(0, 40));
    const fadeImgs = [...document.querySelectorAll('img.img-fade')];
    const fadePending = fadeImgs.filter((i) => getComputedStyle(i).opacity !== '1').map((i) => i.src.slice(-40));
    const fonts = [...document.fonts].filter((f) => f.status === 'loaded').map((f) => `${f.family} ${f.weight}`);
    const links = [...new Set([...document.querySelectorAll('a[href]')].map((a) => a.getAttribute('href')))];
    const h1 = document.querySelectorAll('h1').length;
    const overflowX = document.documentElement.scrollWidth - innerWidth;
    return { dupIds, noAlt, broken, unloaded, oversized, skips, namelessLinks, hiddenReveals, fadeCount: fadeImgs.length, fadePending, fonts, links, h1, overflowX, cls: +window.__cls.toFixed(4), shifts: window.__shifts.slice(0, 6), lcp: window.__lcp };
  });

  consoleErrors.length ? fail(`console errors: ${[...new Set(consoleErrors)].join(' | ').slice(0, 400)}`) : pass('no console errors');
  failedRequests.length ? fail(`failed requests: ${[...new Set(failedRequests)].join(' | ').slice(0, 400)}`) : pass('no failed requests');
  audit.dupIds.length ? fail(`duplicate ids: ${audit.dupIds.join(', ')}`) : pass('ids unique');
  audit.noAlt.length ? fail(`images without alt: ${audit.noAlt.join(', ')}`) : pass('every image has alt');
  audit.broken.length ? fail(`broken images: ${audit.broken.join(', ')}`) : pass('no broken images');
  audit.unloaded.length ? fail(`images still not loaded after full scroll: ${audit.unloaded.join(', ')}`) : pass('all images loaded after scrolling');
  audit.oversized.length ? info(`larger downloads than needed: ${audit.oversized.map((o) => `${o.src} ${o.natural}px for ${o.need}px`).join(' | ')}`) : pass('image downloads sized to their slots');
  audit.h1 === 1 ? pass('exactly one h1') : fail(`${audit.h1} h1 elements`);
  audit.skips.length ? fail(`heading levels skipped: ${audit.skips.join(', ')}`) : pass('heading outline has no skipped levels');
  audit.namelessLinks.length ? fail(`links/buttons with no accessible name: ${audit.namelessLinks.join(' | ')}`) : pass('every link and button has a name');
  audit.hiddenReveals.length ? fail(`reveal elements never shown: ${audit.hiddenReveals.join(', ')}`) : pass('every scroll reveal shown');
  if (audit.fadeCount) audit.fadePending.length ? fail(`faded images not shown: ${audit.fadePending.join(', ')}`) : pass(`${audit.fadeCount} fade-in images all shown`);
  audit.overflowX > 0 ? fail(`horizontal overflow ${audit.overflowX}px`) : pass('no horizontal overflow');
  info(`fonts loaded: ${audit.fonts.join(', ')}`);
  audit.cls < 0.05 ? pass(`layout shift (CLS) ${audit.cls} (budget < 0.05)`) : fail(`layout shift (CLS) ${audit.cls} over budget: ${JSON.stringify(audit.shifts)}`);
  info(`LCP ${audit.lcp?.t} ms (local, unthrottled) on ${audit.lcp?.el}`);

  if (prof === profiles[0]) {
    // Internal links: which destinations exist on this server.
    const internal = audit.links.filter((h) => h.startsWith('/') && !h.startsWith('//'));
    const missing = [];
    for (const href of internal) {
      const res = await page.request.get(base + href, { maxRedirects: 0 }).catch(() => null);
      if (!res || res.status() >= 400) missing.push(href);
    }
    info(`internal links: ${internal.length} unique; ${internal.length - missing.length} resolve; not built yet: ${missing.join(' ') || 'none'}`);
    const external = audit.links.filter((h) => /^https?:|^mailto:|^tel:/.test(h));
    info(`external/contact links: ${external.join(' ')}`);
  }
  await ctx.close();
}

await browser.close();
console.log(failures ? `\n${failures} check(s) failed` : '\nAll QA checks passed');
process.exitCode = failures ? 1 : 0;
