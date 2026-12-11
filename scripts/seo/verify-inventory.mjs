#!/usr/bin/env node
// SEO Phase 1B — inventory of "VERIFY WITH OFFICIAL SOURCE" editorial placeholders.
//
// READ-ONLY. Scans the English source (the translated pages carry translated
// equivalents and follow whatever the English resolution is) and writes:
//   docs/seo/verify-placeholder-inventory.csv  — one row per occurrence
//   docs/seo/verify-placeholder-summary.md     — counts by page / type / source
//
// "type" and "suggested source" are KEYWORD HEURISTICS to speed up Dave's review,
// not determinations. Nothing here asserts a fact; it only locates claims that
// need one.
//
// Usage: node scripts/seo/verify-inventory.mjs

import { readFileSync, writeFileSync, mkdirSync, readdirSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const ROOT = process.cwd();
const MARKER = 'VERIFY WITH OFFICIAL SOURCE';
const LOCALES = ['ar', 'de', 'es', 'fr', 'it', 'ja', 'pt', 'zh'];

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    if (name === 'node_modules') continue;
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, out);
    else if (/\.(mdx|astro|ts)$/.test(name)) out.push(p);
  }
  return out;
}

function isEnglishSource(rel) {
  const parts = rel.split(/[\\/]/);
  if (/\.(ar|de|es|fr|it|ja|pt|zh)\.mdx$/.test(rel)) return false;
  if (parts[1] === 'pages' && (LOCALES.includes(parts[2]) || parts[2] === '[locale]')) return false;
  return true;
}

function urlFor(rel) {
  const r = rel.split(sep).join('/');
  let m;
  if ((m = r.match(/^src\/content\/([^/]+)\/([^/.]+)\.mdx$/))) return `/${m[1]}/${m[2]}/`;
  if ((m = r.match(/^src\/pages\/(.+?)\/index\.astro$/))) return `/${m[1]}/`;
  if ((m = r.match(/^src\/pages\/(.+?)\.astro$/))) return m[1] === 'index' ? '/' : `/${m[1]}/`;
  if ((m = r.match(/^src\/page-content\/([^/]+)\.ts$/))) {
    const map = { 'things-to-do': '/things-to-do/', home: '/', dnm: '/dinosaur-national-monument/' };
    return map[m[1]] ?? `(page-content: ${m[1]})`;
  }
  return '(unmapped)';
}

