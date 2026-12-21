import { useEffect, useRef, useState } from 'react';

const FRAMES = 94;
const W = 640, H = 617;
const src = (i) => `${import.meta.env.BASE_URL}frames/f${String(i + 1).padStart(3, '0')}.webp`;

/**
 * Scroll-scrubbed jar. Scrolling down plays the lid-lift + sauce rise forward,
 * scrolling up plays it in reverse (the jar closes). `trackRef` is the tall section
 * that owns the scroll distance; `onProgress` lets the page sync its own content.
 */
export default function JarScroll({ trackRef, onProgress }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const imgs = new Array(FRAMES);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let target = 0, current = 0, raf = 0, shown = -1, last = performance.now();

    const root = document.documentElement;
    const mask = new Image();
    const dark = () => root.dataset.theme === 'dark';

    const draw = (f) => {
      // use the closest frame that has already loaded, so scrubbing never shows a blank
      for (let k = 0; k < FRAMES; k++) {
        for (const i of [f - k, f + k]) {
          const im = imgs[i];
          if (im && im.complete && im.naturalWidth) {
            if (i === shown) return;
            ctx.clearRect(0, 0, W, H);
            if (dark() && !mask.complete) return;
            ctx.drawImage(im, 0, 0, W, H);
            if (dark() && mask.naturalWidth) {
              // The atlas contains one silhouette per frame, ten across.
              const x = (i % 10) * 320;
              const y = Math.floor(i / 10) * 309;
              ctx.globalCompositeOperation = 'destination-in';
              ctx.drawImage(mask, x, y, 320, 309, 0, 0, W, H);
              ctx.globalCompositeOperation = 'source-over';
            }
            canvas.style.setProperty('--jar-fade', Math.max(88, 94 - i / 6) + '%');
            shown = i;
            return;
          }
        }
      }
    };

    const redraw = () => {
      shown = -1;
      draw(Math.round(current));
    };
    mask.onload = mask.onerror = redraw;
    mask.src = `${import.meta.env.BASE_URL}frames/jar-mask.webp`;
    const themeObserver = new MutationObserver(redraw);
    themeObserver.observe(root, { attributes: true, attributeFilter: ['data-theme'] });

    const progress = () => {
      const el = trackRef.current;
      if (!el) return 0;
      const r = el.getBoundingClientRect();
      return Math.min(1, Math.max(0, -r.top / Math.max(r.height - window.innerHeight, 1)));
    };

    const tick = (now) => {
      raf = 0;
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      current = reduced ? target : current + (target - current) * (1 - Math.exp(-dt / 0.07));
      draw(Math.round(current));
      if (Math.abs(target - current) > 0.02) raf = requestAnimationFrame(tick);
    };
    const wake = () => {
      const p = progress();
      target = p * (FRAMES - 1);
      onProgress?.(p);
      if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); }
    };

    for (let i = 0; i < FRAMES; i++) {
      const im = new Image();
      im.onload = () => { if (i === Math.round(current) || shown < 0) { shown = -1; draw(Math.round(current)); } };
      im.src = src(i);
      imgs[i] = im;
    }
    wake();
    window.addEventListener('scroll', wake, { passive: true });
    window.addEventListener('resize', wake);
    return () => {
      themeObserver.disconnect();
      mask.onload = mask.onerror = null;
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', wake);
      window.removeEventListener('resize', wake);
    };
  }, [trackRef, onProgress]);

  return (
    <canvas ref={canvasRef} width={W} height={H} className="jar-canvas" role="img"
      aria-label="A jar of Umami sauce whose lid lifts and sauce rises as you scroll" />
  );
}
