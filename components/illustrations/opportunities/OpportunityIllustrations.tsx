import React from 'react';
import type { IllustrationProps } from '../types';

const PALETTE = {
  navy: '#101D3A',
  deepNavy: '#08152F',
  blue: '#0866E8',
  cyan: '#24B9E8',
  yellow: '#FFCA3A',
  lavender: '#EAEAFF',
  white: '#FFFFFF',
  mint: '#10B981',
  softRed: '#EF4444',
  canvas: '#F7F8FC',
};

const baseProps = {
  stroke: PALETTE.navy,
  strokeWidth: 2.4,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

/**
 * 1. Projects Illustration
 * Git branch commits tree, Kanban project boards, build deployment rocket.
 */
export function ProjectsIllustration({
  size = 280,
  animated = false,
  className = '',
  ...props
}: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 320 260"
      width={size}
      height={size}
      className={`overflow-visible select-none ${className}`}
      {...props}
    >
      <ellipse cx="160" cy="130" rx="140" ry="105" fill={PALETTE.lavender} opacity={0.45} />

      {/* Kanban Board Container */}
      <g transform="translate(36, 40)">
        <rect x="0" y="0" width="248" height="174" rx="14" fill={PALETTE.white} {...baseProps} />

        {/* Board Header */}
        <line x1="0" y1="36" x2="248" y2="36" stroke="#E2E8F0" strokeWidth={2} />
        <circle cx="16" cy="18" r="4" fill={PALETTE.blue} />
        <text x="26" y="22" fontSize="11" fontWeight="700" fill={PALETTE.navy} fontFamily="var(--font-sans)">Project Sprint #04</text>

        {/* Column 1: In Progress */}
        <g transform="translate(14, 46)">
          <rect x="0" y="0" width="68" height="114" rx="8" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth={1.5} />
          <text x="8" y="16" fontSize="9" fontWeight="700" fill="#64748B" fontFamily="var(--font-sans)">IN PROGRESS</text>
          {/* Card 1 */}
          <rect x="6" y="24" width="56" height="38" rx="6" fill={PALETTE.white} stroke={PALETTE.navy} strokeWidth={1.8} />
          <line x1="12" y1="36" x2="44" y2="36" stroke={PALETTE.blue} strokeWidth={2.4} strokeLinecap="round" />
          <circle cx="16" cy="48" r="4" fill={PALETTE.yellow} />
          {/* Card 2 */}
          <rect x="6" y="68" width="56" height="36" rx="6" fill={PALETTE.white} stroke={PALETTE.navy} strokeWidth={1.8} />
          <line x1="12" y1="80" x2="38" y2="80" stroke={PALETTE.navy} strokeWidth={2.4} strokeLinecap="round" />
        </g>

        {/* Column 2: Review */}
        <g transform="translate(90, 46)">
          <rect x="0" y="0" width="68" height="114" rx="8" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth={1.5} />
          <text x="8" y="16" fontSize="9" fontWeight="700" fill="#64748B" fontFamily="var(--font-sans)">REVIEW</text>
          {/* Card */}
          <rect x="6" y="24" width="56" height="42" rx="6" fill={PALETTE.white} stroke={PALETTE.navy} strokeWidth={1.8} />
          <line x1="12" y1="36" x2="50" y2="36" stroke={PALETTE.cyan} strokeWidth={2.4} strokeLinecap="round" />
          <line x1="12" y1="46" x2="34" y2="46" stroke="#94A3B8" strokeWidth={2} strokeLinecap="round" />
          <circle cx="50" cy="54" r="4" fill={PALETTE.mint} />
        </g>

        {/* Column 3: Done */}
        <g transform="translate(166, 46)">
          <rect x="0" y="0" width="68" height="114" rx="8" fill="#F0FDF4" stroke="#DCFCE7" strokeWidth={1.5} />
          <text x="8" y="16" fontSize="9" fontWeight="700" fill={PALETTE.mint} fontFamily="var(--font-sans)">SHIPPED</text>
          {/* Card */}
          <rect x="6" y="24" width="56" height="42" rx="6" fill={PALETTE.white} stroke={PALETTE.mint} strokeWidth={1.8} />
          <line x1="12" y1="36" x2="46" y2="36" stroke={PALETTE.mint} strokeWidth={2.4} strokeLinecap="round" />
          <text x="12" y="52" fontSize="9" fontWeight="800" fill={PALETTE.mint} fontFamily="var(--font-mono)">v1.0.0 ✓</text>
        </g>
      </g>

      {/* Rocket Deployment Accent (Launching diagonally top right) */}
      <g transform="translate(242, 18)" className={animated ? 'animate-float' : undefined}>
        {/* Rocket Fuselage */}
        <path
          d="M28 0C28 0 42 16 38 42L18 56L0 36L14 16C40 -2 28 0 28 0Z"
          fill={PALETTE.white}
          {...baseProps}
        />
        {/* Fins */}
        <polygon points="12,42 0,54 18,52" fill={PALETTE.blue} {...baseProps} />
        <polygon points="36,22 48,34 38,40" fill={PALETTE.blue} {...baseProps} />
        {/* Window Porthole */}
        <circle cx="23" cy="24" r="5" fill={PALETTE.cyan} stroke={PALETTE.navy} strokeWidth={1.8} />
        {/* Rocket Thruster Flame */}
        <polygon points="8,54 0,72 16,62" fill={PALETTE.yellow} stroke={PALETTE.navy} strokeWidth={1.8} />
      </g>

      {/* Git Commit Tree Glyphs */}
      <g transform="translate(18, 178)">
        <circle cx="8" cy="8" r="5" fill={PALETTE.blue} {...baseProps} />
        <line x1="14" y1="8" x2="34" y2="8" stroke={PALETTE.navy} strokeWidth={2} />
        <circle cx="40" cy="8" r="5" fill={PALETTE.yellow} {...baseProps} />
      </g>
    </svg>
  );
}

