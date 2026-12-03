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
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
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

async function waitForHttp(url, timeoutMs = 20000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 300));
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
  const previewPort = 4397;
  const cdpPort = 9297;
  const userDataDir = path.join(SCRATCH, 'chrome-profile-verify');
  fs.rmSync(userDataDir, { recursive: true, force: true });

  const server = await startStaticServer(previewPort);

  let chrome;
  let client;
  try {
    await waitForHttp(`http://127.0.0.1:${previewPort}/en/medical-camps/`);

    const browserPath = findBrowser();
    chrome = spawn(
      browserPath,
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

    // 1. Verify /en/medical-camps/ at desktop 1440x900 (top + map section)
    await client.send('Emulation.setDeviceMetricsOverride', {
      width: 1440,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false,
    });
    await client.send('Page.navigate', { url: `http://127.0.0.1:${previewPort}/en/medical-camps/` });
    await new Promise((r) => setTimeout(r, 1500));

    const shotTop = await client.send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(SCRATCH, 'camps-top-1440.png'), Buffer.from(shotTop.data, 'base64'));

    const desktopMetrics = await client.evalExpr(`(() => {
      const heroEl = document.querySelector('.nh-hero');
      const hero = heroEl?.getBoundingClientRect();
      const partnerEl = document.querySelector('.nh-partner-light');
      const partner = partnerEl?.getBoundingClientRect();
      const nextAfterPartner = partnerEl?.nextElementSibling;
      const footerEl = document.querySelector('.nhx-foot.site-footer');
      const partnerBg = partnerEl ? getComputedStyle(partnerEl).backgroundColor : null;
      const partnerHeadingColor = partnerEl?.querySelector('h2') ? getComputedStyle(partnerEl.querySelector('h2')).color : null;
      const heroBorderBottom = heroEl ? getComputedStyle(heroEl).borderBottomWidth : null;
      const partnerBorderTop = partnerEl ? getComputedStyle(partnerEl).borderTopWidth : null;
      const partnerBorderBottom = partnerEl ? getComputedStyle(partnerEl).borderBottomWidth : null;
      const nextBorderTop = nextAfterPartner ? getComputedStyle(nextAfterPartner).borderTopWidth : null;
      const footerBg = footerEl ? getComputedStyle(footerEl).backgroundColor : null;
      const grid = document.querySelector('.nh-camps-intro-grid');
      const left = grid?.children[0]?.getBoundingClientRect();
      const mapCard = document.querySelector('.nh-africa-map-card')?.getBoundingClientRect();
      const cardsGrid = document.querySelector('.nh-grid.nh-g3')?.getBoundingClientRect();
      const cardsCount = document.querySelectorAll('.nh-grid.nh-g3 > *').length;
      const bulletsCount = document.querySelectorAll('.nh-camps-cities-list').length;
      const countryPathsCount = document.querySelectorAll('.nh-africa-svg path').length;
      const svgLabels = Array.from(document.querySelectorAll('.nh-africa-svg text')).map(t => t.textContent?.trim());
      if (grid) grid.scrollIntoView({ behavior: 'instant', block: 'center' });
      return {
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
        overflow: document.documentElement.scrollWidth > window.innerWidth,
        partnerAbovePlanned: Boolean(partner && left && partner.bottom <= left.top + 2),
        partnerAfterHero: Boolean(hero && partner && partner.top >= hero.bottom - 2),
        partnerBg,
        partnerHeadingColor,
        heroBorderBottom,
        partnerBorderTop,
        partnerBorderBottom,
        nextBorderTop,
        footerBg,
        bulletsCount,
        countryPathsCount,
        cardsCount,
        sideBySide: Boolean(left && mapCard && mapCard.left > left.right - 2),
        cardsBelowIntro: Boolean(cardsGrid && left && mapCard && cardsGrid.top >= Math.max(left.bottom, mapCard.bottom) - 2),
        svgLabels,
      };
    })()`);

    await new Promise((r) => setTimeout(r, 400));
    const shotDesktop = await client.send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(SCRATCH, 'camps-desktop-1440.png'), Buffer.from(shotDesktop.data, 'base64'));

    // 2. Verify /en/medical-camps/ at mobile 390x844
    await client.send('Emulation.setDeviceMetricsOverride', {
      width: 390,
      height: 844,
      deviceScaleFactor: 2,
      mobile: true,
    });
    await client.send('Page.navigate', { url: `http://127.0.0.1:${previewPort}/en/medical-camps/` });
    await new Promise((r) => setTimeout(r, 1200));

    const mobileMetrics = await client.evalExpr(`(() => {
      const grid = document.querySelector('.nh-camps-intro-grid');
      const left = grid?.children[0]?.getBoundingClientRect();
      const mapCard = document.querySelector('.nh-africa-map-card')?.getBoundingClientRect();
      if (grid) grid.scrollIntoView({ behavior: 'instant', block: 'start' });
      return {
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
        overflow: document.documentElement.scrollWidth > window.innerWidth,
        stackedCleanly: Boolean(left && mapCard && mapCard.top >= left.bottom - 2),
      };
    })()`);

    await new Promise((r) => setTimeout(r, 400));
    const shotMobile = await client.send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(SCRATCH, 'camps-mobile-390.png'), Buffer.from(shotMobile.data, 'base64'));

    // 3. Verify Costs pages have NO .cost-section-toc / .cost-detail-toc & preserve tables + 8 sections
    await client.send('Emulation.setDeviceMetricsOverride', {
      width: 1440,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false,
    });

    const costChecks = [];
    for (const urlPath of [
      '/en/cost/?specialty=brain-and-nerves',
      '/en/cost/?specialty=cancer-care',
      '/en/cost/cancer-care/breast-cancer-surgery/',
    ]) {
      await client.send('Page.navigate', { url: `http://127.0.0.1:${previewPort}${urlPath}` });
      await new Promise((r) => setTimeout(r, 1000));
      const check = await client.evalExpr(`(() => {
        const tocCount = document.querySelectorAll('.cost-section-toc, .cost-detail-toc').length;
        const rowsCount = document.querySelectorAll('table tbody tr').length;
        const headingSample = Array.from(document.querySelectorAll('main h2, section h2, .guidance-section h2')).map(h => h.textContent?.trim()).filter(Boolean).slice(0, 12);
        return {
          path: location.pathname + location.search,
          tocCount,
          rowsCount,
          headingSample,
        };
      })()`);
      costChecks.push(check);
    }

    console.log(JSON.stringify({ desktopMetrics, mobileMetrics, costChecks }, null, 2));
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
