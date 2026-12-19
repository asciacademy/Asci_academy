import React, { type ReactNode } from 'react';
import { CurvyArrow, UnderlineSquiggle, Sparkle } from './DoodleIcons';

export interface DoodleHighlightProps {
  children: ReactNode;
  color?: 'yellow' | 'cyan' | 'mint' | 'lavender';
  className?: string;
}

/**
 * Yellow/colored marker text highlight with organic brush shape.
 */
export function DoodleHighlight({
  children,
  color = 'yellow',
  className = '',
}: DoodleHighlightProps) {
  const colorClass = {
    yellow: 'doodle-highlight',
    cyan: 'marker-cyan',
    mint: 'marker-mint',
    lavender: 'bg-[#eaeaff] px-1 rounded',
  }[color];

  return <span className={`${colorClass} ${className}`}>{children}</span>;
}

export interface DoodleUnderlineProps {
  children: ReactNode;
  accentColor?: string;
  className?: string;
}

/**
 * Wraps text with an organic hand-drawn wavy squiggle underneath.
 */
export function DoodleUnderline({
  children,
  accentColor = '#FFCA3A',
  className = '',
}: DoodleUnderlineProps) {
  return (
    <span className={`relative inline-block ${className}`}>
      <span>{children}</span>
      <UnderlineSquiggle
        size="100%"
        accentColor={accentColor}
        className="absolute -bottom-2.5 left-0 w-full h-3 text-navy pointer-events-none"
      />
    </span>
  );
}

export interface DoodleCalloutProps {
  children?: ReactNode;
  note: string;
  arrowPosition?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | 'left' | 'right';
  className?: string;
}

/**
 * Handwritten annotation note with an organic sketchy arrow pointing to an element.
 */
export function DoodleCallout({
  children,
  note,
  arrowPosition = 'top-right',
  className = '',
}: DoodleCalloutProps) {
  const arrowStyles = {
    'top-right': 'absolute -top-10 -right-24 flex items-center gap-1.5 -rotate-3',
    'top-left': 'absolute -top-10 -left-24 flex flex-row-reverse items-center gap-1.5 rotate-3',
    'bottom-right': 'absolute -bottom-10 -right-24 flex items-center gap-1.5 rotate-2',
    'bottom-left': 'absolute -bottom-10 -left-24 flex flex-row-reverse items-center gap-1.5 -rotate-2',
    left: 'absolute top-1/2 -left-28 -translate-y-1/2 flex flex-row-reverse items-center gap-1.5',
    right: 'absolute top-1/2 -right-28 -translate-y-1/2 flex items-center gap-1.5',
  }[arrowPosition];

  return (
    <div className={`relative inline-block ${className}`}>
      {children}
      <div className={`pointer-events-none select-none z-20 ${arrowStyles}`}>
        <CurvyArrow size={28} className="text-navy shrink-0" />
        <span className="font-display font-bold text-[14px] text-navy whitespace-nowrap bg-yellow/80 px-2 py-0.5 rounded shadow-xs">
          {note}
        </span>
      </div>
    </div>
  );
}

export interface DoodleStickyProps {
  title?: string;
  children: ReactNode;
  tapeText?: string;
  rotation?: number;
  className?: string;
}

/**
 * Sketch-style sticky note with washi tape and organic angle.
 */
export function DoodleSticky({
  title,
  children,
  tapeText = 'Note!',
  rotation = -2,
  className = '',
}: DoodleStickyProps) {
  return (
    <div
      style={{ transform: `rotate(${rotation}deg)` }}
      className={`relative rounded-xl border border-navy/15 bg-[#FFF9E6] p-4 text-navy shadow-glass-sm transition-transform hover:rotate-0 duration-200 ${className}`}
    >
      {/* Washi Tape Strip */}
      <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-10 flex items-center justify-center rounded-sm bg-yellow/90 px-3 py-0.5 shadow-xs border-x border-navy/20 rotate-1">
        <span className="font-display text-[10.5px] font-bold text-navy select-none">
          {tapeText}
        </span>
      </div>

      {title && (
        <h4 className="font-display text-[16px] font-bold text-navy mb-1 flex items-center gap-1.5">
          <Sparkle size={14} className="text-yellow-dark" />
          <span>{title}</span>
        </h4>
      )}

      <div className="text-[13px] text-navy-soft leading-relaxed font-sans">
        {children}
      </div>
    </div>
  );
}