/**
 * 2. Hackathons Illustration
 * 24H sprint timer, lightning energy bolt, code laptops colliding, pizza fuel.
 */
export function HackathonsIllustration({
  size = 280,
  animated = false,
  className = '',
  ...props
}: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 320 260"
      width={size}
      height={size}
      className={`overflow-visible select-none ${className}`}
      {...props}
    >
      <ellipse cx="160" cy="130" rx="140" ry="105" fill="#FFFBEB" opacity={0.5} />

      {/* Main 24h Countdown Stopwatch */}
      <g transform="translate(108, 42)" className={animated ? 'animate-wiggle' : undefined}>
        {/* Top Button / Crown */}
        <rect x="44" y="-8" width="16" height="10" rx="3" fill={PALETTE.navy} />
        <rect x="40" y="-14" width="24" height="6" rx="2" fill={PALETTE.yellow} stroke={PALETTE.navy} strokeWidth={2} />

        {/* Outer Dial Rim */}
        <circle cx="52" cy="52" r="52" fill={PALETTE.white} stroke={PALETTE.navy} strokeWidth={3.5} />
        <circle cx="52" cy="52" r="44" fill={PALETTE.lavender} opacity={0.3} />

        {/* 24h Digital Badge in center */}
        <text x="52" y="46" textAnchor="middle" fontSize="18" fontWeight="900" fill={PALETTE.navy} fontFamily="var(--font-mono)">
          24:00
        </text>
        <text x="52" y="66" textAnchor="middle" fontSize="10" fontWeight="800" fill={PALETTE.blue} fontFamily="var(--font-sans)">
          SPRINT
        </text>

        {/* Dial Ticks */}
        <line x1="52" y1="12" x2="52" y2="18" stroke={PALETTE.navy} strokeWidth={2.4} />
        <line x1="92" y1="52" x2="86" y2="52" stroke={PALETTE.navy} strokeWidth={2.4} />
        <line x1="52" y1="92" x2="52" y2="86" stroke={PALETTE.navy} strokeWidth={2.4} />
        <line x1="12" y1="52" x2="18" y2="52" stroke={PALETTE.navy} strokeWidth={2.4} />
      </g>

      {/* Giant Lightning Bolt of Inspiration */}
      <g transform="translate(230, 26)" className={animated ? 'animate-float' : undefined}>
        <polygon
          points="24,0 4,32 18,32 6,64 36,24 20,24"
          fill={PALETTE.yellow}
          stroke={PALETTE.navy}
          strokeWidth={2.4}
          strokeLinejoin="round"
        />
      </g>

      {/* Pair of Collaborative Laptops Facing Inward */}
      <g transform="translate(42, 150)">
        {/* Laptop 1 (Left) */}
        <rect x="0" y="6" width="64" height="42" rx="4" fill={PALETTE.deepNavy} stroke={PALETTE.navy} strokeWidth={2} />
        <rect x="4" y="10" width="56" height="34" rx="2" fill={PALETTE.white} />
        <path d="M12 24L18 30L12 36" fill="none" stroke={PALETTE.blue} strokeWidth={2} strokeLinecap="round" />
        <polygon points="-8,48 72,48 64,56 0,56" fill="#CBD5E1" stroke={PALETTE.navy} strokeWidth={2} />

        {/* Laptop 2 (Right) */}
        <g transform="translate(162, 0)">
          <rect x="0" y="6" width="64" height="42" rx="4" fill={PALETTE.deepNavy} stroke={PALETTE.navy} strokeWidth={2} />
          <rect x="4" y="10" width="56" height="34" rx="2" fill={PALETTE.white} />
          <path d="M52 24L46 30L52 36" fill="none" stroke={PALETTE.yellow} strokeWidth={2} strokeLinecap="round" />
          <polygon points="-8,48 72,48 64,56 0,56" fill="#CBD5E1" stroke={PALETTE.navy} strokeWidth={2} />
        </g>
      </g>

      {/* Fuel: Coffee Mug + Pizza Slice */}
      <g transform="translate(136, 172)">
        {/* Coffee Cup */}
        <rect x="0" y="8" width="22" height="26" rx="4" fill={PALETTE.white} {...baseProps} />
        <path d="M22 14H28C31 14 31 22 28 22H22" fill="none" stroke={PALETTE.navy} strokeWidth={2} />
        <line x1="6" y1="2" x2="6" y2="5" stroke="#CBD5E1" strokeWidth={1.8} strokeLinecap="round" />
        <line x1="14" y1="0" x2="14" y2="5" stroke="#CBD5E1" strokeWidth={1.8} strokeLinecap="round" />
        {/* Pizza slice */}
        <polygon points="32,32 54,12 58,34" fill={PALETTE.yellow} stroke={PALETTE.navy} strokeWidth={2} />
        <circle cx="46" cy="24" r="2.5" fill={PALETTE.softRed} />
      </g>
    </svg>
  );
}

