/**
 * One-off generator for raster brand assets (favicons, touch icons).
 * Run `node scripts/vectorize-logo.mjs` first if the logo artwork changed —
 * this script consumes the vector it produces.
 * Run: node scripts/generate-assets.mjs — outputs are committed to public/.
 */
import sharp from 'sharp';
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const pub = (name) => fileURLToPath(new URL(`../public/${name}`, import.meta.url));

const faviconSvg = await readFile(pub('favicon.svg'));

// PNG icons from the favicon mark.
for (const [size, name] of [
  [180, 'apple-touch-icon.png'],
  [192, 'icon-192.png'],
  [512, 'icon-512.png'],
]) {
  await sharp(faviconSvg, { density: 300 }).resize(size, size).png().toFile(pub(name));
  console.log('wrote', name);
}

// favicon.ico (32px PNG payload — valid for modern browsers).
const png32 = await sharp(faviconSvg, { density: 300 }).resize(32, 32).png().toBuffer();
// Minimal ICO wrapper around a single PNG entry.
const ico = Buffer.concat([
  Buffer.from([0, 0, 1, 0, 1, 0, 32, 32, 0, 0, 1, 0, 32, 0]),
  (() => {
    const b = Buffer.alloc(8);
    b.writeUInt32LE(png32.length, 0);
    b.writeUInt32LE(22, 4);
    return b;
  })(),
  png32,
]);
await writeFile(pub('favicon.ico'), ico);
console.log('wrote favicon.ico');

/*
 * The share card, public/og-default.png, is not made here. It shows real work,
 * so it is a page: scripts/og-card.html. Open it in Chrome at 1200 by 630 and
 * save the picture:
 *
 *   chrome --headless=new --window-size=1200,630 --hide-scrollbars \
 *     --allow-file-access-from-files --screenshot=public/og-default.png scripts/og-card.html
 */
