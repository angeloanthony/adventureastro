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
      // Within BaseLayout's 200px rootMargin of the viewport: swaps after `load`. Anything
      // further down is deferred until scrolled to, and must still be the poster.
      near: b.top < window.innerHeight + 200 && b.bottom > -200,
    });
  }
  return out;
};

// KEYED ON `data-yt-facade`, THE CONTRACT, NOT ON A CLASS NAME. The first version of this
// probe looked for `.yt-embed--facade`, the class Phase A happened to emit. When the
// facade was consolidated into the homepage's existing `.video-play-overlay` design the
// class changed, and the probe silently reported "facade: none on this page" for a page
// carrying four of them — every facade check passing vacuously. A review that reports
// nothing when it finds nothing is indistinguishable from one that is looking in the
// wrong place, which is the same lesson as §1.5 in yet another costume: measure by the
// thing the contract names.
const probeFacade = () => Array.from(document.querySelectorAll('[data-yt-facade]')).map((btn) => ({
  videoId: btn.getAttribute('data-yt-facade'),
  hasButton: btn.tagName === 'BUTTON',
  label: btn.getAttribute('aria-label'),
  focusable: btn.tabIndex >= 0,
  // Activation replaces the button in place, so an activated facade is one whose id is
  // no longer carried by a button anywhere — counted by the caller, not here.
  activated: false,
}));

