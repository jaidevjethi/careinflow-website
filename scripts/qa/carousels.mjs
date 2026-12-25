/**
 * Uses the moving carousels the way a visitor would: the three decks on /work
 * and the row on the home page. Swiping, pressing, the buttons, the arrow keys,
 * stopping, leaving; then once with less motion and once without scripts; and
 * it counts what a phone downloads. It never opens WhatsApp.
 *
 *   node scripts/qa/carousels.mjs http://localhost:4322
 */
import { launch, sleep } from './browser.mjs';
const H = process.argv[2] ?? 'http://localhost:4322';
const bad = [];
const ok = (t, c, d) => {
  console.log(`${c ? 'ok  ' : 'FAIL'} ${t}${c || d === undefined ? '' : '  ' + JSON.stringify(d).slice(0, 320)}`);
  if (!c) bad.push(t);
};
const b = await launch();
const decks = `[...document.querySelectorAll('[data-deck]')].map(d=>{const t=d.querySelector('[data-deck-track]').getBoundingClientRect();const s=[...d.querySelectorAll('li')];const front=s.findIndex(l=>Math.abs(l.getBoundingClientRect().left-t.left)<3);const f=s[front]?.querySelector('video');return{front:front+1,says:d.querySelector('.deck-count').textContent.trim(),films:d.querySelectorAll('video').length,playing:[...d.querySelectorAll('video')].filter(v=>!v.paused).length,frontPlays:!!f&&!f.paused&&f.readyState>2,at:f?+f.currentTime.toFixed(2):null,ready:!!f?.classList.contains('is-ready')}})`;
/** Waits for a condition instead of guessing how long it takes. */
const until = async (p, js, ms = 6000) => {
  const t0 = Date.now();
  for (;;) {
    if (await p.eval(js)) return true;
    if (Date.now() - t0 > ms) return false;
    await sleep(60);
  }
};
const front = (p, d, n) => until(p, `(${decks})[${d}].front===${n}&&(${decks})[${d}].says.startsWith('${n} of')`);
const press = async (p, sel, n = 0) => {
  const at = await p.eval(`(()=>{const r=document.querySelectorAll(${JSON.stringify(sel)})[${n}].getBoundingClientRect();return{x:r.x+r.width/2,y:r.y+r.height/2}})()`);
  for (const type of ['mouseMoved', 'mousePressed', 'mouseReleased']) await p.send('Input.dispatchMouseEvent', { type, ...at, button: type === 'mouseMoved' ? 'none' : 'left', clickCount: type === 'mouseMoved' ? 0 : 1, pointerType: 'mouse' });
};
const key = async (p, k) => {
  for (const type of ['keyDown', 'keyUp']) await p.send('Input.dispatchKeyEvent', { type, key: k, code: k, windowsVirtualKeyCode: { ArrowRight: 39, ArrowLeft: 37 }[k] });
};
/** A finger put down, moved and lifted. */
const drag = async (p, x0, y0, x1, y1) => {
  await p.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: x0, y: y0 }] });
  for (let i = 1; i <= 12; i++) {
    await p.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: x0 + ((x1 - x0) * i) / 12, y: y0 + ((y1 - y0) * i) / 12 }] });
    await sleep(12);
  }
  await p.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
};
const show = (p, sel) => p.eval(`(()=>{const e=document.querySelector('${sel}');scrollTo({top:e.getBoundingClientRect().top+scrollY-100,behavior:'instant'})})()`);
const counted = (p) => {
  const films = [];
  p.on('Network.responseReceived', ({ response }) => /\.mp4/.test(response.url) && films.push(response.url.split('/').pop()));
  return films;
};

