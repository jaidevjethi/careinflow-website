/**
 * Uses every control on the built site the way a visitor would: the calculator,
 * the message helper, the menus, the keyboard, the tabs, scripts switched off,
 * reduced motion. It never opens WhatsApp and sends nothing: the one link it
 * presses is stopped before it leaves the browser.
 *
 *   node scripts/qa/tools.mjs http://localhost:4322
 *
 * The rupee figures below are read off the screen on purpose. After a price
 * change, update them: a test that recomputed the total would only prove the
 * sum agrees with itself.
 */
import { launch, sleep } from './browser.mjs';
const base = process.argv[2] ?? 'http://localhost:4322'; const ok = []; const bad = [];
const t = (n, c, d = '') => (c ? ok : bad).push(n + (c ? '' : ' :: ' + JSON.stringify(d).slice(0, 260)));
const b = await launch();
const key = async (p, k, code = k, mods = 0) => { const v = { Tab: 9, Enter: 13, ArrowDown: 40, ArrowRight: 39, Escape: 27, ' ': 32 }[k]; for (const type of ['keyDown', 'keyUp']) await p.send('Input.dispatchKeyEvent', { type, key: k, code, windowsVirtualKeyCode: v, modifiers: mods, ...(type === 'keyDown' && k === ' ' ? { text: ' ' } : {}), ...(type === 'keyDown' && k === 'Enter' ? { text: '\r' } : {}) }); await sleep(40); };
let g = 0; const run = async (fn) => { const id = ++g; const p = await b.page(); const n0 = ok.length + bad.length; let timer; try { await Promise.race([fn(p), new Promise((_, j) => { timer = setTimeout(() => j(new Error('group ' + id + ' stuck, last ok: ' + ok.at(-1))), 35000); })]); } catch (e) { bad.push('THREW ' + e.message.slice(0, 200)); } clearTimeout(timer); await Promise.race([p.close(), sleep(1500)]); };
const R = (p, js) => p.eval(js);

