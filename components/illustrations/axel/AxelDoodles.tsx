'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AXEL_COLORS as C, IDLE_MOTION } from './axelVariants';

type MotionGate = {
  /** false when prefers-reduced-motion or Axel is out of view — freezes loops on their first frame */
  animated: boolean;
};

/** translate(x,y) rotate(deg) line, used for the staggered sunburst rays */
function Ray({ x, y, length, rotate, delay, animated }: { x: number; y: number; length: number; rotate: number; delay: number } & MotionGate) {
  return (
    <motion.line
      x1={x}
      y1={y}
      x2={x}
      y2={y - length}
      stroke={C.sun}
      strokeWidth={5}
      strokeLinecap="round"
      transform={`rotate(${rotate} ${x} ${y})`}
      initial={{ opacity: 0, pathLength: 0 }}
      animate={
        animated
          ? { opacity: [0, 1, 0.55, 1], pathLength: 1 }
          : { opacity: 1, pathLength: 1 }
      }
      transition={{ duration: 0.9, delay: 0.95 + delay, ease: 'easeOut' }}
    />
  );
}

/** Soft, slowly-morphing blob wash that sits behind the entire character */
export function AxelBackgroundBlob({ animated }: MotionGate) {
  return (
    <motion.g
      id="background-blob"
      style={{ originX: '420px', originY: '300px' }}
      initial={{ opacity: 0, scale: 0.86 }}
      animate={
        animated
          ? { opacity: 1, scale: IDLE_MOTION.blobMorph.animate.scale, rotate: IDLE_MOTION.blobMorph.animate.rotate }
          : { opacity: 1, scale: 1, rotate: 0 }
      }
      transition={
        animated
          ? { opacity: { duration: 0.5, ease: [0.16, 1, 0.3, 1] }, scale: IDLE_MOTION.blobMorph.transition, rotate: IDLE_MOTION.blobMorph.transition }
          : { duration: 0.5, ease: [0.16, 1, 0.3, 1] }
      }
    >
      <path
        d="M420 58C520 55 606 112 644 206C684 302 668 416 596 486C524 556 428 572 342 550
           C254 528 182 466 164 378C147 291 176 192 252 128C308 80 362 61 420 58Z"
        fill={C.sun}
        opacity={0.32}
      />
      <path
        d="M420 100C500 98 566 144 596 220C628 298 614 390 556 446C498 502 420 514 352 496
           C282 478 226 428 212 358C198 289 222 210 282 160C326 124 368 102 420 100Z"
        fill={C.sun}
        opacity={0.22}
      />
    </motion.g>
  );
}

/** Sunburst rays scattered near the crown and along the right edge */
export function AxelRays({ animated }: MotionGate) {
  const rays = [
    { x: 206, y: 112, length: 26, rotate: -18, delay: 0 },
    { x: 182, y: 168, length: 20, rotate: 8, delay: 0.06 },
    { x: 236, y: 60, length: 22, rotate: -48, delay: 0.1 },
    { x: 150, y: 232, length: 18, rotate: 26, delay: 0.16 },
    { x: 650, y: 150, length: 24, rotate: 24, delay: 0.05 },
    { x: 676, y: 214, length: 18, rotate: 58, delay: 0.12 },
    { x: 624, y: 360, length: 20, rotate: 96, delay: 0.18 },
    { x: 128, y: 420, length: 18, rotate: -34, delay: 0.22 },
  ];
  return (
    <g id="sunburst-rays" aria-hidden="true">
      {rays.map((r, i) => (
        <Ray key={i} {...r} animated={animated} />
      ))}
    </g>
  );
}

/** Floating crown doodle above-left of Axel's head */
export function AxelCrown({ animated }: MotionGate) {
  return (
    <g transform="translate(214, 56) scale(1.45)">
      <motion.g
        id="doodle-crown"
        initial={{ opacity: 0, y: -16, rotate: -14 }}
        animate={
          animated
            ? { opacity: 1, y: IDLE_MOTION.crownFloat.animate.y, rotate: IDLE_MOTION.crownFloat.animate.rotate }
            : { opacity: 1, y: 0, rotate: -4 }
        }
        transition={
          animated
            ? { opacity: { duration: 0.6, delay: 0.95, ease: [0.16, 1, 0.3, 1] }, y: { ...IDLE_MOTION.crownFloat.transition, delay: 1.5 }, rotate: { ...IDLE_MOTION.crownFloat.transition, delay: 1.5 } }
            : { duration: 0.6, delay: 0.95, ease: [0.16, 1, 0.3, 1] }
        }
      >
        <path
          d="M4 34L0 10l13 10 13-17 13 17 13-10-4 24z"
          fill={C.sun}
          stroke={C.outline}
          strokeWidth={3}
          strokeLinejoin="round"
        />
        <circle cx="0" cy="9" r="3.2" fill={C.sun} stroke={C.outline} strokeWidth={2.4} />
        <circle cx="26" cy="3" r="3.2" fill={C.sun} stroke={C.outline} strokeWidth={2.4} />
        <circle cx="52" cy="9" r="3.2" fill={C.sun} stroke={C.outline} strokeWidth={2.4} />
        <path d="M9 29h34" stroke={C.outline} strokeWidth={2.4} strokeLinecap="round" />
      </motion.g>
    </g>
  );
}

