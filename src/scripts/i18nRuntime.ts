/**
 * src/scripts/i18nRuntime.ts
 * Client-side 11-language switcher & persistence engine for Nuhavi Health.
 */
import { SITE_LANGUAGES, SITE_TRANSLATIONS, type SiteLang } from '../i18n/siteLanguages';
import { INNER_PHRASES } from '../i18n/innerPhrases';

const STORAGE_KEY = 'nuhavi_lang';
const VALID_LANGS = new Set<SiteLang>(SITE_LANGUAGES.map((l) => l.code));

// Inverse lookup from trimmed English strings to translation key
const EN_TO_KEY = new Map<string, string>();
for (const [k, v] of Object.entries(SITE_TRANSLATIONS.en)) {
  const norm = v.trim();
  if (norm && !EN_TO_KEY.has(norm)) {
    EN_TO_KEY.set(norm, k);
  }
}

function getLangMeta(code: string) {
  return SITE_LANGUAGES.find((l) => l.code === code) || SITE_LANGUAGES[0];
}

export function getActiveSiteLang(): SiteLang {
  try {
    const params = new URLSearchParams(window.location.search);
    const qLang = params.get('lang') as SiteLang | null;
    if (qLang && VALID_LANGS.has(qLang)) {
      localStorage.setItem(STORAGE_KEY, qLang);
      return qLang;
    }
    const stored = localStorage.getItem(STORAGE_KEY) as SiteLang | null;
    if (stored && VALID_LANGS.has(stored)) {
      return stored;
    }
  } catch {}
  const p = window.location.pathname;
  if (p.startsWith('/ar')) return 'ar';
  if (p.startsWith('/ru')) return 'ru';
  if (p.startsWith('/fr')) return 'fr';
  return 'en';
}

function translateInnerTextNodes(lang: SiteLang) {
  const main = document.getElementById('main-content');
  if (!main) return;

  const selectors = 'h1, h2, h3, h4, p, a, button, span, li, dt, dd, th, figcaption';
  const nodes = main.querySelectorAll<HTMLElement>(selectors);
  const dict = SITE_TRANSLATIONS[lang] || SITE_TRANSLATIONS.en;
  const phrases = INNER_PHRASES[lang] || {};

  nodes.forEach((el) => {
    if (el.hasAttribute('data-i18n')) return;
    // Skip container elements with complex child markup; only act on leaf text nodes or single text children
    if (el.children.length > 0) return;

    const orig = el.getAttribute('data-i18n-orig') ?? (el.textContent || '').trim();
    if (!orig) return;

    if (!el.hasAttribute('data-i18n-orig')) {
      el.setAttribute('data-i18n-orig', orig);
    }

    if (lang === 'en') {
      el.textContent = orig;
      return;
    }

    const key = EN_TO_KEY.get(orig);
    if (key && dict[key]) {
      el.textContent = dict[key];
      return;
    }
    if (phrases[orig]) {
      el.textContent = phrases[orig];
      return;
    }
    // Check stripped arrow suffix ("Link →")
    const stripped = orig.replace(/\s*[→←]\s*$/, '').trim();
    if (stripped !== orig) {
      const k2 = EN_TO_KEY.get(stripped);
      const arrow = lang === 'ar' ? ' ←' : ' →';
      if (k2 && dict[k2]) {
        el.textContent = dict[k2] + arrow;
      } else if (phrases[stripped]) {
        el.textContent = phrases[stripped] + arrow;
      }
    }
  });
}

