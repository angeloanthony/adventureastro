// scripts/perf/browser-review.mjs — V-1 Phase B acceptance: BEHAVIOURAL and VISUAL review.
//
// WHY THIS EXISTS. The gate suite verifies STATIC correctness -- rendered HTML, headings,
// links, direction, isolation, media identity. Phase B's first migration shipped two
// defects that every one of those gates passed and `astro check` passed:
//
//   * the swap-in listener never ran, because an `is:inline` <head> script queried for an
//     element in <body> that did not exist yet. Markup perfect, feature dead.
//   * the poster rendered stretched, because the cover rules size the box to the viewport
//     and an <img> defaults to `object-fit: fill` where an <iframe> scales its own content.
//     Markup perfect, geometry perfect, image inside the box wrong.
//
// Neither is a property of the document. One is a property of WHEN CODE RUNS and one of
// HOW PIXELS LAND, and no amount of reading `dist/` reaches either. So this is a third
// layer beside the gates rather than a replacement for one.
//
// IT IS MANUAL, DELIBERATELY, AND IS NOT WIRED INTO `build` OR CI. It needs a browser and
// a served build; CI's whole job runs in 124s and a browser download would dominate it.
// It joins the manual gates 4a-4e in MULTILINGUAL_HANDOFF.md §7.2 rather than gates:dist.
// Playwright is NOT a project dependency for the same reason -- `npm ci` in CI must not
// grow a browser. Install it locally when you need this:
//
//     npm i -D playwright && npx playwright install chromium
//     npm run preview &
//     node scripts/perf/browser-review.mjs /guides/moab-utv-tours/
//
// Exit codes follow the suite: 0 clean · 1 review failure · 2 could not run.

const routes = process.argv.slice(2).filter((a) => !a.startsWith('--'));
if (!routes.length) {
  console.error('usage: node scripts/perf/browser-review.mjs <route> [route...]');
  console.error('  e.g. node scripts/perf/browser-review.mjs /guides/moab-utv-tours/');
  process.exit(2);
}
// Git Bash (MSYS) rewrites a leading-slash argument into a Windows path, so
// `/guides/x/` arrives as `C:/Program Files/Git/guides/x/` and the failure surfaces
// much later as an unreadable "invalid URL". Catch it here and name the fix.
for (const r of routes) {
  if (/^[A-Za-z]:[\\/]/.test(r)) {
    console.error(`browser-review: "${r}" is a Windows path, not a route.`);
    console.error('  Git Bash rewrote the leading slash. Re-run with:  MSYS_NO_PATHCONV=1 node scripts/perf/browser-review.mjs /your/route/');
    process.exit(2);
  }
  if (!r.startsWith('/')) {
    console.error(`browser-review: route "${r}" must start with "/"`);
    process.exit(2);
  }
}
const ORIGIN = process.env.REVIEW_ORIGIN || 'http://localhost:4321';
const CHANNEL = process.env.REVIEW_CHANNEL || 'chrome';
const SWAP_WAIT = Number(process.env.REVIEW_SWAP_WAIT || 6000);

let chromium;
try {
  ({ chromium } = await import('playwright'));
} catch {
  console.error('browser-review: playwright is not installed (it is not a project dependency).');
  console.error('  npm i -D playwright && npx playwright install chromium');
  process.exit(2);
}

const DESKTOP = { viewport: { width: 1440, height: 900 } };
const MOBILE = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true };

// Read the ambient element's identity and painted geometry. `covers` is the letterbox
// check: the element must span its container in both axes, which is what the four cover
// rules promise and what an inline `width:100%` would silently have broken.
const probeAmbient = () => {
  const out = [];
  for (const box of document.querySelectorAll('.trail-hero-video-bg, .about-hero-video-bg, .cta-video-bg, .moab-video-bg')) {
    const el = box.querySelector('.ambient-video') || box.querySelector('iframe, img');
    if (!el) { out.push({ container: box.className, error: 'empty' }); continue; }
    const b = box.getBoundingClientRect(), e = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    out.push({
      container: box.className,
      tag: el.tagName,
      raw: el.tagName === 'IFRAME' && !el.classList.contains('ambient-video'),
      box: [Math.round(e.width), Math.round(e.height)],
      covers: e.width >= b.width - 1 && e.height >= b.height - 1,
      objectFit: cs.objectFit,
      filter: cs.filter,
      ariaHidden: el.getAttribute('aria-hidden'),
      focusable: el.tabIndex >= 0,
    });
  }
  return out;
};

