import React from 'react';

export type AxelStudentExpression =
  | 'happy'
  | 'thinking'
  | 'excited'
  | 'teaching'
  | 'working'
  | 'celebrating';

export interface AxelStudentProps extends React.SVGProps<SVGSVGElement> {
  expression?: AxelStudentExpression;
  animated?: boolean;
  size?: number | string;
  showDesk?: boolean;
  showCrown?: boolean;
  showBackpack?: boolean;
  className?: string;
}

const PALETTE = {
  outline: '#101D3A',
  hair: '#101D3A',
  skin: '#FFFDF6',
  skinShadow: '#F4EEDA',
  hoodie: '#0866E8',
  hoodieShadow: '#064EB5',
  hoodieStrings: '#FFCA3A',
  yellow: '#FFCA3A',
  cyan: '#24B9E8',
  white: '#FFFFFF',
  blush: '#FFCA3A',
  laptop: '#EAEAFF',
  keyboard: '#101D3A',
  bookSpine: '#FFCA3A',
};

const baseProps = {
  stroke: PALETTE.outline,
  strokeWidth: 2.4,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

export function AxelStudent({
  expression = 'happy',
  animated = false,
  size = 280,
  showDesk = true,
  showCrown = false,
  showBackpack = true,
  className = '',
  ...props
}: AxelStudentProps) {
  return (
    <svg
      viewBox="0 0 360 360"
      width={size}
      height={size}
      className={`overflow-visible select-none ${className}`}
      {...props}
    >
      <defs>
        <radialGradient id="axelAtmosphere" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#EAEAFF" stopOpacity="0.8" />
          <stop offset="70%" stopColor="#EAEAFF" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* 1. Ambient Background Halo */}
      <circle cx="180" cy="180" r="140" fill="url(#axelAtmosphere)" />

      {/* 2. Floating Crown (Optional) */}
      {(showCrown || expression === 'celebrating') && (
        <g className={animated ? 'animate-float' : undefined}>
          <path
            d="M152 72L162 50L180 64L198 50L208 72H152Z"
            fill={PALETTE.yellow}
            {...baseProps}
          />
          <circle cx="162" cy="48" r="2.5" fill={PALETTE.yellow} stroke={PALETTE.outline} strokeWidth={1.5} />
          <circle cx="180" cy="44" r="3" fill={PALETTE.yellow} stroke={PALETTE.outline} strokeWidth={1.5} />
          <circle cx="198" cy="48" r="2.5" fill={PALETTE.yellow} stroke={PALETTE.outline} strokeWidth={1.5} />
          <line x1="154" y1="76" x2="206" y2="76" stroke={PALETTE.outline} strokeWidth={2.4} strokeLinecap="round" />
        </g>
      )}

      {/* 3. Backpack (Back layer) */}
      {showBackpack && (
        <g id="axel-backpack-body">
          <rect
            x="116"
            y="170"
            width="128"
            height="110"
            rx="24"
            fill="#08152F"
            stroke={PALETTE.outline}
            strokeWidth={2.6}
          />
          {/* Top handle loop */}
          <path
            d="M162 170C162 152 198 152 198 170"
            fill="none"
            stroke={PALETTE.outline}
            strokeWidth={3}
            strokeLinecap="round"
          />
        </g>
      )}

      {/* 4. Torso & Clothing */}
      <g id="axel-torso">
        {/* Blue Hoodie body */}
        <path
          d="M136 210C132 186 160 178 180 178C200 178 228 186 224 210L234 300H126L136 210Z"
          fill={PALETTE.hoodie}
          {...baseProps}
        />
        {/* Backpack Straps */}
        {showBackpack && (
          <>
            <path
              d="M148 186C144 210 142 248 140 274"
              fill="none"
              stroke={PALETTE.outline}
              strokeWidth={3.5}
            />
            <path
              d="M212 186C216 210 218 248 220 274"
              fill="none"
              stroke={PALETTE.outline}
              strokeWidth={3.5}
            />
          </>
        )}
        {/* Hoodie V-Collar */}
        <path
          d="M164 178L180 200L196 178"
          fill={PALETTE.white}
          {...baseProps}
        />
        {/* Hoodie drawstring ties */}
        <path d="M174 200V222" stroke={PALETTE.hoodieStrings} strokeWidth={2.5} strokeLinecap="round" />
        <circle cx="174" cy="223" r="2" fill={PALETTE.yellow} stroke={PALETTE.outline} strokeWidth={1.5} />
        <path d="M186 200V226" stroke={PALETTE.hoodieStrings} strokeWidth={2.5} strokeLinecap="round" />
        <circle cx="186" cy="227" r="2" fill={PALETTE.yellow} stroke={PALETTE.outline} strokeWidth={1.5} />
      </g>

      {/* 5. Head Group */}
      <g
        id="axel-head-group"
        className={animated ? 'animate-float' : undefined}
        style={{ transformOrigin: '180px 178px' }}
      >
        {/* Ears */}
        <circle cx="140" cy="142" r="8" fill={PALETTE.skin} {...baseProps} />
        <circle cx="220" cy="142" r="8" fill={PALETTE.skin} {...baseProps} />

        {/* Neck */}
        <rect x="170" y="160" width="20" height="20" fill={PALETTE.skin} {...baseProps} />

        {/* Face Base */}
        <path
          d="M180 96C152 96 142 116 142 144C142 168 158 178 180 178C202 178 218 168 218 144C218 116 208 96 180 96Z"
          fill={PALETTE.skin}
          {...baseProps}
        />

        {/* Cute Cheek Blush */}
        <ellipse cx="154" cy="150" rx="5" ry="3" fill={PALETTE.blush} opacity={0.65} />
        <ellipse cx="206" cy="150" rx="5" ry="3" fill={PALETTE.blush} opacity={0.65} />

        {/* Eyes according to Expression */}
        {renderEyes(expression, animated)}

        {/* Eyebrows according to Expression */}
        {renderEyebrows(expression)}

        {/* Nose */}
        <path d="M180 142V147L182 148" fill="none" stroke={PALETTE.outline} strokeWidth={2} strokeLinecap="round" />

        {/* Mouth according to Expression */}
        {renderMouth(expression)}

        {/* Hair — Distinctive Axel cut (navy, organic volume, side bangs fringe) */}
        <path
          d="M180 84C154 84 136 102 136 128C136 135 138 144 140 148C140 148 144 122 154 114C164 106 172 110 180 106C190 102 198 108 208 114C216 119 220 148 220 148C222 144 224 135 224 128C224 102 206 84 180 84Z"
          fill={PALETTE.hair}
          {...baseProps}
        />
        {/* Top Hair Strands Texture */}
        <path d="M168 88C172 82 180 82 184 86" fill="none" stroke={PALETTE.outline} strokeWidth={2.4} strokeLinecap="round" />
        <path d="M186 86C190 80 198 82 202 88" fill="none" stroke={PALETTE.outline} strokeWidth={2.4} strokeLinecap="round" />
      </g>

      {/* 6. Arms and Hands depending on Pose / Expression */}
      {renderArms(expression, animated)}

      {/* 7. Desk & Accessories (Laptop, Books, Mug) */}
      {showDesk && (
        <g id="axel-desk-layer">
          {/* Desk Surface Baseline */}
          <line x1="40" y1="288" x2="320" y2="288" stroke={PALETTE.outline} strokeWidth={3.5} strokeLinecap="round" />

          {/* Laptop Base & Screen */}
          <g id="axel-laptop" transform="translate(142, 230)">
            {/* Screen */}
            <path
              d="M8 8H68C72 8 74 11 74 15V48H2V15C2 11 4 8 8 8Z"
              fill={PALETTE.laptop}
              {...baseProps}
            />
            {/* Display screen */}
            <rect x="6" y="12" width="64" height="32" rx="3" fill="#101D3A" />
            {/* Code Lines on Screen */}
            <line x1="12" y1="20" x2="36" y2="20" stroke={PALETTE.cyan} strokeWidth={2} strokeLinecap="round" />
            <line x1="12" y1="26" x2="48" y2="26" stroke={PALETTE.yellow} strokeWidth={2} strokeLinecap="round" />
            <line x1="12" y1="32" x2="28" y2="32" stroke={PALETTE.white} strokeWidth={2} strokeLinecap="round" />
            {/* Sparkle on laptop back */}
            <circle cx="38" cy="28" r="2" fill={PALETTE.yellow} />
            {/* Keyboard base */}
            <path
              d="M0 48L76 48L84 58H-8L0 48Z"
              fill={PALETTE.white}
              {...baseProps}
            />
          </g>

          {/* Book Stack on left */}
          <g id="axel-books" transform="translate(68, 252)">
            <rect x="0" y="24" width="56" height="12" rx="3" fill="#0866E8" {...baseProps} />
            <rect x="4" y="12" width="48" height="12" rx="3" fill={PALETTE.yellow} {...baseProps} />
            <rect x="10" y="0" width="40" height="12" rx="3" fill="#EAEAFF" {...baseProps} />
          </g>

          {/* Coffee Mug on right */}
          <g id="axel-mug" transform="translate(254, 258)">
            <rect x="0" y="8" width="24" height="22" rx="4" fill={PALETTE.white} {...baseProps} />
            {/* Mug handle */}
            <path d="M24 12C29 12 29 24 24 24" fill="none" stroke={PALETTE.outline} strokeWidth={2.4} />
            {/* ASCI logo star on mug */}
            <polygon
              points="12,14 13.5,17 17,17.5 14.5,19.5 15,23 12,21.5 9,23 9.5,19.5 7,17.5 10.5,17"
              fill={PALETTE.yellow}
              stroke={PALETTE.outline}
              strokeWidth={1}
            />
            {/* Gentle steam */}
            {animated && (
              <path
                d="M8 4C6 1 10 -2 8 -5"
                fill="none"
                stroke={PALETTE.outline}
                strokeWidth={1.8}
                strokeLinecap="round"
                className="animate-float"
              />
            )}
          </g>
        </g>
      )}

      {/* 8. Expressive Overlays (Thinking Question Mark / Celebrating Confetti) */}
      {expression === 'thinking' && (
        <g className={animated ? 'animate-float' : undefined}>
          <text
            x="236"
            y="114"
            fill={PALETTE.yellow}
            stroke={PALETTE.outline}
            strokeWidth="2.5"
            fontSize="48"
            fontFamily="var(--font-display), cursive"
            fontWeight="bold"
          >
            ?
          </text>
        </g>
      )}

      {expression === 'celebrating' && (
        <g id="axel-confetti">
          <circle cx="84" cy="94" r="3" fill={PALETTE.cyan} />
          <circle cx="106" cy="116" r="2.5" fill={PALETTE.yellow} />
          <rect x="254" y="90" width="6" height="6" fill={PALETTE.yellow} transform="rotate(25 254 90)" />
          <circle cx="274" cy="118" r="3" fill="#10B981" />
        </g>
      )}
    </svg>
  );
}

