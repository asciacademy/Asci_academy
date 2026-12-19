'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { MOTION_PRESETS } from '../motion/motionPresets';

export type AxelExpression = 'happy' | 'focused' | 'curious' | 'thinking' | 'wink';
export type AxelPose = 'idle' | 'wave' | 'celebrate' | 'thinking' | 'typing';
export type AxelSize = 'sm' | 'md' | 'lg' | 'xl' | number;

export interface AxelMascotProps {
  expression?: AxelExpression;
  pose?: AxelPose;
  size?: AxelSize;
  className?: string;
  speechBubble?: string;
  animated?: boolean;
}

const SIZE_MAP: Record<string, number> = {
  sm: 48,
  md: 80,
  lg: 128,
  xl: 180,
};

/** Reusable Head Subcomponent */
export function AxelHead({
  expression = 'happy',
  animated = false,
}: {
  expression?: AxelExpression;
  animated?: boolean;
}) {
  return (
    <g id="axel-head">
      {/* Antenna */}
      <line x1="60" y1="28" x2="60" y2="12" stroke="#0B2259" strokeWidth="3" strokeLinecap="round" />
      {animated ? (
        <motion.circle
          cx="60"
          cy="10"
          r="5"
          fill="#FFD23F"
          stroke="#0B2259"
          strokeWidth="2.5"
          {...MOTION_PRESETS.antennaPulse}
        />
      ) : (
        <circle cx="60" cy="10" r="5" fill="#FFD23F" stroke="#0B2259" strokeWidth="2.5" />
      )}

      {/* Ear Dials */}
      <rect x="23" y="38" width="6" height="14" rx="3" fill="#22B8F0" stroke="#0B2259" strokeWidth="2" />
      <rect x="91" y="38" width="6" height="14" rx="3" fill="#22B8F0" stroke="#0B2259" strokeWidth="2" />

      {/* Head Chassis */}
      <rect x="27" y="24" width="66" height="42" rx="14" fill="#FFFFFF" stroke="#0B2259" strokeWidth="3" />

      {/* Visor Screen Face */}
      <rect x="33" y="29" width="54" height="32" rx="9" fill="#0B2259" />

      {/* Eyes Subcomponent */}
      <AxelEyes expression={expression} />
    </g>
  );
}

/** Reusable Eyes Subcomponent */
export function AxelEyes({ expression = 'happy' }: { expression?: AxelExpression }) {
  switch (expression) {
    case 'happy':
      return (
        <g id="eyes-happy" stroke="#22B8F0" strokeWidth="3" strokeLinecap="round" fill="none">
          {/* Smiling crescent eyes */}
          <path d="M43 45C43 41 49 41 49 45" />
          <path d="M71 45C71 41 77 41 77 45" />
          {/* Subtle blush */}
          <circle cx="39" cy="48" r="2.5" fill="#FFD23F" stroke="none" opacity="0.8" />
          <circle cx="81" cy="48" r="2.5" fill="#FFD23F" stroke="none" opacity="0.8" />
        </g>
      );

    case 'focused':
      return (
        <g id="eyes-focused">
          {/* Confident, focused cyan eyes */}
          <circle cx="47" cy="45" r="4.5" fill="#22B8F0" />
          <circle cx="73" cy="45" r="4.5" fill="#22B8F0" />
          <circle cx="49" cy="43.5" r="1.5" fill="#FFFFFF" />
          <circle cx="75" cy="43.5" r="1.5" fill="#FFFFFF" />
          {/* Determined brow line */}
          <line x1="42" y1="37" x2="52" y2="39" stroke="#FFD23F" strokeWidth="2" strokeLinecap="round" />
          <line x1="78" y1="37" x2="68" y2="39" stroke="#FFD23F" strokeWidth="2" strokeLinecap="round" />
        </g>
      );

    case 'curious':
      return (
        <g id="eyes-curious">
          {/* Wide round curious eyes */}
          <circle cx="47" cy="45" r="6" fill="#22B8F0" />
          <circle cx="73" cy="45" r="6" fill="#22B8F0" />
          <circle cx="48.5" cy="43.5" r="2.2" fill="#FFFFFF" />
          <circle cx="74.5" cy="43.5" r="2.2" fill="#FFFFFF" />
          <circle cx="45" cy="47" r="1" fill="#FFFFFF" />
          <circle cx="71" cy="47" r="1" fill="#FFFFFF" />
        </g>
      );

    case 'thinking':
      return (
        <g id="eyes-thinking">
          {/* One raised eyebrow, looking up */}
          <circle cx="47" cy="42" r="4" fill="#22B8F0" />
          <circle cx="73" cy="42" r="4" fill="#22B8F0" />
          <circle cx="48" cy="40.5" r="1.5" fill="#FFFFFF" />
          <circle cx="74" cy="40.5" r="1.5" fill="#FFFFFF" />
          {/* Arched quizzical eyebrow */}
          <path d="M41 35C45 33 49 34 52 37" stroke="#FFD23F" strokeWidth="2" strokeLinecap="round" fill="none" />
          <path d="M68 37C71 34 75 33 79 35" stroke="#FFD23F" strokeWidth="2" strokeLinecap="round" fill="none" />
        </g>
      );

    case 'wink':
      return (
        <g id="eyes-wink" stroke="#22B8F0" strokeWidth="3" strokeLinecap="round" fill="none">
          {/* Winking right eye */}
          <path d="M42 45L51 45" />
          {/* Wide open left eye */}
          <circle cx="73" cy="44" r="5" fill="#22B8F0" stroke="none" />
          <circle cx="75" cy="42" r="1.8" fill="#FFFFFF" stroke="none" />
          {/* Star sparkle by the wink */}
          <path d="M38 38L40 40M40 38L38 40" stroke="#FFD23F" strokeWidth="1.8" />
        </g>
      );
  }
}

