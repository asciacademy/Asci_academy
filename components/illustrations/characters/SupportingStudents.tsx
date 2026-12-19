import React from 'react';

const PALETTE = {
  outline: '#101D3A',
  skin: '#FFFDF6',
  white: '#FFFFFF',
  yellow: '#FFCA3A',
  blue: '#0866E8',
  cyan: '#24B9E8',
  lavender: '#EAEAFF',
  mint: '#10B981',
};

const baseProps = {
  stroke: PALETTE.outline,
  strokeWidth: 2.4,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

export interface SupportingStudentProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
  animated?: boolean;
  className?: string;
}

/**
 * Maya — Frontend & Product Designer Student
 * Features: Circular glasses, lavender knit sweater, tablet with stylus, curious smile.
 */
export function StudentBuilderMaya({
  size = 220,
  animated = false,
  className = '',
  ...props
}: SupportingStudentProps) {
  return (
    <svg
      viewBox="0 0 240 240"
      width={size}
      height={size}
      className={`overflow-visible select-none ${className}`}
      {...props}
    >
      {/* Background circle halo */}
      <circle cx="120" cy="120" r="95" fill={PALETTE.lavender} opacity={0.4} />

      {/* Torso / Sweater */}
      <path
        d="M86 160C82 142 104 136 120 136C136 136 158 142 154 160L162 210H78L86 160Z"
        fill="#C4B5FD"
        {...baseProps}
      />
      {/* Knit sweater collar */}
      <path d="M106 136C112 144 128 144 134 136" fill={PALETTE.white} {...baseProps} />

      {/* Head */}
      <g className={animated ? 'animate-wiggle' : undefined} style={{ transformOrigin: '120px 136px' }}>
        {/* Hair - Bob cut with bangs */}
        <path
          d="M120 54C96 54 86 72 86 102C86 118 90 126 92 130C92 130 96 106 108 98C116 94 124 94 132 98C144 106 148 130 148 130C150 126 154 118 154 102C154 72 144 54 120 54Z"
          fill="#312E81"
          {...baseProps}
        />
        {/* Face */}
        <path
          d="M120 70C100 70 94 84 94 104C94 122 106 132 120 132C134 132 146 122 146 104C146 84 140 70 120 70Z"
          fill={PALETTE.skin}
          {...baseProps}
        />
        {/* Cute circular glasses */}
        <circle cx="107" cy="104" r="10" fill="none" stroke={PALETTE.outline} strokeWidth={2.4} />
        <circle cx="133" cy="104" r="10" fill="none" stroke={PALETTE.outline} strokeWidth={2.4} />
        <line x1="117" y1="104" x2="123" y2="104" stroke={PALETTE.outline} strokeWidth={2.4} />

        {/* Eyes inside glasses */}
        <circle cx="107" cy="104" r="3" fill={PALETTE.outline} />
        <circle cx="133" cy="104" r="3" fill={PALETTE.outline} />
        <circle cx="106" cy="102" r="1" fill={PALETTE.white} />
        <circle cx="132" cy="102" r="1" fill={PALETTE.white} />

        {/* Blush */}
        <ellipse cx="100" cy="114" rx="4" ry="2" fill={PALETTE.yellow} opacity={0.7} />
        <ellipse cx="140" cy="114" rx="4" ry="2" fill={PALETTE.yellow} opacity={0.7} />

        {/* Smile */}
        <path d="M115 118C118 122 122 122 125 118" fill="none" stroke={PALETTE.outline} strokeWidth={2.2} strokeLinecap="round" />
      </g>

      {/* Arms holding tablet */}
      <path d="M88 164C82 184 94 198 108 200" fill="none" stroke={PALETTE.outline} strokeWidth={10} strokeLinecap="round" />
      <path d="M152 164C158 184 146 198 132 200" fill="none" stroke={PALETTE.outline} strokeWidth={10} strokeLinecap="round" />
      <rect x="94" y="180" width="52" height="34" rx="4" fill={PALETTE.white} {...baseProps} />
      <rect x="98" y="184" width="44" height="26" rx="2" fill={PALETTE.outline} />
      {/* Design canvas line */}
      <circle cx="120" cy="197" r="6" fill="none" stroke={PALETTE.cyan} strokeWidth={1.8} />
    </svg>
  );
}