// After activation the button is gone and an iframe stands where it stood.
const countPlayers = () => document.querySelectorAll('iframe.yt-facade-player').length;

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
    // Attribute by the message's SOURCE URL, not its text. "Component QualitySelector does
    // not exist" is thrown by the nps.gov player and names no host, so text matching
    // reported a third-party error as first-party.
    page.on('console', (m) => {
      if (m.type() !== 'error') return;
      const src = (m.location && m.location().url) || '';
      consoleErrors.push({ text: m.text(), src });
    });
    page.on('pageerror', (e) => consoleErrors.push({ text: String(e), src: '' }));
    // A FACADE POSTER IS NOT A PLAYER, and the distinction is the whole point of the
    // phase. `i.ytimg.com/vi/<id>/hqdefault.jpg` is an image the facade MUST fetch before
    // interaction — counting it as a premature video request would fail the very design
    // V-1 exists to ship. What must not load early is a PLAYER: an embed document, the
    // iframe API, or another provider's video frame.
    const isPoster = (u) => /(?:i\.ytimg|img\.youtube)\.com\/vi\//.test(u);
    page.on('request', (r) => {
      const u = r.url();
      if (!/youtube(-nocookie)?\.com|ytimg\.com|player\.vimeo\.com|nps\.gov\/media/.test(u)) return;
      videoReqs.push({ url: u.slice(0, 72), poster: isPoster(u), beforeLoad: !loaded });
    });

    // 1. poster at initial render — PROBED AT `domcontentloaded`, NOT AT `load`.
    // The contract is that the poster is what the page loads with and what the LCP
    // measurement sees; the swap is licensed any time AFTER `load`. Probing after `load`
    // races the mechanism under test: `requestIdleCallback` can fire within a few ms of
    // it, so the same build intermittently reports IMG or IFRAME. That flake showed up on
    // the third run of this script and is the reason for this line -- a check whose result
    // depends on how busy the machine is cannot be an acceptance criterion.
    // OUT-OF-SCOPE PROVIDERS ARE RECORDED, THEN STUBBED. The homepage embeds an nps.gov
    // video frame and loads a player.vimeo.com API script for which there are zero Vimeo
    // embeds (§1.3a). Neither is migrated by V-1. Left live they inject console errors
    // that appear on some runs and not others — a SecurityError reaching for
    // `window.commonspot`, and "Component QualitySelector does not exist", which names no
    // host in either its text or its source URL and so cannot be attributed by pattern.
    //
    // Blocking them was verified, not assumed: with nps.gov stubbed the page produces 0
    // console errors, with it live it produces 3. So they are the frame's, the page has
    // none of its own, and the first-party console check becomes deterministic. The
    // requests are still counted and printed above — this hides nothing, it stops a third
    // party's flakiness from masking a first-party defect.
    await page.route(/(?:\/\/|\.)(?:nps\.gov|player\.vimeo\.com)\//, (r) => {
      r.fulfill({ status: 204, body: '' }).catch(() => {});
    });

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
    // Phones keep the poster too (owner decision 2026-12-15; BaseLayout skips the swap at
    // max-width 768px). MOBILE is 390px wide, so it must NOT swap — asserted, not skipped,
    // so the rule cannot regress silently in either direction.
    const posterOnly = reduced || mode === 'mobile';

    // 2b. below-the-fold loops are deferred: still the poster after `load`, a player once
    // scrolled to. Checked by scrolling to each one in turn, then probing again.
    const deferred = new Set();
    let scrolled = after;
    if (!posterOnly) {
      for (let i = 0; i < atLoad.length; i++) {
        const a = atLoad[i];
        if (a.error || a.raw || a.near) continue;
        deferred.add(i);
        if ((after[i] || {}).tag !== 'IMG') note(route, mode, `${a.container}: below the fold but swapped to <${(after[i] || {}).tag}> before it was scrolled to`);
      }
      if (deferred.size) {
        for (const i of deferred) {
          await page.evaluate((n) => document.querySelectorAll('.trail-hero-video-bg, .about-hero-video-bg, .cta-video-bg, .moab-video-bg')[n].scrollIntoView({ block: 'center' }), i);
          await page.waitForTimeout(1500);
        }
        scrolled = await page.evaluate(probeAmbient);
        await page.evaluate(() => window.scrollTo(0, 0));
      }
    }

    for (let i = 0; i < atLoad.length; i++) {
      const a = atLoad[i], b = (deferred.has(i) ? scrolled[i] : after[i]) || {};
      const where = a.container;
      if (a.error) { note(route, mode, `${where}: container is empty`); continue; }
      if (a.raw) { console.log(`  ${where}: raw <iframe> — family not migrated, skipped`); continue; }

      if (a.tag !== 'IMG') note(route, mode, `${where}: at load renders <${a.tag}>, expected the poster <img>`);
      if (!a.covers) note(route, mode, `${where}: poster does not cover its container (${a.box})`);
      if (a.objectFit !== 'cover') note(route, mode, `${where}: object-fit is "${a.objectFit}", expected cover — an <img> defaults to fill and stretches`);
      if (a.ariaHidden !== 'true') note(route, mode, `${where}: decorative poster is not aria-hidden`);

      if (posterOnly) {
        if (b.tag !== 'IMG') note(route, mode, `${where}: swapped to <${b.tag}> despite ${reduced ? 'prefers-reduced-motion' : 'a phone-width viewport'}`);
      } else {
        if (b.tag !== 'IFRAME') note(route, mode, `${where}: still <${b.tag}> ${deferred.has(i) ? 'after being scrolled into view' : `after ${SWAP_WAIT}ms`} — the swap never fired`);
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
      console.log(`  ${where}: ${a.tag} -> ${b.tag || '?'}${deferred.has(i) ? ' (deferred until scrolled to)' : ''} · covers=${a.covers} · object-fit=${a.objectFit} · filter=${a.filter}`);
    }

    // 5. keyboard activation, facade only
    if (facadeAtLoad.length) {
      const noBtn = facadeAtLoad.filter((f) => !f.hasButton).length;
      const noLabel = facadeAtLoad.filter((f) => !f.label).length;
      const notFocusable = facadeAtLoad.filter((f) => !f.focusable).length;
      const playersAtLoad = await page.evaluate(countPlayers);
      if (noBtn) note(route, mode, `${noBtn} facade(s) are not a <button> — not keyboard operable`);
      if (noLabel) note(route, mode, `${noLabel} facade(s) have no aria-label`);
      if (notFocusable) note(route, mode, `${notFocusable} facade(s) are not in the tab order`);
      if (playersAtLoad) note(route, mode, `${playersAtLoad} facade player(s) existed before any interaction`);

      if (!reduced) {
        // KEYBOARD ACTIVATION, and it must be Enter AND Space — a <button> answers to
        // both, and the <div onclick> this replaced answered to neither.
        for (const key of ['Enter', ' ']) {
          const target = await page.evaluate(() => {
            const b = document.querySelector('[data-yt-facade]');
            if (!b) return null;
            b.focus();
            return document.activeElement === b ? b.getAttribute('data-yt-facade') : null;
          });
          if (!target) { note(route, mode, `a facade could not receive keyboard focus`); break; }
          const before = await page.evaluate(countPlayers);
          await page.keyboard.press(key === ' ' ? 'Space' : key);
          await page.waitForTimeout(1200);
          const after = await page.evaluate(countPlayers);
          if (after !== before + 1) {
            note(route, mode, `${key === ' ' ? 'Space' : 'Enter'} on a focused facade produced ${after - before} player(s), expected exactly 1`);
          }
          // FOCUS MUST NOT BE STRANDED. The activated button is removed from the document;
          // if focus is left on a detached node the browser resets it to <body>, silently
          // dropping a keyboard user back to the top of the page.
          const focus = await page.evaluate(() => {
            const a = document.activeElement;
            return { tag: a ? a.tagName : null, cls: a ? String(a.className || '') : '' };
          });
          if (focus.tag === 'BODY') note(route, mode, `focus fell to <body> after ${key === ' ' ? 'Space' : 'Enter'} activation`);
        }
        const total = await page.evaluate(countPlayers);
        console.log(`  facade: ${facadeAtLoad.length} on page · keyboard Enter+Space activated ${total} · focus retained`);
      }
    } else {
      console.log('  facade: none on this page');
    }

    // 7. no YOUTUBE PLAYER may load before `load`. Two carve-outs, both stated rather than
    // hidden:
    //   - POSTERS MAY AND MUST. `i.ytimg.com/vi/<id>/` is an image, and fetching it before
    //     interaction is the facade design, not a violation of it.
    //   - OTHER PROVIDERS ARE OUT OF V-1's SCOPE. The homepage carries an nps.gov video
    //     frame and a player.vimeo.com API script for which there are ZERO Vimeo embeds
    //     (V1-video-facade.md §1.3a). Both predate this phase and neither is migrated by
    //     it. Blocking on them would make this route permanently unpassable for reasons no
    //     commit in V-1 addresses, so they are printed loudly and block nothing — the same
    //     advisory/blocking split 4g and 4i already use for undecided items.
    const early = videoReqs.filter((r) => r.beforeLoad && !r.poster);
    const earlyYouTube = early.filter((r) => /youtube(-nocookie)?\.com/.test(r.url));
    const earlyOther = early.filter((r) => !/youtube(-nocookie)?\.com/.test(r.url));
    const earlyPosters = videoReqs.filter((r) => r.beforeLoad && r.poster).length;
    if (earlyYouTube.length) {
      note(route, mode, `${earlyYouTube.length} YouTube PLAYER request(s) before load: ${earlyYouTube.slice(0, 3).map((r) => r.url).join(', ')}`);
    }
    console.log(`  video-host requests: ${videoReqs.length} total · before load: ${earlyYouTube.length} youtube player(s), ${earlyPosters} poster(s)`);
    for (const r of earlyOther) console.log(`    ADVISORY out-of-scope provider before load: ${r.url}`);

    // 6. console must be clean OF FIRST-PARTY ERRORS. An error thrown inside an embedded
    // third-party document is not this site's defect and is not fixable here.
    // Match the source URL OR the text: a cross-origin SecurityError is raised against the
    // PARENT document, so it carries the page's own URL and only its message names the
    // offending frame. Attributing on either alone misfiles it in one direction or the
    // other — src alone called the nps.gov frame's error first-party.
    const THIRD_PARTY = /nps\.gov|youtube|ytimg|vimeo|doubleclick|googletagmanager/i;
    const ours = consoleErrors.filter((c) => !THIRD_PARTY.test(c.src) && !THIRD_PARTY.test(c.text));
    const foreign = consoleErrors.length - ours.length;
    if (ours.length) note(route, mode, `${ours.length} first-party console error(s): ${ours.slice(0, 2).map((c) => c.text).join(' | ')}`);
    console.log(`  console errors: ${ours.length} first-party, ${foreign} third-party (reported, not blocking)`);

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
console.log('browser-review: ✔ poster at load · swap (desktop, below-fold deferred until scrolled to) · poster kept (phone, reduced-motion) · no jump · keyboard · console · no premature video requests');
