// reviews.ts — real customer reviews shown in the /utv/ reviews carousel
// (ReviewsCarousel.astro). The carousel renders NOTHING while this list is
// empty, so the page is unchanged until real reviews are added.
//
// RULES (2027 SEO Master Guide v3.0, Parts 8, 11 and 17; FTC 2024 rule on
// consumer reviews and testimonials):
//   - Copy each review VERBATIM from Google. Trim for length if needed, never reword.
//   - Only reviews the owner has chosen and is entitled to reuse; ask the
//     reviewer's OK where possible.
//   - Never a review given in exchange for a discount, gift or other incentive.
//   - Never invent or paraphrase a review.
// No Review / AggregateRating schema is emitted for these: Google doesn't show
// stars for reviews a business publishes about itself on its own site.
//
// Source: the business's Google reviews, copied by the site owner on
// 2026-12-11. Only reviews shown in full were used (none cut off with
// "More"); text is exactly as posted, typos included. Names are first name +
// last initial. Star counts were not in the copied text; the owner confirmed
// on 2026-12-12 that all of these are 5-star reviews.

export interface CustomerReview {
  /** Reviewer's name, e.g. "Sarah M." */
  name: string;
  /** Review text, verbatim (may be trimmed, never reworded). */
  text: string;
  /** Star rating given on Google, 1–5. Leave out unless confirmed. */
  rating?: 1 | 2 | 3 | 4 | 5;
  /** Optional, shown as written, e.g. "June 2026". */
  date?: string;
}

export const REVIEWS: CustomerReview[] = [
  {
    name: "Ed M.",
    rating: 5,
    text:"I just got back from a half‑day tour with Dave, and wow, it was incredible. He’s the perfect mix of expert rider, patient instructor, and storyteller, bringing the history and petroglyphs to life with real passion for the area. Hands down the most fun I’ve had in the desert. Stop thinking about it and book — you can thank me later.",
  },
  {
    name: "Tyler P.",
    rating: 5,
    text:"Dave was absolutely fantastic, highly recommend. There is an amazing playground for the UTVs just outside of town and Dave knows every nook and cranny, tailoring your adventure from mild to white knuckle based on your desires. Bite the bullet and don’t miss this when visiting Vernal.",
  },
  {
    name: "Tim T.",
    rating: 5,
    text:"5/5 would recommend! We did some rock crawling, trails up Taylor Mountain for some EPIC views of Ashley Gorge, then back to Flintstone Canyon. They showed us some amazing petroglyphs and even two cars in places they shouldn’t be. Very nice and personable. Never an awkward moment. Your friends and family will enjoy, I assure you.",
  },
  {
    name: "Leanne J.",
    rating: 5,
    text:"So awesome!!! DAVE really had a great trip for me and my two kids. Really took the time to teach use and help my son not be so scared. He asked his wife and grandson to come along to help me feel more comfortable. It was epic hands down awesome!",
  },
  {
    name: "Terri C.",
    rating: 5,
    text:"We have never had so much fun and excitement! Dave and Trudy are awesome guides. They took the time to explain everything we were doing. They kept us safe! They took pictures and videos! Thank you guys so much!",
  },
  {
    name: "Jeffrey M.",
    rating: 5,
    text:"My sister and I went rock crawling with Dave today and had an absolute blast! Dave took us to some great spots, showed us how to rock crawl, and even acted like our personal photographer. Total highlight of our Vernal trip!",
  },
  {
    name: "Nina M.",
    rating: 5,
    text:"Super fun experience! David and Trudy were amazing and super fun to go on trails with. Very friendly and a lot of fun. If I could give more stars I would. Highly recommend if you’re in the area to go check it out. The scenery they take you to is amazing. They take videos and pictures for you. If you’re in Vernal it’s a must to do",
  },
  {
    name: "Sean C.",
    rating: 5,
    text:"Ton of fun, Dave and Trudy are amazing with some great stories. They'll take you all over if you book the longer tour, well worth it. If you're heading to the Vernal/ Naples area then you don't want to miss this.",
  },
  {
    name: "Scott H.",
    rating: 5,
    text:"Dave gave us the most wonderful exciting day all summer! I knew this area was beautiful, but Dave really showed us how beautiful it was really was! He was knowledgeable and a perfect host! It was a adrenaline filled experience. It was the best tour of any kind I have been on!",
  },
  {
    name: "Alex W.",
    rating: 5,
    text:"Great experience. Our guide Dave took us up and down so very cool rock walls. We also seen many petroglyphs and Dave had interesting knowledge of each. Plenty of scenic view and even some wildlife along the way.",
  },
  {
    name: "Marcus M.",
    rating: 5,
    text:"Wow what an amazing time we had! Great tour! Loved the rock climbing! 💯",
  },
];
