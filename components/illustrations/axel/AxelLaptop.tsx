'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { AXEL_COLORS as C, IDLE_MOTION } from './axelVariants';

/** Stack of three doodle books beside the laptop */
export function AxelBooks() {
  return (
    <g id="foreground-books">
      <rect x="168" y="466" width="118" height="26" rx="6" fill={C.navy} stroke={C.outline} strokeWidth={2.4} />
      <rect x="178" y="472" width="98" height="12" rx="3" fill={C.white} opacity={0.9} />

      <rect x="176" y="444" width="104" height="24" rx="6" fill={C.sun} stroke={C.outline} strokeWidth={2.4} />
      <rect x="186" y="450" width="84" height="11" rx="3" fill={C.white} opacity={0.9} />

      <rect x="184" y="422" width="92" height="24" rx="6" fill={C.lavender} stroke={C.outline} strokeWidth={2.4} />
      <rect x="194" y="428" width="72" height="11" rx="3" fill={C.white} opacity={0.9} />
    </g>
  );
}

/** Laptop base + screen showing the ASCI "</>" mark and a small sparkle */
export function AxelLaptopDevice() {
  return (
    <g id="foreground-laptop">
      <path d="M352 486l10-78a10 10 0 0 1 10-9h116a10 10 0 0 1 10 9l10 78z" fill={C.navy} stroke={C.outline} strokeWidth={3} strokeLinejoin="round" />
      <rect x="370" y="412" width="120" height="66" rx="5" fill={C.blueSecondary} />
      <text x="430" y="452" textAnchor="middle" fontFamily="var(--font-mono, ui-monospace), monospace" fontWeight={800} fontSize="20" fill={C.white}>
        &lt;/&gt;
      </text>
      <path
        d="M448 424l1.6 4.6 4.6 1.6-4.6 1.6-1.6 4.6-1.6-4.6-4.6-1.6 4.6-1.6z"
        fill={C.sun}
      />
      <path d="M340 486h180l10 20H330z" fill={C.lavenderLight} stroke={C.outline} strokeWidth={3} strokeLinejoin="round" />
      <rect x="406" y="492" width="48" height="8" rx="4" fill={C.lavender} opacity={0.8} />
    </g>
  );
}

/** Mug with a sparkle logo and a looping steam wisp */
export function AxelMug({ animated }: { animated: boolean }) {
  return (
    <g id="foreground-mug">
      <path d="M576 486h58l-6 46a10 10 0 0 1-10 9h-26a10 10 0 0 1-10-9z" fill={C.white} stroke={C.outline} strokeWidth={2.8} />
      <path d="M632 494c12-2 20 6 20 16s-10 18-22 17" fill="none" stroke={C.outline} strokeWidth={2.6} />
      <path
        d="M605 500l1.4 4 4 1.4-4 1.4-1.4 4-1.4-4-4-1.4 4-1.4z"
        fill={C.blueSecondary}
      />
      <motion.path
        d="M598 480c-3-6 3-9 1-16"
        fill="none"
        stroke={C.lavender}
        strokeWidth={2.4}
        strokeLinecap="round"
        animate={animated ? IDLE_MOTION.steamWisp.animate : { opacity: 0.6, y: -4 }}
        transition={animated ? IDLE_MOTION.steamWisp.transition : undefined}
      />
      <motion.path
        d="M611 480c-3-6 3-9 1-16"
        fill="none"
        stroke={C.lavender}
        strokeWidth={2.4}
        strokeLinecap="round"
        animate={animated ? IDLE_MOTION.steamWisp.animate : { opacity: 0.6, y: -4 }}
        transition={animated ? { ...IDLE_MOTION.steamWisp.transition, delay: 0.9 } : undefined}
      />
    </g>
  );
}

/** Desk edge line grounding the whole composition */
export function AxelDeskLine() {
  return <line id="desk-line" x1="120" y1="560" x2="700" y2="560" stroke={C.outline} strokeWidth={3} strokeLinecap="round" opacity={0.85} />;
}
