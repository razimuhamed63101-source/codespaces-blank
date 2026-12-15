import { useEffect, useRef, useState } from 'react';

/** Fires once when the element scrolls into view. */
function useInView(threshold = 0.2) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setSeen(true), io.disconnect()), { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, seen];
}

/** Letters rise into place one by one. `start` offsets the delay so several SplitTexts chain. */
export function SplitText({ text, start = 0, step = 28 }) {
  const words = String(text || '').trim().split(/\s+/);
  let i = start;
  return (
    <span className="split" aria-label={text}>
      {words.map((w, wi) => (
        <span className="split__word" aria-hidden="true" key={wi}>
          {[...w].map((c, ci) => (
            <span className="split__char" style={{ '--d': `${(i++) * step}ms` }} key={ci}>{c}</span>
          ))}
        </span>
      ))}
    </span>
  );
}

/** Words sharpen out of a blur as they scroll into view. */
export function BlurText({ text, step = 70 }) {
  const [ref, seen] = useInView(0.3);
  return (
    <span ref={ref} className={`blurtext ${seen ? 'is-in' : ''}`} aria-label={text}>
      {String(text || '').trim().split(/\s+/).map((w, i) => (
        <span aria-hidden="true" key={i} style={{ '--d': `${i * step}ms` }}>{w}</span>
      ))}
    </span>
  );
}

/** Number counts up when visible. */
export function CountUp({ to, duration = 1400, suffix = '' }) {
  const [ref, seen] = useInView(0.4);
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!seen) return undefined;
    let raf; const t0 = performance.now();
    const tick = (t) => {
      const p = Math.min((t - t0) / duration, 1);
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [seen, to, duration]);
  return <span ref={ref}>{n}{suffix}</span>;
}

/** Endless ticker; pauses on hover. */
export function Marquee({ items }) {
  const row = items.map((t, i) => (
    <span className="marquee__item" key={i}><i aria-hidden="true">✦</i>{t}</span>
  ));
  return (
    <div className="marquee" aria-label="Our disciplines">
      <div className="marquee__track">{row}{row}</div>
    </div>
  );
}

/** Thin ink line at the top of the page that draws as you scroll. */
export function ScrollProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const on = () => {
      const h = document.documentElement;
      setP(h.scrollTop / Math.max(h.scrollHeight - h.clientHeight, 1));
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return <div className="progress" style={{ transform: `scaleX(${p})` }} aria-hidden="true" />;
}

/** Buttons gently pull toward the cursor (event delegation, no per-button wiring). */
export function useMagnet() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce), (hover: none)').matches) return undefined;
    const move = (e) => {
      const b = e.target.closest?.('.btn');
      if (!b) return;
      const r = b.getBoundingClientRect();
      b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.18}px, ${(e.clientY - r.top - r.height / 2) * 0.28}px)`;
    };
    const leave = (e) => { const b = e.target.closest?.('.btn'); if (b) b.style.transform = ''; };
    document.addEventListener('pointermove', move);
    document.addEventListener('pointerout', leave);
    return () => { document.removeEventListener('pointermove', move); document.removeEventListener('pointerout', leave); };
  }, []);
}

/** 3D tilt + cursor spotlight handlers for cards. */
export function tiltHandlers() {
  return {
    onPointerMove: (e) => {
      if (e.pointerType === 'touch') return;
      const el = e.currentTarget, r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      el.style.setProperty('--rx', `${(0.5 - y) * 7}deg`);
      el.style.setProperty('--ry', `${(x - 0.5) * 9}deg`);
      el.style.setProperty('--mx', `${x * 100}%`);
      el.style.setProperty('--my', `${y * 100}%`);
    },
    onPointerLeave: (e) => { e.currentTarget.style.setProperty('--rx', '0deg'); e.currentTarget.style.setProperty('--ry', '0deg'); },
  };
}
