import React from 'react';

export interface DoodleProps extends React.SVGProps<SVGSVGElement> {
  className?: string;
  size?: number | string;
  accentColor?: string;
}

const baseProps = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
};

/** Four-point star sparkle echoing the ASCI logo */
export function Sparkle({ className = '', size = 24, accentColor = '#FFCA3A', ...props }: DoodleProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} {...baseProps} {...props}>
      <path
        d="M12 2C13 7.5 15.5 10 21 11C15.5 12 13 14.5 12 20C11 14.5 8.5 12 3 11C8.5 10 11 7.5 12 2Z"
        fill={accentColor}
        fillOpacity={0.3}
      />
    </svg>
  );
}

/** Classic 5-point organic doodle star */
export function Star({ className = '', size = 24, accentColor = '#FFCA3A', ...props }: DoodleProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} {...baseProps} {...props}>
      <path
        d="M12 2.5L14.8 8.6L21.5 9.4L16.5 14L17.8 20.6L12 17.3L6.2 20.6L7.5 14L2.5 9.4L9.2 8.6L12 2.5Z"
        fill={accentColor}
        fillOpacity={0.3}
      />
    </svg>
  );
}

/** Trio cluster of small doodle stars */
export function MultiStarCluster({ className = '', size = 32, accentColor = '#FFCA3A', ...props }: DoodleProps) {
  return (
    <svg viewBox="0 0 36 36" width={size} height={size} className={className} {...baseProps} {...props}>
      {/* Center primary star */}
      <path
        d="M18 5L20 11L26 12L21 16L23 22L18 19L13 22L15 16L10 12L16 11Z"
        fill={accentColor}
        fillOpacity={0.4}
      />
      {/* Mini top-left twinkle */}
      <path d="M7 6L8 9L11 9.5L8.5 11.5L9.5 14.5L7 13L4.5 14.5L5.5 11.5L3 9.5L6 9Z" fill={accentColor} fillOpacity={0.5} />
      {/* Mini bottom-right twinkle */}
      <path d="M29 20L29.8 22.5L32 23L30 24.5L30.8 27L29 25.8L27.2 27L28 24.5L26 23L28.2 22.5Z" fill="#24B9E8" fillOpacity={0.5} />
    </svg>
  );
}

/** Hand-drawn fluffy cloud doodle */
export function CloudDoodle({ className = '', size = 32, accentColor = '#EAEAFF', ...props }: DoodleProps) {
  return (
    <svg viewBox="0 0 40 28" width={size} height={size} className={className} {...baseProps} {...props}>
      <path
        d="M10 24H30C34.5 24 37 20.5 36 16.5C35 12.5 31.5 12 30 12C29.5 8 26 4 21 4C16 4 13 7.5 12.5 10.5C11 10.5 8 11.5 7 14C5.5 17 6.5 21 10 24Z"
        fill={accentColor}
        fillOpacity={0.5}
      />
      <path d="M12 19C14 18 16 18.5 17 20" stroke="currentColor" strokeWidth={1.5} opacity={0.6} />
    </svg>
  );
}

/** Hand-drawn scribble circle for highlighting words or icons */
export function ScribbleCircle({ className = '', size = 32, ...props }: DoodleProps) {
  return (
    <svg viewBox="0 0 40 40" width={size} height={size} className={className} {...baseProps} {...props}>
      <path d="M20 4C10.5 4.5 4.5 11.5 5 21C5.5 30.5 12 36 21 35.5C30.5 35 36.5 28.5 36 19C35.5 9.5 28.5 3.5 19 4C11 4.5 6 10 5.5 18" />
    </svg>
  );
}

/** Curvy arrow pointing right */
export function CurvyArrow({ className = '', size = 32, ...props }: DoodleProps) {
  return (
    <svg viewBox="0 0 40 24" width={size} height={size} className={className} {...baseProps} {...props}>
      <path d="M4 16C12 6 24 6 36 12M30 6L36 12L31 18" />
    </svg>
  );
}

/** Playful loop-the-loop arrow pointing down/right */
export function LoopyArrow({ className = '', size = 40, ...props }: DoodleProps) {
  return (
    <svg viewBox="0 0 48 40" width={size} height={size} className={className} {...baseProps} {...props}>
      <path d="M6 10C16 4 28 8 28 18C28 26 18 26 18 18C18 8 36 16 42 28M34 26L42 28L42 20" />
    </svg>
  );
}

/** Straight directional sketch arrow */
export function StraightArrow({ className = '', size = 24, ...props }: DoodleProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} {...baseProps} {...props}>
      <path d="M3 12H21M15 6L21 12L15 18" />
    </svg>
  );
}

/** Organic wavy underline squiggle */
export function UnderlineSquiggle({ className = '', size = 64, accentColor = '#FFCA3A', ...props }: DoodleProps) {
  return (
    <svg viewBox="0 0 80 12" width={size} height={12} className={className} {...baseProps} {...props} preserveAspectRatio="none">
      <path d="M2 7C14 2 26 10 38 4C50 -1 62 9 78 5" stroke={accentColor} strokeWidth={3} />
      <path d="M4 9C16 4 28 11 40 6C52 1 64 10 76 7" stroke="currentColor" strokeWidth={1.5} strokeOpacity={0.7} />
    </svg>
  );
}

