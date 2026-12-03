import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const PORT = 4397;
const CDP_PORT = 9297;
const BASE = `http://127.0.0.1:${PORT}`;
const URL = `${BASE}/en/doctors/`;
const OUT_DIR = path.resolve('scratch');
const CHROME_PROFILE = path.join(OUT_DIR, 'chrome-verify-profile-doctors');

fs.mkdirSync(CHROME_PROFILE, { recursive: true });

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function waitForHttp(url, timeoutMs = 60000) {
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
  serverProc = spawn(process.execPath, ['node_modules/astro/bin/astro.mjs', 'dev', '--port', String(PORT), '--host', '127.0.0.1'], {
    env: { ...process.env, ASTRO_TELEMETRY_DISABLED: '1' },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  await waitForHttp(URL, 60000);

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

  // Desktop 1440x900
  await cdp.send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  await sleep(400);

  // Screenshot 1: Hero
  const shotHero = await cdp.send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(OUT_DIR, 'doctors-hero-1440.png'), Buffer.from(shotHero.data, 'base64'));

  // Screenshot 2: 4 Info Cards
  await cdp.send('Runtime.evaluate', { expression: "document.querySelector('.nh-g4').closest('section').scrollIntoView({block:'center'})" });
  await sleep(300);
  const shotCards = await cdp.send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(OUT_DIR, 'doctors-cards-1440.png'), Buffer.from(shotCards.data, 'base64'));

  // Screenshot 3: Bottom CTA + Footer
  await cdp.send('Runtime.evaluate', { expression: "document.querySelector('.nh-doctors-close').scrollIntoView({block:'start'})" });
  await sleep(300);
  const shotCta = await cdp.send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(OUT_DIR, 'doctors-cta-footer-1440.png'), Buffer.from(shotCta.data, 'base64'));

  const metrics1440 = (await cdp.send('Runtime.evaluate', {
    returnByValue: true,
    expression: `(() => {
      const heroEyebrow = document.querySelector('.nh-hero .nh-eyebrow')?.innerText.trim();
      const heroH1 = document.querySelector('.nh-hero .nh-h1')?.innerText.trim();
      const heroLede = document.querySelector('.nh-hero .nh-lede')?.innerText.trim();
      const heroBtns = Array.from(document.querySelectorAll('.nh-hero .nh-btn')).map(b => ({ text: b.innerText.trim(), href: b.getAttribute('href') }));
      const cards = Array.from(document.querySelectorAll('.nh-g4 .nh-card'));
      const cardRects = cards.map(c => c.getBoundingClientRect());
      const closeSection = document.querySelector('.nh-doctors-close');
      const closeStack = closeSection.querySelector('.nh-stack').getBoundingClientRect();
      const closeActions = closeSection.querySelector('.nh-actions').getBoundingClientRect();
      const closeBtns = Array.from(closeSection.querySelectorAll('.nh-btn')).map(b => ({ text: b.innerText.trim(), href: b.getAttribute('href'), bg: getComputedStyle(b).backgroundColor }));
      return {
        overflowX: document.documentElement.scrollWidth > window.innerWidth,
        heroEyebrow,
        heroH1,
        heroLede,
        heroBtns,
        cardCount: cards.length,
        cardRows: new Set(cardRects.map(r => Math.round(r.top))).size,
        cardHeights: cardRects.map(r => Math.round(r.height)),
        cardTitles: cards.map(c => c.querySelector('h3')?.innerText.trim()),
        closeCenterDiff: Math.abs(Math.round((closeStack.top + closeStack.height/2) - (closeActions.top + closeActions.height/2))),
        closeSideBySide: closeActions.left > closeStack.right - 2,
        closeBtns,
      };
    })()`
  })).result.value;
  console.log('DOCTORS DESKTOP 1440:', JSON.stringify(metrics1440, null, 2));

  // Verify button targets return HTTP 200
  const linkStatuses = {};
  for (const b of [...metrics1440.heroBtns, ...metrics1440.closeBtns]) {
    if (!linkStatuses[b.href]) {
      const res = await fetch(`${BASE}${b.href}`);
      linkStatuses[b.href] = res.status;
    }
  }
  console.log('DOCTORS LINK HTTP:', JSON.stringify(linkStatuses));

  // Tablet 768x1024
  await cdp.send('Emulation.setDeviceMetricsOverride', { width: 768, height: 1024, deviceScaleFactor: 1, mobile: false });
  await sleep(300);
  const metrics768 = (await cdp.send('Runtime.evaluate', {
    returnByValue: true,
    expression: `(() => ({
      overflowX: document.documentElement.scrollWidth > window.innerWidth,
      cardRows: new Set(Array.from(document.querySelectorAll('.nh-g4 .nh-card')).map(c => Math.round(c.getBoundingClientRect().top))).size,
    }))()`
  })).result.value;
  console.log('DOCTORS TABLET 768:', JSON.stringify(metrics768));

  // Mobile 390x844
  await cdp.send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
  await sleep(300);
  const metrics390 = (await cdp.send('Runtime.evaluate', {
    returnByValue: true,
    expression: `(() => ({
      overflowX: document.documentElement.scrollWidth > window.innerWidth,
      cardRows: new Set(Array.from(document.querySelectorAll('.nh-g4 .nh-card')).map(c => Math.round(c.getBoundingClientRect().top))).size,
    }))()`
  })).result.value;
  console.log('DOCTORS MOBILE 390:', JSON.stringify(metrics390));

  cdp.close();
} finally {
  if (chromeProc) try { chromeProc.kill(); } catch {}
  if (serverProc) try { spawn('taskkill', ['/pid', String(serverProc.pid), '/T', '/F'], { shell: true }); } catch {}
}
