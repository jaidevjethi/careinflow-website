/**
 * Tells Bing, and through it the assistants that use Bing's results, which
 * pages have just changed. It is one request to IndexNow, a shared protocol,
 * and it sends nothing but our own public addresses. Google does not take part;
 * for Google, use Search Console.
 *
 *   node scripts/indexnow.mjs            shows what would be sent
 *   node scripts/indexnow.mjs --send     sends it
 *
 * Only after a publish, once the live site carries the new pages, and only when
 * the founder has said so. The key proves we own the site by being on it, at
 * public/<key>.txt. It is meant to be public.
 */
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const HOST = readFileSync(`${ROOT}/src/config/canonical-host.ts`, 'utf8').match(/CANONICAL_HOST\s*=\s*'https:\/\/([^']+)'/)[1];
const key = readdirSync(`${ROOT}/public`).find((f) => /^[0-9a-f]{32}\.txt$/.test(f))?.slice(0, -4);
if (!key) throw new Error('No key file in public/');

const dates = JSON.parse(readFileSync(`${ROOT}/src/config/page-dates.json`, 'utf8'));
const latest = Object.values(dates).map((d) => d.date).sort().at(-1);
const urlList = Object.entries(dates).filter(([, d]) => d.date === latest).map(([p]) => `https://${HOST}${p}`);

console.log(`${urlList.length} pages changed on ${latest}:\n${urlList.map((u) => `  ${u}`).join('\n')}`);
if (!process.argv.includes('--send')) {
  console.log('\nNothing sent. Add --send once these are live.');
  process.exit(0);
}
const live = await fetch(`https://${HOST}/${key}.txt`);
if (!live.ok || (await live.text()).trim() !== key) throw new Error('The key is not on the live site yet. Publish first.');
const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key, keyLocation: `https://${HOST}/${key}.txt`, urlList }),
});
console.log(`IndexNow answered ${res.status}${[200, 202].includes(res.status) ? ': received' : `: ${await res.text()}`}`);