/** Reusable Torso & Chassis Subcomponent */
export function AxelBody() {
  return (
    <g id="axel-body">
      {/* Neck Joint */}
      <rect x="53" y="66" width="14" height="6" rx="2" fill="#E8F1FF" stroke="#0B2259" strokeWidth="2" />

      {/* Body Chassis */}
      <rect x="36" y="72" width="48" height="36" rx="12" fill="#FFFFFF" stroke="#0B2259" strokeWidth="3" />

      {/* Chest Display Badge */}
      <rect x="44" y="78" width="32" height="18" rx="6" fill="#F5EFE0" stroke="#0B2259" strokeWidth="1.8" />

      {/* Power LED Indicator */}
      <circle cx="51" cy="87" r="2.8" fill="#10B981" />
      {/* Heartbeat pulse wave */}
      <path d="M57 87H61L63 83L66 91L68 87H72" fill="none" stroke="#0A5CFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />

      {/* Wheels/Base */}
      <rect x="42" y="108" width="14" height="8" rx="3" fill="#0B2259" />
      <rect x="64" y="108" width="14" height="8" rx="3" fill="#0B2259" />
    </g>
  );
}

/** Reusable Arms Subcomponent */
export function AxelArms({
  pose = 'idle',
  animated = false,
}: {
  pose?: AxelPose;
  animated?: boolean;
}) {
  switch (pose) {
    case 'idle':
      return (
        <g id="arms-idle" stroke="#0B2259" strokeWidth="3" strokeLinecap="round" fill="none">
          {/* Left resting arm */}
          <path d="M36 78C27 82 25 92 28 98" />
          <circle cx="28" cy="98" r="3.5" fill="#22B8F0" stroke="#0B2259" strokeWidth="2" />

          {/* Right resting arm */}
          <path d="M84 78C93 82 95 92 92 98" />
          <circle cx="92" cy="98" r="3.5" fill="#22B8F0" stroke="#0B2259" strokeWidth="2" />
        </g>
      );

    case 'wave':
      return (
        <g id="arms-wave" stroke="#0B2259" strokeWidth="3" strokeLinecap="round" fill="none">
          {/* Left resting arm */}
          <path d="M36 78C27 82 25 92 28 98" />
          <circle cx="28" cy="98" r="3.5" fill="#22B8F0" stroke="#0B2259" strokeWidth="2" />

          {/* Right waving arm */}
          {animated ? (
            <motion.g
              style={{ originX: '84px', originY: '78px' }}
              {...MOTION_PRESETS.armWave}
            >
              <path d="M84 78C96 74 102 62 98 48" />
              <circle cx="98" cy="48" r="4.5" fill="#FFD23F" stroke="#0B2259" strokeWidth="2" />
            </motion.g>
          ) : (
            <g>
              <path d="M84 78C96 74 102 62 98 48" />
              <circle cx="98" cy="48" r="4.5" fill="#FFD23F" stroke="#0B2259" strokeWidth="2" />
            </g>
          )}
        </g>
      );

    case 'celebrate':
      return (
        <g id="arms-celebrate" stroke="#0B2259" strokeWidth="3" strokeLinecap="round" fill="none">
          {/* Left raised arm */}
          <path d="M36 78C22 68 18 52 24 44" />
          <circle cx="24" cy="44" r="4.5" fill="#FFD23F" stroke="#0B2259" strokeWidth="2" />

          {/* Right raised arm */}
          <path d="M84 78C98 68 102 52 96 44" />
          <circle cx="96" cy="44" r="4.5" fill="#FFD23F" stroke="#0B2259" strokeWidth="2" />
        </g>
      );

    case 'thinking':
      return (
        <g id="arms-thinking" stroke="#0B2259" strokeWidth="3" strokeLinecap="round" fill="none">
          {/* Left arm supporting right elbow */}
          <path d="M36 82C40 94 54 94 58 92" />
          {/* Right hand touching chin */}
          <path d="M84 80C76 86 66 84 62 68" />
          <circle cx="62" cy="68" r="3.5" fill="#22B8F0" stroke="#0B2259" strokeWidth="2" />
        </g>
      );

    case 'typing':
      return (
        <g id="arms-typing" stroke="#0B2259" strokeWidth="3" strokeLinecap="round" fill="none">
          {/* Arms bent forward typing on laptop */}
          <path d="M36 80C42 90 48 94 54 94" />
          <circle cx="54" cy="94" r="3" fill="#22B8F0" stroke="#0B2259" strokeWidth="2" />
          <path d="M84 80C78 90 72 94 66 94" />
          <circle cx="66" cy="94" r="3" fill="#22B8F0" stroke="#0B2259" strokeWidth="2" />

          {/* Small laptop */}
          <rect x="46" y="96" width="28" height="6" rx="2" fill="#0B2259" stroke="none" />
          <path d="M49 96L53 88H67L71 96" fill="#F5EFE0" stroke="#0B2259" strokeWidth="1.5" />
        </g>
      );
  }
}

