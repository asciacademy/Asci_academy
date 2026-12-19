// Hand-drawn doodle illustrations for ASCI Academy 2.0.
// 80% Modern Professional Interface × 20% Playful Hand-Drawn Notebook Personality
// Consistent Navy Line Art (#0B2259), Cream/White surfaces, Action Blue (#0A5CFF) and Sunshine Yellow (#FFD23F) accents.
// Decorative illustrations carry aria-hidden="true" for accessibility.

import React from 'react';

type P = { className?: string };

const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2.2,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
};

/** Four-point sparkle echoing the star in the ASCI logo */
export function Sparkle({ className }: P) {
  return (
    <svg viewBox="0 0 40 40" className={className} {...base}>
      <path
        d="M20 3c1.6 8.6 4.8 12.6 16 17-11 4.2-14.4 8.4-16 17-1.8-8.6-5-12.8-16-17 11.2-4.4 14.2-8.4 16-17z"
        fill="currentColor"
        fillOpacity="0.18"
      />
    </svg>
  );
}

export function Star({ className }: P) {
  return (
    <svg viewBox="0 0 40 40" className={className} {...base}>
      <path d="M20 4l4.6 10.3 11 1.1-8.3 7.4 2.5 11-9.8-5.8-9.7 5.9 2.4-11.1L4.4 15.5l11.1-1.2z" fill="#FFD23F" fillOpacity="0.25" />
    </svg>
  );
}

export function Squiggle({ className }: P) {
  return (
    <svg viewBox="0 0 120 20" className={className} {...base}>
      <path d="M3 12c10-10 18 8 28-1s18 9 28 0 18-9 28 0 18 7 30-2" />
    </svg>
  );
}

export function UnderlineSquiggle({ className }: P) {
  return (
    <svg viewBox="0 0 160 18" className={className} {...base} preserveAspectRatio="none">
      <path d="M2 13c18-7 36 2 54-4 18-6 36 6 54-1 18-7 32 3 48-3" strokeWidth={3} stroke="#FFD23F" />
      <path d="M6 16c20-6 40 3 60-3 20-5 38 4 58-2 16-5 24 1 32-1" strokeWidth={2} stroke="#0B2259" strokeOpacity={0.6} />
    </svg>
  );
}

/** Curvy hand-drawn arrow pointing right */
export function CurvyArrow({ className }: P) {
  return (
    <svg viewBox="0 0 120 60" className={className} {...base}>
      <path d="M6 44C26 10 66 4 104 26" />
      <path d="M90 14l15 12-17 6" />
    </svg>
  );
}

export function CurvyArrowDown({ className }: P) {
  return (
    <svg viewBox="0 0 60 100" className={className} {...base}>
      <path d="M20 8c15 20 22 45 10 74" />
      <path d="M16 66l14 16 12-14" />
    </svg>
  );
}

/** Scribbled circle, for highlighting items */
export function Scribble({ className }: P) {
  return (
    <svg viewBox="0 0 200 80" className={className} {...base} strokeWidth={2} preserveAspectRatio="none">
      <path d="M150 10C95 0 25 8 10 35c-12 26 50 40 110 36 52-4 78-22 70-42C182 8 120 4 70 12" />
    </svg>
  );
}

export function Lightbulb({ className }: P) {
  return (
    <svg viewBox="0 0 48 48" className={className} {...base}>
      <path d="M24 6c-8 0-13 6-13 13 0 5 3 8 5 10 1.5 1.6 2 3.4 2 5h12c0-1.6.5-3.4 2-5 2-2 5-5 5-10 0-7-5-13-13-13z" fill="#FFFDF6" />
      <path d="M18.5 39h11M20 43.5h8" />
      <path d="M4 19H1M47 19h-3M9 5l2 2M39 5l-2 2" />
      <circle cx="24" cy="18" r="4" fill="#FFD23F" stroke="none" />
    </svg>
  );
}

export function PaperPlane({ className }: P) {
  return (
    <svg viewBox="0 0 64 48" className={className} {...base}>
      <path d="M4 22L60 4 44 44 30 30z" fill="#FFFFFF" />
      <path d="M30 30L60 4M30 30l-2 12 8-7" />
    </svg>
  );
}

