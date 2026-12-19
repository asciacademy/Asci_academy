'use client';

import React from 'react';
import { motion } from 'framer-motion';

export interface DecorationProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
  color?: string;
  strokeColor?: string;
  fillColor?: string;
  animated?: boolean;
  className?: string;
}

const PALETTE = {
  navy: '#101D3A',
  blue: '#0866E8',
  cyan: '#24B9E8',
  yellow: '#FFCA3A',
  lavender: '#EAEAFF',
  white: '#FFFFFF',
  mint: '#10B981',
};

const toHeight = (s: number | string, ratio: number) =>
  typeof s === 'number' ? Math.round(s * ratio) : undefined;

/**
 * 1. Twinkle Star (Classic hand-drawn 4-point doodle star)
 */
export function TwinkleStar({
  size = 28,
  fillColor = PALETTE.yellow,
  strokeColor = PALETTE.navy,
  animated = false,
  className = '',
  ...props
}: DecorationProps) {
  const content = (
    <polygon
      points="16,2 19,11 28,12 21,18 24,28 16,22 8,28 11,18 4,12 13,11"
      fill={fillColor}
      stroke={strokeColor}
      strokeWidth={1.8}
      strokeLinejoin="round"
    />
  );

  return (
    <svg viewBox="0 0 32 32" width={size} height={size} className={`overflow-visible ${className}`} {...props}>
      {animated ? (
        <motion.g
          animate={{ scale: [1, 1.25, 1], rotate: [0, 10, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          {content}
        </motion.g>
      ) : (
        content
      )}
    </svg>
  );
}

/**
 * 2. Starburst 4-point sparkle cross
 */
export function Starburst4({
  size = 24,
  fillColor = PALETTE.cyan,
  strokeColor = PALETTE.navy,
  animated = false,
  className = '',
  ...props
}: DecorationProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={`overflow-visible ${className}`} {...props}>
      <motion.path
        d="M12 0C12 7 17 12 24 12C17 12 12 17 12 24C12 17 7 12 0 12C7 12 12 7 12 0Z"
        fill={fillColor}
        stroke={strokeColor}
        strokeWidth={1.5}
        animate={animated ? { scale: [0.9, 1.15, 0.9], opacity: [0.8, 1, 0.8] } : undefined}
        transition={{ duration: 2, repeat: Infinity }}
      />
    </svg>
  );
}

/**
 * 3. Constellation (Three interconnected sparkling stars)
 */
export function Constellation({
  size = 64,
  animated = false,
  className = '',
  ...props
}: DecorationProps) {
  return (
    <svg viewBox="0 0 80 60" width={size} height={toHeight(size, 0.75)} className={`overflow-visible ${className}`} {...props}>
      {/* Constellation link lines */}
      <line x1="16" y1="44" x2="48" y2="16" stroke={PALETTE.navy} strokeWidth={1.6} strokeDasharray="3 3" opacity={0.6} />
      <line x1="48" y1="16" x2="68" y2="38" stroke={PALETTE.navy} strokeWidth={1.6} strokeDasharray="3 3" opacity={0.6} />

      {/* Star 1 */}
      <circle cx="16" cy="44" r="5" fill={PALETTE.yellow} stroke={PALETTE.navy} strokeWidth={1.5} />
      {/* Star 2 (Major) */}
      <polygon points="48,8 51,14 57,15 52,19 54,26 48,22 42,26 44,19 39,15 45,14" fill={PALETTE.yellow} stroke={PALETTE.navy} strokeWidth={1.5} />
      {/* Star 3 */}
      <circle cx="68" cy="38" r="4" fill={PALETTE.cyan} stroke={PALETTE.navy} strokeWidth={1.5} />
    </svg>
  );
}

/**
 * 4. Swirl Arrow (Hand-drawn whimsical curling arrow pointing to focus element)
 */
export function SwirlArrow({
  size = 48,
  strokeColor = PALETTE.navy,
  animated = false,
  className = '',
  ...props
}: DecorationProps) {
  return (
    <svg viewBox="0 0 60 50" width={size} height={toHeight(size, 0.83)} className={`overflow-visible ${className}`} {...props}>
      <motion.g
        animate={animated ? { x: [-2, 2, -2], y: [-1, 1, -1] } : undefined}
        transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path
          d="M6 38C14 44 26 44 32 36C40 26 36 10 24 10C14 10 12 24 24 28C38 32 48 20 54 8"
          fill="none"
          stroke={strokeColor}
          strokeWidth={2.4}
          strokeLinecap="round"
        />
        <polygon points="48,4 56,8 54,16" fill={strokeColor} stroke={strokeColor} strokeWidth={1.5} />
      </motion.g>
    </svg>
  );
}

/**
 * 5. Spring Arrow (Curled coiled spring arrow)
 */
export function SpringArrow({
  size = 54,
  strokeColor = PALETTE.navy,
  animated = false,
  className = '',
  ...props
}: DecorationProps) {
  return (
    <svg viewBox="0 0 70 40" width={size} height={toHeight(size, 0.57)} className={`overflow-visible ${className}`} {...props}>
      <motion.g
        animate={animated ? { x: [0, 4, 0] } : undefined}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path
          d="M8 20C16 12 18 28 26 20C34 12 36 28 44 20L62 20"
          fill="none"
          stroke={strokeColor}
          strokeWidth={2.4}
          strokeLinecap="round"
        />
        <polygon points="56,14 66,20 56,26" fill={strokeColor} stroke={strokeColor} strokeWidth={1.5} />
      </motion.g>
    </svg>
  );
}

/**
 * 6. Target Arrow (Looping arc direct to button/badge)
 */
export function TargetArrow({
  size = 48,
  strokeColor = PALETTE.blue,
  className = '',
  ...props
}: DecorationProps) {
  return (
    <svg viewBox="0 0 54 44" width={size} height={toHeight(size, 0.81)} className={`overflow-visible ${className}`} {...props}>
      <path
        d="M6 8C20 4 44 12 46 34"
        fill="none"
        stroke={strokeColor}
        strokeWidth={2.6}
        strokeLinecap="round"
      />
      <polygon points="38,28 46,36 50,26" fill={strokeColor} />
    </svg>
  );
}

/**
 * 7. Fluffy Doodle Cloud
 */
export function FluffyCloud({
  size = 64,
  fillColor = PALETTE.white,
  strokeColor = PALETTE.navy,
  animated = false,
  className = '',
  ...props
}: DecorationProps) {
  return (
    <svg viewBox="0 0 72 44" width={size} height={toHeight(size, 0.61)} className={`overflow-visible ${className}`} {...props}>
      <motion.path
        d="M16 34C10 34 4 28 4 22C4 16 10 12 16 12C18 7 24 4 32 4C42 4 48 10 50 14C54 12 60 14 62 18C68 20 68 28 64 32C60 34 56 34 54 34H16Z"
        fill={fillColor}
        stroke={strokeColor}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        animate={animated ? { y: [-2, 2, -2] } : undefined}
        transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
      />
    </svg>
  );
}

/**
 * 8. Sticky Note Pad (Handwritten notes / callout anchor)
 */
export function StickyPad({
  size = 72,
  fillColor = '#FEF9C3', // Warm Yellow
  strokeColor = PALETTE.navy,
  className = '',
  ...props
}: DecorationProps) {
  return (
    <svg viewBox="0 0 80 80" width={size} height={size} className={`overflow-visible ${className}`} {...props}>
      {/* Tape strip top center */}
      <rect x="26" y="2" width="28" height="12" rx="2" fill="rgba(240, 240, 255, 0.85)" stroke={PALETTE.navy} strokeWidth={1.4} transform="rotate(-3 40 8)" />
      {/* Sticky Square */}
      <path
        d="M6 16H74V64L62 76H6V16Z"
        fill={fillColor}
        stroke={strokeColor}
        strokeWidth={2.2}
      />
      {/* Folded corner */}
      <polygon points="62,64 74,64 62,76" fill="#FDE047" stroke={strokeColor} strokeWidth={2} />
      {/* Note text lines */}
      <line x1="16" y1="30" x2="58" y2="30" stroke={strokeColor} strokeWidth={2} strokeLinecap="round" opacity={0.6} />
      <line x1="16" y1="42" x2="64" y2="42" stroke={strokeColor} strokeWidth={2} strokeLinecap="round" opacity={0.6} />
      <line x1="16" y1="54" x2="48" y2="54" stroke={strokeColor} strokeWidth={2} strokeLinecap="round" opacity={0.6} />
    </svg>
  );
}

/**
 * 9. Washi Tape Accent Strip
 */
export function TapeAccent({
  size = 80,
  fillColor = '#E0F2FE', // Cyan Wash
  strokeColor = PALETTE.navy,
  className = '',
  ...props
}: DecorationProps) {
  return (
    <svg viewBox="0 0 90 28" width={size} height={toHeight(size, 0.31)} className={`overflow-visible ${className}`} {...props}>
      <polygon
        points="0,6 6,0 84,0 90,8 86,26 4,28"
        fill={fillColor}
        stroke={strokeColor}
        strokeWidth={1.6}
        opacity={0.9}
      />
    </svg>
  );
}

/**
 * 10. Sparkle Cluster (Three small twinkling crosshairs)
 */
export function SparkleCluster({
  size = 36,
  animated = false,
  className = '',
  ...props
}: DecorationProps) {
  return (
    <svg viewBox="0 0 44 44" width={size} height={size} className={`overflow-visible ${className}`} {...props}>
      <motion.g
        animate={animated ? { scale: [0.9, 1.1, 0.9] } : undefined}
        transition={{ duration: 2.2, repeat: Infinity }}
      >
        <path d="M14 4V16M8 10H20" stroke={PALETTE.yellow} strokeWidth={2.4} strokeLinecap="round" />
        <path d="M34 18V28M29 23H39" stroke={PALETTE.cyan} strokeWidth={2} strokeLinecap="round" />
        <path d="M22 32V38M19 35H25" stroke={PALETTE.navy} strokeWidth={1.8} strokeLinecap="round" />
      </motion.g>
    </svg>
  );
}

/**
 * 11. Code Brackets Doodle (`{ ; }`)
 */
export function CodeBracketsDoodle({
  size = 48,
  strokeColor = PALETTE.blue,
  className = '',
  ...props
}: DecorationProps) {
  return (
    <svg viewBox="0 0 56 36" width={size} height={toHeight(size, 0.64)} className={`overflow-visible ${className}`} {...props}>
      <text x="4" y="26" fontSize="24" fontWeight="900" fill={strokeColor} fontFamily="var(--font-mono)">
        {`{ ; }`}
      </text>
    </svg>
  );
}
