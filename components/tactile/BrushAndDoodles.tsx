import React from 'react';

export type BrushTone =
  | 'blue'
  | 'yellow'
  | 'red'
  | 'black'
  | 'green'
  | 'coral'
  | 'mint'
  | 'white'
  | 'navy';

const BRUSH_FILLS: Record<BrushTone, { main: string; highlight: string }> = {
  blue: { main: '#0D6EFD', highlight: '#60A5FA' },
  yellow: { main: '#FDE047', highlight: '#FEF08A' },
  red: { main: '#EF4444', highlight: '#FCA5A5' },
  coral: { main: '#EF4444', highlight: '#FCA5A5' },
  black: { main: '#0F172A', highlight: '#1E293B' },
  navy: { main: '#0F172A', highlight: '#1E293B' },
  green: { main: '#059669', highlight: '#10B981' },
  mint: { main: '#059669', highlight: '#10B981' },
  white: { main: '#FFFFFF', highlight: '#F5F9FF' },
};

/**
 * Irregular bristle-edged SVG paint brush stroke inspired by the ASCI Academy Python thumbnail.
 * Uses varied organic profiles per variant so sections never feel copied-and-pasted.
 */
export function BrushStroke({
  tone = 'yellow',
  className = '',
  variant = 'swash',
}: {
  tone?: BrushTone;
  className?: string;
  variant?: 'swash' | 'banner' | 'pill' | 'sweep';
}) {
  const { main, highlight } = BRUSH_FILLS[tone];

  if (variant === 'banner') {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 680 120"
        preserveAspectRatio="none"
        className={`pointer-events-none select-none overflow-visible ${className}`}
      >
        <path
          d="M14 28 C120 14, 340 12, 658 22 L642 36 L672 44 L650 62 L668 82 L636 94 C430 108, 190 102, 18 96 L32 76 L6 66 L28 48 Z"
          fill={main}
        />
        <path
          d="M28 42 C180 28, 420 26, 628 36 C590 48, 340 50, 44 54 Z"
          fill={highlight}
          fillOpacity="0.45"
        />
        <path
          d="M2 58 L20 55 M656 30 L678 27 M650 74 L676 76"
          stroke={main}
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (variant === 'pill') {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 220 64"
        preserveAspectRatio="none"
        className={`pointer-events-none select-none overflow-visible ${className}`}
      >
        <path
          d="M12 16 C64 8, 152 10, 206 16 L198 30 L214 38 L196 52 C142 56, 62 56, 16 50 L24 34 L8 26 Z"
          fill={main}
        />
      </svg>
    );
  }

  if (variant === 'sweep') {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 360 72"
        preserveAspectRatio="none"
        className={`pointer-events-none select-none overflow-visible ${className}`}
      >
        <path
          d="M16 14 C106 6, 250 12, 346 18 L334 32 L354 41 L336 58 C234 62, 102 64, 18 54 L28 39 L6 28 Z"
          fill={main}
        />
        <path
          d="M36 22 C134 16, 240 20, 318 24"
          stroke={highlight}
          strokeWidth="5"
          strokeLinecap="round"
          strokeOpacity="0.5"
          fill="none"
        />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 320 64"
      preserveAspectRatio="none"
      className={`pointer-events-none select-none overflow-visible ${className}`}
    >
      <path
        d="M10 18 C78 8, 224 10, 306 16 L296 28 L314 34 L294 48 C208 55, 84 53, 14 48 L22 36 L4 29 Z"
        fill={main}
      />
      <path
        d="M26 24 C104 18, 214 19, 286 23"
        stroke={highlight}
        strokeWidth="6"
        strokeLinecap="round"
        strokeOpacity="0.5"
        fill="none"
      />
    </svg>
  );
}

