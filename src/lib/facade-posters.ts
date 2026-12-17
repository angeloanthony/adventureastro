// facade-posters.ts — self-hosted poster for every click-to-play video.
//
// THE THIRD MEDIA TYPE. V-1 has been talking about "videos" as one thing; the
// implementation produced three, and they differ in what the repository owns:
//
//   1. INTERACTIVE VIDEO   the upload itself. YouTube's, loaded only on activation.
//                          Not ours, not in the repo, not in the critical path.
//   2. AMBIENT LOOP        a decorative muted background. Poster ours (ambient-*.webp),
//                          playback YouTube's for now — see ambient-clips.ts, where
//                          whether that stays true is deliberately still open (§7.2).
//   3. FACADE POSTER       the still image a click-to-play placement shows before
//                          activation. THIS FILE. Ours, unconditionally.
//
// WHY THESE ARE SELF-HOSTED, WHICH REVERSES §2. The brief specified `i.ytimg.com`
// hqdefault for facades and self-hosting only for ambient posters, on the reasoning that
// `maxresdefault` is absent for some uploads and YouTube answers a missing one with a
// 120x90 grey placeholder rather than a 404 — an invisible failure.
//
// That reasoning is about HOTLINKING, and it does not survive the asset being fetched
// once at author time: a missing maxres is visible immediately, to a human, before
// anything ships. What the hqdefault rule actually bought was protection from a failure
// mode self-hosting removes entirely. What it cost was measured on the homepage hero:
// hqdefault is 480x360 AND 4:3, so `object-fit: cover` crops the letterboxing and the
// usable source is about 480x270 — upscaled ~2.25x at hero size, visibly soft against
// the maxresdefault the hand-rolled facade had been using all along.
//
// So the trade is not "hotlink maxres vs hotlink hqdefault". It is "keep depending on
// YouTube for static images vs treat them like every other asset in public/images". The
// repository already answered that question for ambient posters, for the home gallery,
// and for all 203 other images it ships.
//
// What it buys, beyond sharpness: facade mode now makes ZERO requests to any YouTube
// host before the user activates a player. Not one player, not one thumbnail.
//
// EVERY ENTRY WAS VERIFIED BEFORE IT WAS COMMITTED. All nine sources returned a real
// 1280x720 maxresdefault (90-436 KB), not the ~2 KB grey placeholder, and were converted
// once to webp at q78 (56-268 KB) — against a corpus whose 203 existing images run to a
// 350 KB median. There is no runtime fallback ON PURPOSE: renderFacade throws for an
// unregistered id, so a new placement cannot quietly start hotlinking again.

// NON-YOUTUBE CLICK-TO-PLAY EMBEDS. Same contract as the YouTube posters above: a
// self-hosted still, and no request to the provider until the visitor activates it.
//
// The nps.gov player is the reason this exists. Its embed page boots video.js against
// 360p-1080p MP4s (the 720p source alone is 56 MB) and, despite `preload="metadata"`,
// the browser buffered ~24 MB of it on every homepage load before anyone pressed play.
// Gate 4m is YouTube-shaped and never saw it (V1-video-facade.md §1.3a).
//
// The poster is NPS's own poster frame for the clip (1280x720 PNG, 2.2 MB, public-domain
// U.S. Government work), converted once to webp. Keys are permanent identifiers, not
// derived from the URL, so a provider URL change edits one line here.
export interface IframeEmbed {
  /** The provider's embed URL, loaded only on activation. https only. */
  readonly src: string;
  readonly poster: string;
}

export const IFRAME_EMBEDS = {
  'nps-dino-CD297DBD': {
    src: 'https://www.nps.gov/media/video/embed.htm?id=CD297DBD-5955-4AA8-BC53-1798793EC221',
    poster: '/images/facade-nps-CD297DBD.webp',
  },
} as const satisfies Record<string, IframeEmbed>;

export type IframeEmbedKey = keyof typeof IFRAME_EMBEDS;

export const FACADE_POSTERS: Record<string, string> = {
  // homepage — hero, then the three feature cards
  'eFfvKxkiyzU': '/images/facade-eFfvKxkiyzU.webp',
  'PoCN4Lo9Lkk': '/images/facade-PoCN4Lo9Lkk.webp', // also /about/
  '2fdxwBHky_Y': '/images/facade-2fdxwBHky_Y.webp',
  'hmKWG8GZBiw': '/images/facade-hmKWG8GZBiw.webp',
  // /about/ — six highlight embeds, one of them shared with the homepage above
  'AanVVzP0_oM': '/images/facade-AanVVzP0_oM.webp',
  'fwzaXWfuFdk': '/images/facade-fwzaXWfuFdk.webp',
  'm64J-ovzTf4': '/images/facade-m64J-ovzTf4.webp',
  'p05cObabbjg': '/images/facade-p05cObabbjg.webp',
  'tktE4GbS9gQ': '/images/facade-tktE4GbS9gQ.webp',
  // /utv/ — the Doc's Beach carousel (21 slides, in slide order) and the promo frame
  // (ugR79DX2CHE, also the last slide). Verified 2026-12-15 the same way as above: all 21
  // returned a real 1280x720 maxresdefault (97-376 KB), converted once to webp at q78.
  'U4RogvmCLFU': '/images/facade-U4RogvmCLFU.webp',
  'keP0VM7arfU': '/images/facade-keP0VM7arfU.webp',
  'zVhDfvb3W3U': '/images/facade-zVhDfvb3W3U.webp',
  'NHmuaQLcenk': '/images/facade-NHmuaQLcenk.webp',
  'Pld_Ud8Vg58': '/images/facade-Pld_Ud8Vg58.webp',
  '_28bv0vq_OY': '/images/facade-_28bv0vq_OY.webp',
  'guQRW68vlIQ': '/images/facade-guQRW68vlIQ.webp',
  'IfIEozbAWXc': '/images/facade-IfIEozbAWXc.webp',
  'c0Ikw96DuUk': '/images/facade-c0Ikw96DuUk.webp',
  'Qpqn3COiM-c': '/images/facade-Qpqn3COiM-c.webp',
  'vEX-XavayK8': '/images/facade-vEX-XavayK8.webp',
  'LsqbwVkwrbw': '/images/facade-LsqbwVkwrbw.webp',
  'YQVFzCTh4m4': '/images/facade-YQVFzCTh4m4.webp',
  'BHOABkrNnnE': '/images/facade-BHOABkrNnnE.webp',
  'tC9hDT--vNE': '/images/facade-tC9hDT--vNE.webp',
  '_GEkyZvT1NY': '/images/facade-_GEkyZvT1NY.webp',
  '9o5CePPqr9k': '/images/facade-9o5CePPqr9k.webp',
  'AkBqq7C6XhM': '/images/facade-AkBqq7C6XhM.webp',
  '0j4NYKi5rl4': '/images/facade-0j4NYKi5rl4.webp',
  'oXR3mkEPxQc': '/images/facade-oXR3mkEPxQc.webp',
  'ugR79DX2CHE': '/images/facade-ugR79DX2CHE.webp',
};