/**
 * Dev — Backend & Cloud Systems Student
 * Features: Studio headphones, cyan hoodie, focused posture, laptop code stream.
 */
export function StudentEngineerDev({
  size = 220,
  animated = false,
  className = '',
  ...props
}: SupportingStudentProps) {
  return (
    <svg
      viewBox="0 0 240 240"
      width={size}
      height={size}
      className={`overflow-visible select-none ${className}`}
      {...props}
    >
      <circle cx="120" cy="120" r="95" fill="#E4F7FD" opacity={0.4} />

      {/* Torso / Cyan Hoodie */}
      <path
        d="M86 160C82 142 104 136 120 136C136 136 158 142 154 160L162 210H78L86 160Z"
        fill={PALETTE.cyan}
        {...baseProps}
      />
      <path d="M110 136L120 150L130 136" fill={PALETTE.white} {...baseProps} />

      {/* Head */}
      <g className={animated ? 'animate-float' : undefined}>
        {/* Hair - Short spiky dark cut */}
        <path
          d="M120 56C100 56 90 70 90 94C90 98 94 92 98 90C104 84 112 86 120 84C128 86 136 84 142 90C146 92 150 98 150 94C150 70 140 56 120 56Z"
          fill={PALETTE.outline}
          {...baseProps}
        />
        {/* Face */}
        <path
          d="M120 72C102 72 96 86 96 104C96 122 106 132 120 132C134 132 144 122 144 104C144 86 138 72 120 72Z"
          fill={PALETTE.skin}
          {...baseProps}
        />

        {/* Big Studio Headphones */}
        <path d="M88 102C88 74 152 74 152 102" fill="none" stroke={PALETTE.outline} strokeWidth={4} strokeLinecap="round" />
        <rect x="82" y="94" width="10" height="20" rx="4" fill={PALETTE.yellow} {...baseProps} />
        <rect x="148" y="94" width="10" height="20" rx="4" fill={PALETTE.yellow} {...baseProps} />

        {/* Eyes (Focused looking at screen) */}
        <ellipse cx="110" cy="104" rx="4.5" ry="5.5" fill={PALETTE.white} stroke={PALETTE.outline} strokeWidth={1.8} />
        <ellipse cx="130" cy="104" rx="4.5" ry="5.5" fill={PALETTE.white} stroke={PALETTE.outline} strokeWidth={1.8} />
        <circle cx="110" cy="105" r="2.6" fill={PALETTE.outline} />
        <circle cx="130" cy="105" r="2.6" fill={PALETTE.outline} />

        {/* Eyebrows */}
        <path d="M106 96C110 95 114 96 116 97" fill="none" stroke={PALETTE.outline} strokeWidth={2} strokeLinecap="round" />
        <path d="M124 97C126 96 130 95 134 96" fill="none" stroke={PALETTE.outline} strokeWidth={2} strokeLinecap="round" />

        {/* Confident smirk */}
        <path d="M116 118C120 120 125 119 127 117" fill="none" stroke={PALETTE.outline} strokeWidth={2.2} strokeLinecap="round" />
      </g>

      {/* Laptop & typing arms */}
      <path d="M88 162C80 182 92 196 110 196" fill="none" stroke={PALETTE.outline} strokeWidth={9} strokeLinecap="round" />
      <path d="M152 162C160 182 148 196 130 196" fill="none" stroke={PALETTE.outline} strokeWidth={9} strokeLinecap="round" />
      <rect x="100" y="184" width="40" height="24" rx="2" fill="#101D3A" {...baseProps} />
      <line x1="106" y1="192" x2="124" y2="192" stroke={PALETTE.mint} strokeWidth={1.8} strokeLinecap="round" />
      <line x1="106" y1="198" x2="134" y2="198" stroke={PALETTE.cyan} strokeWidth={1.8} strokeLinecap="round" />
    </svg>
  );
}

