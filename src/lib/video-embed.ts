// video-embed.ts — THE implementation of both video placements. One body of markup,
// two call styles.
//
// WHY THIS IS TYPESCRIPT AND NOT AN .astro COMPONENT.
// Phase A shipped `AmbientVideo.astro` and `YouTubeEmbed.astro` and Phase B 1/4 used
// them successfully, which hid a fact that only surfaced when the second family was
// opened: **three of the four page families cannot call an Astro component at all.**
//
//   /guides/moab-utv-tours/   8 .mdx bodies      -> components work
//   /                         home.ts            -> `export const bodyHtml`, set:html
//   /about/                   about.ts           -> same
//   /utv/                     utv.ts             -> same, and it holds 24 of the 40
//
// `set:html` renders a STRING. An Astro component inside one is inert text. §6.4 ordered
// Phase B by ascending embed count, which happened to put the single MDX family first,
// so Phase A, Phase B 1/4 and every gate passed without anyone meeting the mismatch.
//
// The repo already solved this shape once: `renderGallery(locale): string` in
// home-gallery.ts, the P31 fix that de-duplicated the 105-slide gallery out of eight
// locale blocks. This follows that precedent rather than inventing a second one.
//
// SO THE FUNCTIONS HERE ARE THE AUTHORITY AND THE .astro FILES WRAP THEM. Not the other
// way round, and not both: two bodies of markup that must stay byte-compatible forever
// with nothing asserting that they do is exactly the cloned-implementation problem AR-2
// B-5a spent a commit removing. §2's invariant stays literally true — one place emits a
// YouTube embed — and gate 4l still greps for raw `youtube.com/embed` in `src/`.
import { AMBIENT_CLIPS, type AmbientClipKey } from './ambient-clips';
import { FACADE_POSTERS, IFRAME_EMBEDS, type IframeEmbedKey } from './facade-posters';
import { t } from './ui';

// Attribute-escaping, because these functions build markup as text. The component form
// got this from Astro for free; the string form has to do it, and a `title` reaching
// `aria-label` is author-supplied.
const attr = (s: string): string =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const cls = (...parts: (string | undefined | false)[]): string => parts.filter(Boolean).join(' ');

const YT_ID = /^[A-Za-z0-9_-]{11}$/;

export interface AmbientOptions {
  clip: AmbientClipKey;
  /**
   * Above the fold? Drives `fetchpriority`/`loading`. A property of the PLACEMENT, not of
   * the clip: `utv-cta` is the same kind of asset as `utv-hero` and sits below the fold.
   */
  priority?: boolean;
  class?: string;
}

/**
 * A decorative background loop: a self-hosted poster and nothing else. The player is
 * swapped in after `load` by the delegated listener in BaseLayout.astro — except on phones
 * (max-width 768px), Save-Data browsers and prefers-reduced-motion, which keep the poster.
 *
 * NO WRAPPER, NO INLINE GEOMETRY — the four ambient containers are absolutely positioned
 * fills that already size their child to cover, so a wrapper or an inline `width:100%`
 * would fight the layout rather than protect it. See AmbientVideo.astro's header for the
 * full reasoning and the three defects it prevents.
 */
export function renderAmbient({ clip, priority = true, class: className }: AmbientOptions): string {
  const entry = AMBIENT_CLIPS[clip];
  if (!entry) {
    throw new Error(
      `renderAmbient: unknown clip "${clip}" — known clips are ${Object.keys(AMBIENT_CLIPS).join(', ')}`,
    );
  }
  // `data-video-id` is what gate 4m extracts (gate-4m-media.mjs:146). An ambient poster is
  // self-hosted and carries no id in its URL, so without this the migration would make
  // five videos vanish from the gate built to stop exactly that.
  return (
    `<img class="${attr(cls('ambient-video', className))}"` +
    ` data-ambient-clip="${attr(clip)}" data-video-id="${attr(entry.youtubeId)}"` +
    ` src="${attr(entry.poster)}" alt="" aria-hidden="true" width="1280" height="720"` +
    ` decoding="async" fetchpriority="${priority ? 'high' : 'auto'}"` +
    ` loading="${priority ? 'eager' : 'lazy'}">`
  );
}

export interface FacadeOptions {
  /** The 11-character YouTube id. The identity gate 4m records. */
  videoId: string;
  /** Human title. The accessible name of the play control. */
  title: string;
  lang?: string;
  /**
   * Visible caption under the play button. The homepage hero has always had one
   * ("Click to watch the video", translated per locale); the feature cards never did.
   * Optional, so migrating a placement does not invent copy that was not there.
   */
  overlayText?: string;
  class?: string;
}

/**
 * A click-to-play facade: poster, play affordance, no player until activated.
 *
 * IT REUSES THE HOMEPAGE'S EXISTING FACADE CLASSES ON PURPOSE. `.video-play-overlay`,
 * `.video-thumbnail`, `.play-overlay-content`, `.play-icon-circle` and `.play-overlay-text`
 * already carry a finished design — cover thumbnail at brightness(0.6), an 80px red play
 * circle, hover states, and two responsive breakpoints. Consolidating the hand-rolled
 * facade INTO those classes means the shared component inherits all of it, instead of
 * shipping a bare thumbnail with no affordance and a second parallel design to maintain.
 *
 * That bare thumbnail is what Phase A actually specified, and it would have been a real
 * regression here: the hero currently shows a play button and a caption, and the three
 * feature cards currently show live players with YouTube's own controls. An image with no
 * affordance reads as a broken embed in both.
 *
 * LIKE THE AMBIENT FORM, IT DOES NOT DECLARE ITS OWN BOX. `.video-play-overlay` is
 * `position:absolute; inset:0`, so the caller's container owns the geometry —
 * `.video-frame-inner` reserves 56.25% padding-bottom, `.feature-image` is 260px tall.
 * Both reserve space before load, so neither contributes CLS.
 */