/* ────────────────────────── Sub-Render Helpers ────────────────────────── */

function renderEyes(expression: AxelStudentExpression, animated: boolean) {
  switch (expression) {
    case 'happy':
    case 'celebrating':
      return (
        <g id="eyes-happy" stroke={PALETTE.outline} strokeWidth={2.8} strokeLinecap="round" fill="none">
          <path d="M156 138C156 132 166 132 166 138" />
          <path d="M194 138C194 132 204 132 204 138" />
        </g>
      );

    case 'thinking':
      return (
        <g id="eyes-thinking">
          <ellipse cx="161" cy="136" rx="6" ry="7" fill={PALETTE.white} stroke={PALETTE.outline} strokeWidth={2} />
          <ellipse cx="199" cy="136" rx="6" ry="7" fill={PALETTE.white} stroke={PALETTE.outline} strokeWidth={2} />
          {/* Looking up-right */}
          <circle cx="163" cy="134" r="3.2" fill={PALETTE.outline} />
          <circle cx="201" cy="134" r="3.2" fill={PALETTE.outline} />
        </g>
      );

    case 'working':
    case 'teaching':
      return (
        <g id="eyes-working">
          <ellipse cx="161" cy="136" rx="6" ry="7" fill={PALETTE.white} stroke={PALETTE.outline} strokeWidth={2} />
          <ellipse cx="199" cy="136" rx="6" ry="7" fill={PALETTE.white} stroke={PALETTE.outline} strokeWidth={2} />
          <circle cx="161" cy="137" r="3.4" fill={PALETTE.outline} />
          <circle cx="199" cy="137" r="3.4" fill={PALETTE.outline} />
          <circle cx="160" cy="135" r="1.2" fill={PALETTE.white} />
          <circle cx="198" cy="135" r="1.2" fill={PALETTE.white} />
        </g>
      );

    case 'excited':
      return (
        <g id="eyes-excited">
          <circle cx="161" cy="136" r="7" fill={PALETTE.white} stroke={PALETTE.outline} strokeWidth={2.4} />
          <circle cx="199" cy="136" r="7" fill={PALETTE.white} stroke={PALETTE.outline} strokeWidth={2.4} />
          <circle cx="161" cy="136" r="4.2" fill={PALETTE.outline} />
          <circle cx="199" cy="136" r="4.2" fill={PALETTE.outline} />
          <circle cx="159" cy="134" r="1.5" fill={PALETTE.white} />
          <circle cx="197" cy="134" r="1.5" fill={PALETTE.white} />
        </g>
      );
  }
}