/**
 * Sara — Hackathon Winner & Competitive Coder
 * Features: High ponytail with yellow tie, golden medal, raised celebrating arms.
 */
export function StudentAchieverSara({
  size = 220,
  animated = false,
  className = '',
  ...props
}: SupportingStudentProps) {
  return (
    <svg
      viewBox="0 0 240 240"
      width={size}
      height={size}
      className={`overflow-visible select-none ${className}`}
      {...props}
    >
      <circle cx="120" cy="120" r="95" fill="#FFF9E6" opacity={0.5} />

      {/* Celebrating Arms Raised High */}
      <g className={animated ? 'animate-float' : undefined}>
        <path d="M90 154C74 130 64 102 74 90" fill="none" stroke={PALETTE.outline} strokeWidth={10} strokeLinecap="round" />
        <circle cx="74" cy="90" r="6" fill={PALETTE.skin} stroke={PALETTE.outline} strokeWidth={2} />

        <path d="M150 154C166 130 176 102 166 90" fill="none" stroke={PALETTE.outline} strokeWidth={10} strokeLinecap="round" />
        <circle cx="166" cy="90" r="6" fill={PALETTE.skin} stroke={PALETTE.outline} strokeWidth={2} />
      </g>

      {/* Torso / College Varsity Tee */}
      <path
        d="M86 160C82 142 104 136 120 136C136 136 158 142 154 160L162 210H78L86 160Z"
        fill={PALETTE.blue}
        {...baseProps}
      />
      <circle cx="120" cy="164" r="8" fill={PALETTE.yellow} stroke={PALETTE.outline} strokeWidth={1.8} />

      {/* Winner Gold Medal Ribbon */}
      <path d="M112 136L120 160L128 136" fill="none" stroke={PALETTE.cyan} strokeWidth={2.4} />
      <polygon
        points="120,158 122,162 126,163 123,166 124,170 120,168 116,170 117,166 114,163 118,162"
        fill={PALETTE.yellow}
        stroke={PALETTE.outline}
        strokeWidth={1}
      />

      {/* Head */}
      <g className={animated ? 'animate-wiggle' : undefined} style={{ transformOrigin: '120px 136px' }}>
        {/* High Ponytail */}
        <path
          d="M136 68C154 60 170 70 176 86C178 92 172 96 166 92C158 84 148 80 136 80"
          fill="#4A1D96"
          {...baseProps}
        />
        <circle cx="136" cy="74" r="4" fill={PALETTE.yellow} stroke={PALETTE.outline} strokeWidth={1.8} />

        {/* Hair Front */}
        <path
          d="M120 58C98 58 90 74 90 98C90 102 96 98 104 96C112 94 120 96 128 94C136 92 144 94 148 98C148 74 142 58 120 58Z"
          fill="#4A1D96"
          {...baseProps}
        />
        {/* Face */}
        <path
          d="M120 74C102 74 96 88 96 104C96 122 106 132 120 132C134 132 144 122 144 104C144 88 138 74 120 74Z"
          fill={PALETTE.skin}
          {...baseProps}
        />

        {/* Happy Smiling Eyes */}
        <path d="M104 104C104 98 112 98 112 104" fill="none" stroke={PALETTE.outline} strokeWidth={2.4} strokeLinecap="round" />
        <path d="M128 104C128 98 136 98 136 104" fill="none" stroke={PALETTE.outline} strokeWidth={2.4} strokeLinecap="round" />

        {/* Blush */}
        <ellipse cx="102" cy="112" rx="4" ry="2" fill={PALETTE.yellow} opacity={0.7} />
        <ellipse cx="138" cy="112" rx="4" ry="2" fill={PALETTE.yellow} opacity={0.7} />

        {/* Wide Happy Grin */}
        <path
          d="M112 116C112 126 128 126 128 116Z"
          fill={PALETTE.yellow}
          stroke={PALETTE.outline}
          strokeWidth={2}
        />
      </g>
    </svg>
  );
}

// Aliases for intuitive discovery
export const MayaStudent = StudentBuilderMaya;
export const DevStudent = StudentEngineerDev;
export const SaraStudent = StudentAchieverSara;
