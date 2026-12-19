import React, { type ComponentProps, type ReactNode } from 'react';
import type { BrushTone } from './BrushAndDoodles';

/**
 * PaperSurface / PaperCanvas — Pure white & graph-paper neutral surface container.
 */
export function PaperSurface({
  children,
  className = '',
  texture = 'plain',
}: {
  children: ReactNode;
  className?: string;
  texture?: 'plain' | 'dots' | 'grid' | 'soft';
}) {
  const bgClass =
    texture === 'grid'
      ? 'bg-graph-paper'
      : texture === 'soft' || texture === 'dots'
        ? 'bg-[#F5F9FF]'
        : 'bg-white';
  return <div className={`${bgClass} ${className}`}>{children}</div>;
}

export const PaperCanvas = PaperSurface;

/**
 * PaperCard — Crisp white card with hairline slate-blue border.
 */
export function PaperCard({
  children,
  className = '',
  interactive = false,
  accentCorner,
  ...props
}: ComponentProps<'div'> & {
  interactive?: boolean;
  accentCorner?: 'blue' | 'yellow' | 'coral' | 'red' | 'mint' | 'green';
}) {
  const cornerColor = accentCorner
    ? {
        blue: 'border-t-2 border-t-[#0D6EFD]',
        yellow: 'border-t-2 border-t-[#FACC15]',
        coral: 'border-t-2 border-t-[#DC2626]',
        red: 'border-t-2 border-t-[#DC2626]',
        mint: 'border-t-2 border-t-[#059669]',
        green: 'border-t-2 border-t-[#059669]',
      }[accentCorner]
    : '';

  return (
    <div
      {...props}
      className={`tl-card ${interactive ? 'tl-card-interactive' : ''} ${cornerColor} ${className}`}
    >
      {children}
    </div>
  );
}

/**
 * NotebookPanel — Structured technical workspace panel (clean ice-blue or crisp dark slate).
 */
export function NotebookPanel({
  children,
  variant = 'paper',
  label,
  className = '',
}: {
  children: ReactNode;
  variant?: 'paper' | 'navy';
  label?: string;
  className?: string;
}) {
  const isNavy = variant === 'navy';
  return (
    <div
      className={`relative overflow-hidden rounded-2xl border ${
        isNavy
          ? 'border-[#1E293B] bg-[#0F172A] text-white shadow-[0_12px_32px_-12px_rgba(15,23,42,0.3)]'
          : 'border-[#E2E8F0] bg-white text-[#0F172A] shadow-[0_2px_8px_rgba(15,23,42,0.04)]'
      } ${className}`}
    >
      {label && (
        <div
          className={`flex items-center justify-between border-b px-4 py-2.5 text-[12px] font-medium tl-mono ${
            isNavy
              ? 'border-white/10 bg-[#1E293B]/60 text-white/80'
              : 'border-[#E2E8F0] bg-[#F5F9FF] text-[#475569]'
          }`}
        >
          <span>{label}</span>
        </div>
      )}
      {children}
    </div>
  );
}

/**
 * BrushBanner — Clean spotlight banner on soft graph-paper surface.
 */
export function BrushBanner({
  children,
  tone = 'blue',
  className = '',
}: {
  children: ReactNode;
  tone?: Extract<BrushTone, 'blue' | 'yellow' | 'navy' | 'red'>;
  className?: string;
}) {
  const bg =
    tone === 'yellow'
      ? 'bg-[#FEF9C3]/65 text-[#0F172A] border-[#FACC15]'
      : tone === 'navy'
        ? 'bg-[#0F172A] text-white border-[#1E293B]'
        : tone === 'red'
          ? 'bg-[#FEF2F2] text-[#0F172A] border-[#FECACA]'
          : 'bg-graph-paper text-[#0F172A] border-[#DBEAFE]';

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border px-6 py-7 shadow-[var(--tl-shadow-xs)] sm:px-8 sm:py-8 ${bg} ${className}`}
    >
      <div className="relative z-10">{children}</div>
    </div>
  );
}

/**
 * SketchBorder — Clean status/category badge.
 */
export function SketchBorder({
  children,
  tone = 'paper',
  className = '',
}: {
  children: ReactNode;
  tone?: 'yellow' | 'blue' | 'paper' | 'red' | 'green';
  className?: string;
}) {
  const palette = {
    yellow: 'bg-[#FEF9C3] text-[#0F172A] border-[#FACC15]',
    blue: 'bg-[#EFF6FF] text-[#0D6EFD] border-[#BFDBFE]',
    paper: 'bg-[#F5F9FF] text-[#334155] border-[#E2E8F0]',
    red: 'bg-[#FEF2F2] text-[#B91C1C] border-[#FECACA]',
    green: 'bg-[#ECFDF5] text-[#047857] border-[#A7F3D0]',
  }[tone];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[12px] font-semibold ${palette} ${className}`}
    >
      {children}
    </span>
  );
}

/**
 * IllustrationFrame — Clean graph-paper frame container for technical diagrams.
 */
export function IllustrationFrame({
  children,
  caption,
  className = '',
}: {
  children: ReactNode;
  caption?: string;
  className?: string;
}) {
  return (
    <figure
      className={`bg-graph-paper relative overflow-hidden rounded-2xl border border-[#E2E8F0] p-5 ${className}`}
    >
      {children}
      {caption && (
        <figcaption className="mt-3 text-right text-[12.5px] font-medium text-[#64748B]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