/**
 * 3. Internships Illustration
 * Professional ID badge lanyard, briefcase, corporate building skyline silhouette, coffee cup.
 */
export function InternshipsIllustration({
  size = 280,
  animated = false,
  className = '',
  ...props
}: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 320 260"
      width={size}
      height={size}
      className={`overflow-visible select-none ${className}`}
      {...props}
    >
      <ellipse cx="160" cy="130" rx="140" ry="105" fill="#EFF6FF" opacity={0.5} />

      {/* Corporate Skyline Backdrop Silhouettes */}
      <g fill={PALETTE.lavender} opacity={0.8}>
        <rect x="42" y="70" width="36" height="130" rx="2" />
        <rect x="84" y="50" width="46" height="150" rx="2" />
        <rect x="194" y="60" width="40" height="140" rx="2" />
        <rect x="240" y="80" width="38" height="120" rx="2" />
      </g>

      {/* Student Intern Badge with Lanyard Strap (Center focus) */}
      <g transform="translate(112, 28)" className={animated ? 'animate-float' : undefined}>
        {/* Lanyard Straps */}
        <path d="M12 -28L42 16" stroke={PALETTE.blue} strokeWidth={4} strokeLinecap="round" />
        <path d="M84 -28L54 16" stroke={PALETTE.blue} strokeWidth={4} strokeLinecap="round" />
        {/* Clip */}
        <rect x="42" y="14" width="12" height="10" rx="2" fill={PALETTE.navy} />

        {/* Badge Card Container */}
        <rect x="0" y="24" width="96" height="134" rx="10" fill={PALETTE.white} stroke={PALETTE.navy} strokeWidth={2.8} />

        {/* Badge Header Strip */}
        <path d="M0 34C0 28.5 4.5 24 10 24H86C91.5 24 96 28.5 96 34V52H0V34Z" fill={PALETTE.blue} />
        <text x="48" y="44" textAnchor="middle" fontSize="9" fontWeight="800" fill={PALETTE.white} fontFamily="var(--font-sans)">ASCI INTERN</text>

        {/* Student Avatar Icon on Badge */}
        <circle cx="48" cy="78" r="16" fill={PALETTE.lavender} stroke={PALETTE.navy} strokeWidth={1.8} />
        <circle cx="48" cy="74" r="7" fill={PALETTE.navy} />
        <path d="M38 90C38 84 43 82 48 82C53 82 58 84 58 90" fill={PALETTE.yellow} stroke={PALETTE.navy} strokeWidth={1.5} />

        {/* Details lines */}
        <line x1="20" y1="106" x2="76" y2="106" stroke={PALETTE.navy} strokeWidth={2.4} strokeLinecap="round" />
        <line x1="28" y1="116" x2="68" y2="116" stroke="#94A3B8" strokeWidth={2} strokeLinecap="round" />

        {/* Barcode Strip */}
        <g stroke={PALETTE.navy} strokeWidth={1.5} transform="translate(24, 130)">
          <line x1="0" y1="0" x2="0" y2="14" />
          <line x1="4" y1="0" x2="4" y2="14" strokeWidth={2.5} />
          <line x1="9" y1="0" x2="9" y2="14" />
          <line x1="14" y1="0" x2="14" y2="14" strokeWidth={3} />
          <line x1="22" y1="0" x2="22" y2="14" />
          <line x1="28" y1="0" x2="28" y2="14" strokeWidth={2} />
          <line x1="36" y1="0" x2="36" y2="14" />
          <line x1="44" y1="0" x2="44" y2="14" strokeWidth={2.5} />
        </g>
      </g>

      {/* Briefcase (Bottom right) */}
      <g transform="translate(216, 154)">
        <rect x="0" y="10" width="68" height="46" rx="6" fill={PALETTE.deepNavy} stroke={PALETTE.navy} strokeWidth={2.4} />
        <path d="M22 10V4C22 2 24 0 26 0H42C44 0 46 2 46 4V10" fill="none" stroke={PALETTE.navy} strokeWidth={2.4} />
        <line x1="0" y1="26" x2="68" y2="26" stroke={PALETTE.yellow} strokeWidth={2.2} />
        <rect x="30" y="22" width="8" height="8" rx="2" fill={PALETTE.white} stroke={PALETTE.navy} strokeWidth={1.5} />
      </g>

      {/* Sparkling Stars of Merit */}
      <polygon points="58,160 60,165 65,166 61,169 62,174 58,171 54,174 55,169 51,166 56,165" fill={PALETTE.yellow} stroke={PALETTE.navy} strokeWidth={1.5} />
    </svg>
  );
}

