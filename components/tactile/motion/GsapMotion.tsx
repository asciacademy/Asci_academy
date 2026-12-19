'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { TACTILE_MOTION } from '../tokens';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export const TACTILE_EASE = TACTILE_MOTION.uiEaseTuple;

/**
 * ScrollProgressLine — Minimal hairline scroll indicator anchored beneath sticky header.
 * Runs exclusively on compositor transform scaleX and honors prefers-reduced-motion.
 */
export function ScrollProgressLine({ className = '' }: { className?: string }) {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 32,
    restDelta: 0.001,
  });

  if (reduce) return null;

  return (
    <motion.div
      aria-hidden="true"
      className={`pointer-events-none h-[2px] origin-left bg-[#0D6EFD] ${className}`}
      style={{ scaleX }}
    />
  );
}

/**
 * AnimatedTabPill — Shared-element sliding pill / underline indicator.
 */
export function AnimatedTabPill({
  layoutId,
  className = '',
}: {
  layoutId: string;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.span
      layoutId={layoutId}
      transition={reduce ? { duration: 0 } : { duration: 0.22, ease: TACTILE_EASE }}
      className={className}
    />
  );
}

export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  return reduced;
}

/**
 * DrawPath — Progressively draws SVG strokes on mount or scroll entry via GSAP.
 * Never blocks visibility if reduced motion is enabled.
 */
export function DrawPath({
  children,
  trigger = 'scroll',
  delay = 0,
  duration = TACTILE_MOTION.drawDuration,
  className = '',
}: {
  children: ReactNode;
  trigger?: 'mount' | 'scroll';
  delay?: number;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      const paths = Array.from(
        root.querySelectorAll<SVGGeometryElement>('path, line, polyline, circle, rect, ellipse'),
      ).filter((el) => el.dataset.draw !== 'false');

      if (!paths.length) return;

      const targets: { el: SVGGeometryElement; len: number }[] = [];
      for (const el of paths) {
        try {
          const len = Math.ceil(el.getTotalLength());
          if (len > 0) {
            gsap.set(el, { strokeDasharray: len, strokeDashoffset: len });
            targets.push({ el, len });
          }
        } catch {
          // Non-geometry SVG element
        }
      }

      if (!targets.length) return;

      const animConfig: gsap.TweenVars = {
        strokeDashoffset: 0,
        duration,
        delay,
        stagger: 0.08,
        ease: TACTILE_MOTION.easeOut,
        clearProps: 'strokeDasharray,strokeDashoffset',
      };

      if (trigger === 'scroll') {
        animConfig.scrollTrigger = {
          trigger: root,
          start: 'top 88%',
          once: true,
        };
      }

      gsap.to(
        targets.map((t) => t.el),
        animConfig,
      );
    },
    { scope: ref, dependencies: [trigger, delay, duration] },
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/** Alias for MarkerReveal matching the Phase 6 design system API. */
export const MarkerReveal = DrawPath;

/**
 * BrushReveal — Organic progressive brush-stroke reveal using clip-path inset.
 * Sweeps left-to-right like an actual marker/brush stroke rather than fading flat.
 */
export function BrushReveal({
  children,
  trigger = 'scroll',
  delay = 0,
  duration = TACTILE_MOTION.brushDuration,
  className = '',
}: {
  children: ReactNode;
  trigger?: 'mount' | 'scroll';
  delay?: number;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      const vars: gsap.TweenVars = {
        clipPath: 'inset(0% 0% 0% 0%)',
        opacity: 1,
        duration,
        delay,
        ease: TACTILE_MOTION.easeOut,
        clearProps: 'clipPath',
      };

      if (trigger === 'scroll') {
        vars.scrollTrigger = {
          trigger: el,
          start: 'top 90%',
          once: true,
        };
      }

      gsap.fromTo(
        el,
        { clipPath: 'inset(0% 100% 0% 0%)', opacity: 0.65 },
        vars,
      );
    },
    { scope: ref, dependencies: [trigger, delay, duration] },
  );

  return (
    <span ref={ref} className={`inline-block ${className}`}>
      {children}
    </span>
  );
}