export function CodeBrackets({ className }: P) {
  return (
    <svg viewBox="0 0 64 48" className={className} {...base}>
      <path d="M20 10L6 24l14 14M44 10l14 14-14 14M36 6L28 42" stroke="#0A5CFF" />
    </svg>
  );
}

export function Trophy({ className }: P) {
  return (
    <svg viewBox="0 0 48 48" className={className} {...base}>
      <path d="M14 6h20v10c0 6-4.5 11-10 11s-10-5-10-11z" fill="#FFD23F" fillOpacity="0.4" />
      <path d="M14 10H7c0 6 3 9 7.5 9.5M34 10h7c0 6-3 9-7.5 9.5M24 27v8M16 42h16M18 42c0-4 2.5-7 6-7s6 3 6 7" />
    </svg>
  );
}

export function Rocket({ className }: P) {
  return (
    <svg viewBox="0 0 48 48" className={className} {...base}>
      <path d="M28 6c8 2 13 7 14 14L28 34l-14-14C16 13 21 8 28 6z" fill="#FFFFFF" />
      <circle cx="29" cy="19" r="3.5" fill="#22B8F0" />
      <path d="M14 20l-7 2 5 6M28 34l-2 7-6-5M11 37c-3 1-4 4-4 4s3-1 4-4M16 31c-3 3-4 7-4 7s4-1 7-4" stroke="#FFD23F" />
    </svg>
  );
}

export function Handshake({ className }: P) {
  return (
    <svg viewBox="0 0 56 40" className={className} {...base}>
      <path d="M2 14l9-6 9 4 6-3 7 1 9-4 12 8" />
      <path d="M11 8l-4 18 8 7M45 6l4 18-9 8" />
      <path d="M20 24l5 5c1.4 1.4 3.6 1.4 5 0l9-9M24 20l6-5 7 6" />
    </svg>
  );
}

export function BookDoodle({ className }: P) {
  return (
    <svg viewBox="0 0 54 44" className={className} {...base}>
      <path d="M5 8c9-4 17-2 22 2 5-4 13-6 22-2v26c-9-3-17-2-22 2-5-4-13-5-22-2V8z" fill="#FFFDF6" />
      <path d="M27 10v26" />
      <path d="M10 16c6-2 11-1 14 1M10 23c6-2 11-1 14 1" strokeOpacity={0.6} />
      <path d="M30 17c5-2 10-1 14 1M30 24c5-2 10-1 14 1" strokeOpacity={0.6} />
    </svg>
  );
}

export function StickyNote({ className, text = "Don't forget!" }: P & { text?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`relative p-3.5 bg-[#FFF7D6] border border-line rounded-lg shadow-soft rotate-[-2deg] font-display text-ink text-sm ${className}`}
    >
      <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-5 bg-sun/80 border-x border-ink/30 rotate-1" />
      <p className="mt-1 font-bold">{text}</p>
    </div>
  );
}

/** Subtle washi tape decoration */
export function TapeStrip({ className = '' }: P) {
  return (
    <div
      aria-hidden="true"
      className={`h-5 w-20 bg-sun/80 border-x-2 border-dashed border-ink/20 shadow-xs ${className}`}
      style={{ transform: 'rotate(-3deg)' }}
    />
  );
}

/** Hand-drawn checkmark badge */
export function HandCheck({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base}>
      <path d="M4 13l5 5L20 6" strokeWidth={3} stroke="#10B981" />
    </svg>
  );
}

