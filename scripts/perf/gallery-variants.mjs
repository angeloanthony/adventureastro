// gallery-variants.mjs — responsive widths for the homepage gallery (105 slides) and for
// the click-to-play video posters (src/lib/facade-posters.ts), generated AT BUILD TIME.
// Nothing this produces is committed.
//
// TWO JOBS, ONE ENCODER. The gallery job is described below. The poster job does the same
// for every self-hosted facade poster: 1280x720 frames drawn anywhere from 166 to 1154 CSS
// px wide (measured 2026-12-15), so 480/640/960 copies plus the original cover every
// placement. Outputs: public/images/posters/<name>-<w>.webp (gitignored) and
// node_modules/.cache/gallery-variants/posters.json, read by src/lib/video-embed.ts.
//
// WHY. The gallery is the bulk of the homepage's weight: 105 webp slides, 53 MB, all
// fetched eagerly on first load (measured on the live site 2026-12-14: 108 <img>, 0 lazy,
// 53.9 MB). Their pixel dimensions are modest (mostly 1680x945); the weight is encoding —
// ~900 KB for a 1680px photo. Displayed at most 1100 CSS px wide (570-712 px on phones,
// where object-fit: cover crops a 16:9 image into a 320-400px-tall box).
//
// WHAT. For each slide, re-encode downscaled copies at 640/960/1280 px wide. The ORIGINAL
// file stays untouched and remains the largest srcset candidate, so high-DPR screens that
// genuinely need it still get the exact pixels shipped today.
//
// A width is emitted only if it is narrower than the source AND at least 15% smaller in
// bytes than the original; otherwise the original already is the efficient candidate.
//
// WHERE IT RUNS. The `galleryVariants()` integration in astro.config.mjs calls
// generateGalleryVariants() from `astro:config:setup`, i.e. before any page renders, on
// both `astro build` and `astro dev`. It can also be run by hand:
//
//   node scripts/perf/gallery-variants.mjs
//
// OUTPUTS (both gitignored / outside the repo's tracked tree):
//   public/images/gallery/<name>-<w>.webp      served as /images/gallery/…; Astro copies
//                                              public/ into dist/ like any other asset
//   node_modules/.cache/gallery-variants/manifest.json
//                                              read by renderGallery() at render time
//
// CACHE. A slide is re-encoded only when its source file's size or mtime changed, or one
// of its outputs is missing. A fresh clone (CI, a deploy builder) encodes everything once.
// Output is deterministic: same sources + same sharp version -> byte-identical files.
import { readFileSync, writeFileSync, mkdirSync, statSync, existsSync } from 'node:fs';
import { basename, extname, join } from 'node:path';
import { availableParallelism } from 'node:os';
import { fileURLToPath, pathToFileURL } from 'node:url';

export const WIDTHS = [640, 960, 1280];
export const QUALITY = 82;
const MIN_SAVING = 0.15;
const OUT_REL = 'public/images/gallery';
export const MANIFEST_REL = 'node_modules/.cache/gallery-variants/manifest.json';

export const POSTER_WIDTHS = [480, 640, 960];
const POSTER_OUT_REL = 'public/images/posters';
export const POSTER_MANIFEST_REL = 'node_modules/.cache/gallery-variants/posters.json';

