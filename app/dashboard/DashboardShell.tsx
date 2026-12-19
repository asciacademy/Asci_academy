'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Menu,
  X,
  Bell,
  Search,
  LogOut,
  User,
  Layers,
  PlusCircle,
  ChevronsLeft,
  ArrowRight,
  CornerDownLeft,
  CheckCheck,
  Megaphone,
  Code2,
  Compass,
  BookOpen,
  Home,
  Moon,
  Sun,
} from 'lucide-react';
import { useTheme } from 'next-themes';
import Logo from '@/components/Logo';
import { signOut } from '@/app/auth/actions';
import type { Notification, Role } from '@/lib/types';
import { markNotificationsRead } from './actions';
import { NAV, ROLE_BADGE, type NavItem } from './nav';

const EASE = [0.23, 1, 0.32, 1] as const;
const DRAWER_EASE = [0.32, 0.72, 0, 1] as const;
const pop = {
  initial: { opacity: 0, y: -4, scale: 0.96 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: -4, scale: 0.97 },
  transition: { duration: 0.16, ease: EASE },
};

const SIDEBAR_EVENT = 'asci:sidebar-change';
const ANN_EVENT = 'asci:ann-change';

function subscribeSidebar(cb: () => void) {
  window.addEventListener('storage', cb);
  window.addEventListener(SIDEBAR_EVENT, cb);
  return () => {
    window.removeEventListener('storage', cb);
    window.removeEventListener(SIDEBAR_EVENT, cb);
  };
}

function getSidebarSnapshot(): boolean {
  try {
    return localStorage.getItem('asci:sidebar') === '1';
  } catch {
    return false;
  }
}

function subscribeAnn(cb: () => void) {
  window.addEventListener('storage', cb);
  window.addEventListener(ANN_EVENT, cb);
  return () => {
    window.removeEventListener('storage', cb);
    window.removeEventListener(ANN_EVENT, cb);
  };
}

