'use client';

import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { DrawPath } from '@/components/tactile/motion/GsapMotion';

const strokeProps = {
  fill: 'none',
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

/** Hand-drawn gold marker highlighter & deep-navy ink underline under hero keywords */
export function HeroDoodleHighlight({ children }: { children: ReactNode }) {
  return (
    <span className="relative inline-block whitespace-nowrap">
      <span className="relative z-10 text-[#0D6EFD]">{children}</span>
      <svg
        aria-hidden="true"
        viewBox="0 0 220 28"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -bottom-2 left-0 h-4 w-full overflow-visible"
        {...strokeProps}
      >
        <motion.path
          d="M4 15 C54 6, 138 22, 214 10"
          stroke="#FFC700"
          strokeWidth="10"
          strokeOpacity="0.78"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.72, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.path
          d="M8 21 C68 14, 152 25, 212 16"
          stroke="#0A192D"
          strokeWidth="2.4"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.68, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
    </span>
  );
}

/** GSAP scroll-drawn sketchy underline accent for section headings */
export function SectionDoodleUnderline({
  color = '#FFC700',
  className = 'w-28 h-3',
}: {
  color?: string;
  className?: string;
}) {
  return (
    <DrawPath trigger="scroll" className="inline-block">
      <svg
        aria-hidden="true"
        viewBox="0 0 140 16"
        preserveAspectRatio="none"
        className={`pointer-events-none overflow-visible ${className}`}
        {...strokeProps}
      >
        <path
          d="M3 10 Q38 3, 72 10 T137 7"
          stroke={color}
          strokeWidth="4.2"
        />
      </svg>
    </DrawPath>
  );
}

/** Playful floating 4-point doodle sparkle */
export function DoodleSparkle({
  color = '#FFC700',
  stroke = '#0A192D',
  className = 'h-6 w-6',
  delay = 0,
}: {
  color?: string;
  stroke?: string;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.svg
      aria-hidden="true"
      viewBox="0 0 32 32"
      className={`overflow-visible ${className}`}
      animate={{ scale: [1, 1.15, 1], rotate: [0, 8, -4, 0] }}
      transition={{ duration: 3.4, delay, repeat: Infinity, ease: 'easeInOut' }}
      {...strokeProps}
    >
      <path
        d="M16 3 C17.5 10, 22 14.5, 29 16 C22 17.5, 17.5 22, 16 29 C14.5 22, 10 17.5, 3 16 C10 14.5, 14.5 10, 16 3 Z"
        fill={color}
        stroke={stroke}
        strokeWidth="1.9"
      />
    </motion.svg>
  );
}

/** Hand-drawn curved arrow with dashed tail for Caveat margin callouts */
export function DoodleArrowNote({
  label,
  className = '',
  flip = false,
}: {
  label: string;
  className?: string;
  flip?: boolean;
}) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex items-center gap-1.5 select-none us-doodle-note text-[18px] text-[#0D6EFD] ${className}`}
    >
      <span>{label}</span>
      <DrawPath trigger="scroll" className="inline-flex">
        <svg
          viewBox="0 0 64 36"
          className={`h-6 w-10 text-[#0D6EFD] ${flip ? '-scale-x-100' : ''}`}
          {...strokeProps}
        >
          <path
            d="M4 10 C20 4, 38 10, 52 26"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeDasharray="4 4"
            data-draw="false"
          />
          <path d="M43 24 L53 27 L54 17" stroke="currentColor" strokeWidth="2.2" />
        </svg>
      </DrawPath>
    </span>
  );
}

/** Playful tilted sticker badge with crisp dark ink offset shadow */
export function DoodleStickerPill({
  children,
  tone = 'gold',
  className = '',
}: {
  children: ReactNode;
  tone?: 'gold' | 'blue' | 'mint' | 'lavender';
  className?: string;
}) {
  const palette = {
    gold: 'bg-[#FFF8DE] text-[#0A192D]',
    blue: 'bg-[#E9F4FF] text-[#0A192D]',
    mint: 'bg-[#DEF7EB] text-[#03743D]',
    lavender: 'bg-[#EBE7FD] text-[#3C2996]',
  }[tone];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border-2 border-[#0A192D] px-3 py-1 text-[12px] font-bold shadow-[2px_3px_0_#0A192D] ${palette} ${className}`}
    >
      {children}
    </span>
  );
}

