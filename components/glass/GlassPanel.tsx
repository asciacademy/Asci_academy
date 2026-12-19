import React, { forwardRef, type ElementType } from 'react';

export interface GlassPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'base' | 'elevated' | 'lavender' | 'sunken';
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  rounded?: 'lg' | 'xl' | '2xl' | '3xl';
  as?: ElementType;
}

export const GlassPanel = forwardRef<HTMLDivElement, GlassPanelProps>(function GlassPanel(
  {
    variant = 'elevated',
    padding = 'lg',
    rounded = '2xl',
    as: Component = 'section',
    className = '',
    children,
    ...props
  },
  ref
) {
  const variantStyles = {
    base: 'bg-white border border-navy/9 shadow-glass-md',
    elevated: 'bg-white border border-navy/10 shadow-glass-lg',
    lavender: 'bg-lavender-subtle border border-navy/9 shadow-glass-md',
    sunken: 'bg-navy/[0.03] border border-navy/8',
  }[variant];

  const paddingStyles = {
    none: 'p-0',
    sm: 'p-3 sm:p-4',
    md: 'p-5 sm:p-6',
    lg: 'p-6 sm:p-8',
    xl: 'p-8 sm:p-12',
  }[padding];

  const roundedStyles = {
    lg: 'rounded-xl',
    xl: 'rounded-2xl',
    '2xl': 'rounded-3xl',
    '3xl': 'rounded-[32px]',
  }[rounded];

  return (
    <Component
      ref={ref}
      className={`relative overflow-hidden text-navy ${roundedStyles} ${variantStyles} ${paddingStyles} ${className}`}
      {...props}
    >
      {/* Ambient gradient top highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent opacity-90"
      />
      {children}
    </Component>
  );
});

export default GlassPanel;