export function applySiteLanguage(lang: SiteLang) {
  const meta = getLangMeta(lang);
  const dict = SITE_TRANSLATIONS[meta.code] || SITE_TRANSLATIONS.en;

  try {
    localStorage.setItem(STORAGE_KEY, meta.code);
  } catch {}

  document.documentElement.lang = meta.code;
  document.documentElement.dir = meta.dir;

  // Update scoped page wrappers (.nh-pg, .nh-families-page) while preserving .nh-map[dir="ltr"]
  document.querySelectorAll<HTMLElement>('.nh-pg, .nh-families-page').forEach((wrap) => {
    wrap.setAttribute('lang', meta.code);
    wrap.setAttribute('dir', meta.dir);
  });

  // Update all explicit [data-i18n] nodes across header, hero, cards, sections, footer, chat widget
  document.querySelectorAll<HTMLElement>('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (!key) return;
    if (meta.code === 'en' && el.hasAttribute('data-i18n-preserve-en')) return;
    const translated = dict[key] ?? SITE_TRANSLATIONS.en[key];
    if (translated !== undefined) {
      el.textContent = translated;
    }
  });

  // Translate matching inner-page elements
  translateInnerTextNodes(meta.code);

  // Sync top bar language dropdown button label & active item
  const currentLabel = document.getElementById('top-lang-current');
  if (currentLabel) {
    currentLabel.textContent = meta.name;
  }

  document.querySelectorAll<HTMLElement>('[data-site-lang]').forEach((btn) => {
    const code = btn.getAttribute('data-site-lang');
    const isActive = code === meta.code;
    btn.classList.toggle('is-active', isActive);
    btn.classList.toggle('active', isActive);
    if (btn.getAttribute('role') === 'option') {
      btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
    }
    if (btn.classList.contains('mobile-lang-item')) {
      btn.setAttribute('aria-current', isActive ? 'true' : 'false');
    }
  });

  // Dispatch custom event for any components listening for language updates
  document.dispatchEvent(new CustomEvent('nuhavi:langchange', { detail: { lang: meta.code, dir: meta.dir } }));
}

function getEnglishEquivalentPath(pathname: string): string {
  const rest = pathname.replace(/^\/(ar|ru|fr|bn)(\/|$)/, '');
  return rest ? `/en/${rest.replace(/^\/+/, '')}` : '/en/';
}

export function initSiteLanguageRuntime() {
  const activeLang = getActiveSiteLang();
  applySiteLanguage(activeLang);

  // Top-bar language dropdown behavior
  const langWrap = document.getElementById('top-lang-dropdown');
  const langBtn = document.getElementById('top-lang-btn');
  const langMenu = document.getElementById('top-lang-menu');

  if (langWrap && langBtn && langMenu && !(langBtn as any).__siteLangInit) {
    (langBtn as any).__siteLangInit = true;

    const closeMenu = () => {
      langWrap.classList.remove('is-open');
      langMenu.classList.remove('is-open');
      langBtn.setAttribute('aria-expanded', 'false');
    };

    const toggleMenu = (e: Event) => {
      e.preventDefault();
      e.stopPropagation();
      const willOpen = !langMenu.classList.contains('is-open');
      if (willOpen) {
        langWrap.classList.add('is-open');
        langMenu.classList.add('is-open');
        langBtn.setAttribute('aria-expanded', 'true');
      } else {
        closeMenu();
      }
    };

    langBtn.addEventListener('click', toggleMenu);

    document.addEventListener('click', (e) => {
      if (!langWrap.contains(e.target as Node)) {
        closeMenu();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMenu();
    });
  }

  // Bind all 11 language option buttons (desktop top-bar + mobile drawer)
  document.querySelectorAll<HTMLElement>('[data-site-lang]').forEach((opt) => {
    if ((opt as any).__langOptBound) return;
    (opt as any).__langOptBound = true;

    opt.addEventListener('click', (e) => {
      e.preventDefault();
      const target = opt.getAttribute('data-site-lang') as SiteLang | null;
      if (!target || !VALID_LANGS.has(target)) return;

      try {
        localStorage.setItem(STORAGE_KEY, target);
      } catch {}

      // Close desktop dropdown & mobile drawer if open
      document.getElementById('top-lang-dropdown')?.classList.remove('is-open');
      document.getElementById('top-lang-menu')?.classList.remove('is-open');
      document.getElementById('top-lang-btn')?.setAttribute('aria-expanded', 'false');
      document.getElementById('mobile-nav-drawer')?.classList.remove('open');
      document.getElementById('mobile-nav-drawer')?.setAttribute('aria-hidden', 'true');
      document.getElementById('mobile-nav-toggle')?.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';

      // If currently on a legacy hardcoded /ar/ or /ru/ route, move to /en/ canonical layout so all 11 languages stay consistent
      const path = window.location.pathname;
      if ((path.startsWith('/ar/') || path === '/ar' || path.startsWith('/ru/') || path === '/ru') && !path.startsWith('/en')) {
        window.location.href = getEnglishEquivalentPath(path);
        return;
      }

      applySiteLanguage(target);
    });
  });
}
