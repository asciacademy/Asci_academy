import React from 'react';

/**
 * Programming-themed Study Blueprint Doodles
 * Directly derived from the Study Well visual language:
 * Pure white graph paper · Cobalt blue (#0D6EFD) · Sky blue (#60A5FA) · Sunny yellow (#FDE047) · Crisp ink (#0F172A)
 */

export function YellowOrbitRing({ className = '' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 380 150"
      fill="none"
      preserveAspectRatio="none"
      className={`pointer-events-none select-none overflow-visible ${className}`}
    >
      <ellipse
        cx="190"
        cy="75"
        rx="182"
        ry="58"
        transform="rotate(-7 190 75)"
        stroke="#FDE047"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <ellipse
        cx="190"
        cy="75"
        rx="182"
        ry="58"
        transform="rotate(-7 190 75)"
        stroke="#FACC15"
        strokeWidth="1.5"
        strokeDasharray="10 14"
        strokeLinecap="round"
        opacity="0.7"
      />
    </svg>
  );
}

/** Code review sheet + stylus pen + magnifying glass + verified checkmark (top-left hero doodle) */
export function CodeReviewDoodle({ className = 'w-20 h-20' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 96 96" fill="none" className={`overflow-visible ${className}`}>
      {/* Code paper */}
      <g transform="rotate(-12 48 48)">
        <rect x="20" y="16" width="44" height="56" rx="6" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.2" />
        {/* Code lines */}
        <path d="M29 29 H44 M29 37 H53 M29 45 H48 M29 53 H40" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" />
        <path d="M47 29 H55" stroke="#0D6EFD" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M44 53 H53" stroke="#60A5FA" strokeWidth="2.2" strokeLinecap="round" />
      </g>
      {/* Tilted Stylus / Pen on left */}
      <g transform="rotate(-24 18 54)">
        <rect x="13" y="34" width="9" height="34" rx="2.5" fill="#EFF6FF" stroke="#0F172A" strokeWidth="2" />
        <path d="M13 64 L17.5 74 L22 64 Z" fill="#0D6EFD" stroke="#0F172A" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M13 40 H22" stroke="#0F172A" strokeWidth="1.8" />
      </g>
      {/* Magnifying glass on top-right */}
      <circle cx="67" cy="30" r="11" fill="#EFF6FF" stroke="#0F172A" strokeWidth="2.2" />
      <path d="M63 30 L66 33 L72 27" stroke="#0D6EFD" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M74.5 38.5 L83 47" stroke="#0F172A" strokeWidth="3.2" strokeLinecap="round" />
      {/* Verified seal badge at bottom */}
      <circle cx="52" cy="70" r="10" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
      <path d="M48 70 L51 73 L56.5 67" stroke="#0D6EFD" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Cobalt blue architectural compass / code dividers (top-right hero doodle) */
export function CodeCompassDoodle({ className = 'w-16 h-16' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 80 80" fill="none" className={`overflow-visible ${className}`}>
      <g transform="rotate(28 40 40)">
        <path d="M40 10 V17" stroke="#0D6EFD" strokeWidth="3.2" strokeLinecap="round" />
        <circle cx="40" cy="22" r="5" fill="#60A5FA" stroke="#0D6EFD" strokeWidth="2.6" />
        <path d="M36 26 L22 62" stroke="#0D6EFD" strokeWidth="4" strokeLinecap="round" />
        <path d="M44 26 L58 62" stroke="#0D6EFD" strokeWidth="4" strokeLinecap="round" />
        <path d="M26 48 C34 52, 46 52, 54 48" stroke="#60A5FA" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M22 62 L20 68" stroke="#0F172A" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M58 62 L60 68" stroke="#0F172A" strokeWidth="2.2" strokeLinecap="round" />
      </g>
    </svg>
  );
}

/** Tilted rounded programming symbol tile (`</>`, `{ }`, `fn()`, `λ`) */
export function TiltedCodeTileDoodle({
  symbol = '</>',
  rotate = -12,
  className = 'w-14 h-14',
}: {
  symbol?: string;
  rotate?: number;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 64 64"
      fill="none"
      className={`overflow-visible ${className}`}
    >
      <g transform={`rotate(${rotate} 32 32)`}>
        <rect
          x="8"
          y="10"
          width="48"
          height="42"
          rx="10"
          fill="#FFFFFF"
          stroke="#3B82F6"
          strokeWidth="2.4"
        />
        <rect
          x="12"
          y="14"
          width="40"
          height="34"
          rx="7"
          fill="#EFF6FF"
        />
        <text
          x="32"
          y="36"
          textAnchor="middle"
          fill="#0D6EFD"
          fontSize="16"
          fontWeight="700"
          fontFamily="ui-monospace, SFMono-Regular, monospace"
        >
          {symbol}
        </text>
      </g>
    </svg>
  );
}

/** 4-point cobalt or yellow sparkle star */
export function StudySparkleDoodle({
  color = '#0D6EFD',
  className = 'w-5 h-5',
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg aria-hidden="true" viewBox="0 0 32 32" fill="none" className={`overflow-visible ${className}`}>
      <path
        d="M16 2 C17.5 10.5, 21.5 14.5, 30 16 C21.5 17.5, 17.5 21.5, 16 30 C14.5 21.5, 10.5 17.5, 2 16 C10.5 14.5, 14.5 10.5, 16 2 Z"
        fill={color}
      />
    </svg>
  );
}

/** Tilted sky-blue plus accent */
export function PlusDoodle({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 36 36" fill="none" className={`overflow-visible ${className}`}>
      <g transform="rotate(14 18 18)">
        <path d="M18 6 V30 M6 18 H30" stroke="#60A5FA" strokeWidth="6" strokeLinecap="round" />
      </g>
    </svg>
  );
}

/** Certificate scalloped ribbon seal in cobalt blue */
export function CertificateSealDoodle({ className = 'w-14 h-14' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 64 64" fill="none" className={`overflow-visible ${className}`}>
      <path d="M23 39 L17 57 L26 52 L31 58 L32 41" fill="#EFF6FF" stroke="#0D6EFD" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M41 39 L47 57 L38 52 L33 58 L32 41" fill="#DBEAFE" stroke="#0D6EFD" strokeWidth="2.2" strokeLinejoin="round" />
      <circle cx="32" cy="26" r="16" fill="#FFFFFF" stroke="#0D6EFD" strokeWidth="2.6" />
      <circle cx="32" cy="26" r="11" fill="#EFF6FF" stroke="#60A5FA" strokeWidth="1.8" />
      <path d="M27.5 26.5 L30.8 29.8 L37 22.8" stroke="#0D6EFD" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
