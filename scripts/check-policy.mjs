/**
 * Policy guard: reads the built site the way a visitor does and fails if a
 * retired promise has crept back in.
 *
 * Each rule is a decision somebody made, with the reason beside it, so a
 * failure says what to do and not only what is wrong. The rules themselves
 * live in src/config/policy.ts and docs/context/business-policy.md. If the
 * business changes its mind, change those first and this list with them.
 *
 * Run after a build: node scripts/check-policy.mjs
 */
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const DIST = join(ROOT, 'dist');
const walk = (d, out = []) => {
  for (const e of readdirSync(d)) {
    const f = join(d, e);
    statSync(f).isDirectory() ? walk(f, out) : out.push(f);
  }
  return out;
};

/** What a reader sees or an assistant quotes: text, alt text, titles, descriptions. */
const readable = (html) =>
  html
    .replace(/<script(?![^>]*ld\+json)[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ' ')
    .replace(/\b(?:alt|aria-label|content|title)="([^"]*)"/g, '> $1 <')
    .replace(/<[^>]*>/g, ' ')
    .replace(/&#39;|&rsquo;|’/g, "'")
    .replace(/&quot;|[“”]/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ');

const RULES = [
  { re: /website takeover|takeover audit|we (?:can |will )?(?:repair|fix|maintain|look after|update) (?:your|any) (?:existing|current|old) (?:web)?site/i, why: 'New websites only. We do not work on a site somebody else built (founder, 2026-12-23).' },
  { re: /wordpress (?:support|maintenance|help)(?! )/i, why: 'New websites only.' },
  { re: /(?:a |one )?page (?:for|per) (?:every|each) treatment you offer|page for every treatment|unlimited pages/i, why: 'Every package has a page limit. Say "your main treatments, within the size you choose".' },
  { re: /(?:free hosting|hosting is free|hosting costs nothing)/i, why: 'Hosting is another company’s price. We never promise it is free.' },
  { re: /guaranteed? (?:first|top|#1|ranking|results|patients|leads)|rank (?:you )?(?:#1|first|number one) on google/i, not: /(?:no|not|never|nobody|cannot|can't|without|promise no)[^.]{0,60}$|can you $|shortcuts[^.]{0,60}$|backfire\? paying for a $/i, why: 'No promise about rankings, reach or patients.' },
  { re: /most popular|limited[- ]time|hurry(?: up|!)|only \d+ (?:slots|spots|places) left|trusted by \d|award[- ]winning/i, why: 'No urgency, no invented popularity, no awards we do not hold.' },
  { re: /loophole|get around the (?:rules|guidelines)|bypass the (?:rules|guidelines)/i, why: 'Teach what the rules allow. Never suggest a way round them (founder, 2026-12-23).' },
  { re: /ask (?:every|all|each) patients? for (?:a |their )?(?:google )?reviews?/i, why: 'A doctor on the medical register may not request reviews for promotion on social media (NMC, 3.2). Say "ask your council first".' },
  { re: /(?:social media|content|influencer|reel) marketing (?:for|services|agency)|we (?:can |will )?(?:market|promote) (?:you|your|doctors)/i, why: 'A registered doctor may not engage anybody "for marketing medical services" (NMC, 8.1 ii). We make information: say content, teaching, facts.' },
  { re: /about an hour of your time|one-hour (?:call|conversation)/i, why: 'The work runs in writing. A call is never required.' },
];

const problems = [];
const files = walk(DIST).filter((f) => f.endsWith('.html') || f.endsWith('llms.txt'));
for (const f of files) {
  const page = relative(DIST, f).replace(/\\/g, '/');
  const text = readable(readFileSync(f, 'utf8'));
  for (const { re, not, why } of RULES) {
    for (const m of text.matchAll(new RegExp(re.source, 'gi'))) {
      if (not?.test(text.slice(Math.max(0, m.index - 90), m.index))) continue;
      problems.push(`${page}  "…${text.slice(Math.max(0, m.index - 30), m.index + m[0].length + 20).trim()}…"\n      ${why}`);
      break;
    }
  }
  /* One phone number, everywhere. The founder confirmed it on 2026-12-23. */
  for (const m of text.matchAll(/(?<![\d₹,.])(?:\+91[ -]?)?([6-9]\d{4})[ -]?(\d{5})(?![\d,])/g)) {
    if (m[1] + m[2] !== '9773456668') problems.push(`${page}  phone number ${m[0]}\n      The only number we publish is 97734 56668.`);
  }
}

/*
 * Pictures. The site shows real work, our own numbers, or a drawing that says it
 * is one. The files in these two folders are none of those.
 */
for (const f of walk(join(ROOT, 'src')).filter((x) => /\.(astro|mdx|ts)$/.test(x))) {
  const m = readFileSync(f, 'utf8').match(/assets\/(?:editorial|mockups)\/[\w.-]+/);
  if (m) problems.push(`${relative(ROOT, f).replace(/\\/g, '/')}  uses ${m[0]}\n      Use real work, or a drawing that says it is one.`);
}

if (problems.length) {
  console.error(`\n✗ policy: ${problems.length} problem${problems.length > 1 ? 's' : ''}\n`);
  for (const p of problems) console.error(`  ${p}`);
  process.exit(1);
}
console.log(`✓ policy: ${files.length} pages keep the rules in src/config/policy.ts`);
