/**
 * Search-words guard.
 *
 * The words somebody types are easy to lose in an edit, because the sentence
 * often reads better without them. A doctor who wants a website searches for
 * "website design" or a "designer", for doctors, in their city. "Clinic websites"
 * is good English, and it is not that.
 *
 * So each page that is meant to be found says what somebody would type, in its
 * title, in its headline and early in its text. This checks that it still does,
 * and also that nobody has overdone it.
 *
 * Changing the map is fine. Do it because the searches changed, not because a
 * headline would sound better without the words.
 *
 * Run: node scripts/check-search.mjs        (after `astro build`)
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const DIST = fileURLToPath(new URL('../dist', import.meta.url));

/** What must be where. `early` is the first 130 words a visitor meets in <main>. */
const MAP = {
  '/': { title: [/website design/i, /gujarat/i], early: [/website design/i, /doctors/i, /clinics/i, /hospitals/i, /gujarat/i] },
  '/services/': { title: [/website design/i], h1: [/website design/i, /clinics/i], body: [/digital marketing for doctors/i] },
  '/services/healthcare-websites/': { title: [/website design & development for doctors/i, /india/i], h1: [/website design and development for doctors, clinics and hospitals/i], body: [/website development/i, /hospital/i, /how much does website design/i] },
  '/services/website-rebuild/': { title: [/website redesign/i], h1: [/website redesign/i] },
  // Not "marketing": a registered doctor may not engage anybody for that (NMC, 8.1 ii).
  '/services/healthcare-content/': { title: [/social media content for doctors/i], h1: [/social media for doctors/i], body: [/reels/i, /instagram/i] },
  '/services/reel-editing/': { title: [/reel editing for doctors/i], h1: [/reel editing for doctors/i] },
  '/services/google-business-profile/': { title: [/google business profile optimization/i, /doctors/i], h1: [/google business profile optimization/i, /doctors/i], early: [/google my business/i], body: [/listing management/i, /hospital/i] },
  // The page Google shows for "google my business for doctors". It has to lead to the one that sells it.
  '/resources/google-business-profile-for-clinics/': { title: [/google business profile for doctors/i], h1: [/google business profile for doctors/i], body: [/google my business/i, /google business profile optimization/i] },
  '/services/local-seo/': { title: [/seo services for doctors/i], h1: [/seo services for doctors/i] },
  '/pricing/': { title: [/clinic website cost/i, /india/i], h1: [/clinic website/i, /cost/i] },
  '/areas/': { title: [/website design/i, /gujarat/i], h1: [/website design/i, /gujarat/i] },
  '/specialties/': { title: [/medical website design/i], h1: [/medical website design/i] },
  '/work/': { title: [/clinic website examples/i], h1: [/clinic websites/i] },
  '/about/': { title: [/website designer/i, /doctors/i], early: [/website design/i, /doctors/i] },
  '/international/': { title: [/website design/i], h1: [/website design/i, /outside india/i] },
  '/resources/clinic-website-cost-india/': { title: [/clinic website cost in india/i], h1: [/clinic website cost in india/i], body: [/hospital/i, /gst/i] },
  '/resources/how-to-choose-a-clinic-website-designer/': { title: [/website designer/i], h1: [/website designer or agency/i], body: [/best website design agency/i] },
};

/** More than this many times per hundred words and it reads like a list of keywords. */
const MOST = 1.6;

const text = (html) =>
  html
    .replace(/<(script|style|svg)[\s\S]*?<\/\1>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&#39;|&rsquo;|’/g, "'")
    .replace(/\s+/g, ' ')
    .trim();

/** The mirror is built at another address and under a base path; take both off again. */
const base = (process.env.BASE_PATH ?? '').replace(/\/$/, '');
const bare = (path) => (base && path.startsWith(`${base}/`) ? path.slice(base.length) : path);

const paths = [...readFileSync(join(DIST, 'sitemap-0.xml'), 'utf8').matchAll(/<loc>https:\/\/[^/<]+(\/[^<]*)<\/loc>/g)].map((m) => bare(m[1]));
const pages = new Map(
  paths.map((p) => {
    const html = readFileSync(join(DIST, p, 'index.html'), 'utf8');
    const main = html.match(/<main[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? '';
    const body = text(main);
    return [
      p,
      {
        title: text(html.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? ''),
        h1: text(main.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1] ?? ''),
        early: body.split(' ').slice(0, 130).join(' '),
        body,
        links: new Set([...main.matchAll(/<a\b[^>]*href="(\/[^"#?]*)/g)].map((m) => bare(m[1]))),
      },
    ];
  }),
);

const problems = [];
const need = (path, where, patterns = []) => {
  const page = pages.get(path);
  if (!page) return problems.push(`${path}  is in the search map but not in the build`);
  for (const re of patterns) if (!re.test(page[where])) problems.push(`${path}  ${where} does not say ${re.source}\n      it says: ${page[where].slice(0, 110)}`);
};

for (const [path, want] of Object.entries(MAP)) for (const where of ['title', 'h1', 'early', 'body']) need(path, where, want[where]);

/** Every city: the service and the city, in the title, the headline and the first screen. */
for (const path of paths.filter((p) => /^\/areas\/.+/.test(p))) {
  const city = new RegExp(path.split('/')[2], 'i');
  need(path, 'title', [/website design/i, city]);
  need(path, 'h1', [/website design/i, city]);
  need(path, 'early', [/website design/i, city, /₹/]);
  need(path, 'body', [/website design and development/i, /local seo/i, /reels/i, /hospitals/i]);
}

/** Every specialty: website design, and a way on to the cities. */
for (const path of paths.filter((p) => /^\/specialties\/.+/.test(p))) {
  need(path, 'title', [/website design/i]);
  need(path, 'h1', [/website design/i]);
  if (!pages.get(path).links.has('/areas/surat/')) problems.push(`${path}  has no links to the city pages`);
}

/** Not a list of keywords, no two pages with one headline, and nothing left on its own. */
const headlines = new Map();
const linkedFrom = new Map(paths.map((p) => [p, 0]));
for (const [path, page] of pages) {
  const words = page.body.split(' ').length;
  const times = page.body.match(/web(?:site)? (?:design|develop)\w*/gi)?.length ?? 0;
  if ((times / words) * 100 > MOST) problems.push(`${path}  says "website design" ${times} times in ${words} words. Take some out.`);
  if (headlines.has(page.h1)) problems.push(`${path}  has the same headline as ${headlines.get(page.h1)}: ${page.h1}`);
  headlines.set(page.h1, path);
  for (const to of page.links) if (to !== path && linkedFrom.has(to)) linkedFrom.set(to, linkedFrom.get(to) + 1);
}
for (const [path, n] of linkedFrom) if (n === 0 && !['/', '/privacy/'].includes(path)) problems.push(`${path}  is not linked from the text of any other page`);

if (problems.length) {
  console.error(`\n✗ ${problems.length} search problem${problems.length > 1 ? 's' : ''}:\n`);
  for (const p of problems) console.error(`  ${p}`);
  console.error('');
  process.exit(1);
}
console.log(`✓ search words: ${paths.length} pages say what they are for, and none of them overdoes it`);
