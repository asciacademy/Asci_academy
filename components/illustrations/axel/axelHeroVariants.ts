/**
 * Axel Hero — Typed motion states and animation configurations for the exact-artwork hero illustration.
 * Preserves the original 1536x1024 (3:2) artwork completely untouched while orchestrating
 * Framer Motion idle float, state springs, entrance choreography, and interactive overlays.
 */
import type { Transition, TargetAndTransition } from 'framer-motion';

export type AxelHeroState =
  | 'idle'
  | 'blink'
  | 'lookAround'
  | 'think'
  | 'thinking'
  | 'wave'
  | 'waving'
  | 'point'
  | 'pointing'
  | 'celebrate'
  | 'celebrating'
  | 'typing'
  | 'learning';

/** Source artwork is 1536×1024 — exactly 3:2 aspect ratio, reserved so the hero never shifts on load */
export const AXEL_HERO_ASPECT = 3 / 2;

export interface AxelHeroStateMotion {
  y: number;
  rotate: number;
  scale: number;
}

/** Restrained per-state body shift, smoothly transitioned via spring physics */
export const AXEL_HERO_STATE_MOTION: Record<AxelHeroState, AxelHeroStateMotion> = {
  idle: { y: 0, rotate: 0, scale: 1 },
  blink: { y: 0.5, rotate: 0, scale: 1 },
  lookAround: { y: -1.5, rotate: 0.6, scale: 1.003 },
  think: { y: -5, rotate: -1.6, scale: 1.006 },
  thinking: { y: -5, rotate: -1.6, scale: 1.006 },
  wave: { y: -4, rotate: 1.2, scale: 1.01 },
  waving: { y: -4, rotate: 1.2, scale: 1.01 },
  point: { y: -6, rotate: 1.5, scale: 1.015 },
  pointing: { y: -6, rotate: 1.5, scale: 1.015 },
  celebrate: { y: -14, rotate: 1.4, scale: 1.025 },
  celebrating: { y: -14, rotate: 1.4, scale: 1.025 },
  typing: { y: 2.5, rotate: -0.4, scale: 1 },
  learning: { y: -3, rotate: 0.5, scale: 1.008 },
};

export const STATE_SPRING: Transition = {
  type: 'spring',
  stiffness: 140,
  damping: 18,
  mass: 0.95,
};

/**
 * Continuous idle presence:
 * - Illustration floats vertically by approximately 5–7px (6px)
 * - Subtle rotation between -0.3 and 0.3 degrees
 * - Slow floating cycle of 4 seconds
 * - Natural breathing illusion using very subtle scale variation
 */
export const IDLE_FLOAT = {
  animate: {
    y: [0, -6, 0],
    rotate: [-0.3, 0.3, -0.3],
    scale: [1, 1.008, 1],
  },
  transition: {
    duration: 4,
    repeat: Infinity,
    ease: 'easeInOut',
  },
} satisfies { animate: TargetAndTransition; transition: Transition };

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

/**
 * Entrance sequence choreography:
 * 0–400ms: Yellow decorative elements fade into view.
 * 300–900ms: Original Axel image fades in and moves upward slightly with a gentle spring.
 * 700–1200ms: Decorative doodles settle into their positions.
 * 1200–1600ms: Idle motion begins.
 */
export const ENTRANCE_HERO = {
  glow: { duration: 0.4, delay: 0, ease: EASE_OUT_EXPO },
  image: {
    type: 'spring' as const,
    stiffness: 110,
    damping: 17,
    mass: 1,
    delay: 0.25,
  },
  doodles: { duration: 0.5, delay: 0.7, ease: EASE_OUT_EXPO },
  idleStart: 1.2,
};