/**
 * 4. Jobs & Career Placement Illustration
 * Official job offer letter with red wax seal, briefcase, handshake celebration, career star.
 */
export function JobsIllustration({
  size = 280,
  animated = false,
  className = '',
  ...props
}: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 320 260"
      width={size}
      height={size}
      className={`overflow-visible select-none ${className}`}
      {...props}
    >
      <ellipse cx="160" cy="130" rx="140" ry="105" fill="#FEFCE8" opacity={0.5} />

      {/* Formal Job Offer Document (Center Left) */}
      <g transform="translate(56, 36)" className={animated ? 'animate-float' : undefined}>
        <rect x="0" y="0" width="144" height="182" rx="10" fill={PALETTE.white} {...baseProps} />

        {/* Header ASCI Banner */}
        <rect x="16" y="16" width="32" height="8" rx="2" fill={PALETTE.blue} />
        <text x="16" y="40" fontSize="12" fontWeight="800" fill={PALETTE.navy} fontFamily="var(--font-sans)">
          OFFER LETTER
        </text>

        {/* Body Text Mockup */}
        <line x1="16" y1="56" x2="128" y2="56" stroke="#94A3B8" strokeWidth={2} strokeLinecap="round" />
        <line x1="16" y1="68" x2="118" y2="68" stroke="#94A3B8" strokeWidth={2} strokeLinecap="round" />
        <line x1="16" y1="80" x2="124" y2="80" stroke="#94A3B8" strokeWidth={2} strokeLinecap="round" />

        {/* Position Highlight Pill */}
        <rect x="16" y="96" width="112" height="26" rx="6" fill={PALETTE.lavender} stroke={PALETTE.navy} strokeWidth={1.5} />
        <text x="24" y="112" fontSize="9" fontWeight="700" fill={PALETTE.blue} fontFamily="var(--font-mono)">
          ROLE: Full-Stack Dev
        </text>

        {/* Signature Line */}
        <path d="M16 150Q28 140 38 148T60 144" fill="none" stroke={PALETTE.navy} strokeWidth={2} strokeLinecap="round" />
        <line x1="16" y1="154" x2="72" y2="154" stroke="#CBD5E1" strokeWidth={1.8} />

        {/* Official Wax Ribbon Seal */}
        <g transform="translate(104, 138)">
          <circle cx="16" cy="16" r="16" fill={PALETTE.softRed} stroke={PALETTE.navy} strokeWidth={2} />
          {/* Ribbons */}
          <polygon points="12,28 6,44 16,38 24,44 20,28" fill={PALETTE.softRed} stroke={PALETTE.navy} strokeWidth={1.5} />
          {/* Star in seal */}
          <polygon points="16,9 18,13 23,14 19,17 20,22 16,19 12,22 13,17 9,14 14,13" fill={PALETTE.yellow} />
        </g>
      </g>

      {/* Confetti & Golden Sparkles */}
      <polygon points="230,44 233,52 241,53 235,58 237,66 230,62 223,66 225,58 219,53 227,52" fill={PALETTE.yellow} stroke={PALETTE.navy} strokeWidth={1.6} />
      <polygon points="268,100 270,104 274,105 271,108 272,112 268,110 264,112 265,108 262,105 266,104" fill={PALETTE.cyan} stroke={PALETTE.navy} strokeWidth={1.2} />

      {/* High-five / Signed Deal Seal Badge */}
      <g transform="translate(202, 126)">
        <rect x="0" y="0" width="98" height="64" rx="12" fill={PALETTE.white} {...baseProps} />
        <circle cx="26" cy="32" r="14" fill={PALETTE.mint} />
        <path d="M20 32L24 36L32 28" fill="none" stroke={PALETTE.white} strokeWidth={2.6} strokeLinecap="round" />
        <text x="46" y="28" fontSize="11" fontWeight="800" fill={PALETTE.navy} fontFamily="var(--font-sans)">HIRED!</text>
        <text x="46" y="44" fontSize="9" fontWeight="600" fill="#64748B" fontFamily="var(--font-sans)">Day 1 Ready</text>
      </g>
    </svg>
  );
}