/**
 * AxelMascot Master Component
 * Composes head, eyes, body, and arms with size, pose, and speech bubble props
 */
export function AxelMascot({
  expression = 'happy',
  pose = 'idle',
  size = 'md',
  className = '',
  speechBubble,
  animated = false,
}: AxelMascotProps) {
  const pixelSize = typeof size === 'number' ? size : SIZE_MAP[size] || 80;

  // Auto-align expression with pose if not explicitly overridden
  const effectiveExpression = expression || (pose === 'thinking' ? 'thinking' : pose === 'celebrate' ? 'happy' : 'happy');

  const content = (
    <svg
      viewBox="0 0 120 120"
      width={pixelSize}
      height={pixelSize}
      className="overflow-visible select-none"
      aria-label={`Axel AI Assistant in ${pose} pose`}
    >
      <AxelBody />
      <AxelHead expression={effectiveExpression} animated={animated} />
      <AxelArms pose={pose} animated={animated} />
    </svg>
  );

  return (
    <div className={`relative inline-flex flex-col items-center ${className}`}>
      {speechBubble && (
        <div className="relative mb-2 px-3.5 py-1.5 rounded-xl bg-white border border-line text-ink font-display text-[12.5px] font-bold shadow-soft-sm max-w-[200px] text-center">
          {speechBubble}
          {/* Hand-drawn speech bubble tail */}
          <svg
            className="absolute -bottom-2 left-1/2 -translate-x-1/2 text-white"
            width="12"
            height="8"
            viewBox="0 0 12 8"
            fill="currentColor"
          >
            <path d="M0 0L6 8L12 0H0Z" stroke="#0B2259" strokeWidth="1.5" />
          </svg>
        </div>
      )}

      {animated ? (
        <motion.div {...MOTION_PRESETS.mascotFloat}>
          {content}
        </motion.div>
      ) : (
        content
      )}
    </div>
  );
}