/**
 * ScrollAnimation — GPU-composited scroll-triggered entrance for sections or staggered groups.
 * Keeps elements immediately readable if reduced motion is preferred or already in viewport.
 */
export function ScrollAnimation({
  children,
  stagger = false,
  y = 12,
  delay = 0,
  className = '',
}: {
  children: ReactNode;
  stagger?: boolean;
  y?: number;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      const targets = stagger ? Array.from(root.children) : [root];
      if (!targets.length) return;

      gsap.fromTo(
        targets,
        { y: Math.min(y, 14), opacity: 0.75 },
        {
          y: 0,
          opacity: 1,
          duration: 0.34,
          delay,
          stagger: stagger ? 0.05 : 0,
          ease: TACTILE_MOTION.easeOut,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: root,
            start: 'top 97%',
            once: true,
          },
        },
      );
    },
    { scope: ref, dependencies: [stagger, y, delay] },
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/**
 * CardHoverAnimation — Tactile physical lift gated to desktop fine pointers.
 */
export function CardHoverAnimation({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`transition-transform duration-200 ease-out [@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-1 ${className}`}
    >
      {children}
    </div>
  );
}

/**
 * HeroSequence — Coordinates the ordered tactile hero choreography via GSAP Timeline:
 * 1) Paper badge & doodles draw on
 * 2) Headline & brush strokes sweep in
 * 3) Laptop & ecosystem illustration assemble with connecting arrows
 * 4) CTAs & live metric chips settle cleanly
 * Total timeline < 1.1s; never blocks pointer interaction or keyboard focus.
 */
export function HeroSequence({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      const tl = gsap.timeline({ defaults: { ease: TACTILE_MOTION.easeOut } });

      const eyebrow = root.querySelectorAll('[data-hero="eyebrow"]');
      const headline = root.querySelectorAll('[data-hero="headline"]');
      const brushes = root.querySelectorAll('[data-hero="brush"]');
      const copy = root.querySelectorAll('[data-hero="copy"]');
      const ctas = root.querySelectorAll('[data-hero="cta"]');
      const visual = root.querySelectorAll('[data-hero="visual"]');
      const arrows = Array.from(root.querySelectorAll<SVGGeometryElement>('[data-hero-draw="true"]'));

      if (eyebrow.length) {
        tl.from(eyebrow, { y: 8, duration: 0.3, clearProps: 'transform' }, 0);
      }
      if (headline.length) {
        tl.from(headline, { y: 10, duration: 0.38, clearProps: 'transform' }, 0.06);
      }
      if (brushes.length) {
        tl.fromTo(
          brushes,
          { scaleX: 0.92, transformOrigin: 'left center' },
          { scaleX: 1, duration: 0.45, stagger: 0.1, clearProps: 'transform' },
          0,
        );
      }
      if (copy.length) {
        tl.from(copy, { y: 8, duration: 0.34, clearProps: 'transform' }, 0.2);
      }
      if (ctas.length) {
        tl.from(ctas, { y: 6, duration: 0.32, clearProps: 'transform' }, 0.26);
      }
      if (visual.length) {
        tl.from(visual, { y: 12, scale: 0.985, duration: 0.48, clearProps: 'transform' }, 0.14);
      }
      if (arrows.length) {
        for (const el of arrows) {
          try {
            const len = Math.ceil(el.getTotalLength());
            if (len > 0) gsap.set(el, { strokeDasharray: len, strokeDashoffset: len });
          } catch {
            // ignore
          }
        }
        tl.to(
          arrows,
          { strokeDashoffset: 0, duration: 0.65, stagger: 0.08, clearProps: 'strokeDasharray,strokeDashoffset' },
          0.38,
        );
      }
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
