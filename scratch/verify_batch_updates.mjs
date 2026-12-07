import { spawn } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');
const SCRATCH = path.join(ROOT, 'scratch');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
};

function startStaticServer(port) {
  const server = http.createServer((req, res) => {
    const cleanUrl = (req.url || '/').split('?')[0];
    let filePath = path.join(DIST, decodeURIComponent(cleanUrl));
    if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
      filePath = path.join(filePath, 'index.html');
    } else if (!fs.existsSync(filePath) && fs.existsSync(filePath + '/index.html')) {
      filePath = filePath + '/index.html';
    }
    if (!fs.existsSync(filePath) || !filePath.startsWith(DIST)) {
      res.writeHead(404);
      res.end('Not found');
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
    fs.createReadStream(filePath).pipe(res);
  });
  return new Promise((resolve) => server.listen(port, '127.0.0.1', () => resolve(server)));
}

function findBrowser() {
  for (const p of [
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  ]) {
    if (fs.existsSync(p)) return p;
  }
  throw new Error('No browser found');
}

async function waitForHttp(url, timeoutMs = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const r = await fetch(url);
      if (r.ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 200));
  }
  throw new Error(`Timeout waiting for ${url}`);
}

class CDP {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.id = 0;
    this.pending = new Map();
    this.ready = new Promise((res, rej) => {
      this.ws.addEventListener('open', res, { once: true });
      this.ws.addEventListener('error', rej, { once: true });
    });
    this.ws.addEventListener('message', (ev) => {
      const m = JSON.parse(ev.data.toString());
      if (m.id && this.pending.has(m.id)) {
        const { res, rej } = this.pending.get(m.id);
        this.pending.delete(m.id);
        if (m.error) rej(new Error(m.error.message));
        else res(m.result);
      }
    });
  }
  async send(method, params = {}) {
    await this.ready;
    const id = ++this.id;
    return new Promise((res, rej) => {
      this.pending.set(id, { res, rej });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
  async evalExpr(expression) {
    const r = await this.send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
    if (r.exceptionDetails) throw new Error(JSON.stringify(r.exceptionDetails));
    return r.result?.value;
  }
  close() {
    this.ws.close();
  }
}

async function main() {
  const port = 4409;
  const cdpPort = 9309;
  const userDataDir = path.join(SCRATCH, 'chrome-batch');
  fs.rmSync(userDataDir, { recursive: true, force: true });
  const server = await startStaticServer(port);
  let chrome;
  let client;
  try {
    await waitForHttp(`http://127.0.0.1:${port}/en/`);
    chrome = spawn(findBrowser(), [
      '--headless=new',
      '--disable-gpu',
      '--no-sandbox',
      `--remote-debugging-port=${cdpPort}`,
      `--user-data-dir=${userDataDir}`,
      'about:blank',
    ], { stdio: 'ignore' });
    await waitForHttp(`http://127.0.0.1:${cdpPort}/json/version`);
    const tRes = await fetch(`http://127.0.0.1:${cdpPort}/json/new?about:blank`, { method: 'PUT' });
    const target = await tRes.json();
    client = new CDP(target.webSocketDebuggerUrl);
    await client.send('Page.enable');
    await client.send('Runtime.enable');

    // 1. Header check across widths
    await client.send('Page.navigate', { url: `http://127.0.0.1:${port}/en/` });
    await new Promise((r) => setTimeout(r, 900));
    const headerChecks = [];
    for (const w of [1440, 1366, 1280, 1200]) {
      await client.send('Emulation.setDeviceMetricsOverride', { width: w, height: 800, deviceScaleFactor: 1, mobile: false });
      await new Promise((r) => setTimeout(r, 250));
      const info = await client.evalExpr(`(() => {
        const logoTop = document.querySelector('.header-brand-top')?.getBoundingClientRect();
        const tagline = document.querySelector('.header-brand-tagline');
        const taglineRect = tagline?.getBoundingClientRect();
        const tops = Array.from(document.querySelectorAll('.desktop-nav .nav-item .nav-link')).map(el => Math.round(el.getBoundingClientRect().top));
        return {
          width: window.innerWidth,
          overflow: document.documentElement.scrollWidth > window.innerWidth,
          taglineText: tagline?.textContent?.trim() || null,
          taglineBelowLogo: Boolean(logoTop && taglineRect && taglineRect.top >= logoTop.bottom - 1),
          navSingleRow: tops.length > 0 && Math.max(...tops) - Math.min(...tops) <= 2,
          headerHeight: Math.round(document.querySelector('.header-main-row')?.getBoundingClientRect().height || 0),
        };
      })()`);
      headerChecks.push(info);
    }

    // 2. Desktop 1440 checks for the updated pages + screenshots
    await client.send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });

    // Hospitals
    await client.send('Page.navigate', { url: `http://127.0.0.1:${port}/en/hospitals/` });
    await new Promise((r) => setTimeout(r, 700));
    const hospitals = await client.evalExpr(`({
      h1: document.querySelector('h1')?.textContent?.trim(),
      overflow: document.documentElement.scrollWidth > window.innerWidth,
    })`);

    // Medical camps
    await client.send('Page.navigate', { url: `http://127.0.0.1:${port}/en/medical-camps/` });
    await new Promise((r) => setTimeout(r, 700));
    await client.evalExpr(`document.querySelector('.nh-camps-intro-grid')?.scrollIntoView({ behavior: 'instant', block: 'center' })`);
    await new Promise((r) => setTimeout(r, 300));
    const camps = await client.evalExpr(`(() => {
      const grid = document.querySelector('.nh-camps-intro-grid');
      const left = grid?.children[0]?.getBoundingClientRect();
      const right = grid?.children[1]?.getBoundingClientRect();
      return {
        overflow: document.documentElement.scrollWidth > window.innerWidth,
        leftTitle: grid?.children[0]?.querySelector('h2')?.textContent?.trim(),
        rightEyebrow: grid?.children[1]?.querySelector('.nh-eyebrow')?.textContent?.trim(),
        rightTitle: grid?.children[1]?.querySelector('h2')?.textContent?.trim(),
        rightBtn: grid?.children[1]?.querySelector('.nh-btn-primary')?.textContent?.trim(),
        rightGhost: grid?.children[1]?.querySelector('.nh-btn-ghost')?.textContent?.trim(),
        partnerToRight: Boolean(left && right && right.left >= left.right - 2 && Math.abs(right.top - left.top) < 60),
      };
    })()`);
    const sCamps = await client.send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(SCRATCH, 'verify-camps-1440.png'), Buffer.from(sCamps.data, 'base64'));

    // Contact
    await client.send('Page.navigate', { url: `http://127.0.0.1:${port}/en/contact/` });
    await new Promise((r) => setTimeout(r, 700));
    const contact = await client.evalExpr(`(() => {
      const heroLinks = Array.from(document.querySelectorAll('.nh-channel-actions a')).map(a => ({
        text: a.textContent?.trim(),
        href: a.getAttribute('href'),
        hasSvg: Boolean(a.querySelector('svg')),
      }));
      const routeCards = Array.from(document.querySelectorAll('.nh-g3 .nh-card')).map(c => ({
        kicker: c.querySelector('.nh-card-kicker')?.textContent?.trim(),
        title: c.querySelector('h3')?.textContent?.trim(),
        desc: c.querySelector('.nh-muted')?.textContent?.trim(),
        more: c.querySelector('.nh-more')?.textContent?.trim(),
        href: c.getAttribute('href'),
      }));
      return {
        overflow: document.documentElement.scrollWidth > window.innerWidth,
        heroMsg: document.querySelector('.nh-hero .nh-lede')?.textContent?.trim(),
        heroLinks,
        routeCards,
        hasReferADoctor: (document.body?.innerText || '').includes('Refer a doctor'),
      };
    })()`);
    const sContact = await client.send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(SCRATCH, 'verify-contact-1440.png'), Buffer.from(sContact.data, 'base64'));

    // For Families in India
    await client.send('Page.navigate', { url: `http://127.0.0.1:${port}/en/for-families-in-india/` });
    await new Promise((r) => setTimeout(r, 700));
    const families = await client.evalExpr(`({
      overflow: document.documentElement.scrollWidth > window.innerWidth,
      h1: document.querySelector('h1')?.textContent?.trim(),
      actions: Array.from(document.querySelectorAll('.hero-actions a')).map(a => ({
        text: a.textContent?.trim(),
        href: a.getAttribute('href'),
        hasSvg: Boolean(a.querySelector('svg')),
      })),
    })`);
    const sFam = await client.send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(SCRATCH, 'verify-families-1440.png'), Buffer.from(sFam.data, 'base64'));

    // How it works
    await client.send('Page.navigate', { url: `http://127.0.0.1:${port}/en/how-it-works/` });
    await new Promise((r) => setTimeout(r, 700));
    const hiw = await client.evalExpr(`(() => {
      const copy = document.querySelector('.nh-hero-grid .nh-hero-copy')?.getBoundingClientRect();
      const aside = document.querySelector('.nh-hero-grid .nh-hero-aside')?.getBoundingClientRect();
      return {
        overflow: document.documentElement.scrollWidth > window.innerWidth,
        h1: document.querySelector('h1')?.textContent?.trim(),
        actions: Array.from(document.querySelectorAll('.nh-hero-copy .nh-actions a')).map(a => ({
          text: a.textContent?.trim(),
          href: a.getAttribute('href'),
          hasSvg: Boolean(a.querySelector('svg')),
        })),
        hasAsideVideo: Boolean(document.querySelector('.nh-hero-aside .video-player-card, .nh-hero-aside video, .nh-hero-aside [data-video-id]')),
        videoToRight: Boolean(copy && aside && aside.left >= copy.right - 2),
      };
    })()`);
    const sHiw = await client.send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(SCRATCH, 'verify-hiw-1440.png'), Buffer.from(sHiw.data, 'base64'));

    // Mobile 390 checks
    await client.send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
    const mobileChecks = [];
    for (const p of ['/en/', '/en/medical-camps/', '/en/contact/', '/en/for-families-in-india/', '/en/how-it-works/']) {
      await client.send('Page.navigate', { url: `http://127.0.0.1:${port}${p}` });
      await new Promise((r) => setTimeout(r, 700));
      const m = await client.evalExpr(`({
        overflow: document.documentElement.scrollWidth > window.innerWidth,
        taglineVisible: Boolean(document.querySelector('.header-brand-tagline')?.offsetHeight > 0),
      })`);
      mobileChecks.push({ path: p, ...m });
    }

    console.log(JSON.stringify({ headerChecks, hospitals, camps, contact, families, hiw, mobileChecks }, null, 2));
  } finally {
    client?.close();
    chrome?.kill();
    server?.close();
    try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch {}
  }
}

main().catch((e) => { console.error(e); process.exit(1); });
