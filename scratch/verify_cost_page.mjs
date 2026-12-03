import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const PORT = 4399;
const CDP_PORT = 9299;
const BASE = `http://127.0.0.1:${PORT}`;
const OUT_DIR = path.resolve('scratch');
const CHROME_PROFILE = path.join(OUT_DIR, 'chrome-verify-profile-cost');

fs.mkdirSync(CHROME_PROFILE, { recursive: true });

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function waitForHttp(url, timeoutMs = 45000) {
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
  serverProc = spawn(process.execPath, ['node_modules/astro/bin/astro.mjs', 'preview', '--port', String(PORT), '--host', '127.0.0.1'], {
    env: { ...process.env, ASTRO_TELEMETRY_DISABLED: '1' },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  await waitForHttp(`${BASE}/en/cost/`, 45000);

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
  await cdp.send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });

  // 1. Open /en/cost/ and click Costs dropdown in header
  await cdp.send('Page.navigate', { url: `${BASE}/en/cost/` });
  await sleep(1400);

  await cdp.send('Runtime.evaluate', { expression: "document.getElementById('costs-menu-btn').click()" });
  await sleep(300);

  const shotHeader = await cdp.send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(OUT_DIR, 'header-costs-dropdown-1440.png'), Buffer.from(shotHeader.data, 'base64'));

  const headerAndDefault = (await cdp.send('Runtime.evaluate', {
    returnByValue: true,
    expression: `(() => {
      const dd = document.getElementById('costs-dropdown-panel');
      const links = Array.from(dd.querySelectorAll('[data-cost-nav]'));
      const visibleSecs = Array.from(document.querySelectorAll('[data-cost-section]')).filter(el => getComputedStyle(el).display !== 'none');
      return {
        dropdownOpen: dd.classList.contains('open'),
        dropdownSpecialtyCount: links.length,
        dropdownNames: links.map(l => l.innerText.trim()),
        hasDuplicateInPageDropdown: Boolean(document.getElementById('cost-specialty-select')),
        hasDuplicateInPageChips: Boolean(document.querySelector('.cost-chips-nav')),
        defaultVisibleCount: visibleSecs.length,
        overflowX: document.documentElement.scrollWidth > window.innerWidth,
      };
    })()`
  })).result.value;

  // 2. Navigate via Oncology cost dropdown link -> /en/cost/?specialty=cancer-care
  await cdp.send('Page.navigate', { url: `${BASE}/en/cost/?specialty=cancer-care` });
  await sleep(1200);
  const shotCancer = await cdp.send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(OUT_DIR, 'cost-specialty-vaidam-1440.png'), Buffer.from(shotCancer.data, 'base64'));

  const cancerView = (await cdp.send('Runtime.evaluate', {
    returnByValue: true,
    expression: `(() => {
      const visibleSecs = Array.from(document.querySelectorAll('[data-cost-section]')).filter(el => getComputedStyle(el).display !== 'none');
      const sectionOrder = Array.from(document.querySelectorAll('#treatment-cost-in-india, #what-is-the-treatment, #nuhavi-services, #types-of-treatment, #cost-factors, #pre-post-expenses, #recovery-care, #insurance')).map(el => el.id);
      return {
        heroH1: document.getElementById('cost-hero-title')?.innerText.trim(),
        heroEyebrow: document.getElementById('cost-hero-eyebrow')?.innerText.trim(),
        visibleIds: visibleSecs.map(s => s.dataset.costSection),
        rowCount: visibleSecs[0]?.querySelectorAll('tbody tr').length,
        orderedSections: sectionOrder,
        sec1Heading: document.getElementById('sec1-heading')?.innerText.trim(),
        sec4TypesCount: document.querySelectorAll('#sec4-types .nh-card').length,
        sec8Heading: document.getElementById('sec8-heading')?.innerText.trim(),
        overflowX: document.documentElement.scrollWidth > window.innerWidth,
      };
    })()`
  })).result.value;

  await cdp.send('Runtime.evaluate', { expression: "document.getElementById('insurance').scrollIntoView({block:'start'})" });
  await sleep(300);
  const shotIns = await cdp.send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(OUT_DIR, 'cost-insurance-1440.png'), Buffer.from(shotIns.data, 'base64'));

  // 3. Check Kidney Transplant and click through to individual treatment detail page
  await cdp.send('Page.navigate', { url: `${BASE}/en/cost/?specialty=kidney-transplant` });
  await sleep(900);
  const kidneyView = (await cdp.send('Runtime.evaluate', {
    returnByValue: true,
    expression: `(() => {
      const visibleSecs = Array.from(document.querySelectorAll('[data-cost-section]')).filter(el => getComputedStyle(el).display !== 'none');
      return {
        heroH1: document.getElementById('cost-hero-title')?.innerText.trim(),
        visibleIds: visibleSecs.map(s => s.dataset.costSection),
        rows: visibleSecs[0]?.querySelectorAll('tbody tr').length,
        detailHref: visibleSecs[0]?.querySelector('tbody tr a.cost-proc-link')?.getAttribute('href'),
      };
    })()`
  })).result.value;

  // 3b. Open Individual Treatment Detail Page (/en/cost/cancer-care/breast-cancer-surgery/)
  await cdp.send('Page.navigate', { url: `${BASE}/en/cost/cancer-care/breast-cancer-surgery/` });
  await sleep(1000);
  const shotDetail = await cdp.send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(OUT_DIR, 'cost-detail-breast-cancer-1440.png'), Buffer.from(shotDetail.data, 'base64'));
  const detailView = (await cdp.send('Runtime.evaluate', {
    returnByValue: true,
    expression: `(() => {
      const sectionOrder = Array.from(document.querySelectorAll('#treatment-cost-in-india, #what-is-the-treatment, #nuhavi-services, #types-of-treatment, #cost-factors, #pre-post-expenses, #recovery-care, #insurance')).map(el => el.id);
      return {
        h1: document.querySelector('h1')?.innerText.trim(),
        rangeText: document.querySelector('.cost-summary-metrics')?.innerText.replace(/\s+/g, ' ').trim(),
        orderedSections: sectionOrder,
        hasFaqs: document.querySelectorAll('.cost-faq-item').length,
        relatedCards: document.querySelectorAll('.cost-related-wrap .nh-card').length,
        overflowX: document.documentElement.scrollWidth > window.innerWidth,
      };
    })()`
  })).result.value;

  // 4. Mobile 390px check (accordion + specialty page)
  await cdp.send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
  await sleep(300);
  const mobileCheck = (await cdp.send('Runtime.evaluate', {
    returnByValue: true,
    expression: `({
      overflowX: document.documentElement.scrollWidth > window.innerWidth,
      mobileCostsAccCount: document.querySelectorAll('#mobile-costs-submenu a.mobile-specialty-link').length,
    })`
  })).result.value;

  console.log(JSON.stringify({ headerAndDefault, cancerView, kidneyView, detailView, mobileCheck }, null, 2));
  cdp.close();
} finally {
  if (chromeProc) try { chromeProc.kill(); } catch {}
  if (serverProc) try { spawn('taskkill', ['/pid', String(serverProc.pid), '/T', '/F'], { shell: true }); } catch {}
}
