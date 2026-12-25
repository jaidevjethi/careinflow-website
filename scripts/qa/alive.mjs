/**
 * Uses what moves by itself or answers a press outside /work: the homepage's
 * first screen, its phone, the searches on a specialty page, a city's dots, the folded lists and
 * the running total on /pricing, the services menu, our own rupee sign. Then
 * once more with less motion, and once without scripts.
 *
 *   node scripts/qa/alive.mjs http://localhost:4322
 */
import { launch, sleep } from './browser.mjs';
const H = process.argv[2] ?? 'http://localhost:4322';
const bad = [];
const ok = (t, c, d) => {
  console.log(`${c ? 'ok  ' : 'FAIL'} ${t}${c || d === undefined ? '' : '  ' + JSON.stringify(d).slice(0, 300)}`);
  if (!c) bad.push(t);
};
const b = await launch();
const until = async (p, js, ms = 6000) => {
  const t0 = Date.now();
  for (;;) {
    if (await p.eval(js)) return true;
    if (Date.now() - t0 > ms) return false;
    await sleep(60);
  }
};
const show = (p, sel, off = 90) => p.eval(`(()=>{const e=document.querySelector(${JSON.stringify(sel)});scrollTo({top:e.getBoundingClientRect().top+scrollY-${off},behavior:'instant'})})()`);
const press = async (p, sel, n = 0) => {
  const at = await p.eval(`(()=>{const r=document.querySelectorAll(${JSON.stringify(sel)})[${n}].getBoundingClientRect();return{x:r.x+r.width/2,y:r.y+r.height/2}})()`);
  for (const type of ['mousePressed', 'mouseReleased']) await p.send('Input.dispatchMouseEvent', { type, ...at, button: 'left', clickCount: 1 });
};
const chosen = `document.querySelector('.pp input:checked').value`;

