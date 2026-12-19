'use client';

import React, { type ComponentType, type ReactNode } from 'react';
import { motion } from 'framer-motion';

export interface GlassNavigationItem {
  id: string;
  label: string;
  icon?: ComponentType<{ className?: string }>;
  badge?: string;
  count?: number;
}

export interface GlassNavigationProps {
  items: GlassNavigationItem[];
  value: string;
  onChange: (id: string) => void;
  size?: 'sm' | 'md';
  variant?: 'pills' | 'tabs' | 'segmented';
  className?: string;
}

export function GlassNavigation({
  items,
  value,
  onChange,
  size = 'md',
  variant = 'segmented',
  className = '',
}: GlassNavigationProps) {
  const isSegmented = variant === 'segmented';

  const trackStyles = isSegmented
    ? 'p-1 bg-navy/[0.04] backdrop-blur-md rounded-2xl border border-white/70 shadow-glass-xs'
    : 'gap-2';

  const itemSizeStyles = {
    sm: 'px-3 py-1.5 text-[12.5px] rounded-xl',
    md: 'px-4 py-2 text-[14px] rounded-xl',
  }[size];

  return (
    <nav
      role="tablist"
      className={`inline-flex items-center flex-wrap ${trackStyles} ${className}`}
    >
      {items.map((item) => {
        const active = item.id === value;
        const Icon = item.icon;

        return (
          <button
            key={item.id}
            role="tab"
            aria-selected={active}
            onClick={() => onChange(item.id)}
            type="button"
            className={`relative flex items-center gap-2 font-bold tracking-tight transition-all duration-200 select-none cursor-pointer ${itemSizeStyles} ${
              active
                ? 'text-navy shadow-glass-sm'
                : 'text-navy-muted hover:text-navy hover:bg-white/40'
            }`}
          >
            {active && isSegmented && (
              <motion.div
                layoutId="activeGlassNavPill"
                className="absolute inset-0 bg-white rounded-xl shadow-glass-xs border border-white/80"
                transition={{ type: 'spring', stiffness: 420, damping: 30 }}
              />
            )}

            <span className="relative z-10 flex items-center gap-2">
              {Icon && <Icon className="h-4 w-4 shrink-0" />}
              <span>{item.label}</span>

              {item.badge && (
                <span
                  className={`px-1.5 py-0.2 rounded-full text-[10px] font-extrabold ${
                    active ? 'bg-blue text-white' : 'bg-navy/8 text-navy-muted'
                  }`}
                >
                  {item.badge}
                </span>
              )}

              {typeof item.count === 'number' && (
                <span
                  className={`px-1.5 py-0.2 rounded-full text-[10.5px] font-bold ${
                    active ? 'bg-yellow text-navy' : 'bg-navy/6 text-navy-muted'
                  }`}
                >
                  {item.count}
                </span>
              )}
            </span>
          </button>
        );
      })}
    </nav>
  );
}

export default GlassNavigation;