/** Floating rocket with a dashed drift trail, top-right of the composition */
export function AxelRocket({ animated }: MotionGate) {
  return (
    <g transform="translate(652, 96)">
      <motion.g
        id="doodle-rocket"
        initial={{ opacity: 0, x: 18, y: -10 }}
        animate={
          animated
            ? { opacity: 1, x: IDLE_MOTION.rocketFloat.animate.x, y: IDLE_MOTION.rocketFloat.animate.y, rotate: IDLE_MOTION.rocketFloat.animate.rotate }
            : { opacity: 1, x: 0, y: 0, rotate: -18 }
        }
        transition={
          animated
            ? { opacity: { duration: 0.6, delay: 1.05, ease: [0.16, 1, 0.3, 1] }, x: { ...IDLE_MOTION.rocketFloat.transition, delay: 1.6 }, y: { ...IDLE_MOTION.rocketFloat.transition, delay: 1.6 }, rotate: { ...IDLE_MOTION.rocketFloat.transition, delay: 1.6 } }
            : { duration: 0.6, delay: 1.05, ease: [0.16, 1, 0.3, 1] }
        }
      >
        <path
        d="M38 64C20 58 6 72 2 92c13-4 23-2 28 7 9-5 11-15 7-28z"
        fill={C.lavender}
        opacity={0.5}
        stroke="none"
      />
      <path
        d="M20 2c14 3 24 14 26 28L24 54 2 32C4 20 10 8 20 2z"
        fill={C.white}
        stroke={C.outline}
        strokeWidth={3}
        strokeLinejoin="round"
      />
      <circle cx="21" cy="21" r="6.2" fill={C.blueSecondary} stroke={C.outline} strokeWidth={2.2} />
      <path d="M2 32l-11 4 8 9M24 54l-3 11-9-8" stroke={C.outline} strokeWidth={3} strokeLinecap="round" fill="none" />
      <path
        d="M-6 58c-10 10-14 26-10 40M8 66c-8 10-10 24-4 34"
        stroke={C.outline}
        strokeWidth={2.4}
        strokeDasharray="1 9"
        strokeLinecap="round"
        fill="none"
          opacity={0.75}
        />
      </motion.g>
    </g>
  );
}

const SPARKLE_D = 'M8 0c1.1 6 3.4 8.9 11.3 12C11.4 15.1 9.1 18 8 24 6.9 18 4.6 15.1-3.3 12 4.6 8.9 6.9 6 8 0z';

/** Small sparkle stars that pop in only for the celebrating state */
export function AxelStars({ show }: { show: boolean }) {
  const stars = [
    { x: 268, y: 150, scale: 1.1, delay: 0 },
    { x: 560, y: 128, scale: 0.85, delay: 0.12 },
    { x: 592, y: 232, scale: 1, delay: 0.2 },
  ];
  return (
    <AnimatePresence>
      {show && (
        <g id="celebration-stars" aria-hidden="true">
          {stars.map((s, i) => (
            <g key={i} transform={`translate(${s.x} ${s.y}) scale(${s.scale})`}>
              <motion.path
                d={SPARKLE_D}
                fill={C.sun}
                stroke={C.outline}
                strokeWidth={1.4}
                strokeLinejoin="round"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: [0, 1, 1, 0], scale: [0, 1, 1, 0.6] }}
                exit={{ opacity: 0, scale: 0 }}
                transition={{ duration: 1.6, delay: s.delay, repeat: Infinity, repeatDelay: 0.6, ease: 'easeInOut' }}
              />
            </g>
          ))}
        </g>
      )}
    </AnimatePresence>
  );
}

/** Small floating question mark used while Axel is thinking */
export function AxelQuestionMark({ show }: { show: boolean }) {
  return (
    <AnimatePresence>
      {show && (
        <g transform="translate(528, 124)">
          <motion.g
            id="thinking-question-mark"
            initial={{ opacity: 0, y: 6, scale: 0.7 }}
            animate={{ opacity: 1, y: [-2, -10, -2], scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.7 }}
            transition={{ opacity: { duration: 0.35 }, scale: { duration: 0.35 }, y: { duration: 2.4, repeat: Infinity, ease: 'easeInOut' } }}
          >
            <circle cx="16" cy="16" r="17" fill={C.white} stroke={C.outline} strokeWidth={2.4} />
            <path
              d="M10 11c0-4.4 3.4-7.5 7.6-7.5 4.3 0 7.6 2.8 7.6 6.6 0 3.2-1.9 4.8-4 6.3-2 1.4-3.2 2.4-3.2 4.6"
              stroke={C.blueSecondary}
              strokeWidth={2.6}
              strokeLinecap="round"
              fill="none"
            />
            <circle cx="18" cy="26.5" r="1.8" fill={C.blueSecondary} />
          </motion.g>
        </g>
      )}
    </AnimatePresence>
  );
}