await Promise.all([
  (async () => { // the phone on the homepage
    const p = await b.page(); await p.size(1440, 900); await p.goto(H + '/', { settle: 500 }); await show(p, '.pp'); await sleep(400);
    const h = await p.eval(`document.querySelector('.pp-stage').offsetHeight+' '+document.querySelector('.pp-tab').offsetHeight`);
    ok('phone: it starts with the Google question', (await p.eval(chosen)) === 'google'); ok('phone: after a while it goes on by itself', await until(p, `${chosen}==='website'`, 8000)); await until(p, `${chosen}==='instagram'`, 8000); ok('phone: the post in it plays, without sound', await until(p, `(v=>!!v&&!v.paused&&v.muted&&v.currentTime>0.3)(document.querySelector('.pp-post video'))`)); await until(p, `${chosen}==='whatsapp'`, 8000);
    ok('phone: the film stops when its turn is over', await p.eval(`document.querySelector('.pp-post video').paused`)); ok('phone: the messages arrive one by one', await p.eval(`+getComputedStyle(document.querySelectorAll('.pp-msg')[3]).opacity`) < 0.5 && await until(p, `+getComputedStyle(document.querySelectorAll('.pp-msg')[3]).opacity===1`));
    ok('phone: choosing moves nothing around it', (await p.eval(`document.querySelector('.pp-stage').offsetHeight+' '+document.querySelector('.pp-tab').offsetHeight`)) === h);
    await press(p, '.pp-tab', 0); await sleep(300); ok('phone: a press chooses, and stops it', (await p.eval(chosen)) === 'google' && !(await p.eval(`document.querySelector('.pp').classList.contains('is-auto')`))); await sleep(6200); ok('phone: and it stays where it was put', (await p.eval(chosen)) === 'google');
    await press(p, '.pp [data-auto]'); ok('phone: the button starts it again', await until(p, `${chosen}==='website'`, 8000)); await p.close();
  })(),
  (async () => { // the first screen: what we make, all of it above the edge
    const p = await b.page(); const foot = `Math.round(document.querySelector('.home-hero').getBoundingClientRect().bottom)`;
    for (const [w, h] of [[1920, 950], [1440, 900], [1366, 650], [1280, 720], [1024, 768], [820, 1180], [430, 932], [390, 844]]) {
      await p.size(w, h); await p.goto(H + '/', { settle: 250 }); const f = await p.eval(foot); ok(`hero ${w}x${h}: it ends on the first screen`, f <= h, f);
      ok(`hero ${w}x${h}: a website, a reel and a Google profile, all filled to the foot`, await p.eval(`(()=>{const P=[...document.querySelectorAll('.shelf-picture')];return P.length===3&&P.every(e=>{const b=e.getBoundingClientRect().bottom;return [...e.querySelectorAll('img,.reel-tile,.listing')].every(i=>!i.getBoundingClientRect().width||i.getBoundingClientRect().bottom>=b-1)})})()`));
    }
    ok('hero on a phone: both languages side by side', await p.eval(`(()=>{const [a,c]=[...document.querySelectorAll('.shelf-website img')].map(e=>e.getBoundingClientRect());return Math.abs(a.top-c.top)<2&&c.left>=a.right&&c.right<=innerWidth})()`));
    const bar = `getComputedStyle(document.querySelector('.phone-bar')).visibility`; ok('phone bar: not there while the hero has its own buttons', (await p.eval(bar)) === 'hidden'); await p.eval(`scrollTo({top:900,behavior:'instant'})`); ok('phone bar: there once they have gone', await until(p, `${bar}==='visible'&&document.querySelector('.phone-bar').getBoundingClientRect().bottom<=innerHeight+1`, 2000));
    await p.goto(H + '/work/', { settle: 250 }); ok('phone bar: always there on a page without its own', (await p.eval(bar)) === 'visible');
    await p.size(1440, 900); await p.goto(H + '/', { settle: 400 }); ok('hero: the reel plays by itself, without sound', await until(p, `(v=>!v.paused&&v.muted&&v.currentTime>0.2)(document.querySelector('.shelf video'))`)); await press(p, '.shelf [data-reel-play]'); await sleep(250); ok('hero: its button stops it, and does not open a page', await p.eval(`document.querySelector('.shelf video').paused&&location.pathname==='/'`));
    ok('hero: each picture opens its own page', (await p.eval(`['.shelf-website','.shelf-reel','.shelf-google'].map(s=>{const r=document.querySelector(s+' .shelf-picture').getBoundingClientRect();const a=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2).closest('a');return a&&a.getAttribute('href')}).join(' ')`)) === '/services/healthcare-websites/ /services/healthcare-content/ /services/google-business-profile/'); await p.close();
  })(),
  (async () => { // the searches
    const p = await b.page(); await p.size(1440, 900); await p.goto(H + '/specialties/ophthalmology-clinics/', { settle: 500 }); const now = `(l=>l.querySelector('.ask-words').textContent+' > '+l.querySelector('.ask-answer').innerText.replace(/\\n/g,' '))(document.querySelector('.ask:has(:checked)'))`;
    const tall = await p.eval(`document.querySelector('.asks').offsetHeight`); await press(p, '.ask label', 5); await sleep(1300); ok('searches: a press shows what answers it', (await p.eval(now)) === 'eye doctor near me open today > Your Google listing “Is it open now, and how far is it?”', await p.eval(now)); ok('searches: only one answer at a time', (await p.eval(`[...document.querySelectorAll('.ask-answer')].filter(e=>e.offsetParent).length`)) === 1); ok('searches: the panel keeps its height', Math.abs((await p.eval(`document.querySelector('.asks').offsetHeight`)) - tall) < 3);
    await p.goto(H + '/specialties/ent-clinics/', { settle: 400 }); const one = await p.eval(now); ok('searches: they go through themselves', await until(p, `${now}!==${JSON.stringify(one)}`, 8000)); await p.close();
  })(),
  (async () => { // cities, menu, rupee
    const p = await b.page(); await p.size(1440, 900); await p.goto(H + '/areas/surat/', { settle: 1700 }); ok('city: as many dots as clinics', await p.eval(`(d=>(d[0].getAttribute('d').match(/M/g).length)+' '+(d[1].getAttribute('d').match(/M/g).length))(document.querySelectorAll('.city-dots path'))`) === '83 27'); ok('city: Surat does not say Mehsana on its first screen', !/mehsana|મહેસાણા/i.test(await p.eval(`document.querySelector('main section').innerText+[...document.querySelectorAll('main section:first-of-type img')].map(i=>i.alt).join()`)));
    ok('the rupee sign is our own', await p.eval(`document.fonts.load('800 20px "Manrope Variable"','₹').then(f=>f.length===1)`)); await press(p, '#services-toggle'); await sleep(200); ok('menu: dark words on a light sheet', await p.eval(`(m=>!m.hidden&&getComputedStyle(m).backgroundColor==='rgb(255, 255, 255)')(document.querySelector('#services-menu'))`)); await p.close();
  })(),
  (async () => { // prices on a phone
    const p = await b.page(); await p.size(390, 844); await p.goto(H + '/pricing/', { settle: 500 }); ok('prices: the lists are folded on a phone', await p.eval(`[...document.querySelectorAll('[data-fold]')].every(f=>!f.open)`)); await p.eval(`document.querySelector('[data-fold] summary').scrollIntoView({block:'center',behavior:'instant'})`); await press(p, '[data-fold] summary'); ok('prices: and open when pressed', await until(p, `document.querySelector('[data-fold]').open`));
    await show(p, '#estimator', 60); await p.eval(`document.querySelector('[name=content][value="content-growth"], [name=content]:nth-of-type(1)')`); const v = await p.eval(`[...document.querySelectorAll('[name=content]')].map(i=>i.value)`); await p.eval(`document.querySelector('[name=content][value="${v[2]}"]').click()`); ok('calculator: the running total follows', await until(p, `(e=>!e.hidden&&/₹7,999/.test(e.textContent))(document.querySelector('[data-short-monthly]'))`), await p.eval(`document.querySelector('.est-short').innerText`)); ok('calculator: it stays in view', await p.eval(`(()=>{document.querySelector('[name=care]').scrollIntoView({block:'center',behavior:'instant'});const r=document.querySelector('.est-short').getBoundingClientRect();return r.top>60&&r.top<120})()`));
    await p.size(1440, 900); await p.goto(H + '/pricing/', { settle: 500 }); ok('prices: on a computer everything is open', await p.eval(`[...document.querySelectorAll('[data-fold]')].every(f=>f.open&&f.querySelector('.fold-body').offsetHeight>40&&f.querySelector('summary').tabIndex===-1)`)); await p.close();
  })(),
  (async () => { // less motion
    const p = await b.page(); await p.reducedMotion(true); await p.size(1440, 900); await p.goto(H + '/', { settle: 400 }); await show(p, '.pp'); await sleep(6300); ok('with less motion the phone waits', (await p.eval(chosen)) === 'google' && await p.eval(`document.getAnimations().filter(a=>a.playState==='running').length===0`)); await press(p, '.pp-tab', 3); await sleep(350); ok('but it still answers', await p.eval(`[...document.querySelectorAll('.pp-msg')].every(m=>getComputedStyle(m).opacity==='1')&&getComputedStyle(document.querySelector('.pp-panel-whatsapp')).visibility==='visible'`)); await p.close();
  })(),
  (async () => { // no scripts
    const p = await b.page(); await p.send('Emulation.setScriptExecutionDisabled', { value: true }); await p.size(1440, 900); await p.goto(H + '/pricing/', { settle: 500 }); await p.send('Emulation.setScriptExecutionDisabled', { value: false }); ok('without scripts the lists stand open on a computer', await p.eval(`[...document.querySelectorAll('[data-fold] .fold-body')].every(f=>f.getBoundingClientRect().height>40)`)); await p.close();
  })(),
  (async () => { // the hospital's timetable, for the day it is
    const p = await b.page(); await p.size(1440, 900); await p.goto(H + '/specialties/multi-specialty-hospitals/', { settle: 400 }); const says = `document.querySelector('[data-opd-says]').textContent`; const day = new Intl.DateTimeFormat('en-GB', { weekday: 'short', timeZone: 'Asia/Kolkata' }).format(new Date());
    const want = await p.eval(`(()=>{const w=document.querySelector('[data-week="skin"]');const h=w.querySelector('[data-day="${day}"]')?.dataset.hours;return h?'Yes, '+h:'Not today. Next on '})()`); ok('timetable: it answers for today', (await p.eval(says)).startsWith(want), [await p.eval(says), want]); ok('timetable: today is marked, once a week', day === 'Sun' || (await p.eval(`document.querySelectorAll('.opd-week .is-today').length`)) === 4);
    await p.eval(`document.querySelector('#opd-children').click()`); ok('timetable: another department, another answer', /children/.test(await p.eval(`document.querySelector('.opd-asks').textContent`)) && await p.eval(`document.querySelector('.opd-week-children').offsetHeight>40&&document.querySelector('.opd-week-skin').offsetHeight===0`)); await p.close();
  })(),
  (async () => { // the ten questions
    const p = await b.page(); await p.size(390, 844); await p.goto(H + '/resources/google-listing-check/', { settle: 400 }); const tap = (i, v) => p.eval(`document.querySelectorAll('[data-row]')[${i}].querySelector('[value=${v}]').click()`); ok('check: no result before an answer', await p.eval(`document.querySelector('[data-result]').hidden`));
    for (let i = 0; i < 10; i++) await tap(i, i === 2 || i === 5 ? 'no' : 'yes'); const r = await p.eval(`(()=>{const q=(s)=>document.querySelector(s);return{score:q('[data-score]').textContent,line:q('[data-line]').textContent,first:[...document.querySelectorAll('[data-first] li b')].map(e=>e.textContent),send:decodeURIComponent(q('[data-send]').href),share:decodeURIComponent(q('[data-share]').href)}})()`);
    ok('check: it counts', r.score === '8 of 10' && r.line === 'are right', r); ok('check: the phone comes before the category', r.first.join() === 'The phone number,The main category', r.first); ok('check: our message carries the list', r.send.startsWith('https://wa.me/919773456668?text=') && r.send.includes('To put right: the phone number, the main category.'), r.send); ok('check: the note for reception has no number of ours', r.share.startsWith('https://wa.me/?text=To put right on our Google listing') && !r.share.includes('97734'), r.share);
    ok('check: "No" says what to do, "Yes" does not', await p.eval(`(f=>f[2].offsetParent!==null&&f[0].offsetParent===null)([...document.querySelectorAll('.check-fix')])`)); await p.close();
  })(),
  (async () => { // the clients' words
    const p = await b.page(); await p.size(1440, 900); for (const [u, n] of [['/', 2], ['/contact/', 2], ['/services/healthcare-websites/', 1], ['/services/healthcare-content/', 1], ['/work/pramukh-dental/', 1]]) { await p.goto(H + u, { settle: 250 }); ok(`words: ${n} on ${u}, each leading to Google`, await p.eval(`(w=>w.length===${n}&&w.every(f=>f.querySelector('a').href.startsWith('https://www.google.com/maps?cid=')&&f.querySelector('blockquote').innerText.length>20))([...document.querySelectorAll('.words')])`)); } await p.close();
  })(),
]);
console.log(bad.length ? `${bad.length} FAILED: ${bad.join('; ')}` : 'all passed');
await b.close();
process.exit(bad.length ? 1 : 0);
