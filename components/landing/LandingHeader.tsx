'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { ArrowRight, ChevronRight, Menu, Sparkles, X } from 'lucide-react';
import Logo from '@/components/Logo';
import { BRAND } from '@/lib/brand';

const LINKS = [
  { href: '/courses', label: 'Courses', group: 'Learn' },
  { href: '/paths', label: 'Paths', group: 'Learn' },
  { href: '/#live', label: 'Live classes', group: 'Learn' },
  { href: '/#pass', label: 'Pricing', group: 'Platform' },
  { href: '/#careers', label: 'Careers', group: 'Platform' },
  { href: '/teach', label: 'Teach', group: 'Platform' },
] as const;

const MOBILE_GROUPS = [
  { label: 'Learn', items: LINKS.filter((l) => l.group === 'Learn') },
  { label: 'Platform', items: LINKS.filter((l) => l.group === 'Platform') },
];

function Actions({
  signedIn,
  mobile = false,
  werkstatt = false,
}: {
  signedIn: boolean;
  mobile?: boolean;
  werkstatt?: boolean;
}) {
  if (werkstatt) {
    if (signedIn) {
      return (
        <Link
          href="/dashboard"
          className={`hm-btn hm-btn-ink min-h-[40px] px-4 text-[13px] ${mobile ? 'w-full' : ''}`}
        >
          Dashboard
        </Link>
      );
    }
    return (
      <>
        <Link
          href="/auth/login"
          className={`text-[14px] font-semibold text-[var(--hm-ink)] transition-colors hover:text-[var(--hm-blue)] focus-visible:outline-2 focus-visible:outline-[var(--hm-blue)] ${
            mobile ? 'w-full border-2 border-[var(--hm-ink)] py-2.5 text-center' : 'px-2 py-1.5'
          }`}
        >
          Sign in
        </Link>
        <Link
          href="/auth/signup"
          className={`hm-btn hm-btn-ink min-h-[40px] px-4 text-[13px] ${mobile ? 'w-full' : ''}`}
        >
          Start learning
        </Link>
      </>
    );
  }

  if (signedIn) {
    return (
      <Link
        href="/dashboard"
        className={`doodle-btn doodle-btn-primary doodle-btn-sm px-4 ${mobile ? 'w-full justify-center' : ''}`}
      >
        Dashboard
        <ArrowRight className="h-3.5 w-3.5" />
      </Link>
    );
  }

  return (
    <>
      <Link
        href="/auth/login"
        className={`rounded-lg px-3.5 py-2 text-[14px] font-medium text-navy-soft transition-colors duration-150 hover:bg-paper-2 hover:text-navy focus-visible:outline-2 focus-visible:outline-blue ${
          mobile ? 'w-full border border-line text-center' : ''
        }`}
      >
        Sign in
      </Link>
      <Link
        href="/auth/signup"
        className={`press inline-flex items-center justify-center gap-1.5 rounded-lg bg-blue px-4 text-[13.5px] font-semibold text-white shadow-glass-glow-blue transition-colors duration-150 hover:bg-blue-dark ${
          mobile ? 'h-10 w-full' : 'h-9'
        }`}
      >
        Start learning
        <ArrowRight className="h-3.5 w-3.5" />
      </Link>
    </>
  );
}

