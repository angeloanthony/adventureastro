// scripts/gate-4l-embed-authority.mjs — Gate 4l: one authority for YouTube embedding.
//
//   No file in `src/` hardcodes a YouTube video into an embed URL except the
//   module whose job that is.
//
// WHY IT EXISTS. §2's invariant — "the component owns YouTube embedding" — is the thing
// that makes every other V-1 property hold: the facade, the poster policy, the analytics
// contract, gate 4m's identity attributes. A rule nothing enforces is a preference, and
// this one decays one convenience at a time: a contributor drops an `<iframe>` into an
// MDX body, it renders, every other gate passes, and the page boots a player before the
// visitor does anything. Same argument AR-2 B-2 made for declining to export `isolate()`.
//
// ⚠ NOT WIRED YET, AND MUST NOT BE UNTIL THE LAST FAMILY MIGRATES. `src/page-content/utv.ts`
// still holds 192 hardcoded embeds (24 per locale x 8) because /utv/ is Phase B 4/4 — the
// booking page, migrated last with the most evidence behind it, per §6.4. Wiring this into
// `gates:src` before then would fail the build for a state the phasing deliberately
// chose. Add it to package.json in the SAME commit that migrates /utv/, when it first
// reports zero.
//
// IT MATCHES IDENTITY, NOT A PREFIX — a refinement Phase B 2/4 forced. The delegated
// listeners in BaseLayout.astro legitimately build player URLs by concatenation:
//
//     f.src = 'https://www.youtube.com/embed/' + id + '?autoplay=1&...'
//
// A grep for `youtube.com/embed` flags that, and it is not a violation: no video is named
// there, the id arrives from a `data-video-id` the authority emitted. What the invariant
// actually forbids is a HARDCODED VIDEO — an 11-character id baked into a source file
// outside the authority. So the pattern requires the id. That makes 4l a semantic check
// rather than a textual one, and it is why it can be permanent rather than migration-only.
//
// Exit codes follow the suite: 0 clean · 1 corpus violation · 2 could not run.
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const argv = process.argv.slice(2);
const KNOWN = ['--src'];
for (const a of argv) {
  if (a.startsWith('--') && !KNOWN.includes(a)) {
    console.error(`gate-4l: unknown option ${a} — known options are ${KNOWN.join(', ')}`);
    process.exit(2);
  }
}
const flag = (n) => { const i = argv.indexOf(n); return i >= 0 ? argv[i + 1] : undefined; };
const ROOT = flag('--src') || 'src';

if (!existsSync(ROOT)) {
  console.error(`gate-4l: ${ROOT} does not exist — run from the repository root`);
  process.exit(2);
}

// The one module allowed to name a video in an embed URL. A single string, not a glob:
// an allowlist that accepts patterns is an allowlist that grows.
const AUTHORITY = ['src/lib/video-embed.ts'];

const EXT = /\.(ts|astro|mdx|js|mjs)$/;
// `youtube.com/embed/<id>` or `youtube-nocookie.com/embed/<id>`, id required.
const HARDCODED = /youtube(?:-nocookie)?\.com\/embed\/([A-Za-z0-9_-]{11})/g;

const files = [];
(function walk(d) {
  for (const e of readdirSync(d, { withFileTypes: true })) {
    const p = join(d, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.isFile() && EXT.test(e.name)) files.push(p);
  }
})(ROOT);

const violations = [];
let scanned = 0;
for (const p of files) {
  const rel = relative('.', p).split(sep).join('/');
  if (AUTHORITY.includes(rel)) continue;
  scanned++;
  const text = readFileSync(p, 'utf8');
  const ids = new Map();
  for (const m of text.matchAll(HARDCODED)) ids.set(m[1], (ids.get(m[1]) || 0) + 1);
  if (ids.size) violations.push({ file: rel, ids, total: [...ids.values()].reduce((a, b) => a + b, 0) });
}

const total = violations.reduce((a, v) => a + v.total, 0);
if (total) {
  console.error(`gate-4l: ✘ ${total} hardcoded embed(s) across ${violations.length} file(s) outside ${AUTHORITY.join(', ')}`);
  for (const v of violations.sort((a, b) => b.total - a.total)) {
    console.error(`         ${v.file}: ${v.total} reference(s), ${v.ids.size} distinct video(s)`);
    console.error(`           ${[...v.ids.entries()].map(([id, n]) => `${id} x${n}`).join(', ')}`);
  }
  console.error('');
  console.error('         A caller names a video and receives an embed. Route it through');
  console.error('         renderFacade()/renderAmbient() in src/lib/video-embed.ts, or the');
  console.error('         .astro wrappers in src/components/content/ for a component caller.');
  process.exit(1);
}

console.log(`gate-4l: ✔ ${scanned} source file(s) scanned — no hardcoded YouTube embed outside ${AUTHORITY.join(', ')}`);
