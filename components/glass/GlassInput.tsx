'use client';

import React, { forwardRef, type InputHTMLAttributes, type ReactNode } from 'react';

export interface GlassInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  iconLeft?: ReactNode;
  iconRight?: ReactNode;
  wrapperClassName?: string;
}

export const GlassInput = forwardRef<HTMLInputElement, GlassInputProps>(function GlassInput(
  {
    label,
    error,
    hint,
    iconLeft,
    iconRight,
    id,
    disabled,
    wrapperClassName = '',
    className = '',
    ...props
  },
  ref
) {
  const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);

  return (
    <div className={`w-full space-y-1.5 ${wrapperClassName}`}>
      {label && (
        <label
          htmlFor={inputId}
          className="block text-[13px] font-bold tracking-tight text-navy"
        >
          {label}
        </label>
      )}

      <div className="relative flex items-center">
        {iconLeft && (
          <div className="pointer-events-none absolute left-3.5 flex items-center text-navy-muted">
            {iconLeft}
          </div>
        )}

        <input
          ref={ref}
          id={inputId}
          disabled={disabled}
          className={`glass-input ${iconLeft ? 'pl-10' : ''} ${iconRight ? 'pr-10' : ''} ${
            error
              ? 'border-coral/60 focus:border-coral focus:ring-coral/15'
              : ''
          } ${disabled ? 'opacity-50 cursor-not-allowed bg-white/40' : ''} ${className}`}
          {...props}
        />

        {iconRight && (
          <div className="absolute right-3.5 flex items-center text-navy-muted">
            {iconRight}
          </div>
        )}
      </div>

      {error ? (
        <p className="text-[12px] font-bold text-coral flex items-center gap-1">
          <span>⚠</span> {error}
        </p>
      ) : hint ? (
        <p className="text-[12px] text-navy-muted">{hint}</p>
      ) : null}
    </div>
  );
});

export default GlassInput;
