/**
 * Opens every page of the build at several widths and reports what is wrong:
 * sideways scroll, anything crossing the edge, broken images, text under 13.4px,
 * small tap targets, heading order, duplicate ids, Gujarati without a lang
 * attribute, console errors and failed requests. Every fold is opened first,
 * because a closed one hides its faults. Changes nothing.
 *
 *   npm run build && npx astro preview --port 4322
 *   node scripts/qa/sweep.mjs http://localhost:4322 320,390,768,1024,1440
 *
 * Set AXE to the path of an axe.min.js to add an accessibility pass on the
 * first and last width.
 *
 * Expected leftovers: the radio buttons on /contact and /pricing (their labels
 * are the target), and the tiny words inside the drawing on
 * /services/website-rebuild.
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { launch } from './browser.mjs';
const [base = 'http://localhost:4322', widthsArg = '320,390,768,1024,1440'] = process.argv.slice(2);
const axeArg = process.env.AXE;
const widths = widthsArg.split(',').map(Number);
const dist = fileURLToPath(new URL('../../dist', import.meta.url));
const pages = [...readFileSync(`${dist}/sitemap-0.xml`, 'utf8').matchAll(/<loc>https:\/\/www\.careinflow\.com(\/[^<]*)<\/loc>/g)].map((m) => m[1]).concat('/404.html');
const axeSrc = axeArg ? readFileSync(axeArg, 'utf8') : '';
const CHECK = `(() => {
  document.querySelectorAll('main details').forEach((d) => { d.open = true; });
  const out = []; const W = document.documentElement.clientWidth; const de = document.documentElement;
  if (de.scrollWidth > W + 1) out.push('PAGE OVERFLOW ' + de.scrollWidth + '>' + W);
  const clipped = (el) => { for (let p = el.parentElement; p; p = p.parentElement) { const o = getComputedStyle(p); if (/(auto|scroll|hidden|clip)/.test(o.overflowX) && p !== document.body && p !== de) return true; } return false; };
  const name = (el) => el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + '.' + String(el.className?.baseVal ?? el.className ?? '').split(/\\s+/).slice(0, 3).join('.') + ' "' + (el.textContent || '').trim().replace(/\\s+/g,' ').slice(0, 34) + '"';
  let tiny = new Map(), small = [], cross = [], cut = [];
  for (const el of document.body.querySelectorAll('*')) {
    const s = getComputedStyle(el); if (s.display === 'none' || s.visibility === 'hidden') continue;
    const r = el.getBoundingClientRect(); if (!r.width || !r.height) continue;
    if ((r.right > W + 1.5 || r.left < -1.5) && s.position !== 'fixed' && !clipped(el) && r.width > 2) cross.push(name(el));
    const own = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
    if (own && !el.closest('svg') && !el.closest('.sr-only')) { const f = parseFloat(s.fontSize); if (f < 13.4) tiny.set(name(el), f); if (el.scrollWidth > el.clientWidth + 2 && /(hidden|clip)/.test(s.overflowX) && el.clientWidth > 4) cut.push(name(el)); }
    if (el.matches('a[href],button,input,summary,select') && !el.closest('p,li p,figcaption,.prose-ci') && !el.closest('.sr-only') && !el.classList.contains('sr-only') && r.height < 23.5 && s.display !== 'inline') small.push(name(el) + ' ' + Math.round(r.height));
  }
  if (cross.length) out.push('CROSSES EDGE ' + cross.slice(0, 3).join(' | '));
  if (tiny.size) out.push('TINY TEXT ' + [...tiny].slice(0, 3).map(([a, b]) => a + ' ' + b).join(' | '));
  if (small.length) out.push('SMALL TARGET ' + [...new Set(small)].slice(0, 3).join(' | '));
  if (cut.length) out.push('CUT TEXT ' + cut.slice(0, 3).join(' | '));
  const bad = [...document.images].filter((i) => i.complete && !i.naturalWidth); if (bad.length) out.push('BROKEN IMG ' + bad.map((i) => i.src).slice(0, 2));
  const noalt = [...document.images].filter((i) => !i.hasAttribute('alt')); if (noalt.length) out.push('NO ALT ' + noalt.length);
  const h1 = document.querySelectorAll('h1').length; if (h1 !== 1) out.push('H1 x' + h1);
  let last = 0; for (const h of document.querySelectorAll('main h1,main h2,main h3,main h4,main h5')) { const n = +h.tagName[1]; if (last && n > last + 1) out.push('HEADING JUMP h' + last + '>h' + n + ' ' + h.textContent.trim().slice(0, 30)); last = n; }
  const ids = {}; for (const e of document.querySelectorAll('[id]')) ids[e.id] = (ids[e.id] || 0) + 1; const dup = Object.keys(ids).filter((k) => ids[k] > 1); if (dup.length) out.push('DUP ID ' + dup.slice(0, 4));
  const gu = [...document.querySelectorAll('main *')].filter((e) => e.children.length === 0 && /[\\u0A80-\\u0AFF]/.test(e.textContent) && !e.closest('[lang]:not(html)') && !e.closest('svg')); if (gu.length) out.push('GUJARATI WITHOUT LANG ' + name(gu[0]));
  const ln = document.querySelectorAll('main h1')[0]; const lines = ln ? Math.round(ln.getBoundingClientRect().height / parseFloat(getComputedStyle(ln).lineHeight)) : 0;
  return { out, h: de.scrollHeight, lines, words: document.body.innerText.split(/\\s+/).length };
})()`;
const b = await launch({ windowSize: '1440,900' });
const jobs = widths.flatMap((w) => pages.map((p) => [w, p])); let i = 0; const res = []; const errs = new Map(); const axe = new Map();
await Promise.all(Array.from({ length: 5 }, async () => {
  const pg = await b.page(); let cur = ''; await pg.reducedMotion(true);
  pg.on('Runtime.exceptionThrown', (e) => errs.set(cur + ' ' + (e.exceptionDetails.exception?.description ?? e.exceptionDetails.text).slice(0, 120), 1));
  pg.on('Network.responseReceived', (e) => { if (e.response.status >= 400) errs.set(cur + ' HTTP ' + e.response.status + ' ' + e.response.url, 1); });
  while (i < jobs.length) {
    const [w, p] = jobs[i++]; cur = `${p}@${w}`;
    await pg.size(w, w < 768 ? 844 : 900); await pg.goto(base + p, { settle: 60 });
    await pg.eval(`document.querySelectorAll('img[loading=lazy]').forEach(i=>i.loading='eager');Promise.all([...document.images].map(i=>i.complete?0:new Promise(r=>{i.onload=i.onerror=r;setTimeout(r,2500)})))`);
    const r = await pg.eval(CHECK); res.push({ w, p, ...r });
    if (axeSrc && (w === widths[0] || w === widths.at(-1))) {
      await pg.eval(axeSrc + ';0');
      const a = await pg.eval(`axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa','best-practice']},resultTypes:['violations']}).then(r=>r.violations.map(v=>({id:v.id,impact:v.impact,n:v.nodes.length,t:v.nodes[0].target.join(' ').slice(0,90),s:(v.nodes[0].any[0]?.message||v.nodes[0].failureSummary||'').slice(0,150)})))`);
      for (const v of a) { const k = v.id; if (!axe.has(k)) axe.set(k, { ...v, pages: new Set() }); axe.get(k).pages.add(p); axe.get(k).n = Math.max(axe.get(k).n, v.n); }
    }
  }
}));
await b.close();
const group = new Map(); for (const r of res) for (const o of r.out) { const k = o; if (!group.has(k)) group.set(k, []); group.get(k).push(`${r.p}@${r.w}`); }
console.log(`${pages.length} pages × ${widths.length} widths = ${res.length} views; clean views: ${res.filter((r) => !r.out.length).length}`);
for (const [k, v] of [...group].sort((a, b) => b[1].length - a[1].length).slice(0, 40)) console.log(`- [${v.length}] ${k}   e.g. ${v.slice(0, 3).join(', ')}`);
if (errs.size) console.log('ERRORS\n' + [...errs.keys()].slice(0, 12).join('\n')); else console.log('No console exceptions, no failed requests');
if (axeSrc) { console.log('AXE'); for (const [k, v] of [...axe].sort((a, b) => b[1].pages.size - a[1].pages.size)) console.log(`- ${k} (${v.impact}) pages ${v.pages.size}, max nodes ${v.n}: ${v.t} :: ${v.s}`); if (!axe.size) console.log('no violations'); }
const tall = res.filter((r) => r.w === 390).sort((a, b) => b.h - a.h).slice(0, 8).map((r) => `${r.p} ${(r.h / 844).toFixed(1)}`); if (tall.length) console.log('Longest on a phone (screens):', tall.join(', '));
const h1 = res.filter((r) => r.lines > (r.w < 768 ? 5 : 3)).map((r) => `${r.p}@${r.w} ${r.lines}`); if (h1.length) console.log('H1 lines:', h1.slice(0, 12).join(', '));
