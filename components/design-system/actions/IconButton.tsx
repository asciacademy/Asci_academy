'use client';

import React, { forwardRef, useState, useRef, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';

export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'sun';
  shape?: 'square' | 'circle';
  badgeDot?: boolean;
  tooltip?: string;
}

const ICON_SIZE_STYLES = {
  sm: 'h-8 w-8 text-[14px]',
  md: 'h-10 w-10 text-[16px]',
  lg: 'h-12 w-12 text-[18px]',
};

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  {
    size = 'md',
    variant = 'secondary',
    shape = 'square',
    badgeDot = false,
    tooltip,
    className = '',
    children,
    ...props
  },
  ref
) {
  const variantClasses = {
    primary: 'bg-blue text-white border border-line shadow-soft-sm hover:bg-blue-dark',
    secondary: 'bg-white text-ink border border-line shadow-soft-sm hover:bg-cream',
    outline: 'bg-white text-ink border border-ink/20 hover:border-ink/60 hover:bg-paper-2',
    ghost: 'bg-transparent text-ink-soft hover:bg-cream/70 hover:text-ink',
    sun: 'bg-sun text-ink border border-line shadow-soft-sm hover:bg-[#FCD033]',
  }[variant];

  const rounded = shape === 'circle' ? 'rounded-full' : 'rounded-xl';

  return (
    <button
      ref={ref}
      title={tooltip}
      className={`relative inline-flex items-center justify-center shrink-0 cursor-pointer select-none transition-all active:translate-x-[1px] active:translate-y-[1px] disabled:opacity-50 disabled:cursor-not-allowed ${rounded} ${ICON_SIZE_STYLES[size]} ${variantClasses} ${className}`}
      {...props}
    >
      {children}
      {badgeDot && (
        <span className="absolute top-1.5 right-1.5 h-2.5 w-2.5 rounded-full bg-coral border border-white" />
      )}
    </button>
  );
});

export interface DropdownButtonItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  onClick?: () => void;
  danger?: boolean;
}

export function DropdownButton({
  label,
  items,
  variant = 'secondary',
  size = 'md',
  className = '',
}: {
  label: string;
  items: DropdownButtonItem[];
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md';
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const variantClass = {
    primary: 'bg-blue text-white border border-line shadow-soft-sm',
    secondary: 'bg-white text-ink border border-line shadow-soft-sm',
    outline: 'bg-white text-ink border border-ink/20',
  }[variant];

  const sizeClass = size === 'sm' ? 'px-3 py-1.5 text-[13px] h-8' : 'px-4 py-2 text-[14.5px] h-10';

  return (
    <div ref={containerRef} className={`relative inline-block ${className}`}>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className={`inline-flex items-center gap-2 rounded-xl font-bold cursor-pointer transition-all hover:opacity-95 ${sizeClass} ${variantClass}`}
      >
        <span>{label}</span>
        <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-2 w-48 z-50 rounded-xl bg-white border border-line p-1.5 shadow-soft-lg animate-in fade-in zoom-in-95 duration-150">
          {items.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                item.onClick?.();
                setOpen(false);
              }}
              className={`flex w-full items-center gap-2.5 px-3 py-2 rounded-lg text-left text-[13.5px] font-bold transition-colors cursor-pointer ${
                item.danger
                  ? 'text-coral hover:bg-coral-soft'
                  : 'text-ink hover:bg-cream hover:text-blue'
              }`}
            >
              {item.icon && <span className="h-4 w-4 shrink-0">{item.icon}</span>}
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export interface SegmentedControlOption<T extends string = string> {
  value: T;
  label: string;
  icon?: React.ReactNode;
  badge?: string | number;
}

export function SegmentedControl<T extends string = string>({
  options,
  value,
  onChange,
  size = 'md',
  className = '',
}: {
  options: SegmentedControlOption<T>[];
  value: T;
  onChange: (val: T) => void;
  size?: 'sm' | 'md';
  className?: string;
}) {
  const sizeStyles = {
    sm: 'p-0.5 text-[12.5px]',
    md: 'p-1 text-[13.5px]',
  }[size];

  return (
    <div
      role="radiogroup"
      className={`inline-flex items-center rounded-xl bg-cream border border-ink/15 shadow-inner ${sizeStyles} ${className}`}
    >
      {options.map((opt) => {
        const selected = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onChange(opt.value)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg font-bold select-none transition-all duration-150 cursor-pointer whitespace-nowrap ${
              selected
                ? 'bg-white text-ink border border-line shadow-soft-sm'
                : 'text-muted hover:text-ink hover:bg-white/50'
            }`}
          >
            {opt.icon && <span className="h-3.5 w-3.5">{opt.icon}</span>}
            <span>{opt.label}</span>
            {opt.badge !== undefined && (
              <span
                className={`ml-1 px-1.5 py-0.2 rounded-full text-[10px] font-extrabold ${
                  selected ? 'bg-blue text-white' : 'bg-paper-2 text-muted'
                }`}
              >
                {opt.badge}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
