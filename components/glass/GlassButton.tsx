'use client';

import React, { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import Link from 'next/link';
import { Loader2 } from 'lucide-react';

export type GlassButtonVariant = 'glass' | 'primary' | 'yellow' | 'outline' | 'ghost' | 'danger';
export type GlassButtonSize = 'sm' | 'md' | 'lg';

export interface GlassButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: GlassButtonVariant;
  size?: GlassButtonSize;
  loading?: boolean;
  iconLeft?: ReactNode;
  iconRight?: ReactNode;
  href?: string;
  external?: boolean;
}

export const GlassButton = forwardRef<HTMLButtonElement, GlassButtonProps>(function GlassButton(
  {
    variant = 'glass',
    size = 'md',
    loading = false,
    iconLeft,
    iconRight,
    href,
    external = false,
    className = '',
    children,
    disabled,
    ...props
  },
  ref
) {
  const variantStyles = {
    glass:
      'bg-white/75 backdrop-blur-md text-navy border border-white/80 shadow-glass-xs hover:bg-white/95 hover:border-blue/25 hover:text-blue hover:shadow-glass-sm hover:-translate-y-0.5 active:translate-y-0',
    primary:
      'bg-blue text-white border border-blue shadow-glow-blue hover:bg-blue-dark hover:border-blue-dark hover:-translate-y-0.5 active:translate-y-0',
    yellow:
      'bg-yellow text-navy border border-yellow-dark/40 shadow-glass-xs hover:bg-[#F0B820] hover:-translate-y-0.5 active:translate-y-0',
    outline:
      'bg-transparent text-navy border border-navy/20 hover:border-navy hover:bg-white/60 active:bg-white/80',
    ghost:
      'bg-transparent text-navy-soft hover:text-blue hover:bg-blue-soft/60 active:bg-blue-soft border border-transparent',
    danger:
      'bg-coral-soft text-coral border border-coral/30 hover:bg-coral/20 hover:border-coral active:bg-coral/25',
  }[variant];

  const sizeStyles = {
    sm: 'px-3 py-1.5 text-[13px] h-8 rounded-lg gap-1.5 font-bold',
    md: 'px-4 py-2 text-[14px] h-10 rounded-xl gap-2 font-bold',
    lg: 'px-6 py-2.5 text-[15.5px] h-12 rounded-xl gap-2.5 font-extrabold',
  }[size];

  const baseStyles =
    'inline-flex items-center justify-center font-sans tracking-tight leading-none transition-all duration-200 select-none whitespace-nowrap cursor-pointer disabled:opacity-50 disabled:pointer-events-none disabled:shadow-none disabled:transform-none';

  const content = (
    <>
      {loading ? (
        <Loader2 className="h-4 w-4 animate-spin text-current" />
      ) : (
        iconLeft && <span className="inline-flex shrink-0 items-center">{iconLeft}</span>
      )}
      <span className="truncate">{children}</span>
      {!loading && iconRight && (
        <span className="inline-flex shrink-0 items-center">{iconRight}</span>
      )}
    </>
  );

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={`${baseStyles} ${variantStyles} ${sizeStyles} ${className}`}
        >
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={`${baseStyles} ${variantStyles} ${sizeStyles} ${className}`}>
        {content}
      </Link>
    );
  }

  return (
    <button
      ref={ref}
      disabled={disabled || loading}
      className={`${baseStyles} ${variantStyles} ${sizeStyles} ${className}`}
      {...props}
    >
      {content}
    </button>
  );
});

export default GlassButton;
