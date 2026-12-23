/**
 * A small driver for headless Chrome, with no packages: Node 22 has WebSocket
 * built in. It opens a throwaway profile, so nothing here touches anybody's own
 * browser or sign-ins. Set CHROME if yours is not in the usual place.
 */
import { spawn } from 'node:child_process';
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';

const CHROME =
  process.env.CHROME ??
  { win32: 'C:/Program Files/Google/Chrome/Application/chrome.exe', darwin: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' }[process.platform] ??
  'google-chrome';
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export async function launch({ port = 9333 + Math.floor(Math.random() * 500), windowSize = '1440,900' } = {}) {
  const profile = mkdtempSync(join(tmpdir(), 'ci-cdp-'));
  const proc = spawn(CHROME, [
    '--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run', '--no-default-browser-check',
    '--disable-extensions', '--mute-audio', `--window-size=${windowSize}`,
    `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, 'about:blank',
  ], { stdio: 'ignore' });
  let version;
  for (let i = 0; i < 80; i++) {
    try { version = await (await fetch(`http://127.0.0.1:${port}/json/version`)).json(); break; } catch { await sleep(150); }
  }
  if (!version) throw new Error('Chrome did not start');
  return {
    port, version,
    async page() {
      const bw = new WebSocket(version.webSocketDebuggerUrl);
      await new Promise((r, j) => { bw.onopen = r; bw.onerror = j; });
      const targetId = await new Promise((r) => { bw.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id === 1) r(d.result.targetId); }; bw.send(JSON.stringify({ id: 1, method: 'Target.createTarget', params: { url: 'about:blank', newWindow: true, width: 1440, height: 900 } })); });
      bw.close();
      const t = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find((x) => x.id === targetId);
      return connect(t.webSocketDebuggerUrl, t.id, port);
    },
    async close() { proc.kill(); await sleep(400); try { rmSync(profile, { recursive: true, force: true }); } catch {} },
  };
}

async function connect(url, id, port) {
  const ws = new WebSocket(url);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  let n = 0; const pending = new Map(); const listeners = new Map();
  ws.onmessage = (m) => {
    const d = JSON.parse(m.data);
    if (d.id) { const p = pending.get(d.id); pending.delete(d.id); d.error ? p.rej(new Error(`${p.method}: ${d.error.message}`)) : p.res(d.result); }
    else for (const fn of listeners.get(d.method) ?? []) fn(d.params);
  };
  const send = (method, params = {}) => new Promise((res, rej) => { const i = ++n; pending.set(i, { res, rej, method }); ws.send(JSON.stringify({ id: i, method, params })); });
  const on = (ev, fn) => { if (!listeners.has(ev)) listeners.set(ev, []); listeners.get(ev).push(fn); };
  await send('Page.enable'); await send('Runtime.enable'); await send('Network.enable');
  const page = {
    send, on,
    async size(width, height = 900, { mobile = width < 768, dpr = 1 } = {}) {
      await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: dpr, mobile });
      await send('Emulation.setTouchEmulationEnabled', { enabled: mobile });
    },
    async reducedMotion(on = true) { await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: on ? 'reduce' : 'no-preference' }] }); },
    async goto(u, { settle = 350 } = {}) {
      const loaded = new Promise((r) => { const f = () => r(); on('Page.loadEventFired', f); });
      const nav = await send('Page.navigate', { url: u });
      if (nav.errorText) throw new Error(`${u}: ${nav.errorText}`);
      await Promise.race([loaded, sleep(20000)]);
      await sleep(settle);
    },
    async eval(expression) {
      const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
      if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? r.exceptionDetails.text);
      return r.result.value;
    },
    /** Walk the page so every lazy image has loaded, then return to the top. */
    async warm() {
      await page.eval(`(async()=>{document.querySelectorAll('img[loading=lazy]').forEach(i=>i.loading='eager');const h=()=>document.documentElement.scrollHeight;for(let y=0;y<h();y+=700){window.scrollTo({top:y,behavior:'instant'});await new Promise(r=>setTimeout(r,45));}await Promise.all([...document.images].map(i=>i.complete?0:new Promise(r=>{i.onload=i.onerror=r;setTimeout(r,2500)})));window.scrollTo({top:0,behavior:'instant'});await new Promise(r=>setTimeout(r,120));return h()})()`);
    },
    async shot(file, { full = true, format = 'jpeg', quality = 82, clip } = {}) {
      mkdirSync(dirname(file), { recursive: true });
      let params = { format, ...(format === 'jpeg' ? { quality } : {}) };
      if (clip) params = { ...params, clip: { scale: 1, ...clip }, captureBeyondViewport: true };
      else if (full) {
        const { cssContentSize: s } = await send('Page.getLayoutMetrics');
        params = { ...params, captureBeyondViewport: true, clip: { x: 0, y: 0, width: s.width, height: Math.min(s.height, 16000), scale: 1 } };
      }
      const { data } = await send('Page.captureScreenshot', params);
      writeFileSync(file, Buffer.from(data, 'base64'));
      return file;
    },
    async close() { ws.close(); await fetch(`http://127.0.0.1:${port}/json/close/${id}`).catch(() => {}); },
  };
  return page;
}
