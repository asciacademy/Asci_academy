'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Award,
  ChevronRight,
  FolderGit2,
  LayoutDashboard,
  Layers,
  Menu,
  Shield,
  Target,
  User,
  X,
} from 'lucide-react';
import Logo from '@/components/Logo';
import { BRAND } from '@/lib/brand';
import { useAuth } from '@/context/auth-context';
import { useUserSettings } from '@/context/user-settings-context';
import { extractFirstName, getInitials } from '@/lib/user-utils';
import { NotificationDropdown } from '@/components/notifications/notification-dropdown';
import { UserMenu } from '@/components/auth/user-menu';
import { EMIL_EASE_DRAWER } from '@/components/motion/EmilMotion';
import { PUBLIC_HEADER_NAV } from '@/lib/navigation';

const NAV_MATCHERS: Record<string, readonly string[]> = {
  Learn: ['/courses', '/learn', '/paths', '/tutorials'],
  Practice: ['/practice', '/dsa', '/sandbox'],
  Build: ['/projects', '/build'],
  Career: ['/opportunities', '/career', '/jobs', '/internships', '/resume', '/applications', '/compete'],
};

const PRIMARY_LINKS = PUBLIC_HEADER_NAV.map((item) => ({
  label: item.label,
  href: item.href,
  match: NAV_MATCHERS[item.label] ?? [item.href],
}));

type MobileExtraLink = {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
};

const MOBILE_MORE_LINKS: MobileExtraLink[] = [
  { label: 'Learning Paths', href: '/paths', icon: Layers },
  { label: 'Projects', href: '/projects', icon: FolderGit2 },
  { label: '474 DSA Sheet', href: '/dsa', icon: Target },
  { label: 'Certificates', href: '/certificates', icon: Award },
];

function useAuthSafe() {
  try {
    return useAuth();
  } catch {
    return {
      user: null,
      profile: null,
      isLoading: false,
      signOut: async () => {},
    };
  }
}

function useUserSettingsSafe() {
  try {
    return useUserSettings();
  } catch {
    return { settings: { avatar: null } };
  }
}

export interface UnifiedNavbarProps {
  /** Optional server-known auth state to prevent SSR guest->user flicker. */
  signedIn?: boolean;
  /** Target ID for skip-to-content link. */
  skipTarget?: string;
}

const emptySubscribe = () => () => {};

