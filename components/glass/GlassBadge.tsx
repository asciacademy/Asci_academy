'use client';

import React, { type ReactNode } from 'react';

export type GlassBadgeVariant =
  | 'neutral'
  | 'blue'
  | 'yellow'
  | 'lavender'
  | 'mint'
  | 'coral'
  | 'cyan'
  | 'outline';

export type GlassBadgeSize = 'xs' | 'sm' | 'md';

export interface GlassBadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: GlassBadgeVariant;
  size?: GlassBadgeSize;
  icon?: ReactNode;
  doodleDot?: boolean;
  children: ReactNode;
}

export function GlassBadge({
  variant = 'neutral',
  size = 'sm',
  icon,
  doodleDot = false,
  className = '',
  children,
  ...props
}: GlassBadgeProps) {
  const variantStyles = {
    neutral:
      'bg-white/70 backdrop-blur-sm text-navy border-white/80 shadow-glass-xs',
    blue:
      'bg-blue-soft/80 backdrop-blur-sm text-blue border-blue/20 shadow-glass-xs',
    yellow:
      'bg-yellow-soft/85 backdrop-blur-sm text-navy border-yellow-dark/25 shadow-glass-xs',
    lavender:
      'bg-[#eaeaff]/80 backdrop-blur-sm text-navy border-purple-300/30 shadow-glass-xs',
    mint:
      'bg-mint-soft/80 backdrop-blur-sm text-mint-dark border-mint-dark/20 shadow-glass-xs',
    coral:
      'bg-coral-soft/80 backdrop-blur-sm text-coral border-coral/25 shadow-glass-xs',
    cyan:
      'bg-cyan-soft/80 backdrop-blur-sm text-[#0891b2] border-cyan/25 shadow-glass-xs',
    outline:
      'bg-transparent text-navy border-navy/15',
  }[variant];

  const sizeStyles = {
    xs: 'px-2 py-0.5 text-[10.5px] rounded-full gap-1 font-bold',
    sm: 'px-2.5 py-0.5 text-[12px] rounded-full gap-1.5 font-bold',
    md: 'px-3.5 py-1 text-[13px] rounded-full gap-2 font-extrabold',
  }[size];

  const dotColors = {
    neutral: 'bg-navy',
    blue: 'bg-blue',
    yellow: 'bg-yellow-dark',
    lavender: 'bg-lilac',
    mint: 'bg-mint-dark',
    coral: 'bg-coral',
    cyan: 'bg-cyan',
    outline: 'bg-navy',
  }[variant];

  return (
    <span
      className={`glass-badge border ${variantStyles} ${sizeStyles} ${className}`}
      {...props}
    >
      {doodleDot && (
        <span
          aria-hidden="true"
          className={`h-1.5 w-1.5 rounded-full shrink-0 ${dotColors}`}
        />
      )}
      {icon && <span className="inline-flex shrink-0 items-center">{icon}</span>}
      <span className="truncate">{children}</span>
    </span>
  );
}

export default GlassBadge;