function timeAgo(iso: string) {
  const s = Math.max(1, Math.round((Date.now() - new Date(iso).getTime()) / 1000));
  if (s < 60) return 'just now';
  const m = Math.round(s / 60);
  if (m < 60) return `${m}m ago`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h}h ago`;
  const d = Math.round(h / 24);
  return d < 7 ? `${d}d ago` : new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
}

export default function DashboardShell({
  role,
  name,
  email,
  badges,
  notifications,
  unread,
  announcement,
  children,
}: {
  role: Role;
  name: string;
  email: string;
  badges: Record<string, number>;
  notifications: Notification[];
  unread: number;
  announcement?: string | null;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(() => () => {}, () => true, () => false);
  const [prevPathname, setPrevPathname] = useState(pathname);
  const [open, setOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [paletteInstant, setPaletteInstant] = useState(false);
  const [paletteSession, setPaletteSession] = useState(0);
  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  const collapsed = useSyncExternalStore(subscribeSidebar, getSidebarSnapshot, () => false);

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    if (open) setOpen(false);
    if (notifOpen) setNotifOpen(false);
    if (profileOpen) setProfileOpen(false);
    if (paletteOpen) setPaletteOpen(false);
  }

  const toggleCollapsed = () => {
    try {
      const next = !collapsed;
      localStorage.setItem('asci:sidebar', next ? '1' : '0');
      window.dispatchEvent(new Event(SIDEBAR_EVENT));
    } catch {
      // Ignore storage failures in restricted contexts.
    }
  };

  const openCommandPalette = (instant: boolean) => {
    setPaletteInstant(instant);
    setPaletteSession((s) => s + 1);
    setPaletteOpen(true);
  };

  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) setNotifOpen(false);
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) setProfileOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteInstant(true);
        setPaletteOpen((v) => {
          if (!v) setPaletteSession((s) => s + 1);
          return !v;
        });
      } else if (e.key === 'Escape') {
        setNotifOpen(false);
        setProfileOpen(false);
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  const isActive = (href: string) =>
    href === '/dashboard' ? pathname === '/dashboard' : pathname === href || pathname.startsWith(`${href}/`);

  const activeHref = useMemo(() => {
    const all = NAV[role].flatMap((g) => g.items.map((i) => i.href));
    return all.filter(isActive).sort((a, b) => b.length - a.length)[0];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, role]);

  const initials = (name || email || 'U').split(/\s+/).map((n) => n[0]).slice(0, 2).join('').toUpperCase();
  const firstName = name.split(' ')[0];

  const mobileQuickLinks = useMemo(() => {
    if (role === 'student') {
      return [
        { href: '/dashboard', label: 'Home', icon: Home },
        { href: '/dashboard/learning', label: 'Learn', icon: BookOpen },
        { href: '/dashboard/practice', label: 'Practice', icon: Code2 },
        { href: '/dashboard/opportunities', label: 'Opps', icon: Compass },
      ];
    }
    return NAV[role]
      .flatMap((g) => g.items)
      .slice(0, 4)
      .map((i) => ({ href: i.href, label: i.label.split(' ')[0], icon: i.icon }));
  }, [role]);

  const renderNav = (mini: boolean, idPrefix: string) => (
    <nav aria-label="Dashboard" className="flex-1 space-y-5 overflow-y-auto px-3 py-4">
      {NAV[role].map((group, gi) => (
        <div key={gi}>
          {group.title && !mini && (
            <p className="px-3 pb-1.5 text-[10.5px] font-bold uppercase tracking-[0.07em] text-[var(--ds-text-muted)]">
              {group.title}
            </p>
          )}
          {group.title && mini && <div className="mx-3 mb-2 border-t border-[var(--ds-border)]" />}
          <ul className="space-y-0.5">
            {group.items.map((item: NavItem) => {
              const active = item.href === activeHref;
              const Icon = item.icon;
              const count = badges[item.href];
              return (
                <li key={item.label + item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    title={mini ? item.label : undefined}
                    className={`group relative flex min-h-[40px] items-center gap-3 rounded-xl px-3 py-2 text-[13.5px] transition-colors duration-150 ${
                      active
                        ? 'font-semibold text-[var(--ds-primary-text)]'
                        : 'font-medium text-[var(--ds-text-muted)] hover:bg-[var(--ds-surface-muted)] hover:text-[var(--ds-heading)]'
                    } ${mini ? 'justify-center' : ''}`}
                  >
                    {active && (
                      <motion.span
                        layoutId={`${idPrefix}-active`}
                        transition={reduce ? { duration: 0 } : { duration: 0.18, ease: EASE }}
                        className="absolute inset-0 rounded-xl border border-[var(--ds-border)] bg-[var(--ds-primary-soft)]"
                      />
                    )}
                    {active && !mini && (
                      <span
                        aria-hidden="true"
                        className="absolute left-0 top-2 bottom-2 w-[3px] rounded-r-full bg-[var(--ds-primary)]"
                      />
                    )}
                    <Icon
                      className={`relative h-[18px] w-[18px] shrink-0 ${
                        active ? 'text-[var(--ds-primary-text)]' : 'text-[var(--ds-text-muted)] group-hover:text-[var(--ds-heading)]'
                      }`}
                    />
                    {!mini && <span className="relative flex-1 truncate">{item.label}</span>}
                    {count ? (
                      <span
                        className={`relative grid h-5 min-w-5 place-items-center rounded-full bg-[var(--ds-primary)] px-1.5 font-mono text-[10.5px] font-semibold tabular-nums text-white ${
                          mini ? 'absolute -right-0.5 -top-0.5' : ''
                        }`}
                      >
                        {count > 99 ? '99+' : count}
                      </span>
                    ) : null}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}

      {!mini && role === 'student' && (
        <div className="space-y-2.5 pt-2">
          <Link
            href="/practice/dsa"
            className="block rounded-2xl border border-[var(--ds-border)] bg-[var(--ds-primary-soft)] p-3.5 transition-colors duration-150 hover:border-[var(--ds-primary)]"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--ds-surface)] text-[var(--ds-primary-text)] shadow-xs">
                <Code2 className="h-4 w-4" />
              </span>
              <span className="rounded-full bg-[var(--ds-primary)] px-2 py-0.5 text-[10px] font-semibold text-white">
                474 DSA
              </span>
            </div>
            <p className="mt-2.5 text-[13px] font-semibold text-[var(--ds-heading)]">Practice Arena</p>
            <p className="mt-0.5 text-[11.5px] leading-snug text-[var(--ds-text-muted)]">
              Run JS &amp; Python drills in Web Workers with instant verdicts.
            </p>
          </Link>

          <Link
            href="/dashboard/paths"
            className="block rounded-2xl border border-[var(--ds-border)] bg-[var(--ds-surface-muted)] p-3.5 transition-colors duration-150 hover:border-[var(--ds-border-strong)]"
          >
            <div className="flex items-center gap-2">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--ds-surface)] text-[var(--ds-primary-text)] shadow-xs">
                <Compass className="h-4 w-4" />
              </span>
              <p className="text-[13px] font-semibold text-[var(--ds-heading)]">CS Learning Paths</p>
            </div>
            <p className="mt-1.5 text-[11.5px] leading-snug text-[var(--ds-text-muted)]">
              Follow ordered roadmaps from fundamentals to systems.
            </p>
          </Link>
        </div>
      )}
    </nav>
  );

  const account = (mini: boolean) => (
    <div className="border-t border-[var(--ds-border)] p-3">
      {mini ? (
        <form action={signOut} className="flex justify-center">
          <button
            type="submit"
            title="Log out"
            className="press grid h-10 w-10 cursor-pointer place-items-center rounded-xl text-[var(--ds-text-muted)] transition-colors hover:bg-[var(--ds-danger-soft)] hover:text-[var(--ds-danger)]"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </form>
      ) : (
        <div className="flex items-center gap-3 rounded-2xl border border-[var(--ds-border)] bg-[var(--ds-surface-muted)] p-2.5">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#063992] text-[12.5px] font-semibold text-white dark:bg-[#006DFF]">
            {initials}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[13px] font-bold leading-tight text-[var(--ds-heading)]">{name}</p>
            <span className={`mt-1 inline-block rounded-full border px-2 py-0.5 text-[10px] font-bold ${ROLE_BADGE[role].tone}`}>
              {ROLE_BADGE[role].label}
            </span>
          </div>
          <form action={signOut}>
            <button
              type="submit"
              title="Log out"
              aria-label="Log out"
              className="press grid h-8 w-8 cursor-pointer place-items-center rounded-lg text-[var(--ds-text-muted)] transition-colors hover:bg-[var(--ds-danger-soft)] hover:text-[var(--ds-danger)]"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}
    </div>
  );

  return (
    <div className="dash-bg min-h-screen bg-[var(--ds-canvas)] text-[var(--ds-text)] lg:flex">
      <a
        href="#dashboard-main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-[var(--ds-primary)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      {/* Desktop sidebar */}
      <motion.aside
        animate={{ width: collapsed ? 76 : 256 }}
        transition={reduce ? { duration: 0 } : { duration: 0.24, ease: EASE }}
        className="sticky top-0 z-20 hidden h-dvh self-start shrink-0 flex-col border-r border-[var(--ds-border)] bg-[var(--ds-surface)] lg:flex"
      >
        <div className={`flex h-16 items-center border-b border-[var(--ds-border)] px-4 ${collapsed ? 'justify-center' : 'justify-between'}`}>
          <Link href="/dashboard" aria-label="Dashboard home">
            <Logo size="sm" compact={collapsed} />
          </Link>
          {!collapsed && (
            <button
              type="button"
              onClick={toggleCollapsed}
              title="Collapse sidebar"
              aria-label="Collapse sidebar"
              className="grid h-8 w-8 cursor-pointer place-items-center rounded-full text-[var(--ds-text-muted)] transition-[background-color,color,transform] duration-150 hover:bg-[var(--ds-surface-muted)] hover:text-[var(--ds-heading)] active:scale-[0.95]"
            >
              <ChevronsLeft className="h-4 w-4" />
            </button>
          )}
        </div>
        {collapsed && (
          <button
            type="button"
            onClick={toggleCollapsed}
            title="Expand sidebar"
            aria-label="Expand sidebar"
            className="mx-auto mt-3 grid h-8 w-8 cursor-pointer place-items-center rounded-full text-[var(--ds-text-muted)] transition-[background-color,color,transform] duration-150 hover:bg-[var(--ds-surface-muted)] hover:text-[var(--ds-heading)] active:scale-[0.95]"
          >
            <ChevronsLeft className="h-4 w-4 rotate-180" />
          </button>
        )}
        {renderNav(collapsed, 'desk')}
        {account(collapsed)}
      </motion.aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-2 border-b border-[var(--ds-border)] bg-white/80 px-3 backdrop-blur-xl dark:bg-black/80 sm:gap-3 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open navigation"
              className="grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-[var(--ds-border)] bg-[var(--ds-surface)] transition-[border-color,background-color,transform] duration-150 hover:border-[var(--ds-primary)]/40 hover:bg-[var(--ds-primary-soft)] active:scale-[0.96] lg:hidden"
            >
              <Menu className="h-5 w-5 text-[var(--ds-heading)]" />
            </button>
            <Link href="/dashboard" className="lg:hidden" aria-label="Dashboard home">
              <Logo size="sm" compact />
            </Link>
            <button
              type="button"
              onClick={() => openCommandPalette(false)}
              className="group ml-1 hidden h-10 w-[290px] cursor-pointer items-center gap-2.5 rounded-full border border-[var(--ds-border)] bg-[var(--ds-canvas)] px-4 text-left text-[13px] text-[var(--ds-text-muted)] transition-[border-color,background-color,transform] duration-150 hover:border-[var(--ds-primary)]/50 hover:bg-[var(--ds-surface)] active:scale-[0.99] sm:flex lg:w-[360px]"
            >
              <Search className="h-4 w-4 text-[var(--ds-text-muted)] transition-colors group-hover:text-[var(--ds-primary)]" />
              <span className="flex-1 truncate">Search CS courses, DSA, tutorials…</span>
              <span className="kbd">Ctrl K</span>
            </button>
            <button
              type="button"
              onClick={() => openCommandPalette(false)}
              aria-label="Search"
              className="grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-[var(--ds-border)] bg-[var(--ds-surface)] transition-[border-color,transform] duration-150 hover:border-[var(--ds-primary)]/45 active:scale-[0.96] sm:hidden"
            >
              <Search className="h-4 w-4 text-[var(--ds-heading)]" />
            </button>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            {role === 'student' && (
              <>
                <Link
                  href="/dashboard/courses"
                  className="hidden h-9 items-center gap-1.5 rounded-full border border-[var(--ds-border)] bg-[var(--ds-surface)] px-3.5 text-[12.5px] font-semibold text-[var(--ds-heading)] transition-[background-color,border-color,transform] duration-150 hover:border-[var(--ds-primary)]/40 hover:bg-[var(--ds-primary-soft)] active:scale-[0.97] md:inline-flex"
                >
                  <BookOpen className="h-3.5 w-3.5 text-[var(--ds-primary)]" />
                  Courses
                </Link>
                <Link
                  href="/practice"
                  className="hidden h-9 items-center gap-1.5 rounded-full bg-[var(--ds-primary)] px-4 text-[12.5px] font-semibold text-white transition-[background-color,transform] duration-150 hover:bg-[var(--ds-primary-hover)] active:scale-[0.97] sm:inline-flex"
                >
                  <Code2 className="h-3.5 w-3.5" />
                  Practice
                </Link>
              </>
            )}

            {role === 'employer' && (
              <Link
                href="/dashboard/employer/listings/new"
                className="hidden h-9 items-center gap-1.5 rounded-full bg-[var(--ds-primary)] px-4 text-[12.5px] font-semibold text-white transition-[background-color,transform] duration-150 hover:bg-[var(--ds-primary-hover)] active:scale-[0.97] sm:inline-flex"
              >
                <PlusCircle className="h-4 w-4" /> Post a listing
              </Link>
            )}

            {mounted && (
              <button
                type="button"
                onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
                aria-label={resolvedTheme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                title={resolvedTheme === 'dark' ? 'Light mode' : 'Dark mode'}
                className="grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-[var(--ds-border)] bg-[var(--ds-surface)] text-[var(--ds-heading)] transition-[border-color,background-color,transform] duration-150 hover:border-[var(--ds-primary)]/45 hover:bg-[var(--ds-primary-soft)] active:scale-[0.96] lg:h-10 lg:w-10"
              >
                {resolvedTheme === 'dark' ? <Sun className="h-[17px] w-[17px]" /> : <Moon className="h-[17px] w-[17px]" />}
              </button>
            )}

            <div className="relative" ref={notifRef}>
              <button
                type="button"
                onClick={() => setNotifOpen((v) => !v)}
                aria-label={`Notifications${unread ? `, ${unread} unread` : ''}`}
                aria-expanded={notifOpen}
                className="relative grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-[var(--ds-border)] bg-[var(--ds-surface)] text-[var(--ds-heading)] transition-[border-color,background-color,transform] duration-150 hover:border-[var(--ds-primary)]/45 hover:bg-[var(--ds-primary-soft)] active:scale-[0.96] lg:h-10 lg:w-10"
              >
                <Bell className="h-[18px] w-[18px]" />
                {unread > 0 && (
                  <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full border-2 border-[var(--ds-surface)] bg-[var(--ds-primary)] px-1 font-mono text-[10px] font-semibold tabular-nums text-white">
                    {unread > 9 ? '9+' : unread}
                  </span>
                )}
              </button>
              <AnimatePresence>
                {notifOpen && (
                  <motion.div
                    {...pop}
                    style={{ transformOrigin: 'top right' }}
                    className="absolute right-0 top-full z-50 mt-2 w-[min(340px,calc(100vw-1.5rem))] rounded-2xl border border-[var(--ds-border)] bg-[var(--ds-surface)] p-2 shadow-[var(--ds-shadow-lg)]"
                  >
                    <div className="flex items-center justify-between px-2 pb-2 pt-1">
                      <span className="text-[13px] font-bold text-[var(--ds-heading)]">Notifications</span>
                      {unread > 0 && (
                        <form action={markNotificationsRead}>
                          <button type="submit" className="inline-flex cursor-pointer items-center gap-1 text-[12px] font-bold text-[var(--ds-primary)] hover:underline">
                            <CheckCheck className="h-3.5 w-3.5" /> Mark all read
                          </button>
                        </form>
                      )}
                    </div>
                    <div className="max-h-[320px] space-y-1 overflow-y-auto">
                      {notifications.length === 0 && (
                        <div className="px-4 py-8 text-center">
                          <p className="text-[14px] font-semibold text-[var(--ds-heading)]">No notifications yet</p>
                          <p className="mt-1 text-[12.5px] text-[var(--ds-text-muted)]">Updates on your courses and applications show up here.</p>
                        </div>
                      )}
                      {notifications.map((n) => (
                        <Link
                          key={n.id}
                          href={n.link ?? '/dashboard/notifications'}
                          className="flex gap-2.5 rounded-xl p-2.5 text-[12.5px] transition-colors hover:bg-[var(--ds-surface-muted)]"
                        >
                          <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${n.read_at ? 'bg-transparent' : 'bg-[var(--ds-primary)]'}`} />
                          <span className="min-w-0 flex-1">
                            <span className="block font-bold text-[var(--ds-heading)]">{n.title}</span>
                            {n.body && <span className="mt-0.5 block leading-snug text-[var(--ds-text-muted)] line-clamp-2">{n.body}</span>}
                            <span className="mt-1 block text-[11px] font-semibold text-[var(--ds-text-muted)]">{timeAgo(n.created_at)}</span>
                          </span>
                        </Link>
                      ))}
                    </div>
                    <Link
                      href="/dashboard/notifications"
                      className="mt-1 flex items-center justify-center gap-1 rounded-xl py-2 text-[12.5px] font-bold text-[var(--ds-primary)] hover:bg-[var(--ds-primary-soft)]"
                    >
                      View all <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="relative" ref={profileRef}>
              <button
                type="button"
                onClick={() => setProfileOpen((v) => !v)}
                aria-label="Account menu"
                aria-expanded={profileOpen}
                className="flex h-11 cursor-pointer items-center gap-2 rounded-full border border-[var(--ds-border)] bg-[var(--ds-surface)] pl-1.5 pr-2 transition-[border-color,background-color,transform] duration-150 hover:border-[var(--ds-primary)]/45 hover:bg-[var(--ds-surface-muted)] active:scale-[0.97] md:pr-3 lg:h-10"
              >
                <span className="grid h-7 w-7 place-items-center rounded-full bg-[#063992] text-[11px] font-semibold text-white dark:bg-[#006DFF]">
                  {initials}
                </span>
                <span className="hidden max-w-[120px] truncate text-[13px] font-semibold text-[var(--ds-heading)] md:block">
                  {firstName}
                </span>
              </button>
              <AnimatePresence>
                {profileOpen && (
                  <motion.div
                    {...pop}
                    style={{ transformOrigin: 'top right' }}
                    className="absolute right-0 top-full z-50 mt-2 w-[236px] rounded-2xl border border-[var(--ds-border)] bg-[var(--ds-surface)] p-1.5 shadow-[var(--ds-shadow-lg)]"
                  >
                    <div className="mb-1 border-b border-[var(--ds-border)] px-3 py-2">
                      <p className="truncate text-[13px] font-bold text-[var(--ds-heading)]">{name}</p>
                      <p className="truncate text-[11.5px] text-[var(--ds-text-muted)]">{email}</p>
                    </div>
                    <Link
                      href="/dashboard/profile"
                      className="flex items-center gap-2 rounded-lg px-3 py-2 text-[13px] font-semibold text-[var(--ds-heading)] hover:bg-[var(--ds-surface-muted)]"
                    >
                      <User className="h-4 w-4 text-[var(--ds-primary)]" /> Profile
                    </Link>
                    {role === 'student' && (
                      <Link
                        href="/dashboard/learning"
                        className="flex items-center gap-2 rounded-lg px-3 py-2 text-[13px] font-semibold text-[var(--ds-heading)] hover:bg-[var(--ds-surface-muted)]"
                      >
                        <Layers className="h-4 w-4 text-[#059669]" /> My learning
                      </Link>
                    )}
                    <div className="my-1 border-t border-[var(--ds-border)]" />
                    <form action={signOut}>
                      <button
                        type="submit"
                        className="flex w-full cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-left text-[13px] font-semibold text-[var(--ds-danger)] hover:bg-[var(--ds-danger-soft)]"
                      >
                        <LogOut className="h-4 w-4" /> Sign out
                      </button>
                    </form>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </header>

        {/* Mobile drawer */}
        <AnimatePresence>
          {open && (
            <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Navigation">
              <motion.button
                type="button"
                aria-label="Close menu"
                onClick={() => setOpen(false)}
                className="absolute inset-0 bg-[#0F172A]/40 backdrop-blur-[2px]"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
              />
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: 0 }}
                exit={{ x: '-100%' }}
                transition={reduce ? { duration: 0 } : { duration: 0.26, ease: DRAWER_EASE }}
                className="absolute inset-y-0 left-0 flex w-[280px] max-w-[85vw] flex-col border-r border-[var(--ds-border)] bg-[var(--ds-surface)]"
              >
                <div className="flex h-16 items-center justify-between border-b border-[var(--ds-border)] px-4">
                  <Logo size="sm" />
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    aria-label="Close menu"
                    className="press grid h-9 w-9 cursor-pointer place-items-center rounded-full border border-[var(--ds-border)] text-[var(--ds-text-muted)]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
                {renderNav(false, 'mob')}
                {account(false)}
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        <CommandPalette
          key={paletteSession}
          open={paletteOpen}
          instant={paletteInstant}
          onClose={() => setPaletteOpen(false)}
          role={role}
        />

        {announcement && <Announcement text={announcement} />}

        <main id="dashboard-main" className="min-w-0 flex-1 px-4 pt-5 pb-24 sm:px-6 sm:pt-6 lg:px-8 lg:py-7">
          <div className="mx-auto max-w-[1240px]">{children}</div>
        </main>

        {/* Mobile Bottom Thumb Navigation */}
        <nav
          aria-label="Mobile quick navigation"
          className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--ds-border)] bg-white/85 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl dark:bg-black/85 lg:hidden"
        >
          <div className="grid grid-cols-5">
            {mobileQuickLinks.map((item) => {
              const active = item.href === activeHref;
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={`flex min-h-[56px] flex-col items-center justify-center gap-0.5 px-1 text-[11px] transition-colors ${
                    active ? 'font-semibold text-[var(--ds-primary-text)]' : 'font-medium text-[var(--ds-text-muted)] hover:text-[var(--ds-heading)]'
                  }`}
                >
                  <Icon className="h-[18px] w-[18px]" aria-hidden />
                  <span className="max-w-full truncate">{item.label}</span>
                  {active && <span className="h-1 w-4 rounded-full bg-[var(--ds-primary-text)]" aria-hidden />}
                </Link>
              );
            })}
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open full dashboard menu"
              className="flex min-h-[56px] cursor-pointer flex-col items-center justify-center gap-0.5 px-1 text-[11px] font-medium text-[var(--ds-text-muted)] transition-colors hover:text-[var(--ds-heading)]"
            >
              <Menu className="h-[18px] w-[18px]" aria-hidden />
              <span>More</span>
            </button>
          </div>
        </nav>
      </div>
    </div>
  );
}

