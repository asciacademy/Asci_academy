'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import { AxelController } from './AxelController';
import type { AxelState } from './axelVariants';

export interface AxelProps {
  /** named animation state; defaults to the resting idle pose */
  state?: AxelState;
  className?: string;
}

/** viewBox aspect ratio — reserved by the wrapper so the hero never shifts on load */
export const AXEL_ASPECT = 820 / 660;

/**
 * Public entry point: owns the environment concerns (reduced motion, viewport
 * visibility, small-screen restraint) and hands a clean on/off switch to the SVG.
 */
export function Axel({ state = 'idle', className = '' }: AxelProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: '0px 0px -15% 0px' });
  const prefersReduced = useReducedMotion();
  const [smallScreen, setSmallScreen] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 640px)');
    const update = () => setSmallScreen(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const animated = !prefersReduced && inView;

  return (
    <div ref={ref} className={`relative w-full ${className}`} style={{ aspectRatio: `${AXEL_ASPECT}` }}>
      <AxelController
        state={state}
        animated={animated}
        decorative={animated && !smallScreen}
        className="absolute inset-0 h-full w-full overflow-visible"
      />
    </div>
  );
}

export default Axel;