export default function LandingHeader({
  signedIn = false,
  variant = 'default',
}: {
  signedIn?: boolean;
  variant?: 'default' | 'werkstatt';
}) {
  const [bannerVisible, setBannerVisible] = useState(true);
  const pathname = usePathname();
  const isWerkstatt = variant === 'werkstatt';

  const isActive = (href: string) => {
    if (href.startsWith('/#')) return false;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  if (isWerkstatt) {
    return (
      <>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-[var(--hm-ink)] focus:px-4 focus:py-2.5 focus:text-sm focus:font-bold focus:text-[var(--hm-paper-3)]"
        >
          Skip to content
        </a>

        {bannerVisible && (
          <div className="relative z-50 border-b-2 border-[var(--hm-ink)] bg-[var(--hm-ink)] text-[var(--hm-paper-3)]">
            <div className="hm-container relative flex items-center justify-center gap-4 py-2 pr-10 text-center text-[13px]">
              <p className="truncate">
                <strong className="font-bold text-[var(--hm-yellow)]">ASCI Plus</strong> coming soon, optional one-time pass for labs and certificates.
              </p>
              <Link
                href="/#pass"
                className="shrink-0 font-semibold text-[var(--hm-paper-3)] underline decoration-2 underline-offset-4 hover:text-[var(--hm-yellow)]"
              >
                See details
              </Link>
              <button
                type="button"
                onClick={() => setBannerVisible(false)}
                aria-label="Dismiss announcement"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[var(--hm-paper-3)]/70 transition-colors hover:text-[var(--hm-paper-3)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        <header
          id="site-header"
          className="sticky top-0 z-50 border-b-2 border-[var(--hm-ink)] bg-[var(--hm-paper)] transition-transform duration-300 ease-out"
        >
          <div className="hm-container flex h-16 items-center gap-6">
            <Link
              href="/"
              aria-label="ASCI Academy home"
              className="inline-flex shrink-0 items-center gap-2.5"
            >
              <Image
                src={BRAND.logo}
                alt=""
                width={32}
                height={30}
                priority
                className="h-7 w-7 border border-[var(--hm-ink)] bg-[var(--hm-paper-3)] object-contain p-0.5"
              />
              <span className="font-[family-name:var(--hm-display)] text-[18px] font-bold uppercase tracking-[-0.01em] text-[var(--hm-ink)]">
                ASCI Academy
              </span>
            </Link>

            <nav aria-label="Main" className="ml-auto hidden items-center gap-6 lg:flex">
              {LINKS.map((l) => {
                const active = isActive(l.href);
                return (
                  <Link
                    key={l.href}
                    href={l.href}
                    aria-current={active ? 'page' : undefined}
                    className={`py-1 text-[14px] font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[var(--hm-blue)] ${
                      active
                        ? 'text-[var(--hm-blue)] underline decoration-2 underline-offset-4'
                        : 'text-[var(--hm-ink-2)] hover:text-[var(--hm-ink)] hover:underline hover:decoration-2 hover:underline-offset-4'
                    }`}
                  >
                    {l.label}
                  </Link>
                );
              })}
            </nav>

            <div className="hidden items-center gap-3 border-l-2 border-[var(--hm-ink)] pl-5 lg:flex">
              <Actions signedIn={signedIn} werkstatt />
            </div>

            <details className="group relative ml-auto lg:hidden">
              <summary
                aria-label="Open menu"
                className="flex h-10 w-10 cursor-pointer list-none items-center justify-center border-2 border-[var(--hm-ink)] bg-[var(--hm-paper-3)] text-[var(--hm-ink)] [&::-webkit-details-marker]:hidden"
              >
                <Menu className="h-5 w-5 group-open:hidden" />
                <X className="hidden h-5 w-5 group-open:block" />
              </summary>

              <div className="absolute right-0 top-12 z-50 flex w-72 flex-col border-2 border-[var(--hm-ink)] bg-[var(--hm-paper-3)] p-4">
                <div className="space-y-4 divide-y divide-[var(--hm-rule)]">
                  {MOBILE_GROUPS.map((group, idx) => (
                    <div key={group.label} className={idx > 0 ? 'pt-3' : ''}>
                      <p className="pb-1.5 text-[12px] font-bold text-[var(--hm-muted)]">
                        {group.label}
                      </p>
                      <div className="flex flex-col gap-1">
                        {group.items.map((l) => (
                          <Link
                            key={l.href}
                            href={l.href}
                            className="flex items-center justify-between py-1.5 text-[14.5px] font-semibold text-[var(--hm-ink)] hover:text-[var(--hm-blue)]"
                          >
                            <span>{l.label}</span>
                            <ChevronRight className="h-4 w-4 text-[var(--hm-muted)]" aria-hidden />
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex flex-col gap-2 border-t-2 border-[var(--hm-ink)] pt-4">
                  <Actions signedIn={signedIn} mobile werkstatt />
                </div>
              </div>
            </details>
          </div>
          <div className="scroll-progress h-0.5 origin-left scale-x-0 bg-[var(--hm-blue)]" aria-hidden />
        </header>
      </>
    );
  }

  return (
    <>
      <style>{`
        @keyframes navMenuSlideDown {
          from {
            opacity: 0;
            transform: translateY(-8px) scale(0.98);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        details[open] > .mobile-nav-panel {
          animation: navMenuSlideDown 200ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
      `}</style>

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-navy focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-glass-lg"
      >
        Skip to content
      </a>

      {bannerVisible && (
        <div className="relative z-50 border-b border-white/10 bg-navy-deep text-white">
          <div className="mx-auto flex max-w-[1240px] items-center justify-center gap-3 px-10 py-2 text-center text-[12.5px] font-medium sm:text-[13px]">
            <span className="hidden items-center gap-1 rounded-full border border-blue-400/30 bg-blue/25 px-2 py-0.5 text-[11px] font-semibold text-blue-200 sm:inline-flex">
              <Sparkles className="h-3 w-3" aria-hidden />
              New
            </span>
            <p className="truncate text-white/90">
              <span className="sm:hidden">New: </span>
              <strong className="font-semibold text-white">ASCI Plus</strong> coming soon — all-access labs, mentor priority &amp; certificates
            </p>
            <Link
              href="/#pass"
              className="group inline-flex shrink-0 items-center gap-1 font-semibold text-blue-300 transition-colors hover:text-white"
            >
              Learn more
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
            </Link>
            <button
              type="button"
              onClick={() => setBannerVisible(false)}
              aria-label="Dismiss announcement"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-white/60 transition-colors hover:bg-white/10 hover:text-white sm:right-5"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}

      <header
        id="site-header"
        className="glass-navbar sticky top-0 z-50 transition-transform duration-300 ease-out"
      >
        <div className="mx-auto flex h-16 max-w-[1240px] items-center gap-4 px-4 sm:px-6">
          <Link href="/" aria-label="ASCI Academy home" className="shrink-0">
            <Logo size="sm" />
          </Link>

          <span className="hidden h-5 w-px bg-line lg:block" aria-hidden />

          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {LINKS.map((l) => {
              const active = isActive(l.href);
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  aria-current={active ? 'page' : undefined}
                  className={`relative rounded-lg px-3 py-1.5 text-[14px] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-blue ${
                    active
                      ? 'bg-blue-soft/85 font-semibold text-blue'
                      : 'text-navy-muted hover:bg-paper-2/90 hover:text-navy'
                  }`}
                >
                  {l.label}
                  {active && (
                    <span
                      aria-hidden
                      className="absolute inset-x-3 -bottom-[11px] h-0.5 rounded-full bg-blue"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="ml-auto hidden items-center gap-2.5 lg:flex">
            <Actions signedIn={signedIn} />
          </div>

          <details className="group relative ml-auto lg:hidden">
            <summary
              aria-label="Open menu"
              className="flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-xl border border-line-strong bg-white text-navy shadow-glass-xs transition-colors hover:bg-paper-2 [&::-webkit-details-marker]:hidden"
            >
              <Menu className="h-5 w-5 group-open:hidden" />
              <X className="hidden h-5 w-5 group-open:block" />
            </summary>

            <div className="mobile-nav-panel glass-dropdown absolute right-0 top-12 flex w-72 origin-top-right flex-col p-3.5">
              <div className="space-y-3 divide-y divide-line">
                {MOBILE_GROUPS.map((group, idx) => (
                  <div key={group.label} className={idx > 0 ? 'pt-3' : ''}>
                    <p className="px-2.5 pb-1.5 text-[11.5px] font-semibold text-navy-subtle">
                      {group.label}
                    </p>
                    <div className="flex flex-col gap-0.5">
                      {group.items.map((l) => {
                        const active = isActive(l.href);
                        return (
                          <Link
                            key={l.href}
                            href={l.href}
                            aria-current={active ? 'page' : undefined}
                            className={`flex items-center justify-between rounded-lg px-2.5 py-2 text-[14px] font-medium transition-colors ${
                              active
                                ? 'bg-blue-soft text-blue font-semibold'
                                : 'text-navy-soft hover:bg-paper-2 hover:text-navy'
                            }`}
                          >
                            <span>{l.label}</span>
                            <ChevronRight className="h-3.5 w-3.5 text-navy-subtle" aria-hidden />
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-3 flex flex-col gap-2 border-t border-line pt-3">
                <Actions signedIn={signedIn} mobile />
              </div>
            </div>
          </details>
        </div>
        <div className="scroll-progress h-0.5 origin-left scale-x-0 bg-blue" aria-hidden />
      </header>
    </>
  );
}
