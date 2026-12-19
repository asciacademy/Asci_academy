'use client';

import React, { useEffect, useId, useRef, useState, type ComponentProps, type ReactNode } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronDown, ChevronLeft, ChevronRight, Search, X } from 'lucide-react';
import { AnimatedTabPill, TACTILE_EASE } from './motion/GsapMotion';

export function Button({
  href,
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  ...props
}: {
  href?: string;
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'yellow' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
} & Omit<ComponentProps<'button'>, 'children'>) {
  const variantCls = {
    primary: 'tl-btn tl-btn-primary',
    secondary: 'tl-btn tl-btn-secondary',
    yellow: 'tl-btn tl-btn-yellow',
    ghost: 'inline-flex items-center justify-center gap-2 rounded-xl px-3.5 py-2 text-[14px] font-semibold text-[var(--tl-ink-soft)] hover:bg-[var(--tl-paper-2)] hover:text-[var(--tl-ink)] transition-colors cursor-pointer',
  }[variant];
  const sizeCls =
    size === 'sm'
      ? '!min-h-[36px] !px-3.5 !py-1.5 !text-[13px]'
      : size === 'lg'
        ? '!min-h-[48px] !px-6 !text-[15.5px]'
        : '';

  const cls = `${variantCls} ${sizeCls} ${className}`;
  if (href) {
    return (
      <Link href={href} className={cls}>
        {children}
      </Link>
    );
  }
  return (
    <button type="button" {...props} className={cls}>
      {children}
    </button>
  );
}

export function PrimaryButton({
  href,
  children,
  tone = 'blue',
  className = '',
  ...props
}: {
  href?: string;
  children: ReactNode;
  tone?: 'blue' | 'yellow';
  className?: string;
} & Omit<ComponentProps<'button'>, 'children'>) {
  return (
    <Button href={href} variant={tone === 'yellow' ? 'yellow' : 'primary'} className={className} {...props}>
      {children}
    </Button>
  );
}

export function SecondaryButton({
  href,
  children,
  className = '',
  ...props
}: {
  href?: string;
  children: ReactNode;
  className?: string;
} & Omit<ComponentProps<'button'>, 'children'>) {
  return (
    <Button href={href} variant="secondary" className={className} {...props}>
      {children}
    </Button>
  );
}

export function Select({
  className = '',
  children,
  ...props
}: ComponentProps<'select'>) {
  return (
    <select
      {...props}
      className={`h-11 rounded-xl border border-[var(--tl-rule-strong)] bg-white px-3.5 py-2.5 pr-4 text-[13.5px] font-semibold leading-[1.3] text-[var(--tl-ink)] outline-none transition-colors hover:border-[var(--tl-ink)] focus:border-[var(--tl-blue)] cursor-pointer ${className}`}
    >
      {children}
    </select>
  );
}

