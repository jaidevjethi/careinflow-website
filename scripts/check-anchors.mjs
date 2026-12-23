/**
 * Every link to a place inside a page (/pricing/#content) must land on it.
 * check-meta.mjs proves the page exists; this proves the place does. Old
 * messages and the Instagram bio link to some of these, so they are listed
 * below as well and may not disappear.
 *
 * Run after a build: node scripts/check-anchors.mjs
 */
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const DIST = fileURLToPath(new URL('../dist', import.meta.url));
const walk = (d, out = []) => {
  for (const e of readdirSync(d)) {
    const f = join(d, e);
    statSync(f).isDirectory() ? walk(f, out) : f.endsWith('.html') && out.push(f);
  }
  return out;
};
const html = Object.fromEntries(
  walk(DIST).map((f) => ['/' + relative(DIST, f).replace(/\\/g, '/').replace(/index\.html$/, ''), readFileSync(f, 'utf8')]),
);
/** The site can be built under a base path for the mirror; take it off again. */
const base = (process.env.BASE_PATH ?? '').replace(/\/$/, '');
const has = (page, id) => html[page]?.includes(`id="${id}"`);

const KEEP = {
  '/pricing/': ['content', 'packages', 'google', 'monthly', 'estimate', 'other', 'how', 'faq'],
  '/contact/': ['review', 'content'],
  '/work/': ['content'],
};

const bad = new Set();
let n = 0;
for (const [page, body] of Object.entries(html)) {
  for (const [, link] of body.matchAll(/href="([^"]*#[^"]+)"/g)) {
    const u = new URL(link.replace(/&amp;/g, '&'), `http://site${base}${page}`);
    if (u.host !== 'site') continue;
    n += 1;
    const target = base && u.pathname.startsWith(base) ? u.pathname.slice(base.length) : u.pathname;
    if (!has(target, decodeURIComponent(u.hash.slice(1)))) bad.add(`${page} -> ${target}${u.hash}`);
  }
}
for (const [page, ids] of Object.entries(KEEP)) for (const id of ids) if (!has(page, id)) bad.add(`${page} lost #${id}, which is linked from outside the site`);

if (bad.size) {
  console.error(`\n✗ anchors: ${bad.size} go nowhere\n`);
  for (const b of bad) console.error(`  ${b}`);
  process.exit(1);
}
console.log(`✓ anchors: ${n} links to a place inside a page all land`);
