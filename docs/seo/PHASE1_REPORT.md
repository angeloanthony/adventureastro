# SEO Phase 1 — Hidden summaries removed, placeholders inventoried

**Date:** 2026-12-10 · **Branch:** `seo/phase1-hidden-summaries` (from `a601fbf`)
**Governing document:** *The Complete SEO & AI Search Authority Master Guide*, 2027 Edition v3.0. Part 2 (hidden text), Part 4 Step 1 (answer-first introductions replace the retired "AI Summary Block"), Part 8 (never publish an unverified AI draft).
**Scope (owner-approved):** Phase 1 only. Remove the hidden summaries and inventory the placeholders. No placeholder was edited, no fact was added, and no other SEO work was done.

## 1A. Hidden summary paragraphs: removed

Every page carried a `<p class="page-summary">` positioned off-screen (`position:absolute; left:-9999px; width:1px; height:1px`). Text that is visible to crawlers but not to people is what Google's spam policies call hidden text, and the guide retires the "AI Summary Block" it came from.

| | Before | After |
|---|---:|---:|
| Source elements (`src/`) | 644 in 572 files | 0 |
| Built pages containing one | 644 of 701 | 0 |
| Off-screen (`left:-9999px`) elements in built HTML | 644 | 0 |
| English visible words (85 pages) | 402,714 | 389,931 |
| All-locale visible words (701 pages) | 3,016,889 | 2,920,475 |

The only change is deleting the element. The diff is **806 lines deleted, 0 added**: 563 single-line elements in `.mdx`/`.astro`, plus 81 three-line blocks in `src/page-content/*.ts`.

**No visible content was touched (proof).** For all 701 built pages, the new HTML is identical, after whitespace normalisation, to the old HTML with the summary element cut out: **701/701 identical, 0 mismatches.** The word drop above is exactly the summary text.

The three remaining mentions of `page-summary` are developer comments in `src/pages/ar/{camping,fishing,hiking}/index.astro`. They describe the old element's bidi handling and are now stale, but harmless. They were left alone.

**Visible introductions were not rewritten.** Some pages may now open less directly than the hidden summary did. Writing replacement intros is a content decision for the owner (Guide Part 4, Step 1) and was out of scope.

## Gate result and the census re-baseline

The first rebuild failed **gate 4i**: 40 locked phrases fell below their frozen floors and 2 exact counts changed (German "Leave No Trace" 23→20; Chinese "官方渠道核实" 982→944). That's the gate doing its job, since it exists to catch deleted prose. Here the deletion was the authorised change.

The gate's own instruction for this case is to re-run the census producer and commit the diff to `census/phrase-count.json`, never hand-editing figures. Before doing that, attribution was proven:

- **53/53 census facts:** the drop from before to after equals exactly the phrase's occurrences inside the removed summaries, counted independently from the old HTML.
- The committed census (measured 2026-08-06) equalled a fresh census of the untouched build on all 53 facts, so the re-baseline absorbs no earlier drift.
- The new `census/phrase-count.json` (measured 2026-12-10) is byte-identical in its facts to the independent post-removal census.

## Validation (all on the post-removal build)

| Check | Result |
|---|---|
| `npm run gates:src` (4j, 4o, 4p) | ✔ |
| `npm run gates:dist` (validate-site, 4m, 4k, 4n, 4f, 4h, 4i, 4g, 4q, 4s) | ✔ exit 0 |
| Advisory counts vs. baseline | Unchanged: 4f 85, 4i 4 locks, 4g 788 candidates, 5 owner TODOs |
| `test:4s`, `test:4n`, `test:4o`, `test:bidi-runs` | ✔ all pass |
| Pages built | 701 before, 701 after |

Gate 4h's scanned locked-phrase total moved from 1922 to 1882. Those 40 occurrences sat inside the summaries.

## 1B. "VERIFY WITH OFFICIAL SOURCE" placeholders: inventoried, not changed

- Inventory: [`verify-placeholder-inventory.csv`](verify-placeholder-inventory.csv). One row per occurrence with URL, file, line, location, pattern, type, suggested source and surrounding text, plus empty **Resolution** and **Notes** columns for Dave.
- Summary: [`verify-placeholder-summary.md`](verify-placeholder-summary.md).
- Re-run any time: `node scripts/seo/verify-inventory.mjs`.

**1,021 occurrences in the English source across 56 pages.** The live English HTML showed 1,244 because each FAQ answer renders twice: in the accordion and in the FAQPage JSON-LD. One occurrence sat inside a removed summary (1,244 → 1,243).

| Where it sits | Count |
|---|---:|
| Body text (visible) | 734 |
| FAQ answer (visible + FAQPage JSON-LD) | 262 |
| FAQ JSON-LD in `.astro` pillar pages | 12 |
| Table cells (visible) | 2 |
| MDX / HTML / code comments (not rendered) | 11 |

| Pattern (heuristic) | Count |
|---|---:|
| Reader advisory: "check current conditions before you go," aimed at the reader | 794 |
| Caveat on a specific claim: needs a human fact review | 227 |

**What this means for the workload.** About four in five are not missing facts. They're a stock advisory written in bold capitals, which can be rewritten as one plain sentence with a link to the agency. The 227 caveat rows plus the 11 comments are the real research list: fees, regulations, road openings, dates, and history such as the Josie Bassett trial.

## Notes for Phase 2 (requires Dave; not started)

1. **Translations carry the caveat too.** Measured after this phase: Japanese "公式情報をご確認ください" 938 occurrences on 50 pages; Chinese "官方渠道核实" 944 on 50 pages. Six other locales aren't tracked by the census but follow the same pattern. Resolving the English rows has to propagate to all 8 locales.
2. **Chinese `verify-core` is an exact locked count in gate 4i.** Resolving placeholders will deliberately fail that gate again. Handle it the same way: prove attribution, then re-baseline with the census producer.
3. Type and source columns are keyword heuristics. Treat them as a starting point, not findings.
