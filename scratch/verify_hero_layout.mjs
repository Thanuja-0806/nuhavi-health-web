import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const PORT = 4399;
const CDP_PORT = 9299;
const URL = `http://127.0.0.1:${PORT}/en/`;
const OUT_DIR = path.resolve('scratch');
const CHROME_PROFILE = path.join(OUT_DIR, 'chrome-verify-profile');

fs.mkdirSync(CHROME_PROFILE, { recursive: true });

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function waitForHttp(url, timeoutMs = 30000) {
  const start = Date.now();
  let lastErr = '';
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return true;
      lastErr = 'HTTP ' + res.status;
    } catch (e) {
      lastErr = String(e && e.cause ? e.cause : e);
    }
    await sleep(500);
  }
  throw new Error(`Timed out waiting for ${url} (${lastErr})`);
}

class CDP {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.id = 0;
    this.pending = new Map();
    this.ready = new Promise((resolve, reject) => {
      this.ws.addEventListener('open', resolve);
      this.ws.addEventListener('error', reject);
    });
    this.ws.addEventListener('message', (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(msg.error.message));
        else resolve(msg.result);
      }
    });
  }
  async send(method, params = {}) {
    await this.ready;
    const id = ++this.id;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
  close() {
    try { this.ws.close(); } catch {}
  }
}

let serverProc = null;
let chromeProc = null;

try {
  console.log('Starting Astro dev server...');
  serverProc = spawn(process.execPath, ['node_modules/astro/bin/astro.mjs', 'dev', '--port', String(PORT), '--host', '127.0.0.1'], {
    env: { ...process.env, ASTRO_TELEMETRY_DISABLED: '1' },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  serverProc.stdout.on('data', (d) => process.stdout.write('[astro] ' + d));
  serverProc.stderr.on('data', (d) => process.stderr.write('[astro-err] ' + d));
  await waitForHttp(URL, 60000);
  console.log('Astro dev server ready at', URL);

  chromeProc = spawn(CHROME, [
    '--headless=new',
    '--disable-gpu',
    `--remote-debugging-port=${CDP_PORT}`,
    `--user-data-dir=${CHROME_PROFILE}`,
    '--no-first-run',
    '--no-default-browser-check',
    'about:blank',
  ], { stdio: 'ignore' });

  await waitForHttp(`http://127.0.0.1:${CDP_PORT}/json/list`, 15000);
  const targets = await (await fetch(`http://127.0.0.1:${CDP_PORT}/json/list`)).json();
  const pageTarget = targets.find((t) => t.type === 'page') || targets[0];
  const cdp = new CDP(pageTarget.webSocketDebuggerUrl);

  await cdp.send('Page.enable');
  await cdp.send('Runtime.enable');
  await cdp.send('Page.navigate', { url: URL });
  await sleep(2500);

  const viewports = [
    { name: 'desktop-1440', width: 1440, height: 900, mobile: false },
    { name: 'desktop-1280', width: 1280, height: 800, mobile: false },
    { name: 'tablet-1024', width: 1024, height: 768, mobile: false },
    { name: 'tablet-768', width: 768, height: 1024, mobile: true },
    { name: 'mobile-390', width: 390, height: 844, mobile: true },
  ];

  for (const vp of viewports) {
    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: vp.width,
      height: vp.height,
      deviceScaleFactor: 1,
      mobile: vp.mobile,
    });
    await cdp.send('Runtime.evaluate', { expression: vp.mobile ? 'window.scrollTo(0, 200)' : 'window.scrollTo(0, 0)' });
    await sleep(500);

    const shot = await cdp.send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(OUT_DIR, `hero-${vp.name}.png`), Buffer.from(shot.data, 'base64'));
    if (vp.name === 'mobile-390') {
      await cdp.send('Runtime.evaluate', { expression: 'window.scrollTo(0, 0)' });
      await sleep(200);
      const topShot = await cdp.send('Page.captureScreenshot', { format: 'png' });
      fs.writeFileSync(path.join(OUT_DIR, `hero-${vp.name}-top.png`), Buffer.from(topShot.data, 'base64'));
    }

    const metricsRes = await cdp.send('Runtime.evaluate', {
      returnByValue: true,
      expression: `(() => {
        const wrap = document.querySelector('.nh-hero-world .nh-wrap');
        const copy = document.querySelector('.nh-hero-world .nh-hero-copy');
        const map = document.querySelector('.nh-hero-world .nh-map');
        const stage = document.querySelector('.nh-hero-world .nh-map-stage');
        const h1 = document.querySelector('.nh-hero-world .nh-h1');
        const btns = Array.from(document.querySelectorAll('.nh-hero-world .nh-btn'));
        const labels = Array.from(document.querySelectorAll('.nh-hero-world .nh-map-label'))
          .filter(el => getComputedStyle(el).display !== 'none')
          .map(el => ({ text: el.innerText.replace(/\\n/g, ' '), r: el.getBoundingClientRect().toJSON() }));

        const overlaps = [];
        for (let i = 0; i < labels.length; i++) {
          for (let j = i + 1; j < labels.length; j++) {
            const a = labels[i].r, b = labels[j].r;
            const ox = Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left));
            const oy = Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top));
            if (ox > 0 && oy > 0) overlaps.push([labels[i].text, labels[j].text, Math.round(ox), Math.round(oy)]);
          }
        }
        const stageR = stage.getBoundingClientRect();
        const clippedLabels = labels.filter(l => l.r.right > window.innerWidth || l.r.left < 0).map(l => l.text);
        const stageOverflows = labels.filter(l => l.r.right > stageR.right + 4 || l.r.left < stageR.left - 4).map(l => l.text);
        const copyR = copy.getBoundingClientRect();
        const mapR = map.getBoundingClientRect();
        const wrapR = wrap.getBoundingClientRect();

        return {
          innerWidth: window.innerWidth,
          scrollWidth: document.documentElement.scrollWidth,
          overflowX: document.documentElement.scrollWidth > window.innerWidth,
          wrap: { w: Math.round(wrapR.width), h: Math.round(wrapR.height) },
          copy: { x: Math.round(copyR.left), y: Math.round(copyR.top), w: Math.round(copyR.width), h: Math.round(copyR.height), centerY: Math.round(copyR.top + copyR.height/2) },
          map: { x: Math.round(mapR.left), y: Math.round(mapR.top), w: Math.round(mapR.width), h: Math.round(mapR.height), centerY: Math.round(mapR.top + mapR.height/2) },
          colSharePct: {
            left: Math.round((copyR.width / (copyR.width + mapR.width)) * 1000) / 10,
            right: Math.round((mapR.width / (copyR.width + mapR.width)) * 1000) / 10,
          },
          sideBySide: mapR.left >= copyR.right - 2,
          stackedBelow: mapR.top >= copyR.bottom - 2,
          centerYDiff: Math.abs(Math.round((copyR.top + copyR.height/2) - (mapR.top + mapR.height/2))),
          h1FontSize: getComputedStyle(h1).fontSize,
          buttonRows: new Set(btns.map(b => Math.round(b.getBoundingClientRect().top))).size,
          visibleLabels: labels.length,
          labelOverlaps: overlaps,
          clippedLabels,
          stageOverflows,
        };
      })()`
    });
    console.log(`\n=== ${vp.name} (${vp.width}x${vp.height}) ===`);
    console.log(JSON.stringify(metricsRes.result.value, null, 2));
  }

  cdp.close();
} finally {
  if (chromeProc) try { chromeProc.kill(); } catch {}
  if (serverProc) try { spawn('taskkill', ['/pid', String(serverProc.pid), '/T', '/F'], { shell: true }); } catch {}
}
