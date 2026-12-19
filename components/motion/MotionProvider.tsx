'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

const SELECTOR = '[data-reveal], [data-stagger] > *';

/**
 * Lightweight site-wide scroll reveal + route-change entrance using IntersectionObserver & CSS.
 * - Elements already in the viewport on initial load stay visible immediately (no LCP delay).
 * - Below-the-fold elements fade & rise once via GPU-composited CSS transitions.
 * - Respects prefers-reduced-motion.
 */
export default function MotionProvider() {
  const pathname = usePathname();
  const firstLoad = useRef(true);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const els = Array.from(document.querySelectorAll<HTMLElement>(SELECTOR));
    if (!els.length) {
      firstLoad.current = false;
      return;
    }

    if (reduced) {
      for (const el of els) el.removeAttribute('data-motion');
      firstLoad.current = false;
      return;
    }

    const fold = window.innerHeight * 0.96;
    const inView: HTMLElement[] = [];
    const below: HTMLElement[] = [];

    for (const el of els) {
      el.style.removeProperty('--reveal-delay');
      if (el.getBoundingClientRect().top < fold) inView.push(el);
      else below.push(el);
    }

    // On client-side navigations, gently stagger above-the-fold items.
    if (!firstLoad.current && inView.length) {
      inView.forEach((el, idx) => {
        el.dataset.motion = 'hidden';
        el.style.setProperty('--reveal-delay', `${Math.min(idx, 8) * 30}ms`);
      });
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          for (const el of inView) el.dataset.motion = 'shown';
        });
      });
    } else {
      for (const el of inView) el.removeAttribute('data-motion');
    }

    firstLoad.current = false;

    if (!below.length) return;

    // Assign short stagger delays within [data-stagger] groups.
    const staggerCounters = new WeakMap<Element, number>();
    for (const el of below) {
      el.dataset.motion = 'hidden';
      const parent = el.parentElement;
      if (parent?.hasAttribute('data-stagger')) {
        const n = staggerCounters.get(parent) ?? 0;
        staggerCounters.set(parent, n + 1);
        el.style.setProperty('--reveal-delay', `${Math.min(n, 6) * 45}ms`);
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          el.dataset.motion = 'shown';
          observer.unobserve(el);
        }
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.01 },
    );

    for (const el of below) observer.observe(el);

    return () => {
      observer.disconnect();
    };
  }, [pathname]);

  return null;
}