function clean(s) {
  return s
    .replace(/<!--|-->|\{\/\*|\*\/\}/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/<[^>]*$/, ' ')
    .replace(/^[^<]*?>/, (m) => (m.includes('<') ? m : ' '))
    .replace(/\*\*|__|`/g, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/\\"/g, '"')
    .replace(/\s+/g, ' ')
    .trim();
}

// Sentence containing the marker: walk back/forward to sentence punctuation.
function sentenceAround(text, idx) {
  const maxSpan = 420;
  let start = idx;
  while (start > 0 && idx - start < maxSpan) {
    const prev = text.slice(start - 2, start);
    if (/[.!?]\s/.test(prev) && start < idx - 1) break;
    start--;
  }
  let end = idx + MARKER.length;
  while (end < text.length && end - idx < maxSpan) {
    if (/[.!?]/.test(text[end]) && /\s|$/.test(text[end + 1] ?? '')) { end++; break; }
    end++;
  }
  return clean(text.slice(start, end));
}

// Ordered: first match wins.
const TYPES = [
  ['Pet / dog rules', /\bdogs?\b|\bpets?\b|leash/i],
  ['Fishing regulations (license, limits, species, stocking)', /fish|licen[cs]e|angl|stock|catch|creel|species|trout/i],
  ['Fees, passes & reservations', /\bfees?\b|admission|\bpass(es)?\b|reserv|booking window|price|\$\d/i],
  ['Permits & regulations', /permit|regulat|rules?\b|restrict|prohibit|allowed|legal/i],
  ['Fire restrictions', /\bfire\b|campfire|burn ban/i],
  ['Road access, closures & seasonal openings', /road|closure|closed|open(s|ing)?\b|pavement|paved|gravel|4x4|high-clearance|byway|plow|access/i],
  ['Distances, drive times, mileage & elevation', /mile|\bmi\b|drive time|minutes?|hours? (from|away)|elevation|gain|feet|\bft\b|distance|length/i],
  ['Hours, facilities & services', /hours|visitor center|facilit|restroom|services|exhibit|museum|open daily/i],
  ['Camping sites & amenities', /campground|campsite|camping|hookup|dump station/i],
  ['Weather, snow & seasonal timing', /weather|snow|temperature|forecast|melt|ice\b|frozen|season|bloom|wildflower|foliage|fall color/i],
  ['Water, hazards & safety conditions', /water|current|flood|lightning|hazard|safety|avalanche|heat/i],
  ['Wildlife', /wildlife|moose|bear|elk|deer|bird|rattlesnake|nest/i],
  ['Accessibility', /accessib|wheelchair|ADA|mobility/i],
  ['Tour operations (confirm with owner)', /VERIFY WITH OWNER|tour (availability|operat)|year-round/i],
];

// Category-driven sources first, then land-manager context.
function suggestSources(sentence, wide) {
  const s = new Set();
  const t = `${sentence} ${wide}`;
  if (/fish|licen[cs]e|angl|stock|creel|trout/i.test(sentence)) {
    s.add('Utah Division of Wildlife Resources (wildlife.utah.gov)');
    if (/wyoming/i.test(t)) s.add('Wyoming Game & Fish (wgfd.wyo.gov)');
  }
  if (/avalanche/i.test(sentence)) s.add('Utah Avalanche Center (utahavalanchecenter.org)');
  if (/weather|forecast|temperature|lightning/i.test(sentence)) s.add('National Weather Service (weather.gov)');
  if (/\bfire\b|campfire|burn ban/i.test(sentence)) s.add('Utah Fire Info (utahfireinfo.gov)');
  if (/road|closure|plow|pavement|byway/i.test(sentence) && /highway|US-|U\.S\.|SR-|UDOT|byway|191|40|44/i.test(t)) s.add('UDOT traffic (udottraffic.utah.gov)');
  // Land managers: those named in the sentence win; fall back to nearby context.
  const LAND = [
    [/dinosaur national monument|quarry|cub creek|echo park|split mountain|jones hole|\bNPS\b|national park service/i, 'NPS — Dinosaur National Monument (nps.gov/dino)'],
    [/red fleet|steinaker|field house|state parks?/i, 'Utah State Parks (stateparks.utah.gov)'],
    [/ashley|uinta|kings peak|flaming gorge|red cloud|sheep creek|moon lake|national forest|forest service/i, 'USDA Forest Service — Ashley National Forest (fs.usda.gov/ashley)'],
    [/browns park|jarvie|\bBLM\b|bureau of land management/i, 'BLM — Vernal Field Office (blm.gov)'],
    [/bureau of reclamation/i, 'U.S. Bureau of Reclamation (usbr.gov)'],
  ];
  const inSentence = LAND.filter(([re]) => re.test(sentence));
  for (const [, name] of (inSentence.length ? inSentence : LAND.filter(([re]) => re.test(wide)))) s.add(name);
  if (/moab/i.test(t)) s.add('BLM Moab Field Office / Utah State Parks');
  if (/OHV|UTV|ATV|side-by-side/i.test(sentence) && /rule|regulat|permit|registration|age|helmet/i.test(sentence)) s.add('Utah State Parks OHV program (stateparks.utah.gov/activities/ohv)');
  if (/VERIFY WITH OWNER|tour/i.test(sentence) && /availab|operat|year-round|winter/i.test(sentence)) s.add('Owner (Dave) — business fact');
  return [...s].join('; ') || 'Land manager for the place named — confirm';
}

function locationOf(lines, lineIdx, raw, col) {
  const line = lines[lineIdx];
  // Inside an HTML comment?
  const before = raw.slice(0, col);
  if (before.lastIndexOf('<!--') > before.lastIndexOf('-->')) return 'HTML comment (in page source, not visible)';
  if (before.lastIndexOf('{/*') > before.lastIndexOf('*/}')) return 'MDX comment (not rendered)';
  if (/^\s*\/\//.test(line)) return 'Code comment (not rendered)';
  if (/"@type":\s*"Question"/.test(line)) return 'FAQ JSON-LD in .astro page (structured data)';
  if (/^\s*a:\s*["']/.test(line)) return 'FAQ answer (visible + FAQPage JSON-LD)';
  if (/^\s*-?\s*q:\s*["']/.test(line)) return 'FAQ question (visible + FAQPage JSON-LD)';
  // Frontmatter?
  if (lines[0]?.trim() === '---') {
    const close = lines.indexOf('---', 1);
    if (close > 0 && lineIdx < close) return 'Frontmatter (description/meta)';
  }
  if (/\|/.test(line) && /^\s*\|/.test(line)) return 'Table cell (visible)';
  return 'Body text (visible)';
}

const rows = [];
for (const file of walk(join(ROOT, 'src'))) {
  const rel = relative(ROOT, file);
  if (!isEnglishSource(rel)) continue;
  const raw = readFileSync(file, 'utf8');
  if (!raw.includes(MARKER)) continue;
  const lines = raw.split(/\r?\n/);
  let offset = 0;
  lines.forEach((line, i) => {
    let from = 0, k;
    while ((k = line.indexOf(MARKER, from)) !== -1) {
      const sentence = sentenceAround(line, k);
      const wide = clean(lines.slice(Math.max(0, i - 6), i + 3).join(' '));
      const type = (TYPES.find(([, re]) => re.test(sentence.replace(MARKER, ''))) ?? ['General advisory (no specific fact)'])[0];
      const pattern = /VERIFY WITH OFFICIAL SOURCE\**\s*\(|before (you go|heading|every|setting|planning|you (head|leave|build|commit))|before \w+ing\b|always|because .* change|change[sd]?\s*[;,—–-]|and changes?\b/i.test(sentence)
        ? 'Reader advisory (rewrite as linked plain-language check)'
        : 'Caveat on a specific claim (needs fact review)';
      rows.push({
        pattern,
        url: urlFor(rel),
        file: rel.split(sep).join('/'),
        line: i + 1,
        location: locationOf(lines, i, raw, offset + k),
        type,
        source: suggestSources(sentence, wide),
        context: sentence,
      });
      from = k + MARKER.length;
    }
    offset += line.length + 1;
  });
}

rows.sort((a, b) => a.url.localeCompare(b.url) || a.line - b.line);

const csvCell = (v) => `"${String(v).replace(/"/g, '""')}"`;
const header = ['#', 'Page URL', 'Source file', 'Line', 'Location', 'Pattern (heuristic)', 'Type (heuristic)', 'Suggested official source (heuristic)', 'Surrounding text', 'Resolution (Dave)', 'Notes'];
const csv = [header.map(csvCell).join(',')]
  .concat(rows.map((r, i) => [i + 1, r.url, r.file, r.line, r.location, r.pattern, r.type, r.source, r.context, '', ''].map(csvCell).join(',')))
  .join('\r\n');