export function SearchInput({
  value,
  onChange,
  onClear,
  placeholder = 'Search courses, paths, or challenges',
  id,
  name = 'q',
  className = '',
}: {
  value?: string;
  onChange?: (val: string) => void;
  onClear?: () => void;
  placeholder?: string;
  id?: string;
  name?: string;
  className?: string;
}) {
  return (
    <div
      className={`tl-search-pill flex items-center gap-2 rounded-xl border border-[#CBD5E1] bg-white px-3.5 transition-colors focus-within:border-[#0D6EFD] focus-within:ring-2 focus-within:ring-[#0D6EFD]/15 ${className}`}
    >
      <Search className="h-4 w-4 shrink-0 text-[var(--tl-ink-muted)]" aria-hidden />
      <input
        id={id}
        name={name}
        type="search"
        value={value}
        onChange={onChange ? (e) => onChange(e.target.value) : undefined}
        placeholder={placeholder}
        className="h-10 min-w-0 flex-1 bg-transparent text-[14px] text-[var(--tl-ink)] outline-none placeholder:text-[var(--tl-ink-subtle)]"
      />
      {value && onClear && (
        <button
          type="button"
          onClick={onClear}
          aria-label="Clear search"
          className="rounded-md p-1 text-[var(--tl-ink-muted)] hover:bg-[var(--tl-paper-2)] hover:text-[var(--tl-ink)] cursor-pointer"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  );
}

export type FilterOption = { id: string; label: string; count?: number };

export function FilterControl({
  options,
  activeId,
  onChange,
  label = 'Filter options',
  className = '',
}: {
  options: readonly FilterOption[];
  activeId: string;
  onChange: (id: string) => void;
  label?: string;
  className?: string;
}) {
  return (
    <div role="group" aria-label={label} className={`flex flex-wrap items-center gap-2 ${className}`}>
      {options.map((opt) => {
        const active = opt.id === activeId;
        return (
          <button
            key={opt.id}
            type="button"
            data-active={active ? 'true' : 'false'}
            aria-pressed={active}
            onClick={() => onChange(opt.id)}
            className="tl-chip cursor-pointer hover:border-[var(--tl-ink)]"
          >
            <span>{opt.label}</span>
            {opt.count != null && (
              <span className={`tl-mono text-[11px] ${active ? 'text-white/80' : 'text-[var(--tl-ink-muted)]'}`}>
                {opt.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

export function Tabs({
  items,
  activeId,
  onChange,
  ariaLabel = 'Section tabs',
  className = '',
}: {
  items: readonly FilterOption[];
  activeId: string;
  onChange: (id: string) => void;
  ariaLabel?: string;
  className?: string;
}) {
  const layoutGroupId = useId();
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={`inline-flex flex-wrap gap-1 rounded-xl border border-[var(--tl-rule)] bg-[var(--tl-paper-2)] p-1 ${className}`}
    >
      {items.map((item) => {
        const selected = item.id === activeId;
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={selected}
            onClick={() => onChange(item.id)}
            className={`relative inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-[13.5px] font-semibold transition-colors cursor-pointer ${
              selected
                ? 'text-[var(--tl-ink)]'
                : 'text-[var(--tl-ink-muted)] hover:text-[var(--tl-ink)]'
            }`}
          >
            {selected && (
              <AnimatedTabPill
                layoutId={`tabs-${layoutGroupId}`}
                className="absolute inset-0 rounded-lg bg-white shadow-[var(--tl-shadow-xs)]"
              />
            )}
            <span className="relative z-10">{item.label}</span>
            {item.count != null && (
              <span className="relative z-10 tl-mono text-[11.5px] opacity-70">{item.count}</span>
            )}
          </button>
        );
      })}
    </div>
  );
}

export function Pagination({
  page,
  totalPages,
  onPageChange,
}: {
  page: number;
  totalPages: number;
  onPageChange: (nextPage: number) => void;
}) {
  if (totalPages <= 1) return null;
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
  return (
    <nav aria-label="Pagination" className="flex items-center justify-between gap-2 pt-4">
      <button
        type="button"
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
        className="tl-btn tl-btn-secondary !min-h-[36px] !px-3.5 !text-[13px] disabled:opacity-45"
      >
        <ChevronLeft className="h-4 w-4" /> Prev
      </button>
      <div className="flex items-center gap-1">
        {pages.map((p) => (
          <button
            key={p}
            type="button"
            aria-current={p === page ? 'page' : undefined}
            onClick={() => onPageChange(p)}
            className={`grid h-9 min-w-9 place-items-center rounded-lg border px-2 text-[13px] font-bold transition-colors cursor-pointer ${
              p === page
                ? 'border-[#0D6EFD] bg-[#0D6EFD] text-white'
                : 'border-[var(--us-border)] bg-white text-[var(--us-navy)] hover:border-[#0D6EFD] hover:text-[#0D6EFD]'
            }`}
          >
            {p}
          </button>
        ))}
      </div>
      <button
        type="button"
        disabled={page >= totalPages}
        onClick={() => onPageChange(page + 1)}
        className="tl-btn tl-btn-secondary !min-h-[36px] !px-3.5 !text-[13px] disabled:opacity-45"
      >
        Next <ChevronRight className="h-4 w-4" />
      </button>
    </nav>
  );
}

export function ProgressIndicator({
  value,
  label,
  className = '',
}: {
  value: number;
  label?: string;
  className?: string;
}) {
  const pct = Math.min(100, Math.max(0, Math.round(value)));
  return (
    <div className={className}>
      <div className="flex items-center justify-between text-[12px] font-semibold text-[var(--tl-ink-muted)]">
        <span>{label ?? (pct === 100 ? 'Completed' : 'Progress')}</span>
        <span className="tl-mono text-[var(--tl-ink)]">{pct}%</span>
      </div>
      <div
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
        className="mt-1.5 h-2 w-full overflow-hidden rounded-full border border-[var(--tl-rule)] bg-[var(--tl-paper-2)]"
      >
        <div
          className={`h-full rounded-full transition-[width] duration-300 ${
            pct === 100 ? 'bg-[var(--tl-mint)]' : 'bg-[var(--tl-blue)]'
          }`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

export function Dropdown({
  trigger,
  children,
  align = 'left',
  active = false,
  className = '',
}: {
  trigger: ReactNode;
  children: ReactNode;
  align?: 'left' | 'right';
  active?: boolean;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  return (
    <div ref={wrapRef} className={`relative inline-block ${className}`}>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className={`relative inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-[13.5px] font-medium transition-colors hover:bg-[#F5F9FF] hover:text-[#0F172A] cursor-pointer ${
          active ? 'bg-[#EFF6FF] font-semibold text-[#0D6EFD]' : 'text-[#475569]'
        }`}
      >
        {trigger}
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform duration-150 ${open ? 'rotate-180' : ''}`}
          aria-hidden
        />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: -4, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -3, scale: 0.98 }}
            transition={{ duration: 0.16, ease: TACTILE_EASE }}
            style={{ transformOrigin: align === 'right' ? 'top right' : 'top left' }}
            onClick={() => setOpen(false)}
            className={`absolute top-full z-50 mt-2 min-w-[240px] rounded-2xl border border-[var(--tl-rule)] bg-white p-2 shadow-[0_20px_40px_-12px_rgba(11,16,32,0.16)] ${
              align === 'right' ? 'right-0' : 'left-0'
            }`}
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Modal({
  open,
  onClose,
  title,
  instant = false,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  instant?: boolean;
  children: ReactNode;
}) {
  const reduce = useReducedMotion();
  const skipMotion = reduce || instant;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={title}
          initial={skipMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={skipMotion ? undefined : { opacity: 0 }}
          transition={{ duration: skipMotion ? 0 : 0.16, ease: TACTILE_EASE }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          className="fixed inset-0 z-50 grid place-items-center bg-[#0A192D]/45 p-4 backdrop-blur-[2px]"
        >
          <motion.div
            initial={skipMotion ? false : { opacity: 0, scale: 0.96, y: 6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={skipMotion ? undefined : { opacity: 0, scale: 0.97, y: 4 }}
            transition={{ duration: skipMotion ? 0 : 0.18, ease: TACTILE_EASE }}
            className="relative w-full max-w-[540px] rounded-2xl border border-[var(--tl-rule-strong)] bg-white p-6 shadow-[0_28px_60px_-16px_rgba(11,16,32,0.28)]"
          >
            <div className="flex items-center justify-between gap-3 border-b border-[var(--tl-rule)] pb-3">
              <h3 className="tl-display text-[20px]">{title}</h3>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="grid h-8 w-8 cursor-pointer place-items-center rounded-lg border border-[var(--tl-rule)] bg-[var(--tl-paper)] text-[var(--tl-ink)] transition-transform duration-150 hover:bg-[var(--tl-paper-2)] active:scale-[0.95]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function Toast({
  message,
  tone = 'info',
}: {
  message: string;
  tone?: 'info' | 'success' | 'error';
}) {
  const styles = {
    info: 'border-[var(--tl-blue)] bg-[var(--tl-blue-soft)] text-[var(--tl-ink)]',
    success: 'border-[var(--tl-mint)] bg-[var(--tl-mint-soft)] text-[#166B3E]',
    error: 'border-[var(--tl-coral)] bg-[var(--tl-coral-soft)] text-[#991B1B]',
  }[tone];

  return (
    <div
      role="status"
      className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-[13px] font-semibold shadow-[var(--tl-shadow-sm)] ${styles}`}
    >
      {message}
    </div>
  );
}

export function Carousel({
  children,
  label = 'Horizontal carousel',
  className = '',
}: {
  children: ReactNode;
  label?: string;
  className?: string;
}) {
  const railRef = useRef<HTMLDivElement>(null);

  const scrollBy = (dir: -1 | 1) => {
    railRef.current?.scrollBy({ left: dir * 340, behavior: 'smooth' });
  };

  return (
    <div className={`relative ${className}`}>
      <div className="mb-3 flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => scrollBy(-1)}
          aria-label={`Scroll ${label} left`}
          className="grid h-9 w-9 cursor-pointer place-items-center rounded-[10px] border border-[#E2E8F0] bg-white text-[#0F172A] transition-[border-color,color,transform] duration-150 hover:border-[#0D6EFD] hover:text-[#0D6EFD] active:scale-[0.95]"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => scrollBy(1)}
          aria-label={`Scroll ${label} right`}
          className="grid h-9 w-9 cursor-pointer place-items-center rounded-[10px] border border-[#E2E8F0] bg-white text-[#0F172A] transition-[border-color,color,transform] duration-150 hover:border-[#0D6EFD] hover:text-[#0D6EFD] active:scale-[0.95]"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
      <div
        ref={railRef}
        className="tl-no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2"
      >
        {children}
      </div>
    </div>
  );
}
