'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { AXEL_COLORS as C } from './axelVariants';
import type { AxelArmsPose } from './axelVariants';

/**
 * A hoodie sleeve: one ink stroke underneath, one white stroke on top.
 * Keeps every limb a uniform thickness with the same rounded hand-drawn caps.
 */
function Sleeve({ d, width = 22 }: { d: string; width?: number }) {
  return (
    <>
      <path d={d} fill="none" stroke={C.outline} strokeWidth={width + 6} strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} fill="none" stroke={C.white} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" />
    </>
  );
}

function Hand({ x, y, r = 15, rotate = 0 }: { x: number; y: number; r?: number; rotate?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
      <ellipse rx={r} ry={r * 0.84} fill={C.white} stroke={C.outline} strokeWidth={2.8} />
      <path d={`M${-r * 0.45} ${-r * 0.1}q${r * 0.45} ${r * 0.35} ${r * 0.9} 0`} fill="none" stroke={C.outline} strokeWidth={2} strokeLinecap="round" opacity={0.5} />
    </g>
  );
}

/** Thinking/idle pose — elbow on the desk, knuckles propped under the chin */
function RestingArms() {
  return (
    <g id="arms-resting">
      {/* far arm: forearm laid down to the laptop edge */}
      <Sleeve d="M508 330C522 376 516 424 490 452" />
      <Hand x={482} y={464} r={14} rotate={14} />

      {/* near arm: upper arm down to the elbow, forearm back up to the jaw */}
      <Sleeve d="M336 332C322 384 316 438 328 468C352 448 372 392 382 326" />
      <Hand x={386} y={302} r={14} rotate={-14} />
    </g>
  );
}

/** Typing pose — both forearms reach the keyboard, fingers drawn and wiggling */
function TypingArms({ animated }: { animated: boolean }) {
  const finger = (i: number) => ({
    animate: animated ? { y: [0, -3, 0] } : { y: 0 },
    transition: animated
      ? { duration: 0.4, repeat: Infinity, repeatDelay: 0.35 + (i % 3) * 0.25, delay: i * 0.09, ease: 'easeInOut' as const }
      : undefined,
  });

  return (
    <g id="arms-typing">
      <Sleeve d="M348 326C332 378 340 430 372 462" />
      <Sleeve d="M508 326C524 378 516 430 486 462" />

      <g id="hand-left-typing">
        <Hand x={382} y={478} r={16} rotate={-8} />
        {[0, 1, 2].map((i) => (
          <motion.line
            key={i}
            x1={374 + i * 8}
            y1={486}
            x2={374 + i * 8}
            y2={496}
            stroke={C.outline}
            strokeWidth={2.4}
            strokeLinecap="round"
            {...finger(i)}
          />
        ))}
      </g>

      <g id="hand-right-typing">
        <Hand x={476} y={478} r={16} rotate={8} />
        {[0, 1, 2].map((i) => (
          <motion.line
            key={i}
            x1={484 - i * 8}
            y1={486}
            x2={484 - i * 8}
            y2={496}
            stroke={C.outline}
            strokeWidth={2.4}
            strokeLinecap="round"
            {...finger(i + 3)}
          />
        ))}
      </g>
    </g>
  );
}

/** Waving pose — near arm rests, far arm swings up with an open hand */
function WavingArms({ animated }: { animated: boolean }) {
  return (
    <g id="arms-waving">
      <Sleeve d="M346 324C330 382 334 432 356 462" />
      <Hand x={362} y={472} rotate={-10} />

      <motion.g
        id="arm-wave"
        style={{ originX: '506px', originY: '326px' }}
        animate={animated ? { rotate: [0, -15, 9, -15, 0] } : { rotate: -8 }}
        transition={animated ? { duration: 1.3, repeat: Infinity, repeatDelay: 1.4, ease: 'easeInOut' } : undefined}
      >
        <Sleeve d="M506 326C532 296 536 260 524 228" />
        <g transform="translate(520 212)">
          <circle r="15" fill={C.white} stroke={C.outline} strokeWidth={2.8} />
          <path d="M-5 -13l-1 -11M2 -15l2 -11M9 -12l5 -9" stroke={C.outline} strokeWidth={2.4} strokeLinecap="round" />
        </g>
      </motion.g>
    </g>
  );
}

/** Celebrating pose — both arms up, open hands, light bounce */
function CelebratingArms({ animated }: { animated: boolean }) {
  return (
    <motion.g
      id="arms-celebrating"
      animate={animated ? { y: [0, -6, 0] } : { y: 0 }}
      transition={animated ? { duration: 0.9, repeat: Infinity, ease: 'easeInOut' } : undefined}
    >
      <Sleeve d="M348 324C328 292 324 254 338 224" />
      <g transform="translate(336 208)">
        <circle r="15" fill={C.white} stroke={C.outline} strokeWidth={2.8} />
        <path d="M-9 -12l-5 -10M-2 -15l-2 -11M5 -14l1 -11" stroke={C.outline} strokeWidth={2.4} strokeLinecap="round" />
      </g>

      <Sleeve d="M506 324C526 292 530 254 516 224" />
      <g transform="translate(518 208)">
        <circle r="15" fill={C.white} stroke={C.outline} strokeWidth={2.8} />
        <path d="M9 -12l5 -10M2 -15l2 -11M-5 -14l-1 -11" stroke={C.outline} strokeWidth={2.4} strokeLinecap="round" />
      </g>
    </motion.g>
  );
}

/** Pointing pose — near arm rests, far arm points forward with extended index finger */
function PointingArms({ animated }: { animated: boolean }) {
  return (
    <g id="arms-pointing">
      {/* Resting near arm */}
      <Sleeve d="M346 324C330 382 334 432 356 462" />
      <Hand x={358} y={476} r={15} rotate={-10} />

      {/* Pointing far arm */}
      <motion.g
        id="arm-point"
        style={{ originX: '508px', originY: '330px' }}
        animate={animated ? { rotate: [0, -3, 0] } : undefined}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <Sleeve d="M508 330C536 312 568 292 596 274" />
        {/* Hand with extended index finger */}
        <g transform="translate(606 266) rotate(-22)">
          <ellipse rx={14} ry={12} fill={C.white} stroke={C.outline} strokeWidth={2.8} />
          {/* Extended index finger pointing outward */}
          <path
            d="M8 -3L26 -6C28 -6 29 -3 27 0L8 5Z"
            fill={C.white}
            stroke={C.outline}
            strokeWidth={2.6}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </motion.g>
    </g>
  );
}

export function AxelArms({ pose, animated }: { pose: AxelArmsPose; animated: boolean }) {
  switch (pose) {
    case 'typing':
      return <TypingArms animated={animated} />;
    case 'waving':
      return <WavingArms animated={animated} />;
    case 'celebrating':
      return <CelebratingArms animated={animated} />;
    case 'pointing':
      return <PointingArms animated={animated} />;
    case 'resting':
    default:
      return <RestingArms />;
  }
}
