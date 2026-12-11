/**
 * Content store — single source of truth for all site text.
 *
 * Load order: defaults  ←  content baked in at build time (cms-data/content.json)
 *                       ←  live content from the dev/preview server API
 *                       ←  (fallback) content saved in this browser's localStorage
 */
import { useSyncExternalStore } from 'react';
import { defaults } from './defaults';
import buildContent from 'virtual:cms-content';

const LOCAL_KEY = 'umami-cms-content';
const CHANNEL = 'umami-cms';

const isObj = (v) => v && typeof v === 'object' && !Array.isArray(v);

/** Saved values win; arrays are replaced whole; new default keys are kept. */
export function deepMerge(base, over) {
  if (over === undefined) return base;
  if (isObj(base) && isObj(over)) {
    const out = { ...base };
    Object.keys(over).forEach((k) => { out[k] = deepMerge(base[k], over[k]); });
    return out;
  }
  return over;
}

export const clone = (v) => JSON.parse(JSON.stringify(v));

let current = deepMerge(clone(defaults), buildContent || undefined);
let serverAvailable = false;
const listeners = new Set();

const emit = () => listeners.forEach((l) => l());
const set = (next) => { current = next; applyMeta(); emit(); };

function applyMeta() {
  if (typeof document === 'undefined') return;
  const s = current.site || {};
  if (s.metaTitle) document.title = s.metaTitle;
  const m = document.querySelector('meta[name="description"]');
  if (m && s.description) m.setAttribute('content', s.description);
}

function readLocal() {
  try {
    const raw = localStorage.getItem(LOCAL_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch { return null; }
}

/** Called once before the app renders. */
export async function loadContent() {
  try {
    const res = await fetch('/api/content', { cache: 'no-store' });
    if (res.ok && (res.headers.get('content-type') || '').includes('json')) {
      serverAvailable = true;
      const saved = await res.json();
      set(deepMerge(clone(defaults), saved && Object.keys(saved).length ? saved : buildContent || undefined));
      return;
    }
  } catch { /* static hosting: no API */ }
  const local = readLocal();
  set(deepMerge(deepMerge(clone(defaults), buildContent || undefined), local || undefined));
}

export const getContent = () => current;
export const isServerAvailable = () => serverAvailable;
export const subscribe = (fn) => { listeners.add(fn); return () => listeners.delete(fn); };

export function useContent() {
  return useSyncExternalStore(subscribe, getContent, getContent);
}

/* ---------- Admin session ---------- */
const TOKEN_KEY = 'umami-admin-token';
export const DEMO = { email: 'admin@umamilabs.com', password: 'umami@2026' };

export const getToken = () => { try { return sessionStorage.getItem(TOKEN_KEY); } catch { return null; } };
export const logout = () => { try { sessionStorage.removeItem(TOKEN_KEY); } catch { /* ignore */ } };

export async function login(email, password) {
  let res = null;
  try {
    res = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
  } catch { res = null; }
  if (res && (res.headers.get('content-type') || '').includes('json')) {
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.token) throw new Error(data.error || 'Wrong email or password.');
    sessionStorage.setItem(TOKEN_KEY, data.token);
    return true;
  }
  // No server (static hosting) — check the demo account in the browser.
  if (email.trim().toLowerCase() === DEMO.email && password === DEMO.password) {
    sessionStorage.setItem(TOKEN_KEY, 'local-demo');
    return true;
  }
  throw new Error('Wrong email or password.');
}

/* ---------- Saving ---------- */
const broadcast = () => {
  try { const bc = new BroadcastChannel(CHANNEL); bc.postMessage('updated'); bc.close(); } catch { /* ignore */ }
};

export async function saveContent(next) {
  const data = clone(next);
  if (serverAvailable) {
    const res = await fetch('/api/content', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', 'x-admin-token': getToken() || '' },
      body: JSON.stringify(data),
    });
    if (res.status === 401) throw new Error('Your session expired. Log in again.');
    if (!res.ok) throw new Error('The server could not save the content.');
  } else {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(data));
  }
  set(deepMerge(clone(defaults), data));
  broadcast();
}

export async function resetContent() {
  if (serverAvailable) {
    const res = await fetch('/api/content', { method: 'DELETE', headers: { 'x-admin-token': getToken() || '' } });
    if (res.status === 401) throw new Error('Your session expired. Log in again.');
  }
  try { localStorage.removeItem(LOCAL_KEY); } catch { /* ignore */ }
  set(clone(defaults));
  broadcast();
}

export const getDefaults = () => clone(defaults);

/* Other open tabs of the site refresh when the admin saves. */
if (typeof window !== 'undefined') {
  try {
    const bc = new BroadcastChannel(CHANNEL);
    bc.onmessage = () => loadContent();
  } catch { /* ignore */ }
  window.addEventListener('storage', (e) => { if (e.key === LOCAL_KEY) loadContent(); });
}

/* ---------- Helpers used by pages ---------- */
export const fill = (text, vars = {}) =>
  String(text ?? '').replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));

export const getArticles = (c) =>
  (c.insights.articles || [])
    .filter((a) => a.published !== false)
    .sort((a, b) => (String(a.date) < String(b.date) ? 1 : -1));

export const getArticle = (c, slug) => getArticles(c).find((a) => a.slug === slug);

export const readingTime = (a) => {
  const words = (a.body || [])
    .map((b) => (b.type === 'list' ? (b.items || []).join(' ') : b.text || ''))
    .join(' ')
    .split(/\s+/).length;
  return Math.max(2, Math.round(words / 200));
};

export const formatDate = (iso) => {
  const [y, m, d] = String(iso || '').split('-').map(Number);
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  if (!y || !m || !d) return String(iso || '');
  return `${d} ${months[m - 1]} ${y}`;
};

export const getCategory = (c, slug) => c.services.categories.find((x) => x.slug === slug);

export const hrefFor = (c, slug) => {
  const f = c.services.featureServices.find((s) => s.slug === slug);
  return f ? f.href : `/services/${slug}`;
};

export const titleFor = (c, slug) =>
  getCategory(c, slug)?.short || getCategory(c, slug)?.title ||
  c.services.featureServices.find((s) => s.slug === slug)?.short || slug;

/** Links: internal paths use the router, full URLs open normally. */
export const isExternal = (to) => /^(https?:|mailto:|tel:)/i.test(String(to || ''));
