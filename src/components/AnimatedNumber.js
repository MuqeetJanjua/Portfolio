import React, { useRef, useState, useEffect } from 'react';

function easeOutCubic(t) {
  return 1 - (1 - t) ** 3;
}

/**
 * Count-up when scrolled into view. Supports suffix like "+", "K+", "%".
 * Pass `animate={false}` to render children as static text.
 */
export default function AnimatedNumber({
  end,
  suffix = '',
  className = '',
  duration = 1100,
  threshold = 0.25,
  animate = true,
}) {
  const cn = ['animated-number', className].filter(Boolean).join(' ');
  const ref = useRef(null);
  const [value, setValue] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (!animate || started) return;
    const el = ref.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setStarted(true);
        const start = performance.now();
        const from = 0;
        const to = end;

        function frame(now) {
          const t = Math.min(1, (now - start) / duration);
          const eased = easeOutCubic(t);
          setValue(Math.round(from + (to - from) * eased));
          if (t < 1) requestAnimationFrame(frame);
        }
        requestAnimationFrame(frame);
        obs.disconnect();
      },
      { threshold }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, [animate, started, end, duration, threshold]);

  if (!animate) {
    return (
      <span className={cn}>
        {end}
        {suffix}
      </span>
    );
  }

  return (
    <span ref={ref} className={cn}>
      {value}
      {suffix}
    </span>
  );
}
