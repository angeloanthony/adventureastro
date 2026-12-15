// gallery-variants.mjs — responsive widths for the homepage gallery (105 slides),
// generated AT BUILD TIME. Nothing this produces is committed.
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

/** Slide image paths, parsed from GALLERY_SLIDES — the single source of truth. */
function readSlides(root) {
  const src = readFileSync(join(root, 'src/page-content/home-gallery.ts'), 'utf8');
  const slides = [...src.matchAll(/\{ id: "(slide-\d+)", src: "([^"]+)"/g)].map((m) => m[2]);
  if (slides.length === 0) throw new Error('gallery-variants: no slides parsed from src/page-content/home-gallery.ts');
  return slides;
}

function readPrevious(path) {
  try { return JSON.parse(readFileSync(path, 'utf8')); } catch { return {}; }
}

/**
 * Generate (or reuse) every variant and write the manifest. Returns a summary.
 * @param {{ root?: string, log?: (msg: string) => void }} [opts]
 */
export async function generateGalleryVariants({ root = process.cwd(), log = console.log } = {}) {
  let sharp;
  try {
    sharp = (await import('sharp')).default;
  } catch (err) {
    throw new Error(
      'gallery-variants: `sharp` is not installed, so the homepage gallery variants cannot be ' +
      'generated. It is normally present as an Astro dependency; run `npm install`. ' +
      `(${err && err.message})`,
    );
  }

  const outDir = join(root, OUT_REL);
  const manifestPath = join(root, MANIFEST_REL);
  mkdirSync(outDir, { recursive: true });
  mkdirSync(join(manifestPath, '..'), { recursive: true });

  const previous = readPrevious(manifestPath);
  const slides = readSlides(root);
  const manifest = {};
  let encoded = 0, reused = 0;

  async function processSlide(path) {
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
    for (const w of WIDTHS) {
      if (w >= meta.width) continue;
      const buf = await sharp(file)
        .resize({ width: w })
        .webp({ quality: QUALITY, effort: 6, smartSubsample: true })
        .toBuffer();
      if (buf.length > st.size * (1 - MIN_SAVING)) continue;
      writeFileSync(join(outDir, `${name}-${w}.webp`), buf);
      variants.push({ w, url: `/images/gallery/${name}-${w}.webp`, bytes: buf.length });
    }
    manifest[path] = { width: meta.width, height: meta.height, bytes: st.size, mtimeMs: st.mtimeMs, variants };
    encoded++;
  }

  // A small worker pool: sharp is multithreaded per image, so a few images at a time is
  // enough to keep the machine busy without oversubscribing it.
  const queue = [...slides];
  const workers = Math.max(1, Math.min(4, Math.floor(availableParallelism() / 2)));
  const started = Date.now();
  await Promise.all(Array.from({ length: workers }, async () => {
    while (queue.length) await processSlide(queue.shift());
  }));

  // Key order follows slide order, so the manifest is stable run to run.
  const ordered = Object.fromEntries(slides.map((p) => [p, manifest[p]]));
  writeFileSync(manifestPath, JSON.stringify(ordered, null, 2) + '\n');

  const variants = Object.values(ordered).reduce((a, m) => a + m.variants.length, 0);
  const summary = { slides: slides.length, variants, encoded, reused, seconds: Math.round((Date.now() - started) / 1000) };
  log(
    `gallery variants: ${summary.slides} slides, ${variants} variants ` +
    `(${encoded} encoded, ${reused} reused from cache) in ${summary.seconds}s`,
  );
  return summary;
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
