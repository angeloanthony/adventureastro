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

export interface CustomerReview {
  /** Name exactly as shown on Google, e.g. "Sarah M." */
  name: string;
  /** Review text, verbatim (may be trimmed, never reworded). */
  text: string;
  /** Star rating given on Google, 1–5. */
  rating: 1 | 2 | 3 | 4 | 5;
  /** Optional, shown as written, e.g. "June 2026". */
  date?: string;
}

export const REVIEWS: CustomerReview[] = [
  // Paste real reviews here, for example:
  // { name: 'Sarah M.', rating: 5, date: 'June 2026', text: '…exact review text…' },
];