/**
 * 5. Community Illustration
 * Interconnected student network, speech bubbles, collaboration globe, heart reaction.
 */
export function CommunityIllustration({
  size = 280,
  animated = false,
  className = '',
  ...props
}: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 320 260"
      width={size}
      height={size}
      className={`overflow-visible select-none ${className}`}
      {...props}
    >
      <ellipse cx="160" cy="130" rx="140" ry="105" fill={PALETTE.lavender} opacity={0.5} />

      {/* Network Connecting Ring */}
      <circle cx="160" cy="130" r="76" fill="none" stroke={PALETTE.navy} strokeWidth={2} strokeDasharray="5 5" opacity={0.4} />

      {/* Central Community Node (Global Sphere) */}
      <g transform="translate(132, 102)">
        <circle cx="28" cy="28" r="28" fill={PALETTE.blue} {...baseProps} />
        {/* Latitude lines */}
        <ellipse cx="28" cy="28" rx="28" ry="12" fill="none" stroke={PALETTE.white} strokeWidth={1.8} opacity={0.7} />
        <ellipse cx="28" cy="28" rx="12" ry="28" fill="none" stroke={PALETTE.white} strokeWidth={1.8} opacity={0.7} />
      </g>

      {/* Avatar Node 1 (Top) */}
      <g transform="translate(138, 22)" className={animated ? 'animate-float' : undefined}>
        <circle cx="22" cy="22" r="22" fill={PALETTE.white} {...baseProps} />
        <circle cx="22" cy="16" r="8" fill={PALETTE.yellow} stroke={PALETTE.navy} strokeWidth={1.5} />
        <path d="M12 32C12 26 16 24 22 24C28 24 32 26 32 32" fill={PALETTE.navy} />
      </g>

      {/* Avatar Node 2 (Left) */}
      <g transform="translate(42, 114)">
        <circle cx="22" cy="22" r="22" fill={PALETTE.white} {...baseProps} />
        <circle cx="22" cy="16" r="8" fill={PALETTE.cyan} stroke={PALETTE.navy} strokeWidth={1.5} />
        <path d="M12 32C12 26 16 24 22 24C28 24 32 26 32 32" fill={PALETTE.blue} />
      </g>

      {/* Avatar Node 3 (Right) */}
      <g transform="translate(236, 114)">
        <circle cx="22" cy="22" r="22" fill={PALETTE.white} {...baseProps} />
        <circle cx="22" cy="16" r="8" fill={PALETTE.mint} stroke={PALETTE.navy} strokeWidth={1.5} />
        <path d="M12 32C12 26 16 24 22 24C28 24 32 26 32 32" fill={PALETTE.navy} />
      </g>

      {/* Avatar Node 4 (Bottom Left) */}
      <g transform="translate(86, 182)">
        <circle cx="18" cy="18" r="18" fill={PALETTE.white} {...baseProps} />
        <circle cx="18" cy="13" r="6" fill={PALETTE.yellow} />
        <path d="M10 26C10 22 14 20 18 20C22 20 26 22 26 26" fill={PALETTE.navy} />
      </g>

      {/* Avatar Node 5 (Bottom Right) */}
      <g transform="translate(196, 182)">
        <circle cx="18" cy="18" r="18" fill={PALETTE.white} {...baseProps} />
        <circle cx="18" cy="13" r="6" fill={PALETTE.softRed} />
        <path d="M10 26C10 22 14 20 18 20C22 20 26 22 26 26" fill={PALETTE.blue} />
      </g>

      {/* Reaction Speech Bubble with Heart */}
      <g transform="translate(204, 38)" className={animated ? 'animate-float' : undefined}>
        <rect x="0" y="0" width="46" height="32" rx="10" fill={PALETTE.white} stroke={PALETTE.navy} strokeWidth={2} />
        <polygon points="12,32 18,38 22,32" fill={PALETTE.white} stroke={PALETTE.navy} strokeWidth={2} />
        <line x1="13" y1="31" x2="21" y2="31" stroke={PALETTE.white} strokeWidth={3} />
        {/* Heart */}
        <path
          d="M23 10C21 7 17 7 16 9C15 7 11 7 9 10C8 13 10 16 16 21C22 16 24 13 23 10Z"
          fill={PALETTE.softRed}
        />
      </g>
    </svg>
  );
}

