import React from 'react';

export type AxelRobotExpression =
  | 'happy'
  | 'thinking'
  | 'excited'
  | 'teaching'
  | 'working'
  | 'celebrating';

export interface AxelRobotProps extends React.SVGProps<SVGSVGElement> {
  expression?: AxelRobotExpression;
  animated?: boolean;
  size?: number | string;
  speechBubble?: string;
  showBackdrop?: boolean;
  className?: string;
}

const PALETTE = {
  outline: '#101D3A',
  body: '#FFFFFF',
  bodyShadow: '#EAEAFF',
  visor: '#101D3A',
  cyanEye: '#24B9E8',
  yellow: '#FFCA3A',
  blue: '#0866E8',
  white: '#FFFFFF',
  earDials: '#24B9E8',
};

const baseProps = {
  stroke: PALETTE.outline,
  strokeWidth: 2.4,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

export function AxelRobot({
  expression = 'happy',
  animated = false,
  size = 240,
  speechBubble,
  showBackdrop = true,
  className = '',
  ...props
}: AxelRobotProps) {
  return (
    <svg
      viewBox="0 0 320 320"
      width={size}
      height={size}
      className={`overflow-visible select-none ${className}`}
      {...props}
    >
      {/* 1. Atmospheric Gradient Backdrop */}
      {showBackdrop && (
        <circle cx="160" cy="160" r="130" fill="#EAEAFF" opacity={0.45} />
      )}

      {/* Floating Wrapper */}
      <g
        id="axel-robot-floater"
        className={animated ? 'animate-float' : undefined}
        style={{ transformOrigin: '160px 160px' }}
      >
        {/* 2. Antenna with glowing orb */}
        <g id="robot-antenna">
          <line x1="160" y1="84" x2="160" y2="44" stroke={PALETTE.outline} strokeWidth={3} strokeLinecap="round" />
          <circle cx="160" cy="40" r="8" fill={PALETTE.yellow} stroke={PALETTE.outline} strokeWidth={2.4} />
          {/* Signal Sparks */}
          <path d="M142 32C140 36 140 44 142 48" fill="none" stroke={PALETTE.yellow} strokeWidth={2} strokeLinecap="round" />
          <path d="M178 32C180 36 180 44 178 48" fill="none" stroke={PALETTE.yellow} strokeWidth={2} strokeLinecap="round" />
        </g>

        {/* 3. Ear dials / sensors */}
        <rect x="94" y="104" width="10" height="24" rx="4" fill={PALETTE.earDials} {...baseProps} />
        <rect x="216" y="104" width="10" height="24" rx="4" fill={PALETTE.earDials} {...baseProps} />

        {/* 4. Head Chassis */}
        <rect
          x="100"
          y="80"
          width="120"
          height="80"
          rx="24"
          fill={PALETTE.body}
          {...baseProps}
        />

        {/* 5. Faceplate Screen Visor */}
        <rect
          x="112"
          y="92"
          width="96"
          height="56"
          rx="16"
          fill={PALETTE.visor}
        />

        {/* 6. Visor Eyes according to Expression */}
        {renderRobotEyes(expression, animated)}

        {/* Blush lights */}
        <ellipse cx="124" cy="134" rx="4" ry="2.5" fill={PALETTE.yellow} opacity={0.8} />
        <ellipse cx="196" cy="134" rx="4" ry="2.5" fill={PALETTE.yellow} opacity={0.8} />

        {/* 7. Neck joint */}
        <rect x="148" y="160" width="24" height="12" rx="4" fill="#08152F" {...baseProps} />

        {/* 8. Body Chassis */}
        <rect
          x="110"
          y="172"
          width="100"
          height="80"
          rx="22"
          fill={PALETTE.body}
          {...baseProps}
        />

        {/* Chest Display Meter */}
        <rect x="126" y="186" width="68" height="34" rx="10" fill={PALETTE.blue} />
        {/* Meter screen data */}
        <circle cx="144" cy="203" r="6" fill={PALETTE.yellow} />
        <circle cx="162" cy="203" r="6" fill={PALETTE.cyanEye} />
        <circle cx="178" cy="203" r="3" fill={PALETTE.white} />
        <line x1="134" y1="214" x2="186" y2="214" stroke={PALETTE.white} strokeWidth={2} strokeLinecap="round" opacity={0.7} />

        {/* 9. Arms & Hands depending on expression */}
        {renderRobotArms(expression, animated)}

        {/* 10. Floating Landing Thrusters / Legs */}
        <g id="robot-thrusters">
          <rect x="132" y="252" width="18" height="20" rx="6" fill={PALETTE.body} {...baseProps} />
          <rect x="170" y="252" width="18" height="20" rx="6" fill={PALETTE.body} {...baseProps} />
          {/* Subtle cyan hover glows */}
          <ellipse cx="141" cy="274" rx="7" ry="2.5" fill={PALETTE.cyanEye} opacity={0.7} />
          <ellipse cx="179" cy="274" rx="7" ry="2.5" fill={PALETTE.cyanEye} opacity={0.7} />
        </g>
      </g>

      {/* 11. Speech Bubble (Optional) */}
      {speechBubble && (
        <g id="robot-speech-bubble" transform="translate(196, 40)">
          <rect
            x="0"
            y="0"
            width="114"
            height="44"
            rx="12"
            fill={PALETTE.white}
            stroke={PALETTE.outline}
            strokeWidth={2.2}
          />
          {/* Speech bubble pointer tail */}
          <polygon
            points="-8,24 0,18 0,30"
            fill={PALETTE.white}
            stroke={PALETTE.outline}
            strokeWidth={2.2}
          />
          {/* Hide seam */}
          <line x1="0" y1="19" x2="0" y2="29" stroke={PALETTE.white} strokeWidth={3} />
          <text
            x="57"
            y="26"
            textAnchor="middle"
            fill={PALETTE.outline}
            fontFamily="var(--font-sans), sans-serif"
            fontWeight="bold"
            fontSize="11.5"
          >
            {speechBubble}
          </text>
        </g>
      )}
    </svg>
  );
}

/* ────────────────────────── Render Helpers ────────────────────────── */

function renderRobotEyes(expression: AxelRobotExpression, animated: boolean) {
  switch (expression) {
    case 'happy':
      return (
        <g id="robot-eyes-happy" stroke={PALETTE.cyanEye} strokeWidth={3.5} strokeLinecap="round" fill="none">
          <path d="M132 120C132 112 144 112 144 120" />
          <path d="M176 120C176 112 188 112 188 120" />
        </g>
      );

    case 'thinking':
      return (
        <g id="robot-eyes-thinking">
          <ellipse cx="138" cy="116" rx="8" ry="9" fill={PALETTE.cyanEye} />
          <ellipse cx="182" cy="116" rx="8" ry="9" fill={PALETTE.cyanEye} />
          <circle cx="142" cy="112" r="3" fill={PALETTE.white} />
          <circle cx="186" cy="112" r="3" fill={PALETTE.white} />
        </g>
      );

    case 'excited':
    case 'celebrating':
      return (
        <g id="robot-eyes-excited">
          <circle cx="138" cy="118" r="9" fill={PALETTE.cyanEye} />
          <circle cx="182" cy="118" r="9" fill={PALETTE.cyanEye} />
          <circle cx="136" cy="115" r="3.2" fill={PALETTE.white} />
          <circle cx="180" cy="115" r="3.2" fill={PALETTE.white} />
          {/* Star twinkle highlight */}
          <polygon
            points="144,118 145,121 148,122 145,123 144,126 143,123 140,122 143,121"
            fill={PALETTE.white}
          />
        </g>
      );

    case 'working':
    case 'teaching':
    default:
      return (
        <g id="robot-eyes-default">
          <ellipse cx="138" cy="118" rx="8" ry="9" fill={PALETTE.cyanEye} />
          <ellipse cx="182" cy="118" rx="8" ry="9" fill={PALETTE.cyanEye} />
          <circle cx="135" cy="114" r="2.8" fill={PALETTE.white} />
          <circle cx="179" cy="114" r="2.8" fill={PALETTE.white} />
        </g>
      );
  }
}

function renderRobotArms(expression: AxelRobotExpression, _animated: boolean) {
  switch (expression) {
    case 'celebrating':
      return (
        <g id="robot-arms-celebrating">
          {/* Left Arm High */}
          <path d="M110 186C90 162 76 132 86 116" fill="none" stroke={PALETTE.outline} strokeWidth={12} strokeLinecap="round" />
          <path d="M110 186C90 162 76 132 86 116" fill="none" stroke={PALETTE.body} strokeWidth={8} strokeLinecap="round" />
          <circle cx="86" cy="116" r="7" fill={PALETTE.yellow} stroke={PALETTE.outline} strokeWidth={2.4} />

          {/* Right Arm High */}
          <path d="M210 186C230 162 244 132 234 116" fill="none" stroke={PALETTE.outline} strokeWidth={12} strokeLinecap="round" />
          <path d="M210 186C230 162 244 132 234 116" fill="none" stroke={PALETTE.body} strokeWidth={8} strokeLinecap="round" />
          <circle cx="234" cy="116" r="7" fill={PALETTE.yellow} stroke={PALETTE.outline} strokeWidth={2.4} />
        </g>
      );

    case 'thinking':
      return (
        <g id="robot-arms-thinking">
          {/* Left Arm on hip */}
          <path d="M110 186C88 196 92 226 112 230" fill="none" stroke={PALETTE.outline} strokeWidth={12} strokeLinecap="round" />
          <path d="M110 186C88 196 92 226 112 230" fill="none" stroke={PALETTE.body} strokeWidth={8} strokeLinecap="round" />
          <circle cx="112" cy="230" r="6" fill={PALETTE.yellow} stroke={PALETTE.outline} strokeWidth={2.4} />

          {/* Right Arm scratching chin */}
          <path d="M210 186C234 180 236 150 206 142" fill="none" stroke={PALETTE.outline} strokeWidth={12} strokeLinecap="round" />
          <path d="M210 186C234 180 236 150 206 142" fill="none" stroke={PALETTE.body} strokeWidth={8} strokeLinecap="round" />
          <circle cx="206" cy="142" r="6" fill={PALETTE.yellow} stroke={PALETTE.outline} strokeWidth={2.4} />
        </g>
      );

    case 'teaching':
      return (
        <g id="robot-arms-teaching">
          {/* Left Arm holding tablet */}
          <path d="M110 186C92 206 102 232 126 232" fill="none" stroke={PALETTE.outline} strokeWidth={12} strokeLinecap="round" />
          <path d="M110 186C92 206 102 232 126 232" fill="none" stroke={PALETTE.body} strokeWidth={8} strokeLinecap="round" />
          {/* Mini tablet */}
          <rect x="74" y="210" width="30" height="22" rx="3" fill="#101D3A" stroke={PALETTE.outline} strokeWidth={2} />
          <line x1="78" y1="216" x2="94" y2="216" stroke={PALETTE.cyanEye} strokeWidth={1.5} />
          <line x1="78" y1="222" x2="88" y2="222" stroke={PALETTE.yellow} strokeWidth={1.5} />

          {/* Right Arm pointing up with gesture */}
          <path d="M210 186C232 176 248 152 248 138" fill="none" stroke={PALETTE.outline} strokeWidth={12} strokeLinecap="round" />
          <path d="M210 186C232 176 248 152 248 138" fill="none" stroke={PALETTE.body} strokeWidth={8} strokeLinecap="round" />
          <circle cx="248" cy="138" r="6" fill={PALETTE.yellow} stroke={PALETTE.outline} strokeWidth={2.4} />
        </g>
      );

    case 'working':
    case 'happy':
    case 'excited':
    default:
      return (
        <g id="robot-arms-waving">
          {/* Left Arm resting */}
          <path d="M110 186C90 206 96 232 118 234" fill="none" stroke={PALETTE.outline} strokeWidth={12} strokeLinecap="round" />
          <path d="M110 186C90 206 96 232 118 234" fill="none" stroke={PALETTE.body} strokeWidth={8} strokeLinecap="round" />
          <circle cx="118" cy="234" r="6" fill={PALETTE.yellow} stroke={PALETTE.outline} strokeWidth={2.4} />

          {/* Right Arm friendly wave */}
          <path d="M210 186C234 182 244 162 238 144" fill="none" stroke={PALETTE.outline} strokeWidth={12} strokeLinecap="round" />
          <path d="M210 186C234 182 244 162 238 144" fill="none" stroke={PALETTE.body} strokeWidth={8} strokeLinecap="round" />
          <circle cx="238" cy="144" r="7" fill={PALETTE.yellow} stroke={PALETTE.outline} strokeWidth={2.4} />
        </g>
      );
  }
}

export default AxelRobot;
