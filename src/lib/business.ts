// business.ts — the one way to point structured data at the business.
//
// SEO Item 4 (2026-12-10), per the 2027 SEO Master Guide v3.0, Part 17: the full
// business entity (TravelAgency, a LocalBusiness subtype) is published ONCE, on the homepage, under the stable id
// below. Every other page describes its own content (Article, Service, FAQPage…)
// and refers to the business with this small reference instead of repeating the
// whole entity. Never change BUSINESS_ID: it is identity, not location.
import { SITE } from '../config/site';

export const BUSINESS_ID = `${SITE.url}/#business`;

/** Compact reference for publisher / provider / brand / worksFor. */
export function businessRef() {
  return {
    '@type': 'Organization',
    '@id': BUSINESS_ID,
    name: SITE.name,
    url: `${SITE.url}/`,
  };
}
