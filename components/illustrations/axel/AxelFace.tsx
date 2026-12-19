'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { AXEL_COLORS as C } from './axelVariants';
import type { AxelBrowsPose, AxelEyesPose, AxelMouthPose } from './axelVariants';

/** Base face shape, ears and a soft blush — shared skin layer behind the eyes/brows/mouth */
export function AxelFaceBase() {
  return (
    <g id="face-base">
      <path d="M366 232c-9-3-16 3-15 12 1 8 8 13 14 11z" fill={C.white} stroke={C.outline} strokeWidth={2.6} />
      <path d="M494 232c9-3 16 3 15 12-1 8-8 13-14 11z" fill={C.white} stroke={C.outline} strokeWidth={2.6} />

      <path
        d="M430 158c38 0 64 30 63 74-1 30-13 56-34 70-18 12-40 12-58 0-21-14-33-40-34-70-1-44 25-74 63-74z"
        fill={C.white}
        stroke={C.outline}
        strokeWidth={3}
      />

      <ellipse cx="389" cy="256" rx="8" ry="4.5" fill={C.sun} opacity={0.5} />
      <ellipse cx="471" cy="256" rx="8" ry="4.5" fill={C.sun} opacity={0.5} />
    </g>
  );
}

/** Open, iris-visible eyes — used for open/focused states, with an optional blink loop */
function OpenEyes({ lookUpLeft, animated }: { lookUpLeft: boolean; animated: boolean }) {
  const dx = lookUpLeft ? -2 : 0;
  const dy = lookUpLeft ? -2 : 0;
  return (
    <motion.g
      id="eyes-open"
      style={{ originY: '238px' }}
      animate={animated ? { scaleY: [1, 1, 0.06, 1, 1] } : { scaleY: 1 }}
      transition={animated ? { duration: 4.4, repeat: Infinity, times: [0, 0.92, 0.95, 0.98, 1], ease: 'easeInOut' } : undefined}
    >
      <ellipse cx="404" cy="238" rx="10.5" ry="12.5" fill={C.white} stroke={C.outline} strokeWidth={2.4} />
      <ellipse cx="456" cy="238" rx="10.5" ry="12.5" fill={C.white} stroke={C.outline} strokeWidth={2.4} />
      <circle cx={404 + dx} cy={238 + dy} r="6.4" fill={C.navy} />
      <circle cx={456 + dx} cy={238 + dy} r="6.4" fill={C.navy} />
      <circle cx={404 + dx - 2.2} cy={238 + dy - 3} r="1.9" fill={C.white} />
      <circle cx={456 + dx - 2.2} cy={238 + dy - 3} r="1.9" fill={C.white} />
    </motion.g>
  );
}

/** Fast, intentional blink state */
function BlinkEyes() {
  return (
    <motion.g
      id="eyes-blink"
      style={{ originY: '238px' }}
      initial={{ scaleY: 1 }}
      animate={{ scaleY: [1, 0.08, 1] }}
      transition={{ duration: 0.24, ease: 'easeInOut' }}
    >
      <ellipse cx="404" cy="238" rx="10.5" ry="12.5" fill={C.white} stroke={C.outline} strokeWidth={2.4} />
      <ellipse cx="456" cy="238" rx="10.5" ry="12.5" fill={C.white} stroke={C.outline} strokeWidth={2.4} />
      <circle cx={404} cy={238} r={6.4} fill={C.navy} />
      <circle cx={456} cy={238} r={6.4} fill={C.navy} />
    </motion.g>
  );
}

/** Look around state — irises smoothly drift left, right, then center */
function LookAroundEyes() {
  return (
    <g id="eyes-look-around">
      <ellipse cx="404" cy="238" rx="10.5" ry="12.5" fill={C.white} stroke={C.outline} strokeWidth={2.4} />
      <ellipse cx="456" cy="238" rx="10.5" ry="12.5" fill={C.white} stroke={C.outline} strokeWidth={2.4} />
      <motion.g
        animate={{ x: [-3, 3, 0] }}
        transition={{ duration: 1.2, ease: 'easeInOut' }}
      >
        <circle cx={404} cy={238} r={6.4} fill={C.navy} />
        <circle cx={456} cy={238} r={6.4} fill={C.navy} />
        <circle cx={404 - 2.2} cy={238 - 3} r={1.9} fill={C.white} />
        <circle cx={456 - 2.2} cy={238 - 3} r={1.9} fill={C.white} />
      </motion.g>
    </g>
  );
}

/** Closed, happy crescent eyes for the waving/celebrating states */
function HappyEyes() {
  return (
    <g id="eyes-happy" stroke={C.outline} strokeWidth={3} strokeLinecap="round" fill="none">
      <path d="M394 240c4-7 14-7 18 0" />
      <path d="M446 240c4-7 14-7 18 0" />
    </g>
  );
}

export function AxelEyes({ pose, animated }: { pose: AxelEyesPose; animated: boolean }) {
  switch (pose) {
    case 'happy':
    case 'closed':
      return <HappyEyes />;
    case 'blink':
      return <BlinkEyes />;
    case 'lookAround':
      return <LookAroundEyes />;
    case 'focused':
      return <OpenEyes lookUpLeft animated={animated} />;
    case 'open':
    default:
      return <OpenEyes lookUpLeft={false} animated={animated} />;
  }
}

export function AxelEyebrows({ pose }: { pose: AxelBrowsPose }) {
  if (pose === 'raised') {
    return (
      <g id="eyebrows-raised" stroke={C.outline} strokeWidth={2.6} strokeLinecap="round" fill="none">
        <path d="M391 218c5-5 14-6 20-2" />
        <path d="M449 214c6-4 15-3 20 3" />
      </g>
    );
  }
  if (pose === 'focused') {
    return (
      <g id="eyebrows-focused" stroke={C.outline} strokeWidth={2.8} strokeLinecap="round" fill="none">
        <path d="M392 222l19 2" />
        <path d="M449 224l19-2" />
      </g>
    );
  }
  return (
    <g id="eyebrows-relaxed" stroke={C.outline} strokeWidth={2.4} strokeLinecap="round" fill="none">
      <path d="M392 221c6-4 13-4 19-1" />
      <path d="M449 220c6-3 13-3 19 1" />
    </g>
  );
}

export function AxelMouth({ pose }: { pose: AxelMouthPose }) {
  switch (pose) {
    case 'grin':
      return (
        <path
          id="mouth-grin"
          d="M408 264c8 10 24 10 32 0"
          fill="none"
          stroke={C.outline}
          strokeWidth={3}
          strokeLinecap="round"
        />
      );
    case 'smile':
      return (
        <path
          id="mouth-smile"
          d="M411 262c7 7 19 7 26 0"
          fill="none"
          stroke={C.outline}
          strokeWidth={2.8}
          strokeLinecap="round"
        />
      );
    case 'thinking':
      return (
        <path
          id="mouth-thinking"
          d="M414 266c6 2 12 2 17-1"
          fill="none"
          stroke={C.outline}
          strokeWidth={2.6}
          strokeLinecap="round"
        />
      );
    case 'neutral':
    default:
      return (
        <path
          id="mouth-neutral"
          d="M415 263c5 4 13 4 18 0"
          fill="none"
          stroke={C.outline}
          strokeWidth={2.6}
          strokeLinecap="round"
        />
      );
  }
}
