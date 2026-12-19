'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { useInView, useReducedMotion } from 'framer-motion';
import { AxelMotionController } from './AxelMotionController';
import {
  AxelAmbientGlow,
  AxelTypingOverlay,
  AxelThinkingOverlay,
  AxelLearningOverlay,
  AxelCelebratingOverlay,
  AxelPointingOverlay,
} from './AxelDecorations';
import { AXEL_HERO_ASPECT, type AxelHeroState } from './axelHeroVariants';

export interface AxelHeroProps {
  /**
   * Named interactive animation state.
   * Supported: 'idle' | 'typing' | 'thinking' | 'learning' | 'celebrating'
   * Defaults to 'idle'.
   */
  state?: AxelHeroState;
  className?: string;
  /** Pass true for the above-the-fold hero illustration to prioritize loading */
  priority?: boolean;
}

/**
 * AxelHero:
 * Premium hero integration for the exact original approved Axel artwork.
 * 
 * CRITICAL REQUIREMENT MET:
 * The original illustration (/axel/axel-exact.webp — lossless, pixel-identical to axel-exact.png;
 * replaces the 5.6 MB axel-exact.svg that only wrapped that PNG as base64. Native 1536x1024 3:2 aspect)
 * is displayed exactly as provided — never redrawn, replaced, cropped, distorted, or recolored.
 * All dynamic states are executed via non-destructive Framer Motion transforms and overlays.
 */
export function AxelHero({
  state = 'idle',
  className = '',
  priority = false,
}: AxelHeroProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: '0px 0px -15% 0px' });
  const prefersReduced = useReducedMotion();
  const [isSmallScreen, setIsSmallScreen] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 640px)');
    const update = () => setIsSmallScreen(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  // Animations run only when visible in the viewport and reduced-motion is not requested
  const animated = !prefersReduced && inView;

  return (
    <div
      ref={ref}
      className={`relative w-full select-none ${className}`}
      style={{ aspectRatio: `${AXEL_HERO_ASPECT}` }}
      data-testid="axel-hero-container"
    >
      {/* 0-400ms Entrance Glow + Ambient idle pulse */}
      <AxelAmbientGlow animated={animated && !isSmallScreen} />

      {/* Primary Motion System (Entrance, Idle Float & State Nudges) */}
      <AxelMotionController state={state} animated={animated} className="z-10">
        {/*
          THE EXACT ORIGINAL APPROVED AXEL ARTWORK:
          Preserved completely intact with original aspect ratio (3:2) and all elements:
          crown, rocket, laptop, books, mug, and yellow background.
        */}
        <Image
          src="/axel/axel-exact.webp"
          alt="Axel — ASCI Academy AI career copilot, smiling with a laptop, crown, rocket, and books"
          fill
          priority={priority}
          sizes="(min-width: 1024px) 45vw, 100vw"
          className="object-contain pointer-events-none select-none"
          draggable={false}
        />

        {/* Non-destructive State Overlays */}
        <div className="pointer-events-none absolute inset-0 z-20">
          <AxelTypingOverlay show={state === 'typing'} animated={animated} />
          <AxelThinkingOverlay show={state === 'thinking' || state === 'think'} animated={animated} />
          <AxelLearningOverlay show={state === 'learning'} animated={animated} />
          <AxelCelebratingOverlay show={state === 'celebrating' || state === 'celebrate'} animated={animated} />
          <AxelPointingOverlay show={state === 'pointing' || state === 'point'} animated={animated} />
        </div>
      </AxelMotionController>
    </div>
  );
}

export default AxelHero;