export default function UnifiedNavbar({
  signedIn,
  skipTarget = '#main-content',
}: UnifiedNavbarProps = {}) {
  const pathname = usePathname() || '/';
  const reduce = useReducedMotion();
  const { user: authUser, profile: authProfile, isLoading: authLoading, signOut: authSignOut } = useAuthSafe();
  const { settings } = useUserSettingsSafe();

  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null);

  const mobileOpen = mobileOpenPath === pathname;
  const setMobileOpen = useCallback(
    (next: boolean | ((prev: boolean) => boolean)) => {
      setMobileOpenPath((prev) => {
        const currentlyOpen = prev === pathname;
        const shouldOpen = typeof next === 'function' ? next(currentlyOpen) : next;
        return shouldOpen ? pathname : null;
      });
    },
    [pathname],
  );

  const mobileToggleRef = useRef<HTMLButtonElement>(null);

  const demoBypass = useMemo<{
    user: { id: string; email: string; user_metadata: { full_name: string; avatar_url?: string } };
    profile: { id: string; name: string; role: string; rank: string; xp: number; streak_count: number; avatar_url?: string | null };
    isAdmin: boolean;
  } | null>(() => {
    if (!mounted || authUser || typeof document === 'undefined') return null;
    const match = document.cookie.match(/(^| )demo_bypass=([^;]+)/);
    if (!match) return null;
    const isDemoAdmin = match[2] === 'admin';
    return {
      user: {
        id: 'demo-user-id',
        email: isDemoAdmin ? 'admin@asci.edu' : 'fellow@asci.edu',
        user_metadata: {
          full_name: isDemoAdmin ? 'ASCI Administrator' : 'ASCI Fellow',
        },
      },
      profile: {
        id: 'demo-user-id',
        name: isDemoAdmin ? 'ASCI Administrator' : 'ASCI Fellow',
        role: isDemoAdmin ? 'admin' : 'fellow',
        rank: isDemoAdmin ? 'Admin' : 'Fellow',
        xp: 1420,
        streak_count: 5,
        avatar_url: null,
      },
      isAdmin: isDemoAdmin,
    };
  }, [mounted, authUser]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock root scroller without turning <body> into a sticky-breaking container
  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.documentElement.style.overflow = prev;
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
        mobileToggleRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen, setMobileOpen]);

  const isRouteActive = useCallback(
    (patterns: readonly string[]) =>
      patterns.some((route) => {
        if (route === '/') return pathname === '/';
        return pathname === route || pathname.startsWith(`${route}/`);
      }),
    [pathname],
  );

  const resolvedUser = mounted ? authUser || demoBypass?.user || null : null;
  const resolvedProfile = mounted
    ? authProfile ||
      demoBypass?.profile ||
      (resolvedUser
        ? {
            id: resolvedUser.id || 'learner',
            name: resolvedUser.user_metadata?.full_name || resolvedUser.email?.split('@')[0] || 'Learner',
            role: 'student',
            rank: 'Engineer',
            xp: 0,
            streak_count: 0,
            avatar_url: resolvedUser.user_metadata?.avatar_url || null,
          }
        : null)
    : null;

  const effectiveSignedIn = mounted ? Boolean(resolvedUser) : Boolean(signedIn);
  const isResolvingClientAuth = !mounted && signedIn === undefined && authLoading;
  const isAdmin = Boolean(
    mounted &&
      (authProfile?.role === 'admin' || authProfile?.role === 'super_admin' || demoBypass?.isAdmin),
  );

  const displayName = extractFirstName(resolvedProfile, resolvedUser?.user_metadata, resolvedUser?.email);
  const userInitials = getInitials(displayName);
  const navAvatar =
    resolvedProfile?.avatar_url || settings?.avatar || resolvedUser?.user_metadata?.avatar_url || null;
  const userRoleBadge = isAdmin
    ? 'Admin'
    : resolvedProfile?.role === 'fellow'
      ? 'Fellow'
      : resolvedProfile?.rank || 'Engineer';

  const loginHref =
    pathname &&
    pathname !== '/' &&
    !pathname.startsWith('/auth/') &&
    pathname !== '/login' &&
    pathname !== '/signup'
      ? `/auth/login?next=${encodeURIComponent(pathname)}`
      : '/auth/login';

  const handleSignOut = async () => {
    try {
      if (typeof document !== 'undefined' && document.cookie.includes('demo_bypass')) {
        document.cookie = 'demo_bypass=; path=/; max-age=0';
      }
      await authSignOut();
    } catch (err) {
      console.warn('Sign out error:', err);
    }
  };

  const handleSkipToContent = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const preferredId = skipTarget.replace(/^#/, '');
    const target =
      document.getElementById(preferredId) ||
      document.getElementById('main-content') ||
      document.getElementById('academy-main') ||
      document.querySelector('main');
    if (target) {
      e.preventDefault();
      if (!target.hasAttribute('tabindex')) {
        target.setAttribute('tabindex', '-1');
      }
      target.focus({ preventScroll: false });
      target.scrollIntoView({ behavior: 'auto', block: 'start' });
    }
  };

  return (
    <>
      <a
        href={skipTarget}
        onClick={handleSkipToContent}
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[70] focus:rounded-lg focus:bg-[#0D6EFD] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:outline-none"
      >
        Skip to content
      </a>

      <header
        className={`sticky top-0 z-40 w-full border-b bg-white/95 backdrop-blur-md transition-colors duration-150 ${
          scrolled ? 'border-[#CBD5E1]' : 'border-[#E2E8F0]'
        }`}
      >
        <div className="mx-auto flex h-[68px] w-full max-w-[1240px] items-center justify-between gap-3 px-4 sm:px-6 lg:gap-5 lg:px-8">
          {/* Left: Brand + Primary Links */}
          <div className="flex min-w-0 items-center gap-6 lg:gap-8">
            <Link
              href={effectiveSignedIn ? '/dashboard' : '/'}
              aria-label={effectiveSignedIn ? `${BRAND.name} dashboard` : `${BRAND.name} home`}
              className="inline-flex min-h-[44px] shrink-0 items-center rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D6EFD]"
            >
              <Logo size="sm" />
            </Link>

            <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex xl:gap-1.5">
              {PRIMARY_LINKS.map((item) => {
                const active = isRouteActive(item.match);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    className={`relative inline-flex h-9 items-center whitespace-nowrap rounded-full px-3.5 text-[13.5px] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D6EFD] ${
                      active
                        ? 'bg-[#EFF6FF] font-semibold text-[#0D6EFD]'
                        : 'font-medium text-[#334155] hover:bg-[#F6F8FA] hover:text-[#0D6EFD]'
                    }`}
                  >
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Right: Auth / Account + Mobile Toggle */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">

            {effectiveSignedIn ? (
              <div className="flex items-center gap-1.5">
                {mounted && resolvedUser ? (
                  <>
                    <div className="hidden sm:block">
                      <NotificationDropdown />
                    </div>
                    <Link
                      href="/dashboard"
                      className={`hidden h-9 items-center whitespace-nowrap rounded-full px-3.5 text-[13.5px] transition-colors duration-150 lg:inline-flex ${
                        isRouteActive(['/dashboard'])
                          ? 'bg-[#EFF6FF] font-semibold text-[#0D6EFD]'
                          : 'font-medium text-[#475569] hover:bg-[#F6F8FA] hover:text-[#0F172A]'
                      }`}
                    >
                      Dashboard
                    </Link>
                    <UserMenu
                      user={resolvedUser}
                      userProfile={resolvedProfile}
                      isAdmin={isAdmin}
                      displayName={displayName}
                      userInitials={userInitials}
                      navAvatar={navAvatar}
                      userRoleBadge={userRoleBadge}
                      onSignOut={handleSignOut}
                    />
                  </>
                ) : (
                  <Link
                    href="/dashboard"
                    className="hidden h-9 items-center whitespace-nowrap rounded-full bg-[#0D6EFD] px-4 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#0B5ED7] sm:inline-flex"
                  >
                    Dashboard
                  </Link>
                )}
              </div>
            ) : isResolvingClientAuth ? (
              <div className="hidden h-9 w-[144px] animate-pulse rounded-full bg-[#F1F5F9] sm:block" aria-hidden="true" />
            ) : (
              <div className="hidden items-center gap-2 sm:flex">
                <Link
                  href={loginHref}
                  className="inline-flex h-9 items-center whitespace-nowrap rounded-full border border-[#CBD5E1] bg-white px-4 text-[13.5px] font-semibold text-[#0F172A] transition-colors duration-150 hover:border-[#0D6EFD] hover:bg-[#F5F9FF] hover:text-[#0D6EFD] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D6EFD]"
                >
                  Log in
                </Link>
                <Link
                  href="/auth/signup"
                  className="inline-flex h-9 items-center whitespace-nowrap rounded-full bg-[#0D6EFD] px-4 text-[13.5px] font-semibold text-white transition-colors duration-150 hover:bg-[#0B5ED7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D6EFD]"
                >
                  Join free
                </Link>
              </div>
            )}

            <button
              ref={mobileToggleRef}
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-expanded={mobileOpen}
              aria-controls="asci-mobile-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="grid h-11 w-11 cursor-pointer place-items-center rounded-lg text-[#0F172A] transition-colors hover:bg-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D6EFD] lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Clean Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-x-0 bottom-0 top-[65px] z-50 lg:hidden">
            <motion.div
              aria-hidden="true"
              initial={reduce ? { opacity: 1 } : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0 }}
              transition={{ duration: 0.15 }}
              onClick={() => setMobileOpen(false)}
              className="absolute inset-0 bg-[#0F172A]/20"
            />

            <motion.nav
              id="asci-mobile-drawer"
              aria-label="Mobile navigation"
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: EMIL_EASE_DRAWER }}
              className="relative max-h-[calc(100dvh-65px)] overflow-y-auto border-b border-[#E2E8F0] bg-white px-4 py-5 shadow-[0_16px_40px_-16px_rgba(15,23,42,0.14)]"
            >
              <div className="mx-auto max-w-[560px] space-y-5">
                {/* Primary Destinations */}
                <div className="divide-y divide-[#F1F5F9]">
                  {PRIMARY_LINKS.map((item) => {
                    const active = isRouteActive(item.match);
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        aria-current={active ? 'page' : undefined}
                        className={`flex min-h-[44px] items-center justify-between py-2.5 text-[15px] transition-colors ${
                          active
                            ? 'font-semibold text-[#0D6EFD]'
                            : 'font-medium text-[#0F172A] hover:text-[#0D6EFD]'
                        }`}
                      >
                        <span>{item.label}</span>
                        <ChevronRight
                          className={`h-4 w-4 ${active ? 'text-[#0D6EFD]' : 'text-[#94A3B8]'}`}
                          aria-hidden="true"
                        />
                      </Link>
                    );
                  })}
                </div>

                {/* Secondary Destinations */}
                <div className="border-t border-[#E2E8F0] pt-4">
                  <p className="mb-2 text-[12px] font-medium text-[#64748B]">Explore</p>
                  <div className="grid grid-cols-2 gap-1">
                    {MOBILE_MORE_LINKS.map((link) => {
                      const Icon = link.icon;
                      const active = isRouteActive([link.href]);
                      return (
                        <Link
                          key={link.href}
                          href={link.href}
                          onClick={() => setMobileOpen(false)}
                          className={`flex min-h-[40px] items-center gap-2 rounded-lg px-2 py-1.5 text-[13.5px] transition-colors ${
                            active
                              ? 'bg-[#F5F9FF] font-semibold text-[#0D6EFD]'
                              : 'font-medium text-[#475569] hover:bg-[#F8FAFC] hover:text-[#0F172A]'
                          }`}
                        >
                          <Icon
                            className={`h-4 w-4 shrink-0 ${active ? 'text-[#0D6EFD]' : 'text-[#64748B]'}`}
                            aria-hidden="true"
                          />
                          <span className="truncate">{link.label}</span>
                        </Link>
                      );
                    })}
                  </div>
                </div>

                {/* Account */}
                {effectiveSignedIn ? (
                  <div className="space-y-3 border-t border-[#E2E8F0] pt-4">
                    {mounted && resolvedUser && (
                      <div className="flex items-center justify-between px-1">
                        <div className="flex items-center gap-2.5">
                          <span className="grid h-8 w-8 place-items-center rounded-full bg-[#EFF6FF] text-xs font-bold text-[#0D6EFD]">
                            {userInitials}
                          </span>
                          <div>
                            <p className="text-[13.5px] font-semibold text-[#0F172A]">{displayName}</p>
                            <p className="text-[11.5px] text-[#64748B]">{userRoleBadge}</p>
                          </div>
                        </div>
                      </div>
                    )}
                    <div className="grid grid-cols-2 gap-2.5">
                      <Link
                        href="/dashboard"
                        onClick={() => setMobileOpen(false)}
                        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#0D6EFD] px-3 text-[13.5px] font-semibold text-white"
                      >
                        <LayoutDashboard className="h-4 w-4" aria-hidden="true" />
                        <span>Dashboard</span>
                      </Link>
                      <Link
                        href="/profile"
                        onClick={() => setMobileOpen(false)}
                        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#E2E8F0] bg-white px-3 text-[13.5px] font-semibold text-[#0F172A]"
                      >
                        <User className="h-4 w-4" aria-hidden="true" />
                        <span>Profile</span>
                      </Link>
                    </div>
                    {isAdmin && (
                      <Link
                        href="/admin"
                        onClick={() => setMobileOpen(false)}
                        className="flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3 text-[13.5px] font-semibold text-red-700"
                      >
                        <Shield className="h-4 w-4" aria-hidden="true" />
                        <span>Admin Console</span>
                      </Link>
                    )}
                  </div>
                ) : (
                  <div className="flex gap-2.5 border-t border-[#E2E8F0] pt-4 sm:hidden">
                    <Link
                      href={loginHref}
                      onClick={() => setMobileOpen(false)}
                      className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[14px] font-semibold text-[#0F172A]"
                    >
                      Log in
                    </Link>
                    <Link
                      href="/auth/signup"
                      onClick={() => setMobileOpen(false)}
                      className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-lg bg-[#0D6EFD] text-[14px] font-semibold text-white"
                    >
                      Join free
                    </Link>
                  </div>
                )}
              </div>
            </motion.nav>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
