'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import {
  ChevronDown, ChevronRight, Home, Menu, X, Bell,
  Search, ArrowRight, Compass, BookOpen, Layers,
  Sparkles, Users, User, LogOut
} from 'lucide-react';
import Logo from '@/components/Logo';
import { Button } from '../actions/Button';
import { IconButton } from '../actions/IconButton';

/* ────────────────────────── 1. Dropdown Menu ────────────────────────── */
export interface DropdownMenuItem {
  id: string;
  title: string;
  desc?: string;
  icon?: React.ReactNode;
  href?: string;
  badge?: string;
  onClick?: () => void;
}

export function DropdownMenu({
  triggerLabel,
  items,
  headerLabel,
  className = '',
}: {
  triggerLabel: string;
  items: DropdownMenuItem[];
  headerLabel?: string;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setOpen(true);
  };

  const handleLeave = () => {
    timeoutRef.current = setTimeout(() => setOpen(false), 150);
  };

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  return (
    <div
      ref={containerRef}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      className={`relative inline-block ${className}`}
    >
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-[14.5px] font-bold transition-all cursor-pointer ${
          open ? 'bg-cream text-blue' : 'text-ink hover:text-blue hover:bg-cream/60'
        }`}
      >
        <span>{triggerLabel}</span>
        <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${open ? 'rotate-180 text-blue' : 'text-muted'}`} />
      </button>

      {open && (
        <div className="absolute left-0 top-full pt-1.5 w-[320px] z-50">
          <div className="rounded-2xl border border-line bg-white p-2.5 shadow-soft-lg space-y-1">
            {headerLabel && (
              <div className="px-3 py-1.5 text-[11px] font-extrabold text-muted uppercase tracking-wider border-b border-ink/10">
                {headerLabel}
              </div>
            )}
            {items.map((item) => {
              const content = (
                <div className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-cream/60 transition-colors group">
                  {item.icon && (
                    <div className="grid h-8 w-8 place-items-center rounded-lg bg-blue-soft text-blue shrink-0 group-hover:scale-105 transition-transform">
                      {item.icon}
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-[13.5px] font-bold text-ink group-hover:text-blue">
                        {item.title}
                      </span>
                      {item.badge && (
                        <span className="px-1.5 py-0.2 rounded-full text-[10px] font-extrabold bg-sun-soft text-ink border border-sun-dark/20">
                          {item.badge}
                        </span>
                      )}
                    </div>
                    {item.desc && (
                      <p className="text-[12px] text-muted line-clamp-1 mt-0.5">{item.desc}</p>
                    )}
                  </div>
                </div>
              );

              if (item.href) {
                return (
                  <Link key={item.id} href={item.href} onClick={() => setOpen(false)}>
                    {content}
                  </Link>
                );
              }

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    item.onClick?.();
                    setOpen(false);
                  }}
                  className="w-full text-left cursor-pointer"
                >
                  {content}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

/* ────────────────────────── 2. Top Header ────────────────────────── */
export function Header({
  signedIn = false,
  userName = 'Alex Rivera',
  onSearchClick,
  onMobileMenuClick,
}: {
  signedIn?: boolean;
  userName?: string;
  onSearchClick?: () => void;
  onMobileMenuClick?: () => void;
}) {
  return (
    <header className="glass-header sticky top-0 z-40 w-full transition-all">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex items-center gap-8">
          <Link href="/" className="shrink-0 transition-transform hover:scale-[1.02]">
            <Logo size="md" />
          </Link>

          {/* Desktop Nav Links */}
          <nav aria-label="Main Navigation" className="hidden lg:flex items-center gap-1">
            <DropdownMenu
              triggerLabel="Discover"
              headerLabel="Opportunities"
              items={[
                { id: '1', title: 'Internships', desc: 'Paid & remote roles for students', href: '/dashboard/internships' },
                { id: '2', title: 'Full-Time Jobs', desc: 'Engineering & fresher positions', href: '/dashboard/jobs', badge: 'New' },
                { id: '3', title: 'Competitions', desc: 'Coding sprints with cash prizes', href: '/dashboard/competitions' },
                { id: '4', title: 'Hackathons', desc: '48h building events', href: '/dashboard/hackathons' },
              ]}
            />
            <DropdownMenu
              triggerLabel="Learn"
              headerLabel="Skill Curriculums"
              items={[
                { id: '1', title: 'Learning Paths', desc: 'Full stack, Cloud & AI tracks', href: '/dashboard/learn' },
                { id: '2', title: '100 Days DSA Streak', desc: 'Structured problem sets', href: '/dashboard/learn#dsa' },
                { id: '3', title: 'AI Engineering', desc: 'Build modern AI agents', href: '/dashboard/learn#ai' },
              ]}
            />
            <Link
              href="/dashboard/practice"
              className="px-3 py-2 rounded-xl text-[14.5px] font-bold text-ink hover:text-blue hover:bg-cream/60 transition-colors"
            >
              Hiring Simulator
            </Link>
            <Link
              href="/dashboard/mentors"
              className="px-3 py-2 rounded-xl text-[14.5px] font-bold text-ink hover:text-blue hover:bg-cream/60 transition-colors"
            >
              1:1 Mentors
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-3">
          {/* Global Search Button */}
          <button
            type="button"
            onClick={onSearchClick}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-ink/15 bg-white text-muted hover:text-ink hover:border-ink/30 text-[13.5px] font-medium transition-colors shadow-2xs"
          >
            <Search className="h-4 w-4 text-blue" />
            <span className="hidden sm:inline">Search...</span>
            <kbd className="hidden md:inline-flex px-1.5 py-0.2 text-[10.5px] font-mono bg-paper-2 rounded border border-ink/15">
              ⌘K
            </kbd>
          </button>

          {signedIn ? (
            <div className="flex items-center gap-2.5">
              <IconButton size="sm" variant="outline" shape="circle" badgeDot tooltip="Notifications">
                <Bell className="h-4 w-4" />
              </IconButton>
              <Button href="/dashboard" size="sm" variant="primary">
                Dashboard <ArrowRight className="h-3.5 w-3.5 ml-1 inline" />
              </Button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Button href="/auth/login" size="sm" variant="ghost" className="hidden sm:inline-flex">
                Log In
              </Button>
              <Button href="/auth/signup" size="sm" variant="primary">
                Join ASCI
              </Button>
            </div>
          )}

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            aria-label="Toggle mobile menu"
            onClick={onMobileMenuClick}
            className="lg:hidden p-2 rounded-xl border border-ink/20 bg-white text-ink hover:bg-paper-2 cursor-pointer"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>
    </header>
  );
}

/* ────────────────────────── 3. Sidebar Dock ────────────────────────── */
export interface SidebarNavItem {
  href: string;
  label: string;
  icon: React.ReactNode;
  badge?: string | number;
  active?: boolean;
}

export interface SidebarNavGroup {
  title?: string;
  items: SidebarNavItem[];
}

export function Sidebar({
  groups,
  userName = 'Alex Rivera',
  userRole = 'Student',
  onSignOut,
  className = '',
}: {
  groups: SidebarNavGroup[];
  userName?: string;
  userRole?: string;
  onSignOut?: () => void;
  className?: string;
}) {
  return (
    <aside className={`w-64 border-r border-ink/10 bg-white flex flex-col justify-between h-screen sticky top-0 select-none ${className}`}>
      <div className="p-4 space-y-6 overflow-y-auto">
        <Link href="/" className="inline-block px-2">
          <Logo size="md" />
        </Link>

        {groups.map((group, idx) => (
          <div key={idx} className="space-y-1">
            {group.title && (
              <p className="px-3 text-[11px] font-extrabold uppercase tracking-wider text-muted mb-1.5">
                {group.title}
              </p>
            )}
            {group.items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center justify-between px-3 py-2 rounded-xl text-[14px] font-bold transition-all ${
                  item.active
                    ? 'bg-blue text-white shadow-soft-sm'
                    : 'text-ink-soft hover:bg-cream/70 hover:text-ink'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span className={`h-4.5 w-4.5 ${item.active ? 'text-white' : 'text-blue'}`}>
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </div>
                {item.badge !== undefined && (
                  <span
                    className={`px-2 py-0.2 rounded-full text-[11px] font-extrabold ${
                      item.active ? 'bg-white text-blue' : 'bg-sun-soft text-ink border border-sun-dark/20'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </Link>
            ))}
          </div>
        ))}
      </div>

      {/* User Footer Profile */}
      <div className="p-4 border-t border-ink/10 bg-paper-50 flex items-center justify-between">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="grid h-9 w-9 place-items-center rounded-xl bg-blue-soft text-blue font-extrabold border border-blue/20 shrink-0">
            {userName[0]}
          </div>
          <div className="min-w-0">
            <p className="truncate text-[13.5px] font-bold text-ink leading-tight">{userName}</p>
            <p className="text-[11.5px] text-muted">{userRole}</p>
          </div>
        </div>

        {onSignOut && (
          <button
            type="button"
            title="Sign out"
            onClick={onSignOut}
            className="p-1.5 rounded-lg text-muted hover:text-coral hover:bg-white cursor-pointer"
          >
            <LogOut className="h-4 w-4" />
          </button>
        )}
      </div>
    </aside>
  );
}

/* ────────────────────────── 4. Mobile Slide-Out Drawer ────────────────────────── */
export function MobileDrawer({
  isOpen,
  onClose,
  children,
}: {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-ink/40 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Slide-out drawer */}
      <div className="fixed inset-y-0 right-0 max-w-xs w-full bg-paper p-5 shadow-2xl flex flex-col justify-between overflow-y-auto animate-in slide-in-from-right duration-200">
        <div>
          <div className="flex items-center justify-between pb-4 border-b border-ink/10 mb-4">
            <Logo size="sm" />
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-xl border border-ink/20 bg-white text-ink hover:bg-paper-2 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}

/* ────────────────────────── 5. Breadcrumbs ────────────────────────── */
export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumbs({
  items,
  className = '',
}: {
  items: BreadcrumbItem[];
  className?: string;
}) {
  return (
    <nav aria-label="Breadcrumbs" className={`flex items-center gap-1.5 text-[13px] font-bold text-muted ${className}`}>
      <Link href="/" className="hover:text-ink flex items-center gap-1">
        <Home className="h-3.5 w-3.5" />
      </Link>
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <React.Fragment key={idx}>
            <ChevronRight className="h-3.5 w-3.5 text-muted/60 shrink-0" />
            {isLast || !item.href ? (
              <span className="text-ink truncate max-w-[220px]" aria-current="page">
                {item.label}
              </span>
            ) : (
              <Link href={item.href} className="hover:text-ink transition-colors">
                {item.label}
              </Link>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}

/* ────────────────────────── 6. Tabs ────────────────────────── */
export interface TabOption<T extends string = string> {
  id: T;
  label: string;
  icon?: React.ReactNode;
  badge?: string | number;
}

export function Tabs<T extends string = string>({
  tabs,
  activeTab,
  onChange,
  variant = 'underline',
  className = '',
}: {
  tabs: TabOption<T>[];
  activeTab: T;
  onChange: (id: T) => void;
  variant?: 'underline' | 'boxed' | 'pills';
  className?: string;
}) {
  if (variant === 'pills') {
    return (
      <div className={`flex items-center gap-1.5 overflow-x-auto pb-1 ${className}`}>
        {tabs.map((t) => {
          const selected = t.id === activeTab;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => onChange(t.id)}
              className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-[13px] font-extrabold whitespace-nowrap transition-all cursor-pointer ${
                selected
                  ? 'bg-blue text-white shadow-soft-sm'
                  : 'bg-white border border-ink/15 text-ink-soft hover:bg-cream hover:text-ink'
              }`}
            >
              {t.icon && <span className="h-3.5 w-3.5">{t.icon}</span>}
              <span>{t.label}</span>
              {t.badge !== undefined && (
                <span
                  className={`ml-1 px-1.5 py-0.2 rounded-full text-[10px] font-extrabold ${
                    selected ? 'bg-white text-blue' : 'bg-paper-2 text-muted'
                  }`}
                >
                  {t.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div className={`flex items-center gap-4 border-b border-ink/10 overflow-x-auto ${className}`}>
      {tabs.map((t) => {
        const selected = t.id === activeTab;
        return (
          <button
            key={t.id}
            type="button"
            onClick={() => onChange(t.id)}
            className={`inline-flex items-center gap-2 pb-3 pt-1 text-[14px] font-extrabold whitespace-nowrap border-b-2 transition-all cursor-pointer ${
              selected
                ? 'border-blue text-blue'
                : 'border-transparent text-muted hover:text-ink hover:border-ink/20'
            }`}
          >
            {t.icon && <span className="h-4 w-4">{t.icon}</span>}
            <span>{t.label}</span>
            {t.badge !== undefined && (
              <span className="px-1.5 py-0.2 rounded-full text-[10.5px] font-mono bg-paper-2 text-muted">
                {t.badge}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

/* ────────────────────────── 7. Mobile Bottom Navigation ────────────────────────── */
export function BottomNav({
  items,
}: {
  items: { href: string; label: string; icon: React.ReactNode; active?: boolean }[];
}) {
  return (
    <nav
      aria-label="Mobile Navigation"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-ink/15 py-1.5 px-3 flex items-center justify-around shadow-lg"
    >
      {items.map((it) => (
        <Link
          key={it.href}
          href={it.href}
          className={`flex flex-col items-center gap-0.5 py-1 px-2 rounded-xl text-[10.5px] font-extrabold transition-colors ${
            it.active ? 'text-blue' : 'text-muted hover:text-ink'
          }`}
        >
          <span className="h-5 w-5">{it.icon}</span>
          <span>{it.label}</span>
        </Link>
      ))}
    </nav>
  );
}
