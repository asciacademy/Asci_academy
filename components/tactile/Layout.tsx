import React, { type ReactNode } from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

export function Container({
  children,
  className = '',
  wide = false,
}: {
  children: ReactNode;
  className?: string;
  wide?: boolean;
}) {
  return (
    <div
      className={`relative z-10 mx-auto w-full px-4 sm:px-6 lg:px-8 ${
        wide ? 'max-w-[1380px]' : 'max-w-[1280px]'
      } ${className}`}
    >
      {children}
    </div>
  );
}

export function Section({
  id,
  children,
  tone = 'transparent',
  className = '',
  ariaLabel,
}: {
  id?: string;
  children: ReactNode;
  tone?: 'transparent' | 'paper' | 'soft' | 'recessed' | 'navy';
  className?: string;
  ariaLabel?: string;
}) {
  const toneCls = {
    transparent: '',
    paper: 'bg-[var(--tl-paper)]',
    soft: 'border-y border-[var(--us-border)] bg-white',
    recessed: 'border-y border-[var(--us-border)] bg-[#F6F8FA]',
    navy: 'bg-[#0A192D] text-white',
  }[tone];

  return (
    <section id={id} aria-label={ariaLabel} className={`scroll-mt-20 py-14 sm:py-18 ${toneCls} ${className}`}>
      {children}
    </section>
  );
}

export function Grid({
  children,
  cols = 3,
  className = '',
}: {
  children: ReactNode;
  cols?: 2 | 3 | 4 | 5;
  className?: string;
}) {
  const colCls = {
    2: 'sm:grid-cols-2',
    3: 'sm:grid-cols-2 lg:grid-cols-3',
    4: 'sm:grid-cols-2 lg:grid-cols-4',
    5: 'sm:grid-cols-2 lg:grid-cols-5',
  }[cols];

  return <div className={`grid gap-5 ${colCls} ${className}`}>{children}</div>;
}

export function ResponsiveLayout({
  main,
  aside,
  asidePosition = 'right',
  className = '',
}: {
  main: ReactNode;
  aside: ReactNode;
  asidePosition?: 'left' | 'right';
  className?: string;
}) {
  return (
    <div
      className={`grid items-start gap-8 ${
        asidePosition === 'left'
          ? 'lg:grid-cols-[280px_minmax(0,1fr)]'
          : 'lg:grid-cols-[minmax(0,1fr)_340px]'
      } ${className}`}
    >
      {asidePosition === 'left' && <aside className="lg:sticky lg:top-24">{aside}</aside>}
      <div className="min-w-0">{main}</div>
      {asidePosition === 'right' && <aside className="lg:sticky lg:top-24">{aside}</aside>}
    </div>
  );
}

export function Breadcrumbs({
  items,
  className = '',
}: {
  items: { label: string; href?: string }[];
  className?: string;
}) {
  return (
    <nav aria-label="Breadcrumb" className={`flex flex-wrap items-center gap-1.5 text-[13px] font-semibold text-[var(--tl-ink-muted)] ${className}`}>
      {items.map((item, idx) => (
        <React.Fragment key={item.label}>
          {idx > 0 && <ChevronRight className="h-3.5 w-3.5 text-[var(--tl-ink-subtle)]" aria-hidden />}
          {item.href ? (
            <Link href={item.href} className="transition-colors hover:text-[var(--tl-blue)]">
              {item.label}
            </Link>
          ) : (
            <span className="truncate text-[var(--tl-ink)]">{item.label}</span>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
}
