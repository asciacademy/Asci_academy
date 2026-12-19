import type { ReactNode } from 'react';

type SvgProps = { className?: string };

const strokeBase = {
  fill: 'none',
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

/** Hand-drawn yellow highlighter + ink underline for key phrases (20% doodle). */
export function DoodleMarkerUnderline({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span className={`relative inline-block ${className}`}>
      <span className="relative z-10">{children}</span>
      <svg
        aria-hidden="true"
        viewBox="0 0 220 22"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -bottom-1.5 left-0 h-3.5 w-full overflow-visible sm:-bottom-2 sm:h-4"
        {...strokeBase}
      >
        <path
          d="M4 13 C58 5, 132 16, 216 8"
          stroke="#FFD23F"
          strokeWidth="9"
          strokeOpacity="0.72"
          className="doodle-draw"
        />
        <path
          d="M6 17 C64 11, 146 19, 214 13"
          stroke="#0A5CE6"
          strokeWidth="2.2"
          strokeOpacity="0.65"
          className="doodle-draw"
        />
      </svg>
    </span>
  );
}

/** Subtle hand-drawn four-point sparkle with warm yellow tint. */
export function DoodleSpark({ className = 'h-5 w-5' }: SvgProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 32 32" className={className} {...strokeBase}>
      <path
        d="M16 3c1.3 6.8 3.9 9.9 13 13-9.1 3.1-11.7 6.2-13 13-1.3-6.8-3.9-9.9-13-13 9.1-3.1 11.7-6.2 13-13z"
        fill="#FFD23F"
        fillOpacity="0.45"
        stroke="#0F172A"
        strokeWidth="1.8"
      />
    </svg>
  );
}

/** Hand-drawn curving arrow for margin annotations. */
export function DoodleCurvyArrow({
  className = 'h-8 w-12',
  flip = false,
}: SvgProps & { flip?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 72 44"
      className={`${className} ${flip ? '-scale-x-100' : ''}`}
      {...strokeBase}
    >
      <path
        d="M6 8 C22 4, 44 12, 56 32"
        stroke="currentColor"
        strokeWidth="2"
        strokeDasharray="4 3"
      />
      <path d="M47 29 L57 34 L60 23" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

/** Horizontal sketchy step connector for desktop timelines. */
export function DoodleStepArrow({ className = 'h-6 w-full' }: SvgProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 120 24"
      preserveAspectRatio="none"
      className={className}
      {...strokeBase}
    >
      <path
        d="M4 14 C34 5, 76 20, 110 11"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeDasharray="5 4"
      />
      <path d="M103 7 L112 11 L105 17" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

/** Hand-drawn code brackets doodle for margins. */
export function DoodleBrackets({ className = 'h-8 w-10' }: SvgProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 56 40" className={className} {...strokeBase}>
      <path d="M18 8 L6 20 L18 32" stroke="#0A5CE6" strokeWidth="2.4" />
      <path d="M38 8 L50 20 L38 32" stroke="#0A5CE6" strokeWidth="2.4" />
      <path d="M31 6 L25 34" stroke="#0F172A" strokeWidth="2" strokeOpacity="0.65" />
    </svg>
  );
}

/** Hand-drawn paper plane / rocket flourish for CTA & career sections. */
export function DoodlePaperPlane({ className = 'h-9 w-11' }: SvgProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 64 48" className={className} {...strokeBase}>
      <path
        d="M5 22 L58 6 L42 42 L29 29 Z"
        fill="#FFF8DB"
        stroke="#0F172A"
        strokeWidth="2"
      />
      <path d="M29 29 L58 6 M29 29 L28 40 L35 34" stroke="#0F172A" strokeWidth="2" />
    </svg>
  );
}

/** Hand-drawn scribbly loop highlight around a key badge or price. */
export function DoodleCircleHighlight({ className = '' }: SvgProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 130 62"
      preserveAspectRatio="none"
      className={`pointer-events-none ${className}`}
      {...strokeBase}
    >
      <path
        d="M96 8 C54 2, 12 12, 8 32 C4 50, 44 58, 88 53 C122 49, 128 28, 114 15 C101 4, 62 5, 34 12"
        stroke="#FFD23F"
        strokeWidth="3.2"
      />
    </svg>
  );
}

/** Handwritten margin callout note with optional arrow. */
export function MarginNote({
  text,
  className = '',
  withArrow = false,
  arrowFlip = false,
}: {
  text: string;
  className?: string;
  withArrow?: boolean;
  arrowFlip?: boolean;
}) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex items-center gap-1 select-none font-hand text-[17px] font-bold text-navy-soft ${className}`}
    >
      <span>{text}</span>
      {withArrow && <DoodleCurvyArrow className="h-6 w-9 text-blue/80" flip={arrowFlip} />}
    </span>
  );
}
