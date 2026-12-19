'use client';

import React, { forwardRef } from 'react';
import Link from 'next/link';
import { Loader2 } from 'lucide-react';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'sun' | 'danger' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
  href?: string;
  external?: boolean;
}

const VARIANT_STYLES: Record<ButtonVariant, string> = {
  primary:
    'bg-blue text-white border border-blue shadow-glow-blue hover:bg-blue-dark hover:border-blue-dark hover:-translate-y-px active:translate-y-0',
  secondary:
    'bg-white text-ink border border-line-strong shadow-soft-xs hover:border-ink hover:shadow-soft-sm hover:-translate-y-px active:translate-y-0',
  outline:
    'bg-white text-ink border border-line-strong hover:border-ink hover:bg-paper-50 active:bg-[#F2F8FE]',
  sun:
    'bg-sun text-ink border border-sun-dark/60 shadow-soft-xs hover:bg-[#FCD033] hover:-translate-y-px active:translate-y-0',
  danger:
    'bg-coral-soft text-coral border border-[#fecaca] hover:bg-[#FECACA] hover:border-coral',
  ghost:
    'bg-transparent text-ink-soft hover:text-blue hover:bg-blue-soft/60 active:bg-blue-soft',
};

const SIZE_STYLES: Record<ButtonSize, string> = {
  sm: 'px-3 py-1.5 text-[13px] h-8 rounded-lg gap-1.5 font-bold',
  md: 'px-4 py-2 text-[14.5px] h-10 rounded-xl gap-2 font-bold',
  lg: 'px-6 py-3 text-[16px] h-12 rounded-xl gap-2.5 font-extrabold',
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = 'secondary',
    size = 'md',
    loading = false,
    iconLeft,
    iconRight,
    href,
    external,
    className = '',
    disabled,
    children,
    ...props
  },
  ref
) {
  const baseClasses = `inline-flex items-center justify-center font-sans select-none transition-all duration-150 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none ${VARIANT_STYLES[variant]} ${SIZE_STYLES[size]} ${className}`;

  const content = (
    <>
      {loading ? (
        <Loader2 className="h-4 w-4 animate-spin shrink-0" />
      ) : (
        iconLeft && <span className="shrink-0">{iconLeft}</span>
      )}
      <span>{children}</span>
      {!loading && iconRight && <span className="shrink-0">{iconRight}</span>}
    </>
  );

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={baseClasses}
        >
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={baseClasses}>
        {content}
      </Link>
    );
  }

  return (
    <button
      ref={ref}
      disabled={disabled || loading}
      className={baseClasses}
      {...props}
    >
      {content}
    </button>
  );
});
