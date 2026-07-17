import { useEffect, useRef } from 'react';

/**
 * Binds scroll-linked CSS custom properties to the section element for layered motion.
 * --sec-p: 0..1 as the section travels through the viewport
 * --sec-drift: -1..1 (centered)
 * --sec-x: horizontal nudge in px (sin curve for “sweep” feel)
 */
export function useSectionScrollFx() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    let raf = 0;

    const setStatic = () => {
      el.style.setProperty('--sec-p', '0.5');
      el.style.setProperty('--sec-drift', '0');
      el.style.setProperty('--sec-x', '0px');
    };

    const tick = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        raf = 0;
        if (mq.matches) {
          setStatic();
          return;
        }
        const rect = el.getBoundingClientRect();
        const vh = window.innerHeight || 1;
        const range = Math.max(1, rect.height + vh);
        const scrolled = vh - rect.top;
        const p = Math.max(0, Math.min(1, scrolled / range));
        const drift = p * 2 - 1;
        const x = Math.sin(p * Math.PI) * 28;
        el.style.setProperty('--sec-p', p.toFixed(4));
        el.style.setProperty('--sec-drift', drift.toFixed(4));
        el.style.setProperty('--sec-x', `${x.toFixed(2)}px`);
      });
    };

    const onScroll = () => tick();

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', tick);
    mq.addEventListener('change', tick);
    tick();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', tick);
      mq.removeEventListener('change', tick);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return ref;
}