await Promise.all([
  (async () => { // the three decks, with a mouse and a keyboard
    const p = await b.page(); const films = counted(p); await p.size(1440, 1000); await p.goto(H + '/work/', { settle: 700 });
    ok('nothing of the decks is fetched before they are seen', films.length === 0, films);
    await show(p, '[data-deck]'); const all = await until(p, `(${decks}).every(d=>d.frontPlays&&d.at>0.4)`);
    ok('all three decks play their first slide', all, await p.eval(decks));
    ok('and only the first film of each was fetched', new Set(films).size === 3, films);
    ok('there is no sound in them', await p.eval(`[...document.querySelectorAll('[data-deck] video')].every(v=>v.muted&&!v.webkitAudioDecodedByteCount)`));
    await press(p, '[data-deck-go="1"]', 0); ok('Next goes to the second slide', await front(p, 0, 2), (await p.eval(decks))[0]);
    ok('its film plays, and the first one stops', await until(p, `(d=>d.frontPlays&&d.playing===1)((${decks})[0])`), (await p.eval(decks))[0]);
    await press(p, '[data-deck-go="-1"]', 0); ok('Back goes back', await front(p, 0, 1));
    await press(p, '[data-deck-track]', 1); ok('pressing the picture goes on', await front(p, 1, 2));
    await p.eval(`document.querySelectorAll('[data-deck-track]')[2].focus({preventScroll:true})`); await key(p, 'ArrowRight'); await front(p, 2, 2); await key(p, 'ArrowRight'); await front(p, 2, 3); await key(p, 'ArrowLeft'); ok('the arrow keys turn it both ways', await front(p, 2, 2), (await p.eval(decks))[2]);
    for (let i = 0; i < 3; i++) { await press(p, '[data-deck-go="1"]', 0); await sleep(50); } ok('three quick presses go three slides', await front(p, 0, 4), (await p.eval(decks))[0]);
    await until(p, `(${decks})[0].frontPlays`); await press(p, '[data-deck-play]', 0); await sleep(150); const a = await p.eval(decks); await sleep(500); const c = await p.eval(decks);
    ok('the button stops it where it is', a[0].playing === 0 && a[0].at === c[0].at && a[0].ready, [a[0], c[0]]);
    ok('and only that one', c[1].frontPlays && c[2].frontPlays);
    await press(p, '[data-deck-go="1"]', 0); await front(p, 0, 5); await sleep(300); const e = (await p.eval(decks))[0]; ok('stopped, the next slide shows its finished drawing', e.films === 0 && (await p.eval(`(i=>i.complete&&i.naturalWidth>300)(document.querySelectorAll('[data-deck]')[0].querySelectorAll('li img')[4])`)), e);
    await press(p, '[data-deck-play]', 0); ok('and starts again when asked', await until(p, `(${decks})[0].frontPlays`));
    ok('the last slide’s link waits its turn', (await p.eval(`document.querySelectorAll('[data-deck]')[0].querySelector('li a').tabIndex`)) === -1);
    for (let i = 0; i < 4; i++) { await press(p, '[data-deck-go="1"]', 0); await sleep(350); } ok('it ends on the last slide, and stays there', await front(p, 0, 7), (await p.eval(decks))[0]);
    const l = await p.eval(`(()=>{const d=document.querySelectorAll('[data-deck]')[0],a=d.querySelector('li a');return{href:a.href,tab:a.tabIndex,end:d.querySelector('[data-deck-go="1"]').getAttribute('aria-disabled'),name:a.getAttribute('aria-label')}})()`);
    ok('the last slide opens WhatsApp, on our number, with a message', l.href.startsWith('https://wa.me/919773456668?text=Hi%20CareInflow') && l.tab === 0 && l.end === 'true' && /WhatsApp/.test(l.name), l);
    ok('a deck never holds more than three films', (await p.eval(decks)).every((d) => d.films <= 3));
    await p.eval('scrollTo({top:0,behavior:"instant"})'); ok('they stop when they leave the screen', await until(p, `(${decks}).every(d=>d.playing===0)`)); await p.close();
  })(),
  (async () => { // a thumb
    const p = await b.page(); const films = counted(p); await p.size(390, 844); await p.goto(H + '/work/', { settle: 500 }); await show(p, '[data-deck]'); await until(p, `(${decks})[0].frontPlays`);
    const r = await p.eval(`(r=>({x:r.x,y:r.y,w:r.width,h:r.height}))(document.querySelector('[data-deck-track]').getBoundingClientRect())`);
    await drag(p, r.x + r.w * 0.85, r.y + r.h * 0.5, r.x + r.w * 0.2, r.y + r.h * 0.52); ok('a swipe turns one slide', await front(p, 0, 2), (await p.eval(decks))[0]);
    ok('and its film plays', await until(p, `(${decks})[0].frontPlays`));
    await sleep(400); const y = await p.eval('scrollY'); await drag(p, r.x + r.w * 0.5, r.y + r.h * 0.9, r.x + r.w * 0.5, r.y + r.h * 0.9 - 260); ok('a thumb on it still scrolls the page', await until(p, `scrollY>${y + 150}`, 3000));
    ok('nothing wider than the phone', await p.eval('document.documentElement.scrollWidth<=390')); ok('buttons are big enough for a thumb', await p.eval(`[...document.querySelectorAll('.deck-bar button')].every(b=>b.offsetWidth>=44&&b.offsetHeight>=44)`)); await p.close();
  })(),
  (async () => { // less motion
    const p = await b.page(); const films = counted(p); await p.size(390, 844); await p.reducedMotion(true); await p.goto(H + '/work/', { settle: 500 }); await show(p, '[data-deck]'); await sleep(1000);
    ok('with less motion nothing starts, and nothing is fetched', films.length === 0 && (await p.eval(decks)).every((d) => d.films === 0), films);
    await p.eval(`document.querySelector('[data-deck-go="1"]').click()`); ok('the buttons still turn it', await front(p, 0, 2)); await p.eval(`document.querySelector('[data-deck-play]').click()`); ok('and a press on play plays it', await until(p, `(${decks})[0].frontPlays`)); await p.close();
  })(),
  (async () => { // no scripts
    const p = await b.page(); await p.send('Emulation.setScriptExecutionDisabled', { value: true }); await p.size(1440, 1000); await p.goto(H + '/work/', { settle: 600 }); await p.send('Emulation.setScriptExecutionDisabled', { value: false });
    ok('without scripts the slides are there and can be scrolled', await p.eval(`[...document.querySelectorAll('[data-deck]')].every(d=>d.querySelectorAll('li img[alt]').length>=7&&d.querySelector('[data-deck-bar]').hidden&&d.querySelector('[data-deck-track]').scrollWidth>d.querySelector('[data-deck-track]').clientWidth*5)`)); await p.close();
  })(),
  (async () => { // the row on the home page
    const p = await b.page(); const films = counted(p); await p.size(1440, 900); await p.goto(H + '/', { settle: 600 }); ok('home: no slide’s film is fetched before the row is seen', films.every((f) => f.startsWith('doctor-tile')), films); // the reel in the hero is on the screen from the start
    const now = `(()=>{const l=[...document.querySelectorAll('[data-carousel-row] li')];const v=[...document.querySelectorAll('[data-carousel-row] video')];return{which:l.findIndex(x=>x.querySelector('video'))+1,films:v.length,playing:v.filter(x=>!x.paused).length}})()`;
    await show(p, '[data-carousel]'); ok('home: the first slide of the row moves, alone', await until(p, `(n=>n.which===1&&n.films===1&&n.playing===1)(${now})`), await p.eval(now));
    let two = false; const t0 = Date.now(); let on = false; while (Date.now() - t0 < 9000) { const n = await p.eval(now); if (n.films > 1) two = true; if (n.which === 2 && n.playing) { on = true; break; } await sleep(80); } ok('home: when it is done the next one begins', on); ok('home: never two at once', !two);
    const h = await p.eval(`(r=>({x:r.x+r.width/2,y:r.y+r.height/2}))(document.querySelectorAll('[data-carousel-row] li')[3].getBoundingClientRect())`); await p.send('Input.dispatchMouseEvent', { type: 'mouseMoved', ...h, pointerType: 'mouse' }); ok('home: a slide under the mouse goes first', await until(p, `(${now}).which===4`), await p.eval(now));
    await press(p, '[data-carousel-play]'); await sleep(900); ok('home: the button stops the row', (await p.eval(now)).films === 0, await p.eval(now)); await press(p, '[data-carousel-play]'); ok('home: and starts it again', await until(p, `(${now}).playing===1`)); await p.close();
  })(),
]);

