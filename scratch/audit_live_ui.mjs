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
  const port = 4401;
  const cdpPort = 9301;
  const userDataDir = path.join(SCRATCH, 'chrome-audit');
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

    // 1. Inspect header rects at 1440, 1366, 1280, 1200
    await client.send('Page.navigate', { url: `http://127.0.0.1:${port}/en/` });
    await new Promise((r) => setTimeout(r, 1000));
    const headerRects = {};
    for (const w of [1440, 1366, 1280, 1200]) {
      await client.send('Emulation.setDeviceMetricsOverride', { width: w, height: 800, deviceScaleFactor: 1, mobile: false });
      await new Promise((r) => setTimeout(r, 250));
      headerRects[w] = await client.evalExpr(`(() => {
        const nav = document.querySelector('.desktop-nav');
        const list = document.querySelector('.nav-list');
        const items = Array.from(document.querySelectorAll('.desktop-nav .nav-item .nav-link')).map(el => ({
          text: el.textContent.trim(),
          top: Math.round(el.getBoundingClientRect().top),
          left: Math.round(el.getBoundingClientRect().left),
          right: Math.round(el.getBoundingClientRect().right),
          height: Math.round(el.getBoundingClientRect().height),
        }));
        const actions = document.querySelector('.header-actions')?.getBoundingClientRect();
        return {
          navRect: nav ? { left: Math.round(nav.getBoundingClientRect().left), right: Math.round(nav.getBoundingClientRect().right), width: Math.round(nav.getBoundingClientRect().width) } : null,
          listScrollW: list?.scrollWidth,
          listClientW: list?.clientWidth,
          actionsLeft: actions ? Math.round(actions.left) : null,
          items,
        };
      })()`);
    }

    // 2. Audit computed typography across key pages at 1440x900
    await client.send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
    const pages = [
      '/en/',
      '/en/for-families-in-india/',
      '/en/insurance-and-payment/',
      '/en/hospitals/',
      '/en/cost/',
      '/en/cost/heart-care/heart-bypass-surgery-cabg/',
      '/en/treatments/',
      '/en/doctors/',
      '/en/medical-camps/',
      '/en/observerships/',
      '/en/partnerships/',
      '/en/stories/',
      '/en/about/',
      '/en/contact/',
      '/en/knowledge-centre/',
      '/en/knowledge-centre/oncology/',
      '/en/resources/',
      '/en/videos/',
      '/en/request-opinion/',
      '/en/privacy/',
    ];

    const typoAudit = [];
    for (const p of pages) {
      await client.send('Page.navigate', { url: `http://127.0.0.1:${port}${p}` });
      await new Promise((r) => setTimeout(r, 700));
      const m = await client.evalExpr(`(() => {
        const pick = (sel) => {
          const el = document.querySelector(sel);
          if (!el) return null;
          const cs = getComputedStyle(el);
          return {
            font: cs.fontFamily.split(',')[0].replace(/['"]/g, '').trim(),
            size: cs.fontSize,
            weight: cs.fontWeight,
            lineHeight: cs.lineHeight,
            color: cs.color,
          };
        };
        const mainP = document.querySelector('main p');
        const pCs = mainP ? getComputedStyle(mainP) : null;
        return {
          body: pick('body'),
          mainP: pCs ? { font: pCs.fontFamily.split(',')[0].replace(/['"]/g, '').trim(), size: pCs.fontSize, weight: pCs.fontWeight, lineHeight: pCs.lineHeight } : null,
          h1: pick('main h1'),
          h2: pick('main h2'),
          h3: pick('main h3'),
          overflow1440: document.documentElement.scrollWidth > window.innerWidth,
        };
      })()`);
      typoAudit.push({ path: p, ...m });
      if (p === '/en/knowledge-centre/' || p === '/en/hospitals/') {
        const s = await client.send('Page.captureScreenshot', { format: 'png' });
        const name = p.replace(/\//g, '-').replace(/^-|-$/g, '');
        fs.writeFileSync(path.join(SCRATCH, `${name}-1440.png`), Buffer.from(s.data, 'base64'));
      }
    }

    // 3. Mobile 390x844 collision & overflow checks
    await client.send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
    const mobileAudit = [];
    for (const p of ['/en/', '/en/for-families-in-india/', '/en/insurance-and-payment/', '/en/knowledge-centre/', '/en/hospitals/']) {
      await client.send('Page.navigate', { url: `http://127.0.0.1:${port}${p}` });
      await new Promise((r) => setTimeout(r, 700));
      const m = await client.evalExpr(`(() => {
        const sticky = document.querySelector('.mobile-sticky-action-bar')?.getBoundingClientRect();
        const chat = document.querySelector('#floating-chat-btn')?.getBoundingClientRect();
        const chatOverlapSticky = Boolean(sticky && chat && chat.bottom > sticky.top);
        return {
          overflow: document.documentElement.scrollWidth > window.innerWidth,
          stickyTop: sticky ? Math.round(sticky.top) : null,
          chatBottom: chat ? Math.round(chat.bottom) : null,
          chatOverlapSticky,
        };
      })()`);
      mobileAudit.push({ path: p, ...m });
    }

    console.log(JSON.stringify({ headerRects, typoAudit, mobileAudit }, null, 2));
  } finally {
    client?.close();
    chrome?.kill();
    server?.close();
    try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch {}
  }
}

main().catch((e) => { console.error(e); process.exit(1); });