mkdirSync(join(ROOT, 'docs', 'seo'), { recursive: true });
writeFileSync(join(ROOT, 'docs', 'seo', 'verify-placeholder-inventory.csv'), '\uFEFF' + csv, 'utf8');

const count = (key) => rows.reduce((m, r) => ((m[r[key]] = (m[r[key]] ?? 0) + 1), m), {});
const table = (obj, h) => `| ${h} | Count |\n|---|---:|\n` +
  Object.entries(obj).sort((a, b) => b[1] - a[1]).map(([k, v]) => `| ${k} | ${v} |`).join('\n');
const sourceCount = {};
for (const r of rows) for (const s of r.source.split('; ')) sourceCount[s] = (sourceCount[s] ?? 0) + 1;

const md = `# "VERIFY WITH OFFICIAL SOURCE" placeholder inventory

Generated by \`node scripts/seo/verify-inventory.mjs\` — re-run after each fix to track burn-down.

- **Occurrences in English source:** ${rows.length}
- **Pages affected:** ${new Set(rows.map((r) => r.url)).size}
- Translated pages carry translated equivalents; they follow the English resolution and are not listed row by row.
- Live HTML shows more occurrences than the source (1,244 on 2026-12-10) because each FAQ answer renders twice: in the visible accordion and in the FAQPage JSON-LD.
- **Type** and **suggested source** are keyword heuristics to speed review. They are not findings. Correct them freely.

## How to resolve each row

1. **Verify:** confirm against the official source, rewrite the sentence in plain language, and link the source. Remove the marker.
2. **Remove:** if it can't be verified, delete the unsupported claim. Keep the general advice, such as "check current conditions with the land manager before you go."
3. **Owner fact:** if it's a business fact, such as tour availability, Dave supplies it.

Many rows aren't a missing number. They're a reader-facing instruction ("always VERIFY WITH OFFICIAL SOURCE for the rules"). For those, rewrite the instruction as normal prose with a link to the agency, e.g. "Check the current pet rules on the [National Park Service site](https://www.nps.gov/dino/)."

## By pattern

${table(count('pattern'), 'Pattern')}

## By location

${table(count('location'), 'Location')}

## By type

${table(count('type'), 'Type')}

## By suggested source

${table(sourceCount, 'Source')}

## By page

${table(count('url'), 'Page')}
`;
writeFileSync(join(ROOT, 'docs', 'seo', 'verify-placeholder-summary.md'), md, 'utf8');

console.log(`occurrences ${rows.length} · pages ${new Set(rows.map((r) => r.url)).size}`);
console.log(count('location'));
