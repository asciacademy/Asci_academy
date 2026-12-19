'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP);

const COLORS = ['var(--color-yellow)', 'var(--color-blue)', 'var(--color-mint)', 'var(--color-coral)', 'var(--color-lilac)'];
const SHAPES = ['M6 0 L7.5 4.5 L12 6 L7.5 7.5 L6 12 L4.5 7.5 L0 6 L4.5 4.5 Z', 'M0 6 Q3 0 6 6 T12 6', 'M2 2 h8 v8 h-8 Z'];

/** One-shot doodle confetti burst from the centre of its parent. Decorative; skipped for reduced motion. */
export default function Confetti({ count = 26 }: { count?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const bits = gsap.utils.toArray<SVGElement>('svg', ref.current);
      bits.forEach((el) => {
        const angle = gsap.utils.random(0, Math.PI * 2);
        const dist = gsap.utils.random(90, 260);
        gsap.fromTo(
          el,
          { x: 0, y: 0, scale: 0, rotate: 0, opacity: 1 },
          {
            x: Math.cos(angle) * dist,
            y: Math.sin(angle) * dist * 0.7 + 60,
            scale: gsap.utils.random(0.7, 1.4),
            rotate: gsap.utils.random(-260, 260),
            opacity: 0,
            duration: gsap.utils.random(1.1, 1.8),
            ease: 'power3.out',
            delay: 0.15,
          },
        );
      });
    },
    { scope: ref },
  );
  return (
    <div ref={ref} aria-hidden className="pointer-events-none absolute left-1/2 top-24 z-10 h-0 w-0">
      {Array.from({ length: count }, (_, i) => (
        <svg key={i} viewBox="0 0 12 12" className="absolute h-3 w-3 opacity-0" style={{ color: COLORS[i % COLORS.length] }}>
          <path d={SHAPES[i % SHAPES.length]} fill={i % 3 === 1 ? 'none' : 'currentColor'} stroke="currentColor" strokeWidth={i % 3 === 1 ? 2 : 0} />
        </svg>
      ))}
    </div>
  );
}