function renderEyebrows(expression: AxelStudentExpression) {
  switch (expression) {
    case 'happy':
    case 'working':
      return (
        <g stroke={PALETTE.outline} strokeWidth={2.4} strokeLinecap="round" fill="none">
          <path d="M154 126C158 124 164 124 168 126" />
          <path d="M192 126C196 124 202 124 206 126" />
        </g>
      );

    case 'thinking':
      return (
        <g stroke={PALETTE.outline} strokeWidth={2.4} strokeLinecap="round" fill="none">
          <path d="M154 128C158 127 164 125 168 123" />
          <path d="M192 122C196 120 202 122 206 125" />
        </g>
      );

    case 'excited':
    case 'celebrating':
      return (
        <g stroke={PALETTE.outline} strokeWidth={2.6} strokeLinecap="round" fill="none">
          <path d="M154 123C158 120 164 120 168 122" />
          <path d="M192 122C196 120 202 120 206 123" />
        </g>
      );

    case 'teaching':
      return (
        <g stroke={PALETTE.outline} strokeWidth={2.4} strokeLinecap="round" fill="none">
          <path d="M154 124C158 123 164 123 168 125" />
          <path d="M192 125C196 123 202 123 206 124" />
        </g>
      );
  }
}

function renderMouth(expression: AxelStudentExpression) {
  switch (expression) {
    case 'happy':
      return <path d="M172 158C176 163 184 163 188 158" fill="none" stroke={PALETTE.outline} strokeWidth={2.4} strokeLinecap="round" />;

    case 'excited':
    case 'celebrating':
      return (
        <path
          d="M170 156C170 168 190 168 190 156Z"
          fill={PALETTE.yellow}
          stroke={PALETTE.outline}
          strokeWidth={2.4}
          strokeLinejoin="round"
        />
      );

    case 'thinking':
      return <path d="M174 160C178 159 184 161 186 160" fill="none" stroke={PALETTE.outline} strokeWidth={2.4} strokeLinecap="round" />;

    case 'working':
    case 'teaching':
      return <path d="M174 158C178 161 182 161 186 158" fill="none" stroke={PALETTE.outline} strokeWidth={2.4} strokeLinecap="round" />;
  }
}

