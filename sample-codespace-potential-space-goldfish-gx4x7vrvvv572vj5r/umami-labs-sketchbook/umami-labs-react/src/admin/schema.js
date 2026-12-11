/** Labels, hints and rules that make the generic editor read like a CMS. */

export const SECTIONS = [
  { key: 'site', label: 'Site & navigation', note: 'Name, logo, contact details, menu and footer links.' },
  { key: 'home', label: 'Home page', note: 'Hero, stats, pillars and every section on the home page.' },
  { key: 'services', label: 'Services', note: 'All service disciplines, their detail pages and the services page text.' },
  { key: 'approach', label: 'Our approach', note: 'Principles, the fragmented-problem section and the compliance steps.' },
  { key: 'launchPackage', label: 'Launch-Ready Package', note: 'Shown on the Our Approach page.' },
  { key: 'journey', label: 'Journey', note: 'Stages and example products on the How a Product Is Made page.' },
  { key: 'industries', label: 'Industries', note: 'Industry categories and page text.' },
  { key: 'manufacturing', label: 'Manufacturing', note: 'Co-packing scope, process steps and calls to action.' },
  { key: 'marketing', label: 'Marketing', note: 'Marketing pillars and page text.' },
  { key: 'navigator', label: 'Navigator', note: 'Questions, answer options and the roadmap steps they produce.' },
  { key: 'insights', label: 'Insights', note: 'Articles, categories and page text.' },
  { key: 'about', label: 'About', note: 'Story, values, disciplines and vision.' },
  { key: 'contact', label: 'Contact', note: 'Contact page text and the enquiry form.' },
  { key: 'privacy', label: 'Privacy notice', note: '' },
  { key: 'terms', label: 'Terms of use', note: '' },
];

/** Keys stored in the data but not shown anywhere on the site. */
export const HIDDEN = new Set(['image', 'secondaryImage', 'accent', 'variant', 'size', 'colors', 'headline', 'kind']);

export const LABELS = {
  n: 'Number', q: 'Question', a: 'Answer', pct: 'Percent (%)', dek: 'Subtitle', to: 'Link', href: 'Link',
  cta: 'Button', ctaTo: 'Button link', ctaLabel: 'Button text', intro: 'Intro text', lead: 'Intro text',
  short: 'Short name', note: 'Description', notes: 'Notes per stage', happens: 'What happens',
  logoUrl: 'Logo image', metaTitle: 'Browser tab title', titleAccent: 'Title — highlighted words',
  titleBefore: 'Title — before highlight', titleAfter: 'Title — after highlight', jarSteps: 'Jar animation steps',
  jarHint: 'Jar scroll hint', show: 'Show this section', featuredCount: 'How many to feature', related: 'Related service slugs',
  services: 'Services', published: 'Published (visible on site)', confirmed: 'Confirmed', id: 'ID', slug: 'Slug (page address)',
  stages: 'Stages', primaryCta: 'Primary button', secondaryCta: 'Secondary button', ctaPrimary: 'Primary button',
  ctaSecondary: 'Secondary button', specialisedCta: 'Specialised section button', categories: 'Categories', featureServices: 'Linked services (no detail page)',
};

export const HINTS = {
  slug: 'Lowercase words joined by dashes. Becomes the page address, e.g. /services/your-slug.',
  to: 'A site path like /about or /contact?service=x, or a full https:// address.',
  href: 'A site path like /marketing, or a full https:// address.',
  ctaTo: 'A site path like /contact, or a full https:// address.',
  icon: 'Icon drawn on the card.',
  stage: 'Which filter this service appears under on the Services page.',
  style: 'primary = filled button, outline = outlined button.',
  date: 'Format YYYY-MM-DD. Newest articles show first.',
  related: 'Slugs of other services, e.g. testing-analytics.',
  logoUrl: 'Leave empty to use the built-in logo.',
  type: 'p = paragraph, h2 = heading, quote = pull quote, list = bullet list (fill Items).',
  featuredCount: 'Number of items shown on the home page.',
  specialisedSlug: 'Slug of the service whose list appears at the bottom of the Industries page.',
  category: 'Should match one of the Insights categories so the filter finds it.',
  id: 'Internal identifier. Keep existing IDs unchanged — the Navigator logic depends on them.',
};

export const ICONS = ['flask', 'shield', 'factory', 'megaphone', 'star', 'leaf', 'box', 'chart', 'doc', 'scale', 'globe', 'rocket', 'book', 'people', 'tag', 'bolt', 'compass', 'wheat', 'cloche', 'coin'];

export const CHOICES = {
  icon: ['', ...ICONS],
  style: ['primary', 'outline'],
  type: ['p', 'h2', 'quote', 'list'],
};

const LONG_KEYS = new Set(['intro', 'lead', 'description', 'summary', 'detail', 'note', 'text', 'a', 'dek', 'happens', 'paragraph1', 'paragraph2', 'readyText', 'errorText', 'caption', 'p']);

export const isLong = (key, value) => LONG_KEYS.has(key) || String(value || '').length > 90;

/** Object maps where new entries can be added by key. */
export const MAP_PATHS = new Set(['services.stages']);

export const humanize = (key) => {
  if (LABELS[key]) return LABELS[key];
  if (/^\d+$/.test(String(key))) return `Item ${Number(key) + 1}`;
  const s = String(key).replace(/([a-z])([A-Z0-9])/g, '$1 $2').replace(/[_-]/g, ' ');
  return s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();
};

/** Text used as the collapsed title of a list item. */
export const itemTitle = (v, i) => {
  if (v == null) return `Item ${i + 1}`;
  if (typeof v !== 'object') return String(v) || `Item ${i + 1}`;
  const t = v.title || v.name || v.label || v.heading || v.q || v.text || v.kind || v.slug || v.id;
  const pre = v.type && !v.title ? `[${v.type}] ` : '';
  return t ? pre + String(t).slice(0, 90) : `Item ${i + 1}`;
};

const KEEP = new Set(['type', 'style', 'icon', 'stage', 'published', 'category']);

/** Empty copy of an existing item, used when adding a new one. */
export function blankLike(v, key) {
  if (Array.isArray(v)) return [];
  if (v && typeof v === 'object') {
    const out = {};
    Object.keys(v).forEach((k) => { out[k] = KEEP.has(k) ? v[k] : blankLike(v[k], k); });
    if ('published' in out) out.published = true;
    if ('date' in out) out.date = new Date().toISOString().slice(0, 10);
    return out;
  }
  if (typeof v === 'number') return 0;
  if (typeof v === 'boolean') return KEEP.has(key) ? v : false;
  return '';
}

export const slugify = (s) =>
  String(s).toLowerCase().replace(/[^a-z0-9\s-]/g, '').trim().replace(/\s+/g, '-').replace(/-+/g, '-');

/** Problems that would break pages, checked before saving. */
export function validate(c) {
  const problems = [];
  const uniq = (list, label) => {
    const seen = new Set();
    (list || []).forEach((x, i) => {
      const name = x.title || `item ${i + 1}`;
      if (!x.slug) problems.push(`${label}: “${name}” needs a slug.`);
      else if (seen.has(x.slug)) problems.push(`${label}: the slug “${x.slug}” is used twice.`);
      seen.add(x.slug);
    });
  };
  uniq(c.services?.categories, 'Services');
  uniq(c.insights?.articles, 'Insights');
  (c.services?.featureServices || []).forEach((x, i) => {
    if (!x.href) problems.push(`Services › Linked services: “${x.title || `item ${i + 1}`}” needs a link.`);
  });
  return problems;
}
