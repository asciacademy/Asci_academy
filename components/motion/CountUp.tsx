'use client';

import { useEffect, useRef } from 'react';

/** Counts a real number up from 0 when visible. Renders the final value on the server. */
export default function CountUp({ value, duration = 700, className }: { value: number; duration?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || value === 0 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let raf = 0;
    const startVal = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const t = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = Math.round(startVal + (value - startVal) * eased).toLocaleString('en-IN');
      if (t < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, duration]);

  return (
    <span ref={ref} className={`tabular-nums ${className ?? ''}`}>
      {value.toLocaleString('en-IN')}
    </span>
  );
}
