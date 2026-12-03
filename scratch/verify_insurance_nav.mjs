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
  const port = 4399;
  const cdpPort = 9299;
  const userDataDir = path.join(SCRATCH, 'chrome-profile-ins');
  fs.rmSync(userDataDir, { recursive: true, force: true });

  const server = await startStaticServer(port);
  let chrome;
  let client;
  try {
    await waitForHttp(`http://127.0.0.1:${port}/en/insurance-and-payment/`);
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
    await client.send('Page.navigate', { url: `http://127.0.0.1:${port}/en/insurance-and-payment/` });
    await new Promise((r) => setTimeout(r, 1400));

    const desktopReport = await client.evalExpr(`(() => {
      const desktopObs = document.querySelector('.desktop-nav a[href="/en/observerships/"]');
      const desktopPart = document.querySelector('.desktop-nav a[href="/en/partnerships/"]');
      const desktopContact = document.querySelector('.desktop-nav a[href$="/contact/"]');
      const mobileObs = document.querySelector('.mobile-links-list a[href="/en/observerships/"]');
      const mobilePart = document.querySelector('.mobile-links-list a[href="/en/partnerships/"]');
      const footerIns = document.querySelector('.site-footer a[href="/en/insurance-and-payment/"]');
      const headerHeight = document.querySelector('.header-main-row')?.getBoundingClientRect().height || 0;
      const navTops = Array.from(document.querySelectorAll('.desktop-nav .nav-item')).map(el => Math.round(el.getBoundingClientRect().top));
      const singleRow = navTops.length > 0 && Math.max(...navTops) - Math.min(...navTops) <= 2;
      const docRetentionText = document.querySelector('.nh-ins-doc-list')?.textContent || '';
      const headings = Array.from(document.querySelectorAll('.nh-ins-page h1, .nh-ins-page h2')).map(h => h.textContent?.trim());
      return {
        overflow: document.documentElement.scrollWidth > window.innerWidth,
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
        headerHeight,
        navItemCount: navTops.length,
        singleRow,
        contactTop: desktopContact ? Math.round(desktopContact.getBoundingClientRect().top) : null,
        desktopObsText: desktopObs?.textContent?.trim() || null,
        desktopPartText: desktopPart?.textContent?.trim() || null,
        hasMobileObs: Boolean(mobileObs),
        hasMobilePart: Boolean(mobilePart),
        footerInsText: footerIns?.textContent?.trim() || null,
        has7YearsOnIns: docRetentionText.includes('7 years'),
        headings,
      };
    })()`);

    const shotTop = await client.send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(SCRATCH, 'ins-top-1440.png'), Buffer.from(shotTop.data, 'base64'));

    // Also check header single-row at 1280px and 1200px (narrowest desktop breakpoint)
    const widthChecks = [];
    for (const w of [1366, 1280, 1200]) {
      await client.send('Emulation.setDeviceMetricsOverride', {
        width: w,
        height: 800,
        deviceScaleFactor: 1,
        mobile: false,
      });
      await new Promise((r) => setTimeout(r, 300));
      const resW = await client.evalExpr(`(() => {
        const navTops = Array.from(document.querySelectorAll('.desktop-nav .nav-item')).map(el => Math.round(el.getBoundingClientRect().top));
        return {
          width: window.innerWidth,
          overflow: document.documentElement.scrollWidth > window.innerWidth,
          headerHeight: Math.round(document.querySelector('.header-main-row')?.getBoundingClientRect().height || 0),
          singleRow: navTops.length > 0 && Math.max(...navTops) - Math.min(...navTops) <= 2,
        };
      })()`);
      widthChecks.push(resW);
    }

    // Restore 1440x900
    await client.send('Emulation.setDeviceMetricsOverride', {
      width: 1440,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false,
    });
    await new Promise((r) => setTimeout(r, 250));

    await client.evalExpr(`document.querySelector('#cover-check')?.scrollIntoView({ behavior: 'instant', block: 'start' })`);
    await new Promise((r) => setTimeout(r, 400));
    const shotForm = await client.send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(SCRATCH, 'ins-form-1440.png'), Buffer.from(shotForm.data, 'base64'));

    await client.evalExpr(`document.querySelector('.site-footer')?.scrollIntoView({ behavior: 'instant', block: 'end' })`);
    await new Promise((r) => setTimeout(r, 400));
    const shotFooter = await client.send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(SCRATCH, 'ins-footer-1440.png'), Buffer.from(shotFooter.data, 'base64'));

    // Navigate & check linked pages from Header / Footer / Legal / Families
    const routeChecks = [];
    for (const p of ['/en/insurance-and-payment/', '/en/observerships/', '/en/partnerships/', '/en/privacy/', '/en/legal/privacy/', '/en/for-families-in-india/']) {
      const res = await fetch(`http://127.0.0.1:${port}${p}`);
      await client.send('Page.navigate', { url: `http://127.0.0.1:${port}${p}` });
      await new Promise((r) => setTimeout(r, 900));
      const info = await client.evalExpr(`(() => {
        const txt = document.body?.innerText || '';
        const waBtn = document.querySelector('.btn-whatsapp-pill');
        return {
          h1: document.querySelector('h1')?.textContent?.trim() || null,
          activeHref: document.querySelector('.desktop-nav .nav-link.is-active')?.getAttribute('href') || null,
          has7Year: /7[- ]year/i.test(txt),
          hasRetentionPlaceholder: txt.includes('[retention period]'),
          waText: waBtn?.textContent?.trim() || null,
          waHref: waBtn?.getAttribute('href') || null,
          waBg: waBtn ? getComputedStyle(waBtn).backgroundColor : null,
        };
      })()`);
      if (p === '/en/for-families-in-india/') {
        const shotFam = await client.send('Page.captureScreenshot', { format: 'png' });
        fs.writeFileSync(path.join(SCRATCH, 'families-top-1440.png'), Buffer.from(shotFam.data, 'base64'));
      }
      routeChecks.push({ path: p, status: res.status, ...info });
    }

    // Mobile 390x844
    await client.send('Emulation.setDeviceMetricsOverride', {
      width: 390,
      height: 844,
      deviceScaleFactor: 2,
      mobile: true,
    });
    await client.send('Page.navigate', { url: `http://127.0.0.1:${port}/en/insurance-and-payment/` });
    await new Promise((r) => setTimeout(r, 1200));
    const mobileReport = await client.evalExpr(`(() => ({
      overflow: document.documentElement.scrollWidth > window.innerWidth,
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
    }))()`);
    const shotMobile = await client.send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(SCRATCH, 'ins-mobile-390.png'), Buffer.from(shotMobile.data, 'base64'));

    await client.send('Page.navigate', { url: `http://127.0.0.1:${port}/en/for-families-in-india/` });
    await new Promise((r) => setTimeout(r, 1000));
    const mobileFamiliesReport = await client.evalExpr(`(() => ({
      overflow: document.documentElement.scrollWidth > window.innerWidth,
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
    }))()`);
    const shotFamMobile = await client.send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(SCRATCH, 'families-mobile-390.png'), Buffer.from(shotFamMobile.data, 'base64'));

    console.log(JSON.stringify({ desktopReport, widthChecks, routeChecks, mobileReport, mobileFamiliesReport }, null, 2));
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