/** Slide image paths, parsed from GALLERY_SLIDES — the single source of truth. */
function readSlides(root) {
  const src = readFileSync(join(root, 'src/page-content/home-gallery.ts'), 'utf8');
  const slides = [...src.matchAll(/\{ id: "(slide-\d+)", src: "([^"]+)"/g)].map((m) => m[2]);
  if (slides.length === 0) throw new Error('gallery-variants: no slides parsed from src/page-content/home-gallery.ts');
  return slides;
}

/** Every self-hosted poster path in the registry (FACADE_POSTERS + IFRAME_EMBEDS). */
function readPosters(root) {
  const src = readFileSync(join(root, 'src/lib/facade-posters.ts'), 'utf8');
  const posters = [...new Set([...src.matchAll(/'(\/images\/facade-[^']+\.webp)'/g)].map((m) => m[1]))];
  if (posters.length === 0) throw new Error('gallery-variants: no posters parsed from src/lib/facade-posters.ts');
  return posters;
}

function readPrevious(path) {
  try { return JSON.parse(readFileSync(path, 'utf8')); } catch { return {}; }
}

async function loadSharp() {
  try {
    return (await import('sharp')).default;
  } catch (err) {
    throw new Error(
      'gallery-variants: `sharp` is not installed, so the responsive image variants cannot be ' +
      'generated. It is a direct dependency of this project; run `npm install`. ' +
      `(${err && err.message})`,
    );
  }
}

/**
 * One job: encode (or reuse) every variant of `sources` and write `manifestRel`.
 * Sources are public/-relative URL paths ("/images/1a.webp").
 */
async function runJob(sharp, { root, label, sources, widths, outRel, manifestRel, log }) {
  const outDir = join(root, outRel);
  const urlBase = '/' + outRel.replace(/^public\//, '');
  const manifestPath = join(root, manifestRel);
  mkdirSync(outDir, { recursive: true });
  mkdirSync(join(manifestPath, '..'), { recursive: true });

  const previous = readPrevious(manifestPath);
  const manifest = {};
  let encoded = 0, reused = 0;

  async function processOne(path) {
    const file = join(root, 'public', path);
    const st = statSync(file);
    const prev = previous[path];
    if (
      prev && prev.bytes === st.size && prev.mtimeMs === st.mtimeMs &&
      prev.variants.every((v) => existsSync(join(root, 'public', v.url)))
    ) {
      manifest[path] = prev;
      reused++;
      return;
    }
    const meta = await sharp(file).metadata();
    const name = basename(path, extname(path));
    const variants = [];
    for (const w of widths) {
      if (w >= meta.width) continue;
      const buf = await sharp(file)
        .resize({ width: w })
        .webp({ quality: QUALITY, effort: 6, smartSubsample: true })
        .toBuffer();
      if (buf.length > st.size * (1 - MIN_SAVING)) continue;
      writeFileSync(join(outDir, `${name}-${w}.webp`), buf);
      variants.push({ w, url: `${urlBase}/${name}-${w}.webp`, bytes: buf.length });
    }
    manifest[path] = { width: meta.width, height: meta.height, bytes: st.size, mtimeMs: st.mtimeMs, variants };
    encoded++;
  }

  // A small worker pool: sharp is multithreaded per image, so a few images at a time is
  // enough to keep the machine busy without oversubscribing it.
  const queue = [...sources];
  const workers = Math.max(1, Math.min(4, Math.floor(availableParallelism() / 2)));
  const started = Date.now();
  await Promise.all(Array.from({ length: workers }, async () => {
    while (queue.length) await processOne(queue.shift());
  }));

  // Key order follows source order, so the manifest is stable run to run.
  const ordered = Object.fromEntries(sources.map((p) => [p, manifest[p]]));
  writeFileSync(manifestPath, JSON.stringify(ordered, null, 2) + '\n');

  const variants = Object.values(ordered).reduce((a, m) => a + m.variants.length, 0);
  const summary = { images: sources.length, variants, encoded, reused, seconds: Math.round((Date.now() - started) / 1000) };
  log(
    `${label} variants: ${summary.images} images, ${variants} variants ` +
    `(${encoded} encoded, ${reused} reused from cache) in ${summary.seconds}s`,
  );
  return summary;
}

/**
 * Generate (or reuse) every variant — gallery slides and video posters — and write both
 * manifests. Returns { gallery, posters } summaries.
 * @param {{ root?: string, log?: (msg: string) => void }} [opts]
 */
export async function generateGalleryVariants({ root = process.cwd(), log = console.log } = {}) {
  const sharp = await loadSharp();
  const gallery = await runJob(sharp, {
    root, log, label: 'gallery', sources: readSlides(root),
    widths: WIDTHS, outRel: OUT_REL, manifestRel: MANIFEST_REL,
  });
  const posters = await runJob(sharp, {
    root, log, label: 'poster', sources: readPosters(root),
    widths: POSTER_WIDTHS, outRel: POSTER_OUT_REL, manifestRel: POSTER_MANIFEST_REL,
  });
  return { gallery, posters };
}

/** Astro integration: generate before any page renders, on build and on dev. */
export function galleryVariants() {
  return {
    name: 'atv-gallery-variants',
    hooks: {
      'astro:config:setup': async ({ config, command, logger }) => {
        // `astro check`/`astro sync` render no pages and so need no variants.
        if (command !== 'build' && command !== 'dev') return;
        const root = fileURLToPath(config.root);
        await generateGalleryVariants({ root, log: (m) => logger.info(m) });
      },
    },
  };
}

// CLI entry: `node scripts/perf/gallery-variants.mjs`
if (import.meta.url === pathToFileURL(process.argv[1] || '').href) {
  await generateGalleryVariants();
}