await Promise.all([
  run(async (p) => { // calculator
    await p.size(1440); await p.goto(base + '/pricing/', { settle: 400 });
    const pick = (n, v) => R(p, `(()=>{const e=document.querySelector('#estimator [name=${n}][value="${v}"]');e.click();return e.checked})()`);
    // A total counts to its new figure: read it once it has arrived.
    const arrived = () => R(p, `new Promise(r=>{const t0=performance.now();(function look(){const ok=[...document.querySelectorAll('#estimator .est-total')].every(e=>e.textContent.replace(/\\D/g,'')===(e.dataset.now??'').replace(/^0$/,''));if(ok||performance.now()-t0>3000)r(ok);else setTimeout(look,40)})()})`);
    const read = async () => (await arrived(), R(p, `(()=>{const f=document.querySelector('#estimator');const v=(s)=>{const e=f.querySelector(s);return e.closest('[hidden]')?null:e.textContent.trim()};return {once:v('[data-once]'),monthly:v('[data-monthly]'),lines:[...f.querySelectorAll('[data-once-lines] li,[data-monthly-lines] li')].filter(e=>!e.closest('[hidden]')).map(e=>e.innerText.replace(/\\s+/g,' ')),quoted:v('[data-quoted]'),others:v('[data-others]'),incl:v('[data-included]'),shown:[...f.querySelectorAll('[data-for]')].filter(e=>!e.hidden&&!e.closest('[hidden]')).map(e=>e.dataset.for),care:[...f.querySelectorAll('[data-care]')].filter(e=>!e.hidden).map(e=>e.dataset.care),msg:decodeURIComponent(f.querySelector('[data-send]').href.split('?text=')[1]||''),status:f.querySelector('[data-status]').textContent}})()`));
    let r = await read(); t('calculator visible and opens on the smallest website', r.once === 'from ₹18,999' && r.monthly === null, r);
    await pick('situation', 'replace'); await pick('build', 'practice-website-google'); r = await read();
    t('replacement: domain question gone, redirects included', !r.shown.includes('domain') && /Redirects/.test(r.incl) && r.once === 'from ₹34,999', r);
    await R(p, `document.querySelectorAll('#estimator [data-step="1"]')[0].click();document.querySelectorAll('#estimator [data-step="1"]')[0].click()`); await R(p, `document.querySelector('#estimator [name=gujarati]').click()`); r = await read();
    t('extra pages and Gujarati add up', r.once === 'from ₹49,996', r);
    await pick('care', 'google'); await pick('content', 'content-growth'); r = await read(); t('monthly lines add up', r.monthly === '₹16,998', r);
    t('screen reader status speaks both totals', /49,996 once/.test(r.status) && /16,998 a month/.test(r.status), r.status);
    t('message names the choices and the totals', /completely new one on the same domain/.test(r.msg) && /49,996/.test(r.msg) && /Clinic name and city: $/.test(r.msg), r.msg);
    await pick('situation', 'no-website'); r = await read(); t('content or Google only: no website price, website care refused', !r.shown.includes('build') && r.care.join() === 'none,listing' && r.once === null, r);
    await pick('care', 'listing'); r = await read(); t('listing care is quoted, never zero', /listing care/i.test(r.quoted) , r);
    await pick('situation', 'first'); await pick('build', 'multi-specialty'); r = await read(); t('hospital: no page counter, Gujarati quoted', !r.shown.includes('extraPages') && /Gujarati/.test(r.quoted ?? ''), r);
    await pick('domain', 'need'); r = await read(); t('new domain is listed under other companies', /new domain/i.test(r.others), r.others);
    await R(p, `(()=>{const i=document.querySelector('#estimator [name=extraPages]');i.value='-5';i.dispatchEvent(new Event('input',{bubbles:true}))})()`); r = await read(); t('odd typing never breaks a total', !/NaN|undefined|-/.test((r.once ?? '') + (r.monthly ?? '')), r);
  }),
  run(async (p) => { // enquiry helper
    await p.size(390, 844); await p.goto(base + '/contact/', { settle: 400 });
    const S = `({v:document.querySelector('#enquiry').hidden,pre:document.querySelector('[data-preview]').textContent,href:document.querySelector('[data-open]').getAttribute('href'),ask:document.querySelector('[data-ask-label]').textContent,mask:!!document.querySelector('#enquiry').closest('[data-clarity-mask=true]')})`;
    let r = await R(p, S); t('helper shows with a message ready', !r.v && r.pre.startsWith('Hi CareInflow'), r);
    await R(p, `document.querySelector('#enquiry [value=rebuild]').click();const f=document.querySelector('#enquiry');f.clinic.value='Test Clinic';f.city.value='Surat';f.detail.value='example.com';f.city.dispatchEvent(new Event('input',{bubbles:true}));0`);
    r = await R(p, S); t('helper writes what was typed', /example\.com\. Clinic: Test Clinic, Surat\./.test(r.pre) && r.ask === 'Your website address', r);
    t('typed words never reach a link in the page', !/Test|Surat|example/.test(await R(p, `[...document.querySelectorAll('a')].map(a=>a.getAttribute('href')).join(' ')`)) , r.href);
    t('helper is masked from session replay', r.mask);
    let went = ''; await p.send('Fetch.enable', { patterns: [{ urlPattern: '*wa.me*' }] }); p.on('Fetch.requestPaused', (e) => { went = e.request.url; p.send('Fetch.failRequest', { requestId: e.requestId, errorReason: 'Aborted' }).catch(() => {}); });
    await R(p, `document.querySelector('[data-open]').click()`); await sleep(500); t('the button would open WhatsApp with that message (blocked before leaving)', decodeURIComponent(went).includes('Test Clinic, Surat'), went);
  }),
  run(async (p) => { // menus and keyboard
    await p.size(390, 844); await p.goto(base + '/', { settle: 300 });
    const btn = `document.querySelector('header button[aria-expanded]:not([hidden])')`;
    const vis = await R(p, `(()=>{const bs=[...document.querySelectorAll('header button')].filter(b=>b.offsetParent);const m=bs.at(-1);m.click();return {n:bs.length,exp:m.getAttribute('aria-expanded')}})()`); await sleep(350);
    t('phone menu opens', vis.exp === 'true' || (await R(p, `[...document.querySelectorAll('header button')].some(b=>b.getAttribute('aria-expanded')==='true')`)), vis);
    const links = await R(p, `[...document.querySelectorAll('header a[href]')].filter(a=>a.offsetParent&&a.getBoundingClientRect().height>0).map(a=>a.textContent.trim())`); t('phone menu lists services and pricing', links.some((l) => /Website redesign/.test(l)) && links.some((l) => /Pricing/.test(l)), links);
    await key(p, 'Escape'); await sleep(250); t('Escape closes it', await R(p, `[...document.querySelectorAll('header button')].every(b=>b.getAttribute('aria-expanded')!=='true')`));
    await p.size(1440); await p.goto(base + '/', { settle: 300 });
    await key(p, 'Tab'); t('first Tab is Skip to content', /Skip to content/.test(await R(p, `document.activeElement.textContent`)));
    const seen = []; for (let i = 0; i < 26; i++) { await key(p, 'Tab'); seen.push(await R(p, `(()=>{const e=document.activeElement;const r=e.getBoundingClientRect();const s=getComputedStyle(e);const lab=e.closest('label');const ls=lab?getComputedStyle(lab):s;return {t:(e.getAttribute('aria-label')||e.textContent||e.value||'').trim().slice(0,28),vis:r.width>0||!!lab,ring:(s.outlineStyle!=='none'&&parseFloat(s.outlineWidth)>0)||s.boxShadow!=='none'||(ls.outlineStyle!=='none'&&parseFloat(ls.outlineWidth)>0)}})()`)); }
    t('every stop of the keyboard is visible with a focus ring', seen.every((s) => s.vis && s.ring), seen.filter((s) => !s.vis || !s.ring));
    await R(p, `document.querySelector('#pp-website').focus()`); await key(p, 'ArrowDown'); await sleep(80);
    t('arrow keys change the patient phone', await R(p, `new Promise(r=>setTimeout(r,500)).then(()=>document.querySelector('#pp-instagram').checked && getComputedStyle(document.querySelector('.pp-panel-instagram')).visibility==='visible' && getComputedStyle(document.querySelector('.pp-panel-website')).visibility==='hidden')`));
    const c = await R(p, `(async()=>{const r=document.querySelector('[data-carousel-row]');const b=document.querySelector('[data-carousel] [data-dir="1"]');const shown=!!b.offsetParent;const before=r.scrollLeft;b.click();await new Promise(x=>setTimeout(x,700));return {shown,moved:r.scrollLeft>before}})()`); t('carousel button moves the slides', !c.shown || c.moved, c);
    const d = await R(p, `(()=>{const d=document.querySelector('main details');d.querySelector('summary').click();return d.open})()`); t('a question opens', d);
    await p.goto(base + '/work/', { settle: 300 });
    await R(p, `document.querySelector('#stage-en').click()`); t('language switch swaps the client site', await R(p, `new Promise(r=>{const t0=performance.now();(function look(){const done=getComputedStyle(document.querySelector('.stage-view-en')).opacity==='1' && getComputedStyle(document.querySelector('.stage-view-gu')).visibility==='hidden';if(done||performance.now()-t0>2000)r(done);else setTimeout(look,50)})()})`));
  }),
  run(async (p) => { // no scripts
    await p.send('Emulation.setScriptExecutionDisabled', { value: true }); await p.size(390, 844); await p.goto(base + '/contact/', { settle: 200 }); await p.send('Emulation.setScriptExecutionDisabled', { value: false });
    t('contact works with scripts off: seven WhatsApp links', (await R(p, `[...document.querySelectorAll('.eh noscript')].length`)) >= 1 && (await R(p, `document.querySelectorAll('.eh a[href*="wa.me"]').length`)) >= 7, await R(p, `document.querySelectorAll('.eh a[href*="wa.me"]').length`));
    await p.send('Emulation.setScriptExecutionDisabled', { value: true }); await p.goto(base + '/', { settle: 200 }); await p.send('Emulation.setScriptExecutionDisabled', { value: false });
    t('homepage content is visible with scripts off', await R(p, `[...document.querySelectorAll('main h2')].every(h=>getComputedStyle(h).opacity==='1'&&h.getBoundingClientRect().height>0)`));
  }),
  run(async (p) => { // reduced motion, prefills, redirects, anchors
    await p.reducedMotion(true); await p.size(1440); await p.goto(base + '/', { settle: 300 });
    t('reduced motion: nothing is animating', (await R(p, `document.getAnimations().filter(a=>a.playState==='running').length`)) === 0);
    const all = []; for (const u of ['/', '/pricing/', '/contact/', '/about/', '/services/website-rebuild/', '/services/reel-editing/', '/areas/surat/', '/specialties/multi-specialty-hospitals/', '/international/', '/work/']) { await p.goto(base + u, { settle: 40 }); all.push(...(await R(p, `[...document.querySelectorAll('a[href*="wa.me"]')].map(a=>a.href)`))); }
    t('every WhatsApp link goes to 97734 56668', all.length > 30 && all.every((h) => h.startsWith('https://wa.me/919773456668')), all.find((h) => !h.startsWith('https://wa.me/919773456668')));
    t('no message promises a rank or asks for repair work', !all.some((h) => /guarantee|repair|fix my website|takeover/i.test(decodeURIComponent(h))));
  }),
]);
await Promise.race([b.close(), sleep(3000)]);
console.log(`${ok.length} passed, ${bad.length} failed`); for (const x of bad) console.log('FAIL ' + x); process.exitCode = bad.length ? 1 : 0;

process.exit(bad.length ? 1 : 0);