/** Small green/yellow marker swipe highlight for inline emphasis */
export function MarkerHighlightSwipe({
  color = '#229B5B',
  className = 'h-3 w-24',
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 120 22"
      preserveAspectRatio="none"
      className={`pointer-events-none select-none overflow-visible ${className}`}
    >
      <path
        d="M4 13 C34 7, 84 8, 115 11 L110 18 C78 16, 36 18, 6 19 Z"
        fill={color}
        fillOpacity="0.28"
      />
      <path
        d="M6 16 C40 12, 82 13, 114 14"
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Hand-drawn curved marker arrow with optional dashed tail */
export function HandDrawnArrow({
  className = 'w-16 h-10',
  color = '#0A192D',
  dashed = false,
  direction = 'right',
  drawOnHero = false,
}: {
  className?: string;
  color?: string;
  dashed?: boolean;
  direction?: 'right' | 'left' | 'down-right' | 'up-right';
  drawOnHero?: boolean;
}) {
  const paths = {
    right: {
      shaft: 'M4 22 C24 8, 48 12, 68 24',
      head: 'M59 15 L70 25 L56 29',
    },
    left: {
      shaft: 'M70 22 C50 8, 26 12, 6 24',
      head: 'M15 15 L4 25 L18 29',
    },
    'down-right': {
      shaft: 'M6 6 C28 6, 48 16, 62 34',
      head: 'M52 30 L63 36 L64 23',
    },
    'up-right': {
      shaft: 'M6 34 C24 30, 44 22, 64 8',
      head: 'M52 8 L66 7 L60 19',
    },
  }[direction];

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 76 42"
      fill="none"
      className={`overflow-visible ${className}`}
    >
      <path
        data-hero-draw={drawOnHero ? 'true' : undefined}
        d={paths.shaft}
        stroke={color}
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeDasharray={dashed ? '5 5' : undefined}
      />
      <path
        data-hero-draw={drawOnHero ? 'true' : undefined}
        d={paths.head}
        stroke={color}
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Hand-drawn double-loop oval circle */
export function MarkerCircle({
  className = '',
  color = '#0D6EFD',
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 180 68"
      preserveAspectRatio="none"
      fill="none"
      className={`pointer-events-none overflow-visible ${className}`}
    >
      <path
        d="M16 34 C14 14, 54 6, 94 7 C138 8, 170 18, 168 36 C166 54, 128 62, 86 60 C44 58, 12 49, 18 30"
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M28 16 C64 6, 136 8, 162 24"
        stroke={color}
        strokeWidth="1.4"
        strokeOpacity="0.55"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Swooping marker underline */
export function MarkerUnderline({
  color = '#FFC700',
  inkAccent,
  className = 'h-3.5 w-36',
}: {
  color?: string;
  inkAccent?: string;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 180 18"
      preserveAspectRatio="none"
      fill="none"
      className={`pointer-events-none overflow-visible ${className}`}
    >
      <path
        d="M4 11 C46 4, 124 14, 176 6"
        stroke={color}
        strokeWidth="5.5"
        strokeLinecap="round"
      />
      {inkAccent && (
        <path
          d="M10 15 C64 10, 126 17, 172 11"
          stroke={inkAccent}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
}

/** 4-point hand-drawn sparkle star */
export function DoodleStar({
  color = '#FFC700',
  stroke = '#0A192D',
  className = 'h-6 w-6',
}: {
  color?: string;
  stroke?: string;
  className?: string;
}) {
  return (
    <svg aria-hidden="true" viewBox="0 0 36 36" fill="none" className={`overflow-visible ${className}`}>
      <path
        d="M18 3 C19.5 11.5, 24.5 16.5, 33 18 C24.5 19.5, 19.5 24.5, 18 33 C16.5 24.5, 11.5 19.5, 3 18 C11.5 16.5, 16.5 11.5, 18 3 Z"
        fill={color}
        stroke={stroke}
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Hand-drawn lightbulb doodle */
export function DoodleLightbulb({ className = 'h-9 w-9' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 48 48" fill="none" className={`overflow-visible ${className}`}>
      <path d="M24 4 V8 M9 11 L12 14 M39 11 L36 14 M6 24 H10 M42 24 H38" stroke="#F59E0B" strokeWidth="2.3" strokeLinecap="round" />
      <path
        d="M24 12 C16.8 12, 12 17, 12 23.5 C12 28, 15 30.8, 17.5 33.5 C18.5 34.5, 19 36, 19 37 H29 C29 36, 29.5 34.5, 30.5 33.5 C33 30.8, 36 28, 36 23.5 C36 17, 31.2 12, 24 12 Z"
        fill="#FFD43B"
        stroke="#17191F"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      <path d="M20 40 H28 M21.5 43.5 H26.5" stroke="#17191F" strokeWidth="2.1" strokeLinecap="round" />
      <path d="M21 26 L24 21 L27 26" stroke="#17191F" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Hand-drawn mechanical gear doodle */
export function DoodleGear({
  className = 'h-9 w-9',
  color = '#00C8E8',
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg aria-hidden="true" viewBox="0 0 48 48" fill="none" className={`overflow-visible ${className}`}>
      <path
        d="M21 6 H27 L28.5 11.2 C30 11.7, 31.4 12.4, 32.7 13.4 L37.8 11 L41.5 15.8 L37.8 20 C38.3 21.4, 38.6 22.7, 38.6 24 C38.6 25.3, 38.3 26.6, 37.8 28 L41.5 32.2 L37.8 37 L32.7 34.6 C31.4 35.6, 30 36.3, 28.5 36.8 L27 42 H21 L19.5 36.8 C18 36.3, 16.6 35.6, 15.3 34.6 L10.2 37 L6.5 32.2 L10.2 28 C9.7 26.6, 9.4 25.3, 9.4 24 C9.4 22.7, 9.7 21.4, 10.2 20 L6.5 15.8 L10.2 11 L15.3 13.4 C16.6 12.4, 18 11.7, 19.5 11.2 Z"
        fill={color}
        fillOpacity="0.26"
        stroke="#17191F"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      <circle cx="24" cy="24" r="6" fill="#FFFFFF" stroke="#0A192D" strokeWidth="2.1" />
    </svg>
  );
}

/** Hand-drawn rocket doodle */
export function DoodleRocket({ className = 'h-10 w-10' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 52 52" fill="none" className={`overflow-visible ${className}`}>
      <path
        d="M34 8 C26 10, 19 17, 16 28 L24 36 C35 33, 42 26, 44 18 C44.5 14, 42 9, 34 8 Z"
        fill="#FFFFFF"
        stroke="#0A192D"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      <path d="M16 24 L9 26 L14 33 M28 36 L26 43 L19 38" fill="#0D6EFD" stroke="#0A192D" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="31" cy="21" r="4.5" fill="#00C8E8" stroke="#0A192D" strokeWidth="2" />
      <path d="M13 35 C9 39, 8 43, 10 45 C12 47, 16 44, 19 40" fill="#FFC700" stroke="#0A192D" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

/** Hand-drawn checkmark badge */
export function SketchCheckmark({
  className = 'h-6 w-6',
  color = '#229B5B',
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg aria-hidden="true" viewBox="0 0 28 28" fill="none" className={`overflow-visible ${className}`}>
      <circle cx="14" cy="14" r="11" fill={color} fillOpacity="0.16" stroke={color} strokeWidth="2" />
      <path d="M8.5 14.5 L12.5 18.5 L20 10" stroke={color} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Hand-drawn notebook chart/diagram illustration */
export function SketchDiagram({ className = 'h-20 w-28' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 120 84" fill="none" className={`overflow-visible ${className}`}>
      <rect x="6" y="8" width="108" height="68" rx="10" fill="#FFFFFF" stroke="#0A192D" strokeWidth="2" />
      <path d="M18 58 H100 M18 22 V58" stroke="#0A192D" strokeWidth="2" strokeLinecap="round" />
      <rect x="28" y="42" width="12" height="16" rx="2" fill="#E9F4FF" stroke="#0D6EFD" strokeWidth="1.8" />
      <rect x="48" y="34" width="12" height="24" rx="2" fill="#FFC700" stroke="#0A192D" strokeWidth="1.8" />
      <rect x="68" y="25" width="12" height="33" rx="2" fill="#0D6EFD" stroke="#0A192D" strokeWidth="1.8" />
      <path d="M26 36 C44 33, 66 24, 94 18" stroke="#049A51" strokeWidth="2.3" strokeLinecap="round" strokeDasharray="4 4" />
      <circle cx="94" cy="18" r="3.5" fill="#049A51" stroke="#0A192D" strokeWidth="1.6" />
    </svg>
  );
}

/** Hand-drawn spiral notebook illustration */
export function DoodleNotebook({ className = 'h-12 w-12' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 56 56" fill="none" className={`overflow-visible ${className}`}>
      <rect x="12" y="8" width="34" height="40" rx="5" fill="#FFFFFF" stroke="#0A192D" strokeWidth="2.1" />
      <path d="M20 18 H38 M20 26 H36 M20 34 H32" stroke="#0D6EFD" strokeWidth="2.1" strokeLinecap="round" />
      <path d="M8 14 H15 M8 22 H15 M8 30 H15 M8 38 H15 M8 44 H15" stroke="#0A192D" strokeWidth="2.2" strokeLinecap="round" />
      <rect x="31" y="36" width="11" height="7" rx="2" fill="#FFC700" stroke="#0A192D" strokeWidth="1.7" />
    </svg>
  );
}

/** Hand-drawn marker pencil illustration */
export function DoodlePencil({ className = 'h-10 w-10' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 48 48" fill="none" className={`overflow-visible ${className}`}>
      <path d="M32 8 L40 16 L18 38 L8 40 L10 30 Z" fill="#FFD43B" stroke="#17191F" strokeWidth="2.1" strokeLinejoin="round" />
      <path d="M28 12 L36 20" stroke="#17191F" strokeWidth="2" />
      <path d="M10 30 L18 38" stroke="#17191F" strokeWidth="1.9" />
      <path d="M8 40 L12 39 L9 36 Z" fill="#17191F" />
    </svg>
  );
}

/** Hand-drawn coding laptop illustration */
export function DoodleLaptop({ className = 'h-12 w-14' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 64 52" fill="none" className={`overflow-visible ${className}`}>
      <rect x="10" y="8" width="44" height="28" rx="4" fill="#0A192D" stroke="#0A192D" strokeWidth="2.1" />
      <path d="M22 18 L17 22 L22 26 M42 18 L47 22 L42 26 M34 16 L30 28" stroke="#73B2F1" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4 38 H60 L56 44 H8 Z" fill="#F6F8FA" stroke="#0A192D" strokeWidth="2.1" strokeLinejoin="round" />
    </svg>
  );
}

/** Hand-drawn code brackets illustration */
export function DoodleCodeBrackets({ className = 'h-10 w-12' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 56 44" fill="none" className={`overflow-visible ${className}`}>
      <rect x="4" y="4" width="48" height="36" rx="9" fill="#E9F4FF" stroke="#0A192D" strokeWidth="2.1" />
      <path d="M20 14 L12 22 L20 30 M36 14 L44 22 L36 30 M31 12 L25 32" stroke="#0D6EFD" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Hand-drawn flowchart architecture doodle */
export function DoodleFlowchart({ className = 'h-14 w-20' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 96 64" fill="none" className={`overflow-visible ${className}`}>
      <rect x="8" y="8" width="26" height="16" rx="4" fill="#FFC700" stroke="#0A192D" strokeWidth="2" />
      <rect x="62" y="8" width="26" height="16" rx="4" fill="#E9F4FF" stroke="#0A192D" strokeWidth="2" />
      <rect x="35" y="40" width="26" height="16" rx="4" fill="#DEF7EB" stroke="#0A192D" strokeWidth="2" />
      <path d="M34 16 H62 M21 24 C21 34, 35 34, 35 48 M75 24 C75 34, 61 34, 61 48" stroke="#0A192D" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

/** Progress step doodle illustration */
export function ProgressIllustration({
  percent,
  className = 'h-12 w-32',
}: {
  percent: number;
  className?: string;
}) {
  const clamped = Math.max(0, Math.min(100, percent));
  return (
    <svg aria-hidden="true" viewBox="0 0 140 36" fill="none" className={className}>
      <rect x="4" y="12" width="132" height="12" rx="6" fill="#F2EFE8" stroke="#17191F" strokeWidth="2" />
      <rect
        x="6"
        y="14"
        width={Math.max(8, (128 * clamped) / 100)}
        height="8"
        rx="4"
        fill={clamped === 100 ? '#229B5B' : '#1C49C2'}
      />
      <circle cx={Math.max(12, 6 + (128 * clamped) / 100)} cy="18" r="6" fill="#FFD43B" stroke="#17191F" strokeWidth="2" />
    </svg>
  );
}

/** Dedicated hand-drawn educational illustration for each of the 5 ASCI pillars */
export function PillarIllustration({
  kind,
  className = 'h-16 w-20',
}: {
  kind: 'learn' | 'practice' | 'build' | 'compete' | 'career';
  className?: string;
}) {
  switch (kind) {
    case 'learn':
      return (
        <svg aria-hidden="true" viewBox="0 0 84 68" fill="none" className={`overflow-visible ${className}`}>
          <path d="M12 20 C24 16, 36 18, 42 24 C48 18, 60 16, 72 20 V54 C60 50, 48 52, 42 57 C36 52, 24 50, 12 54 Z" fill="#FFFFFF" stroke="#0A192D" strokeWidth="2.1" strokeLinejoin="round" />
          <path d="M42 24 V57" stroke="#0A192D" strokeWidth="2" />
          <path d="M20 29 H34 M20 37 H32 M50 29 H64 M50 37 H61" stroke="#0D6EFD" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="66" cy="14" r="9" fill="#FFC700" stroke="#0A192D" strokeWidth="2" />
          <path d="M62.5 14 L65 16.5 L69.5 11.5" stroke="#0A192D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'practice':
      return (
        <svg aria-hidden="true" viewBox="0 0 84 68" fill="none" className={`overflow-visible ${className}`}>
          <rect x="10" y="10" width="64" height="44" rx="9" fill="#0B1020" stroke="#17191F" strokeWidth="2" />
          <circle cx="19" cy="18" r="2.2" fill="#E94438" />
          <circle cx="26" cy="18" r="2.2" fill="#FFD43B" />
          <circle cx="33" cy="18" r="2.2" fill="#229B5B" />
          <path d="M28 29 L20 35 L28 41" stroke="#00C8E8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M56 29 L64 35 L56 41" stroke="#00C8E8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M45 27 L39 43" stroke="#FFD43B" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M26 60 H58" stroke="#17191F" strokeWidth="2.3" strokeLinecap="round" />
        </svg>
      );
    case 'build':
      return (
        <svg aria-hidden="true" viewBox="0 0 84 68" fill="none" className={`overflow-visible ${className}`}>
          <rect x="12" y="24" width="38" height="30" rx="6" fill="#E9F4FF" stroke="#0A192D" strokeWidth="2.1" />
          <rect x="34" y="14" width="38" height="30" rx="6" fill="#FFFFFF" stroke="#0A192D" strokeWidth="2.1" />
          <path d="M43 24 H63 M43 32 H57" stroke="#0D6EFD" strokeWidth="2.3" strokeLinecap="round" />
          <circle cx="26" cy="39" r="6" fill="#FFC700" stroke="#0A192D" strokeWidth="2" />
          <path d="M68 48 L75 55" stroke="#049A51" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'compete':
      return (
        <svg aria-hidden="true" viewBox="0 0 84 68" fill="none" className={`overflow-visible ${className}`}>
          <path d="M26 14 H58 V28 C58 37, 51 44, 42 44 C33 44, 26 37, 26 28 Z" fill="#FFC700" stroke="#0A192D" strokeWidth="2.1" strokeLinejoin="round" />
          <path d="M26 19 H16 C16 29, 21 33, 26 33 M58 19 H68 C68 29, 63 33, 58 33" stroke="#0A192D" strokeWidth="2.1" strokeLinecap="round" />
          <path d="M42 44 V54 M30 54 H54" stroke="#0A192D" strokeWidth="2.3" strokeLinecap="round" />
          <path d="M42 21 L44 26 L49 26.5 L45 30 L46 35 L42 32.5 L38 35 L39 30 L35 26.5 L40 26 Z" fill="#FFFFFF" stroke="#0A192D" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      );
    case 'career':
      return (
        <svg aria-hidden="true" viewBox="0 0 84 68" fill="none" className={`overflow-visible ${className}`}>
          <rect x="14" y="22" width="56" height="34" rx="7" fill="#FFFFFF" stroke="#0A192D" strokeWidth="2.1" />
          <path d="M31 22 V16 C31 14, 33 13, 35 13 H49 C51 13, 53 14, 53 16 V22" stroke="#0A192D" strokeWidth="2.1" />
          <path d="M14 36 H70" stroke="#0A192D" strokeWidth="2" />
          <rect x="37" y="32" width="10" height="8" rx="2" fill="#0D6EFD" stroke="#0A192D" strokeWidth="1.8" />
          <circle cx="64" cy="16" r="8" fill="#049A51" stroke="#0A192D" strokeWidth="2" />
          <path d="M61 16 L63.5 18.5 L67.5 13.5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}

export type CategoryIllusKind =
  | 'courses'
  | 'paths'
  | 'challenges'
  | 'projects'
  | 'hackathons'
  | 'competitions'
  | 'internships'
  | 'jobs';

/** Consistent hand-drawn SVG badge illustrations for the 8 Explore-by-Category tiles */
export function CategoryIllustration({
  kind,
  className = 'h-12 w-12',
}: {
  kind: CategoryIllusKind;
  className?: string;
}) {
  switch (kind) {
    case 'courses':
      return <PillarIllustration kind="learn" className={className} />;
    case 'paths':
      return (
        <svg aria-hidden="true" viewBox="0 0 64 56" fill="none" className={`overflow-visible ${className}`}>
          <path d="M12 44 C18 28, 34 36, 50 14" stroke="#0D6EFD" strokeWidth="2.8" strokeDasharray="5 4" strokeLinecap="round" />
          <circle cx="12" cy="44" r="6" fill="#FFC700" stroke="#0A192D" strokeWidth="2" />
          <circle cx="31" cy="30" r="5" fill="#FFFFFF" stroke="#0A192D" strokeWidth="2" />
          <circle cx="50" cy="14" r="7" fill="#049A51" stroke="#0A192D" strokeWidth="2" />
          <path d="M47 14 L49.5 16.5 L53.5 11.5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'challenges':
      return <DoodleCodeBrackets className={className} />;
    case 'projects':
      return <DoodleFlowchart className={className} />;
    case 'hackathons':
      return (
        <svg aria-hidden="true" viewBox="0 0 64 56" fill="none" className={`overflow-visible ${className}`}>
          <rect x="8" y="10" width="48" height="36" rx="8" fill="#0A192D" stroke="#0A192D" strokeWidth="2" />
          <path d="M35 16 L24 30 H32 L29 41 L41 26 H33 Z" fill="#FFC700" stroke="#0A192D" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      );
    case 'competitions':
      return <PillarIllustration kind="compete" className={className} />;
    case 'internships':
      return (
        <svg aria-hidden="true" viewBox="0 0 64 56" fill="none" className={`overflow-visible ${className}`}>
          <path d="M8 22 L32 12 L56 22 L32 32 Z" fill="#0D6EFD" stroke="#0A192D" strokeWidth="2" strokeLinejoin="round" />
          <path d="M18 27 V38 C18 42, 46 42, 46 38 V27" fill="#E9F4FF" stroke="#0A192D" strokeWidth="2" strokeLinejoin="round" />
          <path d="M52 24 V38" stroke="#FFC700" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="52" cy="40" r="3" fill="#FFC700" stroke="#0A192D" strokeWidth="1.6" />
        </svg>
      );
    case 'jobs':
      return <PillarIllustration kind="career" className={className} />;
  }
}

/** Bold hand-drawn illustration for Section 08 Competition Spotlight */
export function CompetitionSpotlightIllustration({ className = 'w-full max-w-[380px]' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 380 280" fill="none" className={`overflow-visible ${className}`}>
      {/* Paint backdrop swashes */}
      <path d="M40 72 C120 42, 260 36, 336 68 L322 108 L346 132 L320 184 C236 212, 118 206, 46 190 L58 142 L34 114 Z" fill="#0D6EFD" fillOpacity="0.12" />
      <path d="M68 188 C134 176, 256 178, 314 192 L302 224 C228 232, 128 234, 74 220 Z" fill="#FFC700" fillOpacity="0.48" />

      {/* Notebook card frame */}
      <rect x="64" y="34" width="252" height="196" rx="20" fill="#FFFFFF" stroke="#0A192D" strokeWidth="2.5" />
      <rect x="74" y="44" width="232" height="176" rx="14" fill="#F2F8FE" stroke="#0A192D" strokeWidth="1.5" strokeDasharray="6 4" />

      {/* Central Trophy */}
      <path d="M150 76 H230 V112 C230 138, 210 156, 190 156 C170 156, 150 138, 150 112 Z" fill="#FFC700" stroke="#0A192D" strokeWidth="2.6" strokeLinejoin="round" />
      <path d="M150 88 H126 C126 114, 138 124, 150 124 M230 88 H254 C254 114, 242 124, 230 124" stroke="#0A192D" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M190 156 V182 M158 184 H222" stroke="#0A192D" strokeWidth="2.8" strokeLinecap="round" />
      <rect x="164" y="184" width="52" height="18" rx="5" fill="#0D6EFD" stroke="#0A192D" strokeWidth="2.2" />

      {/* Trophy star */}
      <path d="M190 94 L195 106 L208 107 L198 115 L201 128 L190 121 L179 128 L182 115 L172 107 L185 106 Z" fill="#FFFFFF" stroke="#0A192D" strokeWidth="2" strokeLinejoin="round" />

      {/* Floating code chip & sparkles */}
      <rect x="24" y="148" width="96" height="44" rx="12" fill="#0A192D" stroke="#0A192D" strokeWidth="2.2" />
      <path d="M44 164 L36 170 L44 176 M64 164 L72 170 L64 176 M56 161 L51 179" stroke="#73B2F1" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="82" y="164" width="26" height="12" rx="4" fill="#049A51" />

      {/* Right badge chip */}
      <rect x="266" y="48" width="88" height="36" rx="10" fill="#E94438" stroke="#0A192D" strokeWidth="2.2" />
      <circle cx="282" cy="66" r="4.5" fill="#FFC700" />
      <path d="M294 66 H340" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" />

      {/* Doodle sparkles */}
      <path d="M98 46 C100 56, 106 62, 116 64 C106 66, 100 72, 98 82 C96 72, 90 66, 80 64 C90 62, 96 56, 98 46 Z" fill="#73B2F1" stroke="#0A192D" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M294 176 C295.5 183, 300 187.5, 307 189 C300 190.5, 295.5 195, 294 202 C292.5 195, 288 190.5, 281 189 C288 187.5, 292.5 183, 294 176 Z" fill="#FFC700" stroke="#0A192D" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  );
}