/** Rocket doodle representing rapid career growth */
export function RocketDoodle({ className = '', size = 28, accentColor = '#24B9E8', ...props }: DoodleProps) {
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} className={className} {...baseProps} {...props}>
      <path d="M16 3C19 6 24 11 24 18C24 22 21 24 16 25C11 24 8 22 8 18C8 11 13 6 16 3Z" fill={accentColor} fillOpacity={0.25} />
      <path d="M8 20L3 23L6 17" />
      <path d="M24 20L29 23L26 17" />
      <circle cx="16" cy="13" r="2.5" fill="currentColor" />
      <path d="M13 25L11 29M16 25V30M19 25L21 29" stroke="#FFCA3A" strokeWidth={2} />
    </svg>
  );
}

/** Trophy doodle representing competition wins */
export function TrophyDoodle({ className = '', size = 28, accentColor = '#FFCA3A', ...props }: DoodleProps) {
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} className={className} {...baseProps} {...props}>
      <path d="M9 5H23V13C23 17 20 20 16 20C12 20 9 17 9 13V5Z" fill={accentColor} fillOpacity={0.3} />
      <path d="M9 7H4C4 11 6 14 9 14M23 7H28C28 11 26 14 23 14" />
      <path d="M16 20V25M11 28H21" />
      <path d="M13 25H19V28H13V25Z" />
    </svg>
  );
}

/** Sticky note doodle with folded corner */
export function StickyNoteDoodle({ className = '', size = 32, text, ...props }: DoodleProps & { text?: string }) {
  return (
    <div className={`relative inline-block ${className}`}>
      <svg viewBox="0 0 36 36" width={size} height={size} {...baseProps} {...props}>
        <path d="M4 6C4 4.8 5 4 6.2 4H24L32 12V30C32 31.2 31 32 29.8 32H6.2C5 32 4 31.2 4 30V6Z" fill="#FFF9E6" />
        <path d="M24 4V12H32" fill="#FFE58F" />
      </svg>
      {text && (
        <span className="absolute inset-0 flex items-center justify-center font-display text-[12px] font-bold text-navy rotate-[-2deg] px-2 text-center pointer-events-none">
          {text}
        </span>
      )}
    </div>
  );
}

/** Paper plane doodle for applications sent */
export function PaperPlaneDoodle({ className = '', size = 28, accentColor = '#0866E8', ...props }: DoodleProps) {
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} className={className} {...baseProps} {...props}>
      <path d="M4 14L28 4L18 28L14 18L4 14Z" fill={accentColor} fillOpacity={0.2} />
      <path d="M14 18L28 4" />
      <path d="M7 23C10 21 11 26 14 25" stroke="#FFCA3A" strokeDasharray="2 2" strokeWidth={1.5} />
    </svg>
  );
}

/** Book stack doodle for learning modules */
export function BookDoodle({ className = '', size = 28, accentColor = '#8B5CF6', ...props }: DoodleProps) {
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} className={className} {...baseProps} {...props}>
      <path d="M5 8C10 6 13 8 16 10C19 8 22 6 27 8V24C22 22 19 24 16 26C13 24 10 22 5 24V8Z" fill={accentColor} fillOpacity={0.2} />
      <path d="M16 10V26" />
      <path d="M5 12C10 10 13 12 16 14M16 14C19 12 22 10 27 12" opacity={0.6} />
    </svg>
  );
}

/** Lightbulb doodle for ideas & tips */
export function LightbulbDoodle({ className = '', size = 28, accentColor = '#FFCA3A', ...props }: DoodleProps) {
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} className={className} {...baseProps} {...props}>
      <path d="M11 19C9 17 8 14 8 11C8 6.5 11.5 3 16 3C20.5 3 24 6.5 24 11C24 14 23 17 21 19V22H11V19Z" fill={accentColor} fillOpacity={0.35} />
      <path d="M12 25H20M13 28H19" />
      <path d="M14 11L16 8L18 11M16 13V15" strokeWidth={1.8} />
      <path d="M4 11H6M26 11H28M7 5L9 7M25 5L23 7" stroke="#FFCA3A" strokeWidth={2} />
    </svg>
  );
}

/** Target doodle for hiring simulator and goal setting */
export function TargetDoodle({ className = '', size = 28, ...props }: DoodleProps) {
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} className={className} {...baseProps} {...props}>
      <circle cx="16" cy="16" r="13" />
      <circle cx="16" cy="16" r="8" fill="#FFCA3A" fillOpacity={0.3} />
      <circle cx="16" cy="16" r="3" fill="#0866E8" />
      <path d="M16 3V6M16 26V29M3 16H6M26 16H29" />
    </svg>
  );
}

/** Crown doodle for top rank & leadership */
export function CrownDoodle({ className = '', size = 28, ...props }: DoodleProps) {
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} className={className} {...baseProps} {...props}>
      <path d="M4 22L7 10L12 16L16 6L20 16L25 10L28 22H4Z" fill="#FFCA3A" fillOpacity={0.4} />
      <circle cx="7" cy="9" r="1.5" fill="currentColor" />
      <circle cx="16" cy="5" r="1.5" fill="currentColor" />
      <circle cx="25" cy="9" r="1.5" fill="currentColor" />
      <line x1="6" y1="25" x2="26" y2="25" strokeWidth={2.5} />
    </svg>
  );
}

/** Washi-tape accent strip */
export function WashiTapeStrip({ className = '', width = 70, height = 18 }: { className?: string; width?: number; height?: number }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-block ${className}`}
      style={{
        width,
        height,
        background: 'rgba(255, 202, 58, 0.85)',
        borderLeft: '2px dashed rgba(16, 29, 58, 0.25)',
        borderRight: '2px dashed rgba(16, 29, 58, 0.25)',
        transform: 'rotate(-2.5deg)',
      }}
    />
  );
}