for (const [u, sel] of [['/work/', '[data-deck]'], ['/', '[data-carousel]']]) { // what it costs
  const p = await b.page(); const by = {}; let film = 0; let still = 0; p.on('Network.responseReceived', ({ requestId, response }) => (by[requestId] = response.url)); p.on('Network.loadingFinished', ({ requestId, encodedDataLength: n }) => { if (/\.mp4/.test(by[requestId])) film += n; else if (/\.webp/.test(by[requestId])) still += n; });
  await p.send('Network.setCacheDisabled', { cacheDisabled: true }); await p.size(390, 844, { dpr: 2.6 }); await p.goto(H + u, { settle: 500 }); film = still = 0; await show(p, sel); await sleep(1800); if (u === '/work/') for (const n of [1, 2]) { await p.eval(`document.querySelectorAll('[data-deck]')[${n}].scrollIntoView({block:'center',behavior:'instant'})`); await sleep(1500); }
  console.log(`${u} on a phone: ${Math.round(film / 1024)} KB of film and ${Math.round(still / 1024)} KB of stills for somebody who scrolls past without touching`); await p.close();
}
console.log(bad.length ? `${bad.length} FAILED: ${bad.join('; ')}` : 'all passed');
await b.close();
process.exit(bad.length ? 1 : 0);