/**
 * 6. Career Development Illustration
 * Career progression staircase, navigational compass, launch pad, milestone flags.
 */
export function CareerDevelopmentIllustration({
  size = 280,
  animated = false,
  className = '',
  ...props
}: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 320 260"
      width={size}
      height={size}
      className={`overflow-visible select-none ${className}`}
      {...props}
    >
      <ellipse cx="160" cy="130" rx="140" ry="105" fill="#EEF2FF" opacity={0.5} />

      {/* Career Progression Staircase */}
      <g transform="translate(48, 80)">
        {/* Step 1: Student Foundation */}
        <rect x="0" y="80" width="56" height="48" fill={PALETTE.white} {...baseProps} />
        <text x="28" y="108" textAnchor="middle" fontSize="10" fontWeight="700" fill={PALETTE.navy} fontFamily="var(--font-sans)">Junior</text>

        {/* Step 2: Mid-level Engineer */}
        <rect x="56" y="52" width="56" height="76" fill={PALETTE.lavender} {...baseProps} />
        <text x="84" y="90" textAnchor="middle" fontSize="10" fontWeight="700" fill={PALETTE.blue} fontFamily="var(--font-sans)">Mid</text>

        {/* Step 3: Senior Architect */}
        <rect x="112" y="24" width="56" height="104" fill={PALETTE.white} {...baseProps} />
        <text x="140" y="72" textAnchor="middle" fontSize="10" fontWeight="700" fill={PALETTE.navy} fontFamily="var(--font-sans)">Senior</text>

        {/* Step 4: Lead / Founder Summit */}
        <rect x="168" y="-4" width="56" height="132" fill={PALETTE.yellow} {...baseProps} />
        <text x="196" y="54" textAnchor="middle" fontSize="11" fontWeight="800" fill={PALETTE.navy} fontFamily="var(--font-sans)">LEAD</text>

        {/* Victory Flag at summit */}
        <line x1="214" y1="-4" x2="214" y2="-32" stroke={PALETTE.navy} strokeWidth={2.8} strokeLinecap="round" />
        <polygon points="214,-32 238,-22 214,-14" fill={PALETTE.blue} {...baseProps} />
      </g>

      {/* Navigational Compass Rose (Left foreground) */}
      <g transform="translate(38, 32)" className={animated ? 'animate-wiggle' : undefined}>
        <circle cx="24" cy="24" r="24" fill={PALETTE.white} {...baseProps} />
        <circle cx="24" cy="24" r="20" fill="none" stroke="#E2E8F0" strokeWidth={1.5} />
        {/* Compass Needle */}
        <polygon points="24,6 20,24 28,24" fill={PALETTE.blue} />
        <polygon points="24,42 20,24 28,24" fill={PALETTE.navy} />
        <circle cx="24" cy="24" r="3" fill={PALETTE.yellow} />
        <text x="24" y="2" textAnchor="middle" fontSize="8" fontWeight="800" fill={PALETTE.navy}>N</text>
      </g>

      {/* Climbing Trajectory Curve */}
      <path
        d="M60 156C100 156 120 90 220 60"
        fill="none"
        stroke={PALETTE.mint}
        strokeWidth={3}
        strokeDasharray="4 4"
      />
    </svg>
  );
}

