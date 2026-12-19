'use client';

import React, { forwardRef, type ReactNode } from 'react';

export interface GlassNavbarProps extends React.HTMLAttributes<HTMLElement> {
  sticky?: boolean;
  borderBottom?: boolean;
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '7xl' | 'full';
  children: ReactNode;
}

export const GlassNavbar = forwardRef<HTMLElement, GlassNavbarProps>(function GlassNavbar(
  {
    sticky = true,
    borderBottom = true,
    maxWidth = '7xl',
    className = '',
    children,
    ...props
  },
  ref
) {
  const maxWidthClass = {
    sm: 'max-w-screen-sm',
    md: 'max-w-screen-md',
    lg: 'max-w-screen-lg',
    xl: 'max-w-screen-xl',
    '7xl': 'max-w-7xl',
    full: 'max-w-full',
  }[maxWidth];

  return (
    <header
      ref={ref}
      className={`glass-navbar w-full ${sticky ? 'sticky top-0 z-40' : 'relative'} ${
        borderBottom ? 'border-b border-navy/8' : ''
      } transition-all duration-200 ${className}`}
      {...props}
    >
      <div className={`mx-auto flex h-16 sm:h-[72px] items-center justify-between px-4 sm:px-6 lg:px-8 ${maxWidthClass}`}>
        {children}
      </div>
    </header>
  );
});

export default GlassNavbar;
