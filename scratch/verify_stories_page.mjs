import { spawn } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');
const SCRATCH = path.join(ROOT, 'scratch');
fs.mkdirSync(SCRATCH, { recursive: true });

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.ico': 'image/x-icon',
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
  const candidates = [
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    path.join(process.env.LOCALAPPDATA || '', 'Google\\Chrome\\Application\\chrome.exe'),
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  ];
  for (const p of candidates) {
    if (p && fs.existsSync(p)) return p;
  }
  throw new Error('No Chrome/Edge executable found');
}

async function waitForHttp(url, timeoutMs = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error(`Timed out waiting for ${url}`);
}

class CDPClient {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.id = 0;
    this.pending = new Map();
    this.ready = new Promise((resolve, reject) => {
      this.ws.addEventListener('open', resolve, { once: true });
      this.ws.addEventListener('error', reject, { once: true });
    });
    this.ws.addEventListener('message', (ev) => {
      const msg = JSON.parse(ev.data.toString());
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
  async evalExpr(expression) {
    const res = await this.send('Runtime.evaluate', {
      expression,
      returnByValue: true,
      awaitPromise: true,
    });
    if (res.exceptionDetails) {
      throw new Error(JSON.stringify(res.exceptionDetails));
    }
    return res.result?.value;
  }
  close() {
    this.ws.close();
  }
}

async function main() {
  const port = 4398;
  const cdpPort = 9298;
  const userDataDir = path.join(SCRATCH, 'chrome-profile-stories');
  fs.rmSync(userDataDir, { recursive: true, force: true });

  const server = await startStaticServer(port);
  let chrome;
  let client;
  try {
    await waitForHttp(`http://127.0.0.1:${port}/en/stories/`);
    chrome = spawn(
      findBrowser(),
      [
        '--headless=new',
        '--disable-gpu',
        '--no-sandbox',
        `--remote-debugging-port=${cdpPort}`,
        `--user-data-dir=${userDataDir}`,
        'about:blank',
      ],
      { stdio: ['ignore', 'pipe', 'pipe'] }
    );
    await waitForHttp(`http://127.0.0.1:${cdpPort}/json/version`);
    const targetRes = await fetch(`http://127.0.0.1:${cdpPort}/json/new?about:blank`, { method: 'PUT' });
    const target = await targetRes.json();
    client = new CDPClient(target.webSocketDebuggerUrl);
    await client.send('Page.enable');
    await client.send('Runtime.enable');

    // Desktop 1440x900
    await client.send('Emulation.setDeviceMetricsOverride', {
      width: 1440,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false,
    });
    await client.send('Page.navigate', { url: `http://127.0.0.1:${port}/en/stories/` });
    await new Promise((r) => setTimeout(r, 1400));

    const desktopReport = await client.evalExpr(`(() => {
      const text = document.body.innerText;
      const cardsGrid = document.querySelector('.cards-grid');
      const cards = Array.from(document.querySelectorAll('.story-card')).map(c => ({
        specialty: c.querySelector('.specialty-pill')?.textContent?.trim(),
        badge: c.querySelector('.fictional-tag')?.textContent?.trim(),
        rating: c.querySelector('.rating-label')?.textContent?.trim() || null,
        headline: c.querySelector('.card-headline')?.textContent?.trim(),
        name: c.querySelector('.author-name')?.textContent?.trim(),
        location: c.querySelector('.author-location')?.textContent?.trim(),
      }));
      const featPane = document.querySelector('.featured-navy-pane');
      const canvasEl = document.querySelector('.stories-canvas');
      return {
        overflow: document.documentElement.scrollWidth > window.innerWidth,
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
        canvasBg: canvasEl ? getComputedStyle(canvasEl).backgroundColor : null,
        featuredNavyBg: featPane ? getComputedStyle(featPane).backgroundColor : null,
        gridColumns: cardsGrid ? getComputedStyle(cardsGrid).gridTemplateColumns : null,
        heroHeading: document.querySelector('#patient-journeys-heading')?.textContent?.trim().replace(/\s+/g, ' '),
        pillsText: Array.from(document.querySelectorAll('.check-pill')).map(el => el.textContent?.trim()),
        topDisclaimerText: document.querySelector('.disclaimer-strip p')?.textContent?.trim(),
        featuredHeading: document.querySelector('#featured-tumour-board-heading')?.textContent?.trim(),
        hasTopDisclaimer: Boolean(document.querySelector('.disclaimer-strip')),
        hasBottomFootnote: Boolean(document.querySelector('.bottom-footnote')),
        ethicalSectionCount: document.querySelectorAll('.ethical-card-section').length,
        ctaHeading: document.querySelector('#stories-cta-heading')?.textContent?.trim(),
        cards,
        ngoziExact: text.includes("Ngozi A.") && text.includes("Lagos, Nigeria") && text.includes("No hidden ‘extras’ this time."),
        farrukhExact: text.includes("Farrukh R. · Spouse") && text.includes("Dushanbe, Tajikistan") && text.includes("I finally understood what I was signing."),
      };
    })()`);

    const shotTop = await client.send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(SCRATCH, 'stories-top-1440.png'), Buffer.from(shotTop.data, 'base64'));

    await client.evalExpr(`document.querySelector('.cards-grid-wrap')?.scrollIntoView({ behavior: 'instant', block: 'center' })`);
    await new Promise((r) => setTimeout(r, 400));
    const shotCards = await client.send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(SCRATCH, 'stories-cards-1440.png'), Buffer.from(shotCards.data, 'base64'));

    await client.evalExpr(`document.querySelector('.cta-banner-wrap')?.scrollIntoView({ behavior: 'instant', block: 'center' })`);
    await new Promise((r) => setTimeout(r, 400));
    const shotCta = await client.send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(SCRATCH, 'stories-cta-1440.png'), Buffer.from(shotCta.data, 'base64'));

    // Mobile 390x844
    await client.send('Emulation.setDeviceMetricsOverride', {
      width: 390,
      height: 844,
      deviceScaleFactor: 2,
      mobile: true,
    });
    await client.send('Page.navigate', { url: `http://127.0.0.1:${port}/en/stories/` });
    await new Promise((r) => setTimeout(r, 1200));

    const mobileReport = await client.evalExpr(`(() => {
      document.querySelector('.featured-split-card')?.scrollIntoView({ behavior: 'instant', block: 'start' });
      return {
        overflow: document.documentElement.scrollWidth > window.innerWidth,
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
        mobileColumns: getComputedStyle(document.querySelector('.cards-grid')).gridTemplateColumns,
      };
    })()`);
    await new Promise((r) => setTimeout(r, 400));
    const shotMobile = await client.send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(SCRATCH, 'stories-mobile-390.png'), Buffer.from(shotMobile.data, 'base64'));

    console.log(JSON.stringify({ desktopReport, mobileReport }, null, 2));
  } finally {
    client?.close();
    chrome?.kill();
    server?.close();
    try {
      fs.rmSync(userDataDir, { recursive: true, force: true });
    } catch {}
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