/**
 * 7. Competition & Trophy Illustration
 * 1st place championship podium, golden trophy cup, laurel wreath, winner crown.
 */
export function CompetitionIllustration({
  size = 280,
  animated = false,
  className = '',
  ...props
}: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 320 260"
      width={size}
      height={size}
      className={`overflow-visible select-none ${className}`}
      {...props}
    >
      <ellipse cx="160" cy="130" rx="140" ry="105" fill="#FFFBEB" opacity={0.6} />

      {/* Podium Steps */}
      <g id="podium" transform="translate(60, 140)">
        {/* 2nd Place (Left) */}
        <rect x="0" y="32" width="64" height="48" rx="4" fill={PALETTE.white} {...baseProps} />
        <text x="32" y="62" textAnchor="middle" fontSize="16" fontWeight="900" fill="#94A3B8" fontFamily="var(--font-sans)">2</text>

        {/* 1st Place (Center high) */}
        <rect x="64" y="8" width="72" height="72" rx="6" fill={PALETTE.blue} {...baseProps} />
        <text x="100" y="48" textAnchor="middle" fontSize="22" fontWeight="900" fill={PALETTE.white} fontFamily="var(--font-sans)">1</text>

        {/* 3rd Place (Right) */}
        <rect x="136" y="44" width="64" height="36" rx="4" fill={PALETTE.white} {...baseProps} />
        <text x="168" y="68" textAnchor="middle" fontSize="14" fontWeight="900" fill="#B45309" fontFamily="var(--font-sans)">3</text>
      </g>

      {/* Golden Championship Trophy Cup on 1st place */}
      <g id="golden-trophy" transform="translate(126, 42)" className={animated ? 'animate-float' : undefined}>
        {/* Handles */}
        <path d="M12 24C-6 24 -6 48 12 52" fill="none" stroke={PALETTE.navy} strokeWidth={3} strokeLinecap="round" />
        <path d="M56 24C74 24 74 48 56 52" fill="none" stroke={PALETTE.navy} strokeWidth={3} strokeLinecap="round" />

        {/* Cup Bowl */}
        <path
          d="M12 16H56V48C56 64 46 76 34 76C22 76 12 64 12 48V16Z"
          fill={PALETTE.yellow}
          {...baseProps}
        />
        {/* Cup Stem */}
        <rect x="28" y="76" width="12" height="18" fill={PALETTE.yellow} {...baseProps} />
        {/* Cup Base Pedestal */}
        <path d="M18 94H50L54 106H14L18 94Z" fill={PALETTE.navy} stroke={PALETTE.navy} strokeWidth={2.4} />

        {/* Laurel Star on Cup */}
        <polygon points="34,34 37,42 45,43 39,48 41,56 34,52 27,56 29,48 23,43 31,42" fill={PALETTE.white} stroke={PALETTE.navy} strokeWidth={1.4} />

        {/* Tiny Axel Mascot Crown Floating over Trophy */}
        <polygon points="26,6 34,0 42,6 40,12 28,12" fill={PALETTE.yellow} stroke={PALETTE.navy} strokeWidth={1.8} />
      </g>

      {/* Radiating Victory Bursts */}
      <g stroke={PALETTE.yellow} strokeWidth={2.4} strokeLinecap="round">
        <line x1="90" y1="52" x2="102" y2="58" />
        <line x1="84" y1="74" x2="96" y2="76" />
        <line x1="230" y1="52" x2="218" y2="58" />
        <line x1="236" y1="74" x2="224" y2="76" />
      </g>
    </svg>
  );
}
