/**
 * Axel — typed animation states, palette and motion presets.
 * Shared by both the exact-artwork hero system and the SVG sub-components.
 */
import type { Transition, TargetAndTransition } from 'framer-motion';
import {
  type AxelHeroState,
  AXEL_HERO_ASPECT,
  AXEL_HERO_STATE_MOTION,
  IDLE_FLOAT as HERO_IDLE_FLOAT,
  ENTRANCE_HERO,
} from './axelHeroVariants';

export type { AxelHeroState };
export { AXEL_HERO_ASPECT, AXEL_HERO_STATE_MOTION, HERO_IDLE_FLOAT, ENTRANCE_HERO };

export type AxelState =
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

export type AxelArmsPose = 'resting' | 'typing' | 'waving' | 'celebrating' | 'pointing';
export type AxelEyesPose = 'open' | 'focused' | 'happy' | 'closed' | 'lookAround' | 'blink';
export type AxelMouthPose = 'neutral' | 'smile' | 'thinking' | 'grin';
export type AxelBrowsPose = 'relaxed' | 'raised' | 'focused';

export interface AxelStateConfig {
  arms: AxelArmsPose;
  eyes: AxelEyesPose;
  mouth: AxelMouthPose;
  eyebrows: AxelBrowsPose;
  /** head tilt in degrees, negative = tilts toward viewer-left */
  headTilt: number;
  /** small vertical head offset, px */
  headShift: number;
  showQuestionMark: boolean;
  showStars: boolean;
}

export const AXEL_COLORS = {
  outline: '#101D5A',
  navy: '#111A54',
  blueSecondary: '#354B9B',
  lavender: '#B9B9FF',
  lavenderLight: '#E7E7FF',
  white: '#FFFFFF',
  sun: '#FFD54F',
} as const;

export const AXEL_STATE_CONFIG: Record<AxelState, AxelStateConfig> = {
  idle: {
    arms: 'resting',
    eyes: 'open',
    mouth: 'neutral',
    eyebrows: 'relaxed',
    headTilt: -3,
    headShift: 0,
    showQuestionMark: false,
    showStars: false,
  },
  blink: {
    arms: 'resting',
    eyes: 'blink',
    mouth: 'neutral',
    eyebrows: 'relaxed',
    headTilt: -3,
    headShift: 0,
    showQuestionMark: false,
    showStars: false,
  },
  lookAround: {
    arms: 'resting',
    eyes: 'lookAround',
    mouth: 'neutral',
    eyebrows: 'relaxed',
    headTilt: 1,
    headShift: -1,
    showQuestionMark: false,
    showStars: false,
  },
  think: {
    arms: 'resting',
    eyes: 'focused',
    mouth: 'thinking',
    eyebrows: 'raised',
    headTilt: -7,
    headShift: -3,
    showQuestionMark: true,
    showStars: false,
  },
  thinking: {
    arms: 'resting',
    eyes: 'focused',
    mouth: 'thinking',
    eyebrows: 'raised',
    headTilt: -7,
    headShift: -3,
    showQuestionMark: true,
    showStars: false,
  },
  learning: {
    arms: 'resting',
    eyes: 'focused',
    mouth: 'neutral',
    eyebrows: 'relaxed',
    headTilt: -4,
    headShift: 4,
    showQuestionMark: false,
    showStars: false,
  },
  typing: {
    arms: 'typing',
    eyes: 'open',
    mouth: 'neutral',
    eyebrows: 'relaxed',
    headTilt: -1,
    headShift: 2,
    showQuestionMark: false,
    showStars: false,
  },
  wave: {
    arms: 'waving',
    eyes: 'happy',
    mouth: 'smile',
    eyebrows: 'relaxed',
    headTilt: 3,
    headShift: -2,
    showQuestionMark: false,
    showStars: false,
  },
  waving: {
    arms: 'waving',
    eyes: 'happy',
    mouth: 'smile',
    eyebrows: 'relaxed',
    headTilt: 3,
    headShift: -2,
    showQuestionMark: false,
    showStars: false,
  },
  point: {
    arms: 'pointing',
    eyes: 'focused',
    mouth: 'smile',
    eyebrows: 'raised',
    headTilt: 2,
    headShift: -1,
    showQuestionMark: false,
    showStars: false,
  },
  pointing: {
    arms: 'pointing',
    eyes: 'focused',
    mouth: 'smile',
    eyebrows: 'raised',
    headTilt: 2,
    headShift: -1,
    showQuestionMark: false,
    showStars: false,
  },
  celebrate: {
    arms: 'celebrating',
    eyes: 'happy',
    mouth: 'grin',
    eyebrows: 'raised',
    headTilt: 5,
    headShift: -4,
    showQuestionMark: false,
    showStars: true,
  },
  celebrating: {
    arms: 'celebrating',
    eyes: 'happy',
    mouth: 'grin',
    eyebrows: 'raised',
    headTilt: 5,
    headShift: -4,
    showQuestionMark: false,
    showStars: true,
  },
};

/** Spring used whenever Axel transitions between named states */
export const STATE_SPRING: Transition = {
  type: 'spring',
  stiffness: 150,
  damping: 18,
  mass: 0.9,
};

/** Subtle, continuous micro-movements for the SVG version */
export const IDLE_MOTION = {
  breathing: {
    animate: { scaleY: [1, 1.012, 1], scaleX: [1, 0.996, 1] },
    transition: { duration: 3.6, repeat: Infinity, ease: 'easeInOut' as const },
  },
  floating: {
    animate: { y: [0, -5, 0] },
    transition: { duration: 4.2, repeat: Infinity, ease: 'easeInOut' as const },
  },
  hairDrift: {
    animate: { rotate: [0, 0.8, 0, -0.6, 0] },
    transition: { duration: 5, repeat: Infinity, ease: 'easeInOut' as const },
  },
  blobMorph: {
    animate: { scale: [1, 1.03, 0.98, 1], rotate: [0, 1.5, -1, 0] },
    transition: { duration: 8, repeat: Infinity, ease: 'easeInOut' as const },
  },
  crownFloat: {
    animate: { y: [0, -4, 0], rotate: [0, 2, -2, 0] },
    transition: { duration: 3.2, repeat: Infinity, ease: 'easeInOut' as const },
  },
  rocketFloat: {
    animate: { y: [0, -6, 0], x: [0, 2, 0], rotate: [0, 3, -2, 0] },
    transition: { duration: 2.8, repeat: Infinity, ease: 'easeInOut' as const },
  },
  steamWisp: {
    animate: { y: [0, -10, -18], opacity: [0, 0.7, 0], scale: [0.8, 1, 1.2] },
    transition: { duration: 2.2, repeat: Infinity, ease: 'easeOut' as const },
  },
};

export const ENTRANCE = {
  character: { duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] as const },
  head: { duration: 0.6, delay: 0.35, ease: [0.16, 1, 0.3, 1] as const },
};