const probeFacade = () => Array.from(document.querySelectorAll('.yt-embed--facade')).map((f) => {
  const btn = f.querySelector('.yt-embed__activate');
  return {
    videoId: btn && btn.getAttribute('data-yt-facade'),
    hasButton: !!btn,
    label: btn && btn.getAttribute('aria-label'),
    focusable: !!btn && btn.tabIndex >= 0,
    activated: !!f.querySelector('iframe'),
  };
});

const failures = [];
const note = (route, mode, msg) => failures.push(`${route} [${mode}] ${msg}`);

for (const route of routes) {
  console.log(`\n=== ${route} ===`);

  for (const [mode, ctxOpts] of [['desktop', DESKTOP], ['mobile', MOBILE], ['reduced-motion', { ...DESKTOP, reducedMotion: 'reduce' }]]) {
    const browser = await chromium.launch({ channel: CHANNEL });
    const ctx = await browser.newContext(ctxOpts);
    const page = await ctx.newPage();

    // 6. console errors  7. third-party video requests, timestamped against `load`
    const consoleErrors = [];
    const videoReqs = [];
    let loaded = false;
    // Flip on the event itself rather than after an await, so a swap that fires promptly
    // at `load` cannot be misattributed to before it.
    page.on('load', () => { loaded = true; });
    page.on('console', (m) => { if (m.type() === 'error') consoleErrors.push(m.text()); });
    page.on('pageerror', (e) => consoleErrors.push(String(e)));
    page.on('request', (r) => {
      const u = r.url();
      if (/youtube(-nocookie)?\.com|ytimg\.com|player\.vimeo\.com|nps\.gov\/media/.test(u)) {
        videoReqs.push({ url: u.slice(0, 72), beforeLoad: !loaded });
      }
    });

    // 1. poster at initial render — PROBED AT `domcontentloaded`, NOT AT `load`.
    // The contract is that the poster is what the page loads with and what the LCP
    // measurement sees; the swap is licensed any time AFTER `load`. Probing after `load`
    // races the mechanism under test: `requestIdleCallback` can fire within a few ms of
    // it, so the same build intermittently reports IMG or IFRAME. That flake showed up on
    // the third run of this script and is the reason for this line -- a check whose result
    // depends on how busy the machine is cannot be an acceptance criterion.
    await page.goto(ORIGIN + route, { waitUntil: 'domcontentloaded' });
    const atLoad = await page.evaluate(probeAmbient);
    const facadeAtLoad = await page.evaluate(probeFacade);
    const shotBefore = await page.screenshot();

    await page.waitForLoadState('load');
    await page.waitForTimeout(SWAP_WAIT);

    // 2. swap occurred (or correctly did not, under reduced motion)
    const after = await page.evaluate(probeAmbient);
    const shotAfter = await page.screenshot();

    const reduced = mode === 'reduced-motion';
    for (let i = 0; i < atLoad.length; i++) {
      const a = atLoad[i], b = after[i] || {};
      const where = a.container;
      if (a.error) { note(route, mode, `${where}: container is empty`); continue; }
      if (a.raw) { console.log(`  ${where}: raw <iframe> — family not migrated, skipped`); continue; }

      if (a.tag !== 'IMG') note(route, mode, `${where}: at load renders <${a.tag}>, expected the poster <img>`);
      if (!a.covers) note(route, mode, `${where}: poster does not cover its container (${a.box})`);
      if (a.objectFit !== 'cover') note(route, mode, `${where}: object-fit is "${a.objectFit}", expected cover — an <img> defaults to fill and stretches`);
      if (a.ariaHidden !== 'true') note(route, mode, `${where}: decorative poster is not aria-hidden`);

      if (reduced) {
        if (b.tag !== 'IMG') note(route, mode, `${where}: swapped to <${b.tag}> despite prefers-reduced-motion`);
      } else {
        if (b.tag !== 'IFRAME') note(route, mode, `${where}: still <${b.tag}> after ${SWAP_WAIT}ms — the swap never fired`);
        if (b.tag === 'IFRAME') {
          if (b.focusable) note(route, mode, `${where}: injected player is focusable`);
          if (b.ariaHidden !== 'true') note(route, mode, `${where}: injected player is not aria-hidden`);
          // 3. no visual jump: the player must land on the poster's exact box.
          if (a.box[0] !== b.box[0] || a.box[1] !== b.box[1]) {
            note(route, mode, `${where}: swap moves the box ${a.box} -> ${b.box} — visible jump`);
          }
          if (a.filter !== b.filter) {
            note(route, mode, `${where}: filter differs poster "${a.filter}" vs player "${b.filter}" — visible flash at swap-in`);
          }
        }
      }
      console.log(`  ${where}: ${a.tag} -> ${b.tag || '?'} · covers=${a.covers} · object-fit=${a.objectFit} · filter=${a.filter}`);
    }

    // 5. keyboard activation, facade only
    if (facadeAtLoad.length) {
      const noBtn = facadeAtLoad.filter((f) => !f.hasButton).length;
      const noLabel = facadeAtLoad.filter((f) => !f.label).length;
      const early = facadeAtLoad.filter((f) => f.activated).length;
      if (noBtn) note(route, mode, `${noBtn} facade(s) render no activation button`);
      if (noLabel) note(route, mode, `${noLabel} facade(s) have no aria-label`);
      if (early) note(route, mode, `${early} facade(s) booted a player before any interaction`);

      if (!reduced) {
        const before = await page.evaluate(probeFacade);
        await page.keyboard.press('Tab');
        const reached = await page.evaluate(() => {
          const a = document.activeElement;
          return !!(a && a.closest && a.closest('.yt-embed--facade'));
        });
        if (!reached) {
          // Not a failure by itself — the first Tab stop is usually skip-nav. Focus one
          // directly and assert Enter activates it, which is the property that matters.
          await page.evaluate(() => document.querySelector('.yt-embed__activate')?.focus());
        }
        await page.keyboard.press('Enter');
        await page.waitForTimeout(1500);
        const activated = (await page.evaluate(probeFacade)).filter((f) => f.activated).length;
        if (activated <= before.filter((f) => f.activated).length) {
          note(route, mode, 'keyboard Enter on a focused facade did not activate a player');
        } else {
          console.log(`  facade: keyboard activation OK (${facadeAtLoad.length} on page)`);
        }
      }
    } else {
      console.log('  facade: none on this page');
    }

    // 7. nothing third-party for video may load before `load`
    const early = videoReqs.filter((r) => r.beforeLoad);
    if (early.length) {
      note(route, mode, `${early.length} video-host request(s) before load: ${early.slice(0, 3).map((r) => r.url).join(', ')}`);
    }
    console.log(`  video-host requests: ${videoReqs.length} total, ${early.length} before load`);

    // 6. console must be clean
    if (consoleErrors.length) note(route, mode, `${consoleErrors.length} console error(s): ${consoleErrors.slice(0, 2).join(' | ')}`);
    console.log(`  console errors: ${consoleErrors.length}`);

    // Screenshots are evidence, not assertions — a human still looks at them.
    if (process.env.REVIEW_SHOTS) {
      const { writeFileSync, mkdirSync } = await import('node:fs');
      const slug = route.replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '') || 'root';
      mkdirSync(process.env.REVIEW_SHOTS, { recursive: true });
      writeFileSync(`${process.env.REVIEW_SHOTS}/${slug}-${mode}-before.png`, shotBefore);
      writeFileSync(`${process.env.REVIEW_SHOTS}/${slug}-${mode}-after.png`, shotAfter);
    }

    await browser.close();
  }
}

console.log('');
if (failures.length) {
  console.error(`browser-review: ✗ ${failures.length} finding(s)`);
  for (const f of failures) console.error(`  - ${f}`);
  process.exit(1);
}
console.log('browser-review: ✔ poster at load · swap · no jump · reduced-motion · keyboard · console · no premature video requests');