function renderArms(expression: AxelStudentExpression, animated: boolean) {
  switch (expression) {
    case 'celebrating':
      return (
        <g id="arms-celebrating" className={animated ? 'animate-float' : undefined}>
          {/* Left Arm raised high */}
          <path d="M140 216C120 186 100 144 112 128" fill="none" stroke={PALETTE.outline} strokeWidth={14} strokeLinecap="round" />
          <path d="M140 216C120 186 100 144 112 128" fill="none" stroke={PALETTE.hoodie} strokeWidth={10} strokeLinecap="round" />
          <circle cx="112" cy="128" r="8" fill={PALETTE.skin} stroke={PALETTE.outline} strokeWidth={2.4} />

          {/* Right Arm raised high */}
          <path d="M220 216C240 186 260 144 248 128" fill="none" stroke={PALETTE.outline} strokeWidth={14} strokeLinecap="round" />
          <path d="M220 216C240 186 260 144 248 128" fill="none" stroke={PALETTE.hoodie} strokeWidth={10} strokeLinecap="round" />
          <circle cx="248" cy="128" r="8" fill={PALETTE.skin} stroke={PALETTE.outline} strokeWidth={2.4} />
        </g>
      );

    case 'teaching':
      return (
        <g id="arms-teaching">
          {/* Left Arm resting on desk */}
          <path d="M140 216C126 238 136 268 152 272" fill="none" stroke={PALETTE.outline} strokeWidth={14} strokeLinecap="round" />
          <path d="M140 216C126 238 136 268 152 272" fill="none" stroke={PALETTE.hoodie} strokeWidth={10} strokeLinecap="round" />
          <circle cx="152" cy="272" r="7" fill={PALETTE.skin} stroke={PALETTE.outline} strokeWidth={2.4} />

          {/* Right Arm pointing up/forward with explanation gesture */}
          <path d="M220 216C242 208 262 188 266 172" fill="none" stroke={PALETTE.outline} strokeWidth={14} strokeLinecap="round" />
          <path d="M220 216C242 208 262 188 266 172" fill="none" stroke={PALETTE.hoodie} strokeWidth={10} strokeLinecap="round" />
          <circle cx="266" cy="172" r="8" fill={PALETTE.skin} stroke={PALETTE.outline} strokeWidth={2.4} />
          {/* Pointing index finger */}
          <line x1="266" y1="172" x2="276" y2="164" stroke={PALETTE.outline} strokeWidth={3} strokeLinecap="round" />
        </g>
      );

    case 'working':
    case 'happy':
    case 'thinking':
    case 'excited':
    default:
      return (
        <g id="arms-working">
          {/* Left Arm typing on keyboard */}
          <path d="M140 216C132 242 144 266 168 268" fill="none" stroke={PALETTE.outline} strokeWidth={14} strokeLinecap="round" />
          <path d="M140 216C132 242 144 266 168 268" fill="none" stroke={PALETTE.hoodie} strokeWidth={10} strokeLinecap="round" />
          <circle cx="168" cy="268" r="7" fill={PALETTE.skin} stroke={PALETTE.outline} strokeWidth={2.4} />

          {/* Right Arm typing on keyboard */}
          <path d="M220 216C228 242 216 266 192 268" fill="none" stroke={PALETTE.outline} strokeWidth={14} strokeLinecap="round" />
          <path d="M220 216C228 242 216 266 192 268" fill="none" stroke={PALETTE.hoodie} strokeWidth={10} strokeLinecap="round" />
          <circle cx="192" cy="268" r="7" fill={PALETTE.skin} stroke={PALETTE.outline} strokeWidth={2.4} />
        </g>
      );
  }
}

export default AxelStudent;