/** Hand-drawn gold pen loop + double-ink swoosh around key executive headline words */
export function HeroDoodleLoop({ children }: { children: ReactNode }) {
  return (
    <span className="relative inline-block whitespace-nowrap px-1">
      <span className="relative z-10 text-[#0D6EFD]">{children}</span>
      <svg
        aria-hidden="true"
        viewBox="0 0 210 68"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -inset-x-2 -inset-y-1.5 h-[calc(100%+12px)] w-[calc(100%+16px)] overflow-visible"
        {...strokeProps}
      >
        <motion.path
          d="M16 49 C58 61, 152 60, 194 42 C207 35, 205 18, 178 11 C138 2, 46 6, 15 21 C3 27, 4 44, 30 50"
          stroke="#FFC700"
          strokeWidth="3.6"
          initial={{ pathLength: 0, opacity: 0.2 }}
          animate={{ pathLength: 1, opacity: 0.92 }}
          transition={{ duration: 0.85, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
    </span>
  );
}

/** Architectural 3-node hand-drawn workflow doodle (`Learn → Prove → Launch`) */
export function DoodleFlowSketch({ className = '' }: { className?: string }) {
  return (
    <div
      className={`inline-flex items-center gap-2.5 rounded-full border border-[#E5E9F0] bg-white px-3.5 py-2 shadow-[0_6px_18px_rgba(10,25,45,0.06)] ${className}`}
    >
      <svg viewBox="0 0 184 26" className="h-[22px] w-[164px] shrink-0 overflow-visible" {...strokeProps}>
        <circle cx="13" cy="13" r="9" fill="#E9F4FF" stroke="#0D6EFD" strokeWidth="1.9" />
        <path d="M9.5 13 L12 15.5 L16.5 10.5" stroke="#0D6EFD" strokeWidth="1.9" />

        <path d="M26 13 C42 6, 56 20, 74 13" stroke="#0A192D" strokeWidth="1.8" strokeDasharray="3.5 3.5" />
        <path d="M68 10 L75 13 L69 17" stroke="#0A192D" strokeWidth="1.8" />

        <rect x="81" y="4" width="22" height="18" rx="5" fill="#FFF8DE" stroke="#0A192D" strokeWidth="1.9" />
        <path d="M88 10 L85 13 L88 16 M96 10 L99 13 L96 16" stroke="#0A192D" strokeWidth="1.7" />

        <path d="M108 13 C124 20, 138 6, 154 13" stroke="#0D6EFD" strokeWidth="1.8" strokeDasharray="3.5 3.5" />
        <path d="M148 10 L155 13 L149 17" stroke="#0D6EFD" strokeWidth="1.8" />

        <circle cx="170" cy="13" r="9" fill="#DEF7EB" stroke="#049A51" strokeWidth="1.9" />
        <path d="M166.5 13.5 L169.5 16 L174 10" stroke="#049A51" strokeWidth="1.9" />
      </svg>
      <span className="us-doodle-note whitespace-nowrap text-[16px] leading-none text-[#0A192D]">
        learn → code → prove
      </span>
    </div>
  );
}

/** Category Quick-Access Doodle Illustrations (Unstop-style playful pastel tile art) */
export type CategoryDoodleKind =
  | 'courses'
  | 'paths'
  | 'labs'
  | 'internships'
  | 'jobs'
  | 'hackathons'
  | 'competitions'
  | 'mentors'
  | 'live';

export function CategoryDoodle({ kind }: { kind: CategoryDoodleKind }) {
  switch (kind) {
    case 'courses':
      return (
        <svg viewBox="0 0 64 56" className="h-12 w-14 overflow-visible" {...strokeProps}>
          <rect x="10" y="14" width="38" height="30" rx="6" fill="#FFFFFF" stroke="#0A192D" strokeWidth="2.2" />
          <path d="M18 14 V44" stroke="#0D6EFD" strokeWidth="2.2" />
          <path d="M25 23 H40 M25 30 H37" stroke="#7C63F1" strokeWidth="2.4" />
          <circle cx="48" cy="14" r="8" fill="#FFC700" stroke="#0A192D" strokeWidth="2" />
          <path d="M45 14 L47 16 L51 11.5" stroke="#0A192D" strokeWidth="2" />
        </svg>
      );
    case 'paths':
      return (
        <svg viewBox="0 0 64 56" className="h-12 w-14 overflow-visible" {...strokeProps}>
          <path d="M12 42 C20 26, 40 34, 50 14" stroke="#0D6EFD" strokeWidth="3" strokeDasharray="5 4" />
          <circle cx="12" cy="42" r="6" fill="#FFC700" stroke="#0A192D" strokeWidth="2.2" />
          <circle cx="32" cy="29" r="5" fill="#FFFFFF" stroke="#0A192D" strokeWidth="2.2" />
          <circle cx="50" cy="14" r="7" fill="#05C165" stroke="#0A192D" strokeWidth="2.2" />
        </svg>
      );
    case 'labs':
      return (
        <svg viewBox="0 0 64 56" className="h-12 w-14 overflow-visible" {...strokeProps}>
          <rect x="8" y="10" width="48" height="34" rx="8" fill="#0A192D" stroke="#0A192D" strokeWidth="2" />
          <circle cx="16" cy="17" r="2" fill="#F396B6" />
          <circle cx="22" cy="17" r="2" fill="#FFC700" />
          <circle cx="28" cy="17" r="2" fill="#05C165" />
          <path d="M22 25 L16 30 L22 35" stroke="#73B2F1" strokeWidth="2.4" />
          <path d="M42 25 L48 30 L42 35" stroke="#73B2F1" strokeWidth="2.4" />
          <path d="M34 24 L30 36" stroke="#FFC700" strokeWidth="2.4" />
        </svg>
      );
    case 'internships':
      return (
        <svg viewBox="0 0 64 56" className="h-12 w-14 overflow-visible" {...strokeProps}>
          <rect x="12" y="18" width="40" height="26" rx="6" fill="#FCB982" stroke="#0A192D" strokeWidth="2.2" />
          <path d="M24 18 V13 C24 11, 26 10, 28 10 H36 C38 10, 40 11, 40 13 V18" stroke="#0A192D" strokeWidth="2.2" />
          <path d="M12 29 H52" stroke="#0A192D" strokeWidth="2" />
          <circle cx="32" cy="29" r="3.5" fill="#FFC700" stroke="#0A192D" strokeWidth="1.8" />
        </svg>
      );
    case 'jobs':
      return (
        <svg viewBox="0 0 64 56" className="h-12 w-14 overflow-visible" {...strokeProps}>
          <rect x="10" y="17" width="38" height="27" rx="7" fill="#7C63F1" stroke="#0A192D" strokeWidth="2.2" />
          <path d="M22 17 V12 H36 V17" stroke="#0A192D" strokeWidth="2.2" />
          <circle cx="44" cy="36" r="9" fill="#FFC700" stroke="#0A192D" strokeWidth="2.2" />
          <path d="M50 42 L56 48" stroke="#0A192D" strokeWidth="2.8" />
        </svg>
      );
    case 'hackathons':
      return (
        <svg viewBox="0 0 64 56" className="h-12 w-14 overflow-visible" {...strokeProps}>
          <path d="M32 7 L46 21 L39 41 H25 L18 21 Z" fill="#FFFFFF" stroke="#0A192D" strokeWidth="2.2" />
          <circle cx="32" cy="24" r="5" fill="#0D6EFD" stroke="#0A192D" strokeWidth="2" />
          <path d="M25 41 L21 49 L32 45 L43 49 L39 41" fill="#FFC700" stroke="#0A192D" strokeWidth="2" />
        </svg>
      );
    case 'competitions':
      return (
        <svg viewBox="0 0 64 56" className="h-12 w-14 overflow-visible" {...strokeProps}>
          <path d="M20 12 H44 V24 C44 31, 39 36, 32 36 C25 36, 20 31, 20 24 Z" fill="#FFC700" stroke="#0A192D" strokeWidth="2.2" />
          <path d="M20 16 H12 C12 24, 16 27, 20 27 M44 16 H52 C52 24, 48 27, 44 27" stroke="#0A192D" strokeWidth="2.2" />
          <path d="M32 36 V44 M23 44 H41" stroke="#0A192D" strokeWidth="2.4" />
        </svg>
      );
    case 'mentors':
      return (
        <svg viewBox="0 0 64 56" className="h-12 w-14 overflow-visible" {...strokeProps}>
          <circle cx="24" cy="22" r="9" fill="#DEEDFC" stroke="#0A192D" strokeWidth="2.2" />
          <path d="M12 44 C12 36, 36 36, 36 44" fill="#0D6EFD" stroke="#0A192D" strokeWidth="2.2" />
          <rect x="34" y="10" width="20" height="14" rx="5" fill="#FFC700" stroke="#0A192D" strokeWidth="2" />
          <path d="M39 17 H49" stroke="#0A192D" strokeWidth="2" />
        </svg>
      );
    case 'live':
      return (
        <svg viewBox="0 0 64 56" className="h-12 w-14 overflow-visible" {...strokeProps}>
          <rect x="10" y="12" width="44" height="30" rx="8" fill="#FFFFFF" stroke="#0A192D" strokeWidth="2.2" />
          <polygon points="27,21 27,33 39,27" fill="#0D6EFD" stroke="#0A192D" strokeWidth="2" />
          <circle cx="48" cy="14" r="5" fill="#05C165" stroke="#0A192D" strokeWidth="1.8" />
        </svg>
      );
  }
}