export function renderFacade({ videoId, title, lang = 'en', overlayText, class: className }: FacadeOptions): string {
  if (!YT_ID.test(videoId)) {
    // Build-time. A malformed id renders a player that 404s silently inside an iframe,
    // which no gate and no visitor reports.
    throw new Error(`renderFacade: "${videoId}" is not a YouTube video id (11 chars of [A-Za-z0-9_-])`);
  }
  // SELF-HOSTED, and no runtime fallback on purpose — see facade-posters.ts for why this
  // reverses §2's `i.ytimg.com/hqdefault` rule. Throwing rather than hotlinking means a
  // new placement cannot quietly reintroduce a pre-interaction request to YouTube; the
  // build stops and someone adds the asset.
  const thumb = FACADE_POSTERS[videoId];
  if (!thumb) {
    throw new Error(
      `renderFacade: no self-hosted poster registered for "${videoId}". ` +
        `Add it to src/lib/facade-posters.ts — download i.ytimg.com/vi/${videoId}/maxresdefault.jpg, ` +
        `check it is a real frame and not the ~2 KB grey placeholder, convert to webp, ` +
        `commit as public/images/facade-${videoId}.webp.`,
    );
  }
  return (
    // TWO ATTRIBUTES, TWO JOBS, AND THE SECOND ONE IS NOT REDUNDANT.
    //   data-yt-facade  the behavioural hook the delegated listener selects on
    //   data-video-id   the identity declaration gate 4m extracts
    // While the poster was `i.ytimg.com/vi/<id>/`, 4m read the identity off the URL and
    // the second attribute looked like noise. Self-hosting the poster removed that URL —
    // and 4m immediately failed the build for TEN videos across 16 pages, because the
    // facade had quietly stopped saying which video it stood for. Exactly the hole the
    // ambient form was given `data-video-id` to close, reopened in the facade by the
    // change that removed its last YouTube dependency. The gate caught it; nothing else
    // in the suite would have.
    `<button type="button" class="${attr(cls('video-play-overlay', 'yt-facade', className))}"` +
    ` data-yt-facade="${attr(videoId)}" data-video-id="${attr(videoId)}"` +
    ` aria-label="${attr(t('a11y.playVideo', lang, { title }))}">` +
    // alt="" is deliberate: the button carries the accessible name, so a described
    // thumbnail would make a screen reader announce the same video twice.
    `<img class="video-thumbnail" src="${thumb}" alt="" loading="lazy" decoding="async" width="1280" height="720">` +
    `<span class="play-overlay-content">` +
    `<span class="play-icon-circle" aria-hidden="true">&#9654;</span>` +
    (overlayText ? `<span class="play-overlay-text">${attr(overlayText)}</span>` : '') +
    `</span>` +
    `</button>`
  );
}

export interface IframeFacadeOptions {
  /** A key of IFRAME_EMBEDS. The registry, not the caller, owns the provider URL. */
  embed: IframeEmbedKey;
  /** Human title. The accessible name of the play control and the iframe's title. */
  title: string;
  lang?: string;
  class?: string;
}

/**
 * A click-to-play facade for a NON-YouTube player (today: the nps.gov video on every
 * homepage). Same markup and classes as renderFacade, so it inherits the same design and
 * the same box; a different data attribute, because activation builds a different URL.
 *
 *   data-iframe-facade  the behavioural hook (BaseLayout's delegated listener)
 *   data-iframe-src     the provider URL, loaded only on activation
 *
 * No data-video-id: gate 4m records YouTube identity, and claiming one here would be false.
 */
export function renderIframeFacade({ embed, title, lang = 'en', class: className }: IframeFacadeOptions): string {
  const entry = IFRAME_EMBEDS[embed];
  if (!entry) {
    throw new Error(
      `renderIframeFacade: unknown embed "${embed}" — known embeds are ${Object.keys(IFRAME_EMBEDS).join(', ')}`,
    );
  }
  if (!entry.src.startsWith('https://')) {
    throw new Error(`renderIframeFacade: "${embed}" src must be https, got ${entry.src}`);
  }
  return (
    `<button type="button" class="${attr(cls('video-play-overlay', 'iframe-facade', className))}"` +
    ` data-iframe-facade="${attr(embed)}" data-iframe-src="${attr(entry.src)}"` +
    ` aria-label="${attr(t('a11y.playVideo', lang, { title }))}">` +
    `<img class="video-thumbnail" src="${attr(entry.poster)}" alt="" loading="lazy" decoding="async" width="1280" height="720">` +
    `<span class="play-overlay-content">` +
    `<span class="play-icon-circle" aria-hidden="true">&#9654;</span>` +
    `</span>` +
    `</button>`
  );
}
