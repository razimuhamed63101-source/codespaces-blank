/** 20 custom hand-drawn icons. Second path in each array is drawn in the accent colour. */
const ICONS = {
  flask: ['M18 8h12M20 8v10L11 36a3 3 0 0 0 2.6 4.5h20.8A3 3 0 0 0 37 36L28 18V8', 'M15 30c4-2 8 2 12 0s6-1 8 0'],
  shield: ['M24 6l15 6v11c0 10-6.4 16-15 19C15.4 39 9 33 9 23V12l15-6z', 'M17 24l4.5 4.5L31 19'],
  factory: ['M6 40V22l11 6V22l11 6V16h14v24H6zM33 16V8h5v8', 'M14 34h5M24 34h5M34 34h4'],
  megaphone: ['M10 20h8l16-9v26l-16-9h-8a3 3 0 0 1-3-3v-2a3 3 0 0 1 3-3zM16 28l2.5 9', 'M38 19c3 2.5 3 7.5 0 10'],
  star: ['M24 7l4 12 13 1-10 8 3 12-10-7-10 7 3-12-10-8 13-1 4-12z', 'M24 16v8'],
  leaf: ['M10 38C8 20 20 9 40 8c1 20-9 31-26 30', 'M10 38C18 28 25 22 33 16'],
  box: ['M8 15l16-8 16 8v18l-16 8-16-8V15z', 'M8 15l16 8 16-8M24 23v18'],
  chart: ['M8 8v32h32', 'M14 32l7-9 6 5 10-14'],
  doc: ['M13 6h15l8 8v28H13V6zM28 6v8h8', 'M18 24h13M18 31h13'],
  scale: ['M24 8v32M13 40h22M10 14h28', 'M10 14l-5 12a5 5 0 0 0 10 0l-5-12zM38 14l-5 12a5 5 0 0 0 10 0l-5-12z'],
  globe: ['M24 6a18 18 0 1 0 0 36 18 18 0 0 0 0-36z', 'M6 24h36M24 6c-8 9-8 27 0 36M24 6c8 9 8 27 0 36'],
  rocket: ['M24 6c8 5 11 14 9 24H15c-2-10 1-19 9-24zM15 30l-6 6 8-1M33 30l6 6-8-1', 'M24 18a3 3 0 1 0 0 6 3 3 0 0 0 0-6z'],
  book: ['M6 11c6-2 13-2 18 2v27c-5-4-12-4-18-2V11zM42 11c-6-2-13-2-18 2v27c5-4 12-4 18-2V11z', 'M12 18c3-.8 7-.8 9 .8'],
  people: ['M17 20a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM6 40c0-8 5-13 11-13s11 5 11 13', 'M32 18a4 4 0 1 0 0-8M36 27c4 1 6 6 6 11'],
  tag: ['M6 24V8h16l20 20-14 14L6 24z', 'M15 15a1.8 1.8 0 1 0 0 .1'],
  bolt: ['M27 5L11 27h11l-3 16 18-24H26l1-14z', 'M20 20l-3 5'],
  compass: ['M24 6a18 18 0 1 0 0 36 18 18 0 0 0 0-36z', 'M31 17l-5 9-9 5 5-9 9-5z'],
  wheat: ['M24 42V16M24 16c-5-1-7-5-7-9 5 0 7 4 7 9zM24 16c5-1 7-5 7-9-5 0-7 4-7 9z', 'M24 26c-5-1-8-4-8-8M24 26c5-1 8-4 8-8M24 35c-5-1-8-4-8-8M24 35c5-1 8-4 8-8'],
  cloche: ['M6 34h36M10 34c0-9 6-16 14-16s14 7 14 16', 'M24 18v-4M20 14h8M8 40h32'],
  coin: ['M24 6a18 18 0 1 0 0 36 18 18 0 0 0 0-36z', 'M29 16h-7a4 4 0 0 0 0 8h4a4 4 0 0 1 0 8h-8M24 12v24'],
};

/** Maps each service slug to its icon, so every card gets the right drawing automatically. */
export const SLUG_ICON = {
  'product-development': 'flask', 'regulatory-compliance': 'shield', 'food-safety-quality': 'doc',
  'plant-setup': 'factory', 'cost-optimization': 'coin', 'packaging-labeling': 'box',
  'testing-analytics': 'chart', 'specialized-categories': 'wheat', 'export-market-access': 'globe',
  'startup-support': 'rocket', 'market-insights': 'compass', 'food-service-hospitality': 'cloche',
  training: 'book', sustainability: 'leaf', 'ongoing-advisory': 'people', manufacturing: 'factory',
  'brand-marketing': 'megaphone', marketing: 'megaphone', journey: 'compass', industries: 'wheat',
};

/** Hand-drawn line-art SVG icons with round pencil-like strokes that draw themselves in. */
export function SketchIcon({ name, size = 44 }) {
  const [main, accent] = ICONS[name] || ICONS.star;
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6"
      strokeLinecap="round" strokeLinejoin="round" className="sketch-draw sketch-icon" aria-hidden="true">
      <path d={main} />
      <path d={accent} stroke="var(--accent)" strokeWidth="2" />
    </svg>
  );
}

export function SquigglyUnderline({ className = '' }) {
  return (
    <svg
      className={`sketch-draw ${className}`.trim()}
      viewBox="0 0 180 14"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M3 10 C 44 2, 118 13, 177 5"
        stroke="var(--accent)"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}