/* ───────────── Axel The AI Robot Mascot ─────────────
   Signature ASCI character: Navy line art, cream body, blue & yellow accents, expressive eyes.
*/
export function AxelRobot({
  expression = 'waving',
  size = 'md',
  className = '',
}: {
  expression?: 'waving' | 'thinking' | 'celebrating' | 'analyzing' | 'head';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}) {
  const sizeClass = {
    sm: 'w-12 h-12',
    md: 'w-24 h-24',
    lg: 'w-36 h-36',
    xl: 'w-48 h-48',
  }[size];

  if (expression === 'head') {
    return (
      <svg viewBox="0 0 64 64" className={`${sizeClass} ${className}`} aria-hidden="true">
        {/* Antenna */}
        <path d="M32 16V6" stroke="#0B2259" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="32" cy="5" r="3.5" fill="#FFD23F" stroke="#0B2259" strokeWidth="2" />
        {/* Head */}
        <rect x="12" y="16" width="40" height="34" rx="8" fill="#FFFDF6" stroke="#0B2259" strokeWidth="2.5" />
        {/* Screen/face plate */}
        <rect x="18" y="22" width="28" height="20" rx="5" fill="#0B2259" />
        {/* Expressive glowing eyes */}
        <circle cx="26" cy="32" r="3.5" fill="#22B8F0" />
        <circle cx="38" cy="32" r="3.5" fill="#22B8F0" />
        <circle cx="28" cy="30.5" r="1" fill="#FFFFFF" />
        <circle cx="40" cy="30.5" r="1" fill="#FFFFFF" />
        {/* Cute blush */}
        <ellipse cx="21" cy="36" rx="2" ry="1" fill="#FFD23F" fillOpacity="0.8" />
        <ellipse cx="43" cy="36" rx="2" ry="1" fill="#FFD23F" fillOpacity="0.8" />
        {/* Ears/bolts */}
        <rect x="8" y="27" width="4" height="10" rx="1.5" fill="#F5EFE0" stroke="#0B2259" strokeWidth="2" />
        <rect x="52" y="27" width="4" height="10" rx="1.5" fill="#F5EFE0" stroke="#0B2259" strokeWidth="2" />
      </svg>
    );
  }

  if (expression === 'thinking') {
    return (
      <svg viewBox="0 0 120 130" className={`${sizeClass} ${className}`} aria-hidden="true">
        {/* Idea lightbulb floating */}
        <g transform="translate(74, 4)">
          <path d="M12 4c-5 0-9 4-9 8 0 3 2 5 3 6 1 1 1 2 1 3h10c0-1 0-2 1-3 1-1 3-3 3-6 0-4-4-8-9-8z" fill="#FFF7D6" stroke="#0B2259" strokeWidth="1.8" />
          <path d="M9 22h6M10 24h4" stroke="#0B2259" strokeWidth="1.8" />
          <path d="M3 5l2 2M21 5l-2 2M1 12h2M21 12h2" stroke="#FFD23F" strokeWidth="2" strokeLinecap="round" />
        </g>
        {/* Antenna tilted */}
        <path d="M50 36L42 22" stroke="#0B2259" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="40" cy="20" r="4" fill="#FFD23F" stroke="#0B2259" strokeWidth="2" />
        {/* Head tilted */}
        <g transform="rotate(-4 52 50)">
          <rect x="30" y="32" width="46" height="38" rx="9" fill="#FFFDF6" stroke="#0B2259" strokeWidth="2.5" />
          <rect x="36" y="39" width="34" height="23" rx="5" fill="#0B2259" />
          {/* Eyes looking up/curious */}
          <ellipse cx="46" cy="48" rx="4" ry="4.5" fill="#22B8F0" />
          <ellipse cx="59" cy="48" rx="4" ry="4.5" fill="#22B8F0" />
          <circle cx="48" cy="46" r="1.3" fill="#FFFFFF" />
          <circle cx="61" cy="46" r="1.3" fill="#FFFFFF" />
          {/* Thinking mouth */}
          <ellipse cx="53" cy="56" rx="2" ry="1.5" fill="#FFD23F" />
        </g>
        {/* Body */}
        <rect x="34" y="74" width="40" height="34" rx="8" fill="#F5EFE0" stroke="#0B2259" strokeWidth="2.5" />
        {/* Chest meter/badge */}
        <rect x="42" y="81" width="24" height="12" rx="3" fill="#0A5CFF" />
        <circle cx="48" cy="87" r="2.5" fill="#FFD23F" />
        <circle cx="56" cy="87" r="2.5" fill="#22B8F0" />
        <circle cx="60" cy="87" r="1.2" fill="#FFFFFF" />
        {/* Left arm resting on hip */}
        <path d="M34 81c-8 3-12 12-8 18" stroke="#0B2259" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        {/* Right arm scratching chin */}
        <path d="M74 82c8-2 15-12 5-20l-10 4" stroke="#0B2259" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        {/* Legs */}
        <rect x="41" y="108" width="9" height="12" rx="3" fill="#FFFDF6" stroke="#0B2259" strokeWidth="2.2" />
        <rect x="58" y="108" width="9" height="12" rx="3" fill="#FFFDF6" stroke="#0B2259" strokeWidth="2.2" />
        <path d="M38 122h14M55 122h14" stroke="#0B2259" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  }

  if (expression === 'celebrating') {
    return (
      <svg viewBox="0 0 120 130" className={`${sizeClass} ${className}`} aria-hidden="true">
        {/* Confetti & stars */}
        <path d="M20 20l4 4M96 22l-4 4M24 45l-4 2M98 42l4 3" stroke="#FFD23F" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="16" cy="32" r="2" fill="#22B8F0" />
        <circle cx="102" cy="30" r="2" fill="#0A5CFF" />
        {/* Antenna with star spark */}
        <path d="M60 30V15" stroke="#0B2259" strokeWidth="2.5" strokeLinecap="round" />
        <polygon points="60,8 62,13 67,14 63,18 64,23 60,20 56,23 57,18 53,14 58,13" fill="#FFD23F" stroke="#0B2259" strokeWidth="1.5" />
        {/* Head */}
        <rect x="36" y="30" width="48" height="36" rx="9" fill="#FFFDF6" stroke="#0B2259" strokeWidth="2.5" />
        <rect x="42" y="37" width="36" height="22" rx="5" fill="#0B2259" />
        {/* Happy smiling eyes (curved lines) */}
        <path d="M48 49c2-3 6-3 8 0M64 49c2-3 6-3 8 0" stroke="#22B8F0" strokeWidth="2.8" strokeLinecap="round" fill="none" />
        <path d="M57 53c3 3 7 3 10 0" stroke="#FFD23F" strokeWidth="2" strokeLinecap="round" fill="none" />
        {/* Body */}
        <rect x="38" y="70" width="44" height="35" rx="8" fill="#F5EFE0" stroke="#0B2259" strokeWidth="2.5" />
        <rect x="46" y="77" width="28" height="12" rx="3" fill="#0A5CFF" />
        <circle cx="52" cy="83" r="2.5" fill="#FFD23F" />
        <circle cx="61" cy="83" r="2.5" fill="#22B8F0" />
        <circle cx="68" cy="83" r="2.5" fill="#FFFFFF" />
        {/* Celebrating arms raised high! */}
        <path d="M38 77C24 68 18 45 22 36" stroke="#0B2259" strokeWidth="2.8" strokeLinecap="round" fill="none" />
        <path d="M82 77C96 68 102 45 98 36" stroke="#0B2259" strokeWidth="2.8" strokeLinecap="round" fill="none" />
        {/* Hands */}
        <circle cx="21" cy="35" r="4" fill="#FFD23F" stroke="#0B2259" strokeWidth="2" />
        <circle cx="99" cy="35" r="4" fill="#FFD23F" stroke="#0B2259" strokeWidth="2" />
        {/* Legs jumping */}
        <rect x="44" y="105" width="9" height="14" rx="3" fill="#FFFDF6" stroke="#0B2259" strokeWidth="2.2" />
        <rect x="67" y="105" width="9" height="14" rx="3" fill="#FFFDF6" stroke="#0B2259" strokeWidth="2.2" />
        <path d="M41 121h14M64 121h14" stroke="#0B2259" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  }

  // Default: Waving & friendly
  return (
    <svg viewBox="0 0 120 130" className={`${sizeClass} ${className}`} aria-hidden="true">
      {/* Antenna */}
      <path d="M60 28V12" stroke="#0B2259" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="60" cy="10" r="4.5" fill="#FFD23F" stroke="#0B2259" strokeWidth="2" />
      {/* Head */}
      <rect x="36" y="28" width="48" height="38" rx="10" fill="#FFFDF6" stroke="#0B2259" strokeWidth="2.5" />
      {/* Face plate */}
      <rect x="43" y="35" width="34" height="23" rx="5" fill="#0B2259" />
      {/* Friendly blue eyes */}
      <circle cx="51" cy="46" r="3.8" fill="#22B8F0" />
      <circle cx="67" cy="46" r="3.8" fill="#22B8F0" />
      <circle cx="53" cy="44.5" r="1.3" fill="#FFFFFF" />
      <circle cx="69" cy="44.5" r="1.3" fill="#FFFFFF" />
      {/* Gentle smile */}
      <path d="M56 52c2.5 2 6.5 2 9 0" stroke="#FFD23F" strokeWidth="2" strokeLinecap="round" fill="none" />
      {/* Ears */}
      <rect x="31" y="41" width="5" height="12" rx="2" fill="#F5EFE0" stroke="#0B2259" strokeWidth="2" />
      <rect x="84" y="41" width="5" height="12" rx="2" fill="#F5EFE0" stroke="#0B2259" strokeWidth="2" />
      {/* Body */}
      <rect x="38" y="70" width="44" height="36" rx="8" fill="#F5EFE0" stroke="#0B2259" strokeWidth="2.5" />
      {/* Chest panel */}
      <rect x="46" y="78" width="28" height="13" rx="3" fill="#0A5CFF" />
      <circle cx="53" cy="84" r="2.5" fill="#FFD23F" />
      <circle cx="60" cy="84" r="2.5" fill="#22B8F0" />
      <circle cx="67" cy="84" r="2.5" fill="#FFFFFF" />
      {/* Left arm relaxed */}
      <path d="M38 78c-8 6-12 16-6 24" stroke="#0B2259" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <circle cx="32" cy="103" r="3.5" fill="#FFD23F" stroke="#0B2259" strokeWidth="2" />
      {/* Right arm WAVING! */}
      <path d="M82 78c12-6 22-22 18-36" stroke="#0B2259" strokeWidth="2.6" strokeLinecap="round" fill="none" />
      <circle cx="100" cy="40" r="4.5" fill="#FFD23F" stroke="#0B2259" strokeWidth="2" />
      {/* Motion swoosh for waving */}
      <path d="M106 32c4 4 4 10 0 14" stroke="#0A5CFF" strokeWidth="1.8" strokeLinecap="round" fill="none" />
      {/* Legs */}
      <rect x="44" y="106" width="9" height="13" rx="3" fill="#FFFDF6" stroke="#0B2259" strokeWidth="2.2" />
      <rect x="67" y="106" width="9" height="13" rx="3" fill="#FFFDF6" stroke="#0B2259" strokeWidth="2.2" />
      {/* Feet */}
      <path d="M41 121h14M64 121h14" stroke="#0B2259" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

/* ───────────── Student Character Illustration With Laptop ─────────────
   Reproduces Reference A: Student in blue ASCI hoodie, laptop with </>,
   vibrant yellow sun circle (#FFD23F), crown doodle above head,
   flying rocket doodle on top-left, and stars.
*/
export function CrownDoodle({ className = '' }: P) {
  return (
    <svg viewBox="0 0 48 36" className={className} {...base}>
      <path
        d="M6 30L3 12l10 8 11-14 11 14 10-8-3 18z"
        fill="#FFD23F"
        stroke="#0B2259"
        strokeWidth="2.5"
      />
      <circle cx="3" cy="11" r="2.5" fill="#FFD23F" stroke="#0B2259" strokeWidth="2" />
      <circle cx="24" cy="6" r="2.5" fill="#FFD23F" stroke="#0B2259" strokeWidth="2" />
      <circle cx="45" cy="11" r="2.5" fill="#FFD23F" stroke="#0B2259" strokeWidth="2" />
      <path d="M10 26h28" stroke="#0B2259" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function TargetDoodle({ className = '' }: P) {
  return (
    <svg viewBox="0 0 64 64" className={className} {...base}>
      {/* Outer target ring */}
      <circle cx="30" cy="34" r="24" fill="#FFFDF6" stroke="#0B2259" strokeWidth="2.5" />
      <circle cx="30" cy="34" r="17" fill="#F5EFE0" stroke="#0B2259" strokeWidth="2" />
      <circle cx="30" cy="34" r="10" fill="#FFD23F" stroke="#0B2259" strokeWidth="2" />
      <circle cx="30" cy="34" r="4" fill="#E11D48" stroke="#0B2259" strokeWidth="1.5" />
      {/* Arrow hitting bullseye from top-right */}
      <path d="M58 6L32 32" stroke="#0B2259" strokeWidth="2.8" strokeLinecap="round" />
      {/* Arrow feathers */}
      <path d="M58 6l-10 1M58 6l-1 10M52 12l-8 1M52 12l-1 8" stroke="#0A5CFF" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function BookStackDoodle({ className = '' }: P) {
  return (
    <svg viewBox="0 0 68 56" className={className} {...base}>
      {/* Bottom book (Navy) */}
      <rect x="8" y="38" width="52" height="12" rx="3" fill="#0B2259" stroke="#0B2259" strokeWidth="2.2" />
      <rect x="14" y="41" width="44" height="6" rx="1.5" fill="#FFFDF6" />
      {/* Middle book (Yellow) */}
      <rect x="12" y="24" width="46" height="12" rx="3" fill="#FFD23F" stroke="#0B2259" strokeWidth="2.2" />
      <rect x="16" y="27" width="38" height="6" rx="1.5" fill="#FFFDF6" />
      {/* Top book (Blue / open bookmark) */}
      <rect x="16" y="10" width="42" height="12" rx="3" fill="#0A5CFF" stroke="#0B2259" strokeWidth="2.2" />
      <rect x="20" y="13" width="34" height="6" rx="1.5" fill="#FFFDF6" />
      {/* Bookmark hanging out */}
      <path d="M38 10v12l4-3 4 3V10" fill="#E11D48" stroke="#0B2259" strokeWidth="1.5" />
    </svg>
  );
}

export function StudentLaptopHero({ className = '' }: P) {
  return (
    <div className={`relative flex items-center justify-center ${className}`} aria-hidden="true">
      <svg viewBox="0 0 460 380" className="w-full h-auto max-w-[460px]" fill="none">
        {/* Bold Yellow Circular Sun Backdrop (Reference A signature) */}
        <circle cx="230" cy="190" r="150" fill="#FFD23F" stroke="#0B2259" strokeWidth="2.5" />

        {/* Small floating rocket on the left */}
        <g transform="translate(65, 45) rotate(-25) scale(0.85)">
          <path d="M28 6c8 2 13 7 14 14L28 34l-14-14C16 13 21 8 28 6z" fill="#FFFFFF" stroke="#0B2259" strokeWidth="2.5" />
          <circle cx="29" cy="19" r="3.5" fill="#22B8F0" stroke="#0B2259" strokeWidth="1.5" />
          <path d="M14 20l-7 2 5 6M28 34l-2 7-6-5" stroke="#0B2259" strokeWidth="2.2" />
          {/* Flame & speed trails */}
          <path d="M14 36c-4 3-7 10-6 14M20 38c-1 4-2 9 0 12" stroke="#0B2259" strokeWidth="2" strokeLinecap="round" />
        </g>

        {/* Crown doodle floating above student's head */}
        <g transform="translate(208, 62) scale(0.9)">
          <path
            d="M6 30L3 12l10 8 11-14 11 14 10-8-3 18z"
            fill="#FFD23F"
            stroke="#0B2259"
            strokeWidth="2.5"
          />
          <circle cx="3" cy="11" r="2.5" fill="#FFD23F" stroke="#0B2259" strokeWidth="2" />
          <circle cx="24" cy="6" r="2.5" fill="#FFD23F" stroke="#0B2259" strokeWidth="2" />
          <circle cx="45" cy="11" r="2.5" fill="#FFD23F" stroke="#0B2259" strokeWidth="2" />
        </g>

        {/* Decorative sparkles & stars */}
        <g transform="translate(360, 90)">
          <path d="M12 2l2.5 6 6 2.5-6 2.5-2.5 6-2.5-6-6-2.5 6-2.5z" fill="#FFFFFF" stroke="#0B2259" strokeWidth="1.8" />
        </g>
        <g transform="translate(100, 150)">
          <path d="M8 2l2 4 4 2-4 2-2 4-2-4-4-2 4-2z" fill="#FFFFFF" stroke="#0B2259" strokeWidth="1.5" />
        </g>

        {/* Student body / Hoodie */}
        <path
          d="M165 330c-4-45 16-95 65-95s69 50 65 95"
          fill="#0A5CFF"
          stroke="#0B2259"
          strokeWidth="3"
        />

        {/* ASCI brand print on hoodie chest */}
        <text
          x="230"
          y="278"
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily="system-ui, sans-serif"
          fontWeight="900"
          fontSize="13"
          letterSpacing="2"
        >
          ASCI
        </text>

        {/* Hoodie collar & strings */}
        <path d="M218 235l-2 16M242 235l2 16" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="216" cy="253" r="2" fill="#FFD23F" />
        <circle cx="244" cy="253" r="2" fill="#FFD23F" />

        {/* Student Head */}
        <circle cx="230" cy="180" r="36" fill="#FFFDF6" stroke="#0B2259" strokeWidth="2.8" />

        {/* Wavy Hair */}
        <path
          d="M194 176c0-26 16-44 36-44 22 0 38 18 38 44 0 5-5 3-9 3-7 0-11-7-18-7-7 0-11 7-20 7-9 0-15 2-27-3z"
          fill="#0B2259"
        />

        {/* Friendly Eyes & Smile */}
        <circle cx="220" cy="182" r="3.2" fill="#0B2259" />
        <circle cx="242" cy="182" r="3.2" fill="#0B2259" />
        <path d="M225 194c3.5 3.5 8 3.5 11.5 0" stroke="#0B2259" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        {/* Cute blush cheeks */}
        <ellipse cx="213" cy="190" rx="3.5" ry="2" fill="#FFD23F" fillOpacity="0.9" />
        <ellipse cx="249" cy="190" rx="3.5" ry="2" fill="#FFD23F" fillOpacity="0.9" />

        {/* Arms resting forward on laptop */}
        <path d="M172 295c18 12 38 18 50 18M288 295c-18 12-38 18-50 18" stroke="#0B2259" strokeWidth="3.2" strokeLinecap="round" fill="none" />

        {/* Laptop Lid facing the viewer */}
        <polygon points="160,285 300,285 288,340 172,340" fill="#FFFFFF" stroke="#0B2259" strokeWidth="2.8" />
        {/* </ > Code icon on laptop lid */}
        <text
          x="230"
          y="318"
          textAnchor="middle"
          fill="#0B2259"
          fontFamily="monospace"
          fontWeight="900"
          fontSize="18"
        >
          &lt;/&gt;
        </text>

        {/* Desk edge line */}
        <line x1="30" y1="340" x2="430" y2="340" stroke="#0B2259" strokeWidth="3" strokeLinecap="round" />
      </svg>
    </div>
  );
}

/* ───────────── Taped Checklist ─────────────
   Hand-drawn checklist note taped with washi tape at top.
   Exact Reference A items:
   ✓ Learn
   ✓ Practice
   ✓ Apply
   ✓ Get Hired (with yellow marker highlight!)
*/
export function TapedChecklist({ className = '' }: P) {
  const items = [
    { text: 'Learn', done: true },
    { text: 'Practice', done: true },
    { text: 'Apply', done: true },
    { text: 'Get Hired', done: true, highlight: true },
  ];

  return (
    <div
      aria-hidden="true"
      className={`relative w-full max-w-[220px] bg-white p-5 pt-7 border border-line rounded-xl shadow-soft-lg rotate-[2deg] font-sans ${className}`}
    >
      {/* Washi Tape strip holding the note */}
      <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-5 bg-[#FFD23F] border-x border-ink/30 rotate-[-1deg] shadow-xs" />

      {/* Checklist items */}
      <ul className="space-y-3">
        {items.map((item, i) => (
          <li key={i} className="flex items-center gap-2.5 text-[15px] font-extrabold text-ink">
            <span className="grid h-5 w-5 shrink-0 place-items-center rounded-md border border-line bg-[#10B981]/20">
              <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 text-[#10B981]" fill="none" stroke="currentColor" strokeWidth="3">
                <path d="M3 8l3.5 3.5L13 4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <span className={item.highlight ? 'bg-[#FFD23F] px-1.5 py-0.5 rounded text-ink' : ''}>
              {item.text}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Doodle({ name, className }: { name: DoodleName; className?: string }) {
  const C = DOODLES[name];
  return <C className={className} />;
}

const DOODLES = {
  sparkle: Sparkle,
  star: Star,
  squiggle: Squiggle,
  underline: UnderlineSquiggle,
  arrow: CurvyArrow,
  arrowDown: CurvyArrowDown,
  scribble: Scribble,
  lightbulb: Lightbulb,
  plane: PaperPlane,
  code: CodeBrackets,
  trophy: Trophy,
  rocket: Rocket,
  handshake: Handshake,
  book: BookDoodle,
  bookStack: BookStackDoodle,
  target: TargetDoodle,
  crown: CrownDoodle,
  tape: TapeStrip,
  check: HandCheck,
};
export type DoodleName = keyof typeof DOODLES;
