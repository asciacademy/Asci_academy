'use client';

import { useEffect, useRef, useState } from 'react';

export type Bar = { label: string; value: number; tone?: string; hint?: string };

/** Horizontal bar list; bars animate smoothly using GPU transform: scaleX when scrolled into view. */
export default function BarList({ bars, empty = 'No data yet.' }: { bars: Bar[]; empty?: string }) {
  const listRef = useRef<HTMLUListElement>(null);
  const [visible, setVisible] = useState(false);
  const max = Math.max(1, ...bars.map((b) => b.value));

  useEffect(() => {
    const el = listRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '0px 0px -30px 0px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (!bars.length || bars.every((b) => b.value === 0)) {
    return <p className="py-6 text-center text-[13px] text-navy-muted">{empty}</p>;
  }

  return (
    <ul ref={listRef} className="space-y-2.5">
      {bars.map((b, i) => {
        const ratio = Math.max(0, Math.min(1, b.value / max));
        return (
          <li key={b.label}>
            <div className="mb-1 flex items-baseline justify-between gap-3 text-[13px]">
              <span className="truncate font-bold text-navy">{b.label}</span>
              <span className="shrink-0 font-black tabular-nums text-navy">
                {b.value.toLocaleString('en-IN')}
                {b.hint && <span className="ml-1 text-[11.5px] font-semibold text-navy-muted">{b.hint}</span>}
              </span>
            </div>
            <div className="h-2.5 overflow-hidden rounded-full bg-navy/[0.07]">
              <div
                className={`h-full w-full origin-left rounded-full transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${b.tone ?? 'bg-blue'}`}
                style={{
                  transform: `scaleX(${visible ? ratio : 0})`,
                  transitionDelay: `${i * 40}ms`,
                }}
              />
            </div>
          </li>
        );
      })}
    </ul>
  );
}
