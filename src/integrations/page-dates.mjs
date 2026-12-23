// @ts-check
/**
 * Gives every page in the sitemap the day that page last changed.
 *
 * The sitemap used to carry the date of the build on all of them, so each
 * publish told Google that sixty pages had changed when one had. Google says it
 * uses `lastmod` only while it finds it accurate, and then stops.
 *
 * After a build, the words inside <main> of each page are fingerprinted and
 * compared with src/config/page-dates.json. Same words, same date. Different
 * words, today. On a developer's machine the file is updated, and goes in with
 * the commit; on Cloudflare it is only read, so the live sitemap repeats the
 * dates the commit was made with.
 */
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

/** @param {string} html */
export const fingerprint = (html) => {
  const main = html.match(/<main[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? '';
  const words = main
    .replace(/<(script|style|svg)[\s\S]*?<\/\1>/g, ' ')
    .replace(/<img[^>]*\balt="([^"]*)"[^>]*>/g, ' $1 ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return createHash('sha256').update(words).digest('hex').slice(0, 16);
};

/** @returns {import('astro').AstroIntegration} */
export function pageDates() {
  const file = fileURLToPath(new URL('../config/page-dates.json', import.meta.url));
  return {
    name: 'page-dates',
    hooks: {
      'astro:build:done': ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        const xmlFile = join(root, 'sitemap-0.xml');
        if (!existsSync(xmlFile)) return;
        /** @type {Record<string, { hash: string, date: string }>} */
        const known = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : {};
        /** @type {typeof known} */
        const now = {};
        // The day in India, where the work is done. In UTC an evening's change
        // here is still yesterday's.
        const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date());
        const xml = readFileSync(xmlFile, 'utf8').replace(
          /<url><loc>([^<]+)<\/loc>(?:<lastmod>[^<]*<\/lastmod>)?/g,
          (whole, loc) => {
            const path = new URL(loc).pathname;
            const page = join(root, path, 'index.html');
            if (!existsSync(page)) return whole;
            const hash = fingerprint(readFileSync(page, 'utf8'));
            const date = known[path]?.hash === hash ? known[path].date : today;
            now[path] = { hash, date };
            return `<url><loc>${loc}</loc><lastmod>${date}</lastmod>`;
          },
        );
        writeFileSync(xmlFile, xml);
        const changed = Object.keys(now).filter((p) => now[p].hash !== known[p]?.hash);
        logger.info(`${Object.keys(now).length} pages dated, ${changed.length} of them changed since the last commit`);
        if (process.env.CI || process.env.CF_PAGES) return;
        const sorted = Object.fromEntries(Object.entries(now).sort(([a], [b]) => (a < b ? -1 : 1)));
        writeFileSync(file, `${JSON.stringify(sorted, null, 2)}\n`);
      },
    },
  };
}
