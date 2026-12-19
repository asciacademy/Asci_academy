import React, { forwardRef, type ElementType } from 'react';

export interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'elevated' | 'lavender' | 'subtle';
  hoverEffect?: boolean;
  hasGradientBorder?: boolean;
  tapeText?: string;
  as?: ElementType;
}

export const GlassCard = forwardRef<HTMLDivElement, GlassCardProps>(function GlassCard(
  {
    variant = 'default',
    hoverEffect = false,
    as: Component = 'div',
    className = '',
    children,
    ...props
  },
  ref
) {
  const variantStyles = {
    default: 'bg-white border border-line shadow-glass-xs text-navy',
    elevated: 'bg-white border border-line shadow-glass-md text-navy',
    lavender: 'bg-canvas border border-line shadow-glass-xs text-navy',
    subtle: 'bg-canvas/80 border border-line text-navy',
  }[variant];

  const hoverStyles = hoverEffect
    ? 'hover:shadow-glass-md hover:border-line-strong transition-[box-shadow,border-color] duration-150 cursor-pointer'
    : 'transition-colors duration-150';

  return (
    <Component
      ref={ref}
      className={`relative rounded-xl p-5 ${variantStyles} ${hoverStyles} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
});

export default GlassCard;
