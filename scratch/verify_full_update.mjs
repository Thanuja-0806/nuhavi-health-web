import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const PORT = 4398;
const CDP_PORT = 9298;
const BASE = `http://127.0.0.1:${PORT}`;
const URL = `${BASE}/en/`;
const OUT_DIR = path.resolve('scratch');
const CHROME_PROFILE = path.join(OUT_DIR, 'chrome-verify-profile2');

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

  // Desktop 1440 checks
  await cdp.send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  await sleep(500);

  const shot1 = await cdp.send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(OUT_DIR, 'verify-header-1440.png'), Buffer.from(shot1.data, 'base64'));

  // Scroll to 4 cards
  await cdp.send('Runtime.evaluate', { expression: "document.querySelector('.nh-audience-cards').scrollIntoView({block:'center'})" });
  await sleep(400);
  const shotCards = await cdp.send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(OUT_DIR, 'verify-cards-1440.png'), Buffer.from(shotCards.data, 'base64'));

  // Scroll to footer
  await cdp.send('Runtime.evaluate', { expression: "document.querySelector('footer.site-footer').scrollIntoView({block:'end'})" });
  await sleep(400);
  const shotFooter = await cdp.send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(OUT_DIR, 'verify-footer-1440.png'), Buffer.from(shotFooter.data, 'base64'));

  await cdp.send('Runtime.evaluate', { expression: 'window.scrollTo(0, 0)' });
  await sleep(200);

  // Structural DOM verification
  const desktopReport = (await cdp.send('Runtime.evaluate', {
    returnByValue: true,
    expression: `(() => {
      const wa = document.querySelector('.top-bar-whatsapp');
      const tg = document.querySelector('.top-bar-telegram');
      const langOpts = Array.from(document.querySelectorAll('#top-lang-menu .top-lang-option'));
      const eyebrow = document.querySelector('.nh-hero-world .nh-eyebrow');
      const cards = Array.from(document.querySelectorAll('.nh-audience-cards .nh-card'));
      const cardRects = cards.map(c => c.getBoundingClientRect());
      const headerLogo = document.querySelector('.header-logo img.header-brand-icon');
      const footerLogo = document.querySelector('.footer-brand-logo-link img.footer-brand-icon');
      const footerDivider = document.querySelector('.footer-gold-divider');
      const footerTagline = document.querySelector('.footer-brand .brand-desc');
      return {
        overflowX: document.documentElement.scrollWidth > window.innerWidth,
        whatsappHref: wa?.getAttribute('href'),
        whatsappVisible: wa ? getComputedStyle(wa).display !== 'none' : false,
        telegramHref: tg?.getAttribute('href'),
        telegramVisible: tg ? getComputedStyle(tg).display !== 'none' : false,
        langOptionCount: langOpts.length,
        langOptions: langOpts.map(o => o.getAttribute('data-site-lang') + ':' + o.innerText.replace(/\\n/g, ' ')),
        heroEyebrow: eyebrow?.innerText.trim(),
        cardCount: cards.length,
        cardsSingleRow: new Set(cardRects.map(r => Math.round(r.top))).size === 1,
        cardHeights: cardRects.map(r => Math.round(r.height)),
        cardHrefs: cards.map(c => c.getAttribute('href')),
        headerLogoLoaded: Boolean(headerLogo && headerLogo.complete && headerLogo.naturalWidth > 0),
        headerLogoSrc: headerLogo?.getAttribute('src'),
        footerLogoLoaded: Boolean(footerLogo && footerLogo.complete && footerLogo.naturalWidth > 0),
        footerLogoSrc: footerLogo?.getAttribute('src'),
        sameLogoAsset: headerLogo?.getAttribute('src') === footerLogo?.getAttribute('src'),
        footerBg: getComputedStyle(document.querySelector('footer.site-footer')).backgroundColor,
        footerDividerColor: footerDivider ? getComputedStyle(footerDivider).backgroundColor : null,
        footerTagline: footerTagline?.innerText.trim(),
      };
    })()`
  })).result.value;
  console.log('DESKTOP REPORT:', JSON.stringify(desktopReport, null, 2));

  // Verify card HTTP routes return 200
  const cardHttp = {};
  for (const href of desktopReport.cardHrefs) {
    const r = await fetch(`${BASE}${href}`);
    cardHttp[href] = r.status;
  }
  console.log('CARD ROUTES HTTP:', JSON.stringify(cardHttp));

  // Test all 11 languages switching via UI click
  const langResults = {};
  for (const code of ['hi','bn','ar','fr','es','pt','ru','sw','uz','so','en']) {
    await cdp.send('Runtime.evaluate', {
      expression: `(() => {
        document.getElementById('top-lang-btn').click();
        document.querySelector('#top-lang-menu [data-site-lang="${code}"]').click();
      })()`
    });
    await sleep(120);
    const state = (await cdp.send('Runtime.evaluate', {
      returnByValue: true,
      expression: `(() => ({
        lang: document.documentElement.lang,
        dir: document.documentElement.dir,
        btnLabel: document.getElementById('top-lang-current')?.innerText,
        eyebrow: document.querySelector('.nh-hero-world .nh-eyebrow')?.innerText,
        card3: document.querySelectorAll('.nh-audience-cards .nh-card-kicker')[2]?.innerText,
        footerTagline: document.querySelector('.footer-brand .brand-desc')?.innerText,
      }))()`
    })).result.value;
    langResults[code] = state;

    if (code === 'ar') {
      await cdp.send('Runtime.evaluate', { expression: 'window.scrollTo(0, 0)' });
      await sleep(200);
      const shotAr = await cdp.send('Page.captureScreenshot', { format: 'png' });
      fs.writeFileSync(path.join(OUT_DIR, 'verify-arabic-rtl-1440.png'), Buffer.from(shotAr.data, 'base64'));
    }
  }
  console.log('ALL 11 LANGUAGES SWITCHING:', JSON.stringify(langResults, null, 2));

  // Verify persistence across navigation: switch to Hindi ('hi') and navigate to /en/for-families-in-india/
  await cdp.send('Runtime.evaluate', {
    expression: `document.querySelector('#top-lang-menu [data-site-lang="hi"]').click()`
  });
  await sleep(100);
  await cdp.send('Page.navigate', { url: `${BASE}/en/for-families-in-india/` });
  await sleep(1500);
  const navPersist = (await cdp.send('Runtime.evaluate', {
    returnByValue: true,
    expression: `(() => ({
      url: location.pathname,
      stored: localStorage.getItem('nuhavi_lang'),
      htmlLang: document.documentElement.lang,
      btnLabel: document.getElementById('top-lang-current')?.innerText,
      h1: document.querySelector('h1')?.innerText,
      footerTagline: document.querySelector('.footer-brand .brand-desc')?.innerText,
    }))()`
  })).result.value;
  console.log('NAV PERSISTENCE (hi -> /en/for-families-in-india/):', JSON.stringify(navPersist, null, 2));

  // Switch back to English before responsive screenshot check on /en/
  await cdp.send('Runtime.evaluate', {
    expression: `localStorage.setItem('nuhavi_lang', 'en');`
  });
  await cdp.send('Page.navigate', { url: URL });
  await sleep(1500);

  // Tablet 768x1024
  await cdp.send('Emulation.setDeviceMetricsOverride', { width: 768, height: 1024, deviceScaleFactor: 1, mobile: false });
  await sleep(400);
  const tabletMetrics = (await cdp.send('Runtime.evaluate', {
    returnByValue: true,
    expression: `(() => {
      const cardRects = Array.from(document.querySelectorAll('.nh-audience-cards .nh-card')).map(c => c.getBoundingClientRect());
      return {
        overflowX: document.documentElement.scrollWidth > window.innerWidth,
        cardRows: new Set(cardRects.map(r => Math.round(r.top))).size,
        topBarVisible: getComputedStyle(document.querySelector('.header-top-bar')).display !== 'none',
      };
    })()`
  })).result.value;
  console.log('TABLET 768:', JSON.stringify(tabletMetrics));
  const shotTab = await cdp.send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(OUT_DIR, 'verify-tablet-768.png'), Buffer.from(shotTab.data, 'base64'));

  // Mobile 390x844
  await cdp.send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
  await sleep(400);
  const mobileMetrics = (await cdp.send('Runtime.evaluate', {
    returnByValue: true,
    expression: `(() => {
      const cardRects = Array.from(document.querySelectorAll('.nh-audience-cards .nh-card')).map(c => c.getBoundingClientRect());
      return {
        overflowX: document.documentElement.scrollWidth > window.innerWidth,
        cardRows: new Set(cardRects.map(r => Math.round(r.top))).size,
        topBarVisible: getComputedStyle(document.querySelector('.header-top-bar')).display !== 'none',
      };
    })()`
  })).result.value;
  console.log('MOBILE 390:', JSON.stringify(mobileMetrics));
  const shotMob = await cdp.send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(OUT_DIR, 'verify-mobile-390.png'), Buffer.from(shotMob.data, 'base64'));

  cdp.close();
} finally {
  if (chromeProc) try { chromeProc.kill(); } catch {}
  if (serverProc) try { spawn('taskkill', ['/pid', String(serverProc.pid), '/T', '/F'], { shell: true }); } catch {}
}
