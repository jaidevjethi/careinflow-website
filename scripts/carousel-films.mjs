/**
 * Makes the website's small copies of one finished Instagram carousel.
 *
 *   node scripts/carousel-films.mjs <finished folder> <name> <slides>
 *   node scripts/carousel-films.mjs "careinflow-social/editorial/ready/2027-01-05_CF-101_4-9-stars-ordinary" counted 1-6,9
 *
 * It only reads the social project. For each slide it writes a film of about
 * 90KB and a still into src/assets/carousels/<name>/, and prints `rest`: the
 * last moment at which the film looks like its still. A row of slides stops
 * there, on the finished drawing, instead of on the empty one it loops back to.
 *
 * Only a carousel that is already on Instagram, or that the founder has said may
 * be here first. Leave out any slide that tells a clinic to ask every patient
 * for a review. Then describe it in src/config/content-work.ts.
 *
 * Needs ffmpeg on the computer. Not part of the build.
 */
import { execFile } from 'node:child_process';
import { mkdir, stat } from 'node:fs/promises';
import { join } from 'node:path';
import { promisify } from 'node:util';
import sharp from 'sharp';

const run = promisify(execFile);
const [from, name, list] = process.argv.slice(2);
if (!from || !/^[a-z-]+$/.test(name ?? '') || !/^[\d,-]+$/.test(list ?? '')) {
  console.error('Usage: node scripts/carousel-films.mjs <finished folder> <name> <slides, like 1-6,9>');
  process.exit(1);
}
const slides = list.split(',').flatMap((part) => {
  const [a, b = a] = part.split('-').map(Number);
  return Array.from({ length: b - a + 1 }, (_, i) => a + i);
});
const to = join('src/assets/carousels', name);
await mkdir(to, { recursive: true });

const W = 80;
const H = 100;
const FPS = 10;
/** The last moment at which the film is as close to its still as it ever gets. */
async function restingMoment(film, still) {
  const { stdout } = await run('ffmpeg', ['-v', 'error', '-i', film, '-vf', `fps=${FPS},scale=${W}:${H}`, '-pix_fmt', 'rgb24', '-f', 'rawvideo', '-'], { encoding: 'buffer', maxBuffer: 1 << 28 });
  const want = await sharp(still).resize(W, H).removeAlpha().raw().toBuffer();
  const size = W * H * 3;
  const far = Array.from({ length: Math.floor(stdout.length / size) }, (_, f) => {
    let sum = 0;
    for (let i = 0; i < size; i++) sum += Math.abs(stdout[f * size + i] - want[i]);
    return sum / size;
  });
  const near = Math.min(...far) + 0.35;
  return far.findLastIndex((d) => d <= near) / FPS;
}

const rows = [];
const queue = [...slides];
await Promise.all(
  [0, 1, 2].map(async () => {
    while (queue.length) {
      const n = String(queue.shift()).padStart(2, '0');
      const film = join(from, `${n}.mp4`);
      const still = join(from, 'stills-only', `${n}.png`);
      const out = join(to, `${n}.mp4`);
      const [rest] = await Promise.all([
        restingMoment(film, still),
        run('ffmpeg', ['-v', 'error', '-y', '-threads', '2', '-i', film, '-an', '-vf', 'scale=800:1000:flags=lanczos', '-c:v', 'libx264', '-preset', 'slow', '-tune', 'animation', '-crf', '29', '-pix_fmt', 'yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-movflags', '+faststart', out]),
        sharp(still).resize(864).webp({ quality: 82, effort: 6 }).toFile(join(to, `${n}.webp`)),
      ]);
      rows.push({ n, rest, kb: Math.round((await stat(out)).size / 1024) });
    }
  }),
);
rows.sort((a, b) => a.n.localeCompare(b.n));
for (const r of rows) console.log(`${name}/${r.n}  rest: ${r.rest}  ${r.kb}KB`);
console.log(`${rows.length} slides, ${rows.reduce((s, r) => s + r.kb, 0)}KB of film`);