/* ───────────── Admin announcement banner (dismiss remembered per text) ───────────── */
function Announcement({ text }: { text: string }) {
  const key = `asci:ann:${text.length}:${text.slice(0, 24)}`;
  const hidden = useSyncExternalStore(
    subscribeAnn,
    () => {
      try {
        return localStorage.getItem(key) === '1';
      } catch {
        return false;
      }
    },
    () => true
  );
  if (hidden) return null;
  return (
    <div
      role="status"
      className="flex items-center gap-3 border-b border-[var(--ds-border)] bg-[var(--ds-primary-soft)] px-4 py-2 text-[13px] font-medium text-[var(--ds-heading)] sm:px-6 lg:px-8"
    >
      <Megaphone className="h-4 w-4 shrink-0 text-[var(--ds-primary-text)]" aria-hidden />
      <span className="flex-1">{text}</span>
      <button
        type="button"
        aria-label="Dismiss announcement"
        onClick={() => {
          try {
            localStorage.setItem(key, '1');
            window.dispatchEvent(new Event(ANN_EVENT));
          } catch {
            // Ignore storage failures.
          }
        }}
        className="grid h-7 w-7 cursor-pointer place-items-center rounded-full hover:bg-black/5 dark:hover:bg-white/10"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}

/* ───────────── Command palette (Ctrl/Cmd + K) ───────────── */
function CommandPalette({
  open,
  instant = false,
  onClose,
  role,
}: {
  open: boolean;
  instant?: boolean;
  onClose: () => void;
  role: Role;
}) {
  const router = useRouter();
  const reduce = useReducedMotion();
  const skipMotion = reduce || instant;
  const [q, setQ] = useState('');
  const [idx, setIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const items = useMemo(() => {
    const seen = new Set<string>();
    return NAV[role].flatMap((g) => g.items).filter((i) => (seen.has(i.href) ? false : (seen.add(i.href), true)));
  }, [role]);

  const term = q.trim().toLowerCase();
  const matches = term ? items.filter((i) => i.label.toLowerCase().includes(term)) : items;
  const searches =
    term.length > 1
      ? [
          { label: `Search platform for “${q.trim()}”`, href: `/explore?q=${encodeURIComponent(q.trim())}` },
          { label: `Search courses for “${q.trim()}”`, href: `/dashboard/courses?q=${encodeURIComponent(q.trim())}` },
          ...(role !== 'employer'
            ? [{ label: `Search opportunities for “${q.trim()}”`, href: `/dashboard/opportunities?q=${encodeURIComponent(q.trim())}` }]
            : []),
        ]
      : [];
  const total = searches.length + matches.length;

  const go = (i: number) => {
    const href = i < searches.length ? searches[i].href : matches[i - searches.length]?.href;
    if (href) router.push(href);
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[60] grid place-items-start justify-center px-4 pt-[12vh]"
          role="dialog"
          aria-modal="true"
          aria-label="Search and navigate"
        >
          <motion.button
            type="button"
            aria-label="Close search"
            onClick={onClose}
            className="absolute inset-0 bg-[#0F172A]/35 backdrop-blur-[2px]"
            initial={skipMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={skipMotion ? undefined : { opacity: 0 }}
            transition={{ duration: skipMotion ? 0 : 0.14 }}
          />
          <motion.div
            initial={skipMotion ? false : { opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={skipMotion ? undefined : { opacity: 0, y: -4, scale: 0.97 }}
            transition={{ duration: skipMotion ? 0 : 0.16, ease: EASE }}
            className="relative w-full max-w-[560px] overflow-hidden rounded-2xl border border-[var(--ds-border)] bg-[var(--ds-surface)] shadow-[var(--ds-shadow-lg)]"
          >
            <div className="flex items-center gap-3 border-b border-[var(--ds-border)] px-4">
              <Search className="h-5 w-5 text-[var(--ds-primary)]" />
              <input
                ref={inputRef}
                autoFocus
                value={q}
                onChange={(e) => {
                  setQ(e.target.value);
                  setIdx(0);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowDown') {
                    e.preventDefault();
                    setIdx((i) => Math.min(total - 1, i + 1));
                  } else if (e.key === 'ArrowUp') {
                    e.preventDefault();
                    setIdx((i) => Math.max(0, i - 1));
                  } else if (e.key === 'Enter' && total) {
                    e.preventDefault();
                    go(idx);
                  } else if (e.key === 'Escape') {
                    onClose();
                  }
                }}
                placeholder="Search CS courses, paths, DSA, or pages…"
                className="h-14 flex-1 bg-transparent text-[15px] font-semibold text-[var(--ds-heading)] placeholder:text-[var(--ds-text-muted)] focus:outline-none"
              />
              <span className="kbd">Esc</span>
            </div>
            <ul className="max-h-[50vh] overflow-y-auto p-2" role="listbox">
              {searches.map((sr, n) => (
                <li key={sr.href} role="option" aria-selected={idx === n}>
                  <button
                    type="button"
                    onMouseEnter={() => setIdx(n)}
                    onClick={() => go(n)}
                    className={`flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-left text-[13.5px] font-semibold ${
                      idx === n ? 'bg-[var(--ds-primary-soft)] text-[var(--ds-heading)]' : 'text-[var(--ds-text-muted)]'
                    }`}
                  >
                    <Search className="h-4 w-4 text-[var(--ds-primary)]" />
                    <span className="flex-1 truncate">{sr.label}</span>
                    {idx === n && <CornerDownLeft className="h-4 w-4 text-[var(--ds-text-muted)]" />}
                  </button>
                </li>
              ))}
              {matches.map((item, i) => {
                const n = i + searches.length;
                const Icon = item.icon;
                return (
                  <li key={item.href} role="option" aria-selected={idx === n}>
                    <button
                      type="button"
                      onMouseEnter={() => setIdx(n)}
                      onClick={() => go(n)}
                      className={`flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-left text-[13.5px] font-semibold ${
                        idx === n ? 'bg-[var(--ds-primary-soft)] text-[var(--ds-heading)]' : 'text-[var(--ds-text-muted)]'
                      }`}
                    >
                      <Icon className="h-4 w-4 text-[var(--ds-text-muted)]" />
                      <span className="flex-1">{item.label}</span>
                      {idx === n && <CornerDownLeft className="h-4 w-4 text-[var(--ds-text-muted)]" />}
                    </button>
                  </li>
                );
              })}
              {total === 0 && (
                <li className="px-3 py-8 text-center">
                  <span className="text-[14px] font-semibold text-[var(--ds-text-muted)]">Nothing matches that</span>
                </li>
              )}
            </ul>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
