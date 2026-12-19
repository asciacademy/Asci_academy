'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Briefcase, LogIn, Menu, Search, Sparkles, X } from 'lucide-react';
import { BRAND } from '@/lib/brand';

const NAV_LINKS = [
  { href: '/courses', label: 'Courses' },
  { href: '/paths', label: 'Paths' },
  { href: '/#practice', label: 'Practice' },
  { href: '/#opportunities', label: 'Opportunities' },
  { href: '/#mentors', label: 'Mentors' },
  { href: '/teach', label: 'Teach' },
] as const;

export default function UnstopLandingHeader({ signedIn }: { signedIn: boolean }) {
  const [bannerOpen, setBannerOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-[#0A192D] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      {bannerOpen && (
        <div className="relative z-50 border-b border-[#0B5ED7] bg-[#0A192D] text-white">
          <div className="us-container flex items-center justify-between gap-2 py-2 text-[12.5px] sm:text-[13px]">
            <div className="flex min-w-0 flex-1 items-center justify-center gap-2.5">
              <span className="hidden items-center gap-1 rounded-full bg-[#7C63F1]/25 px-2.5 py-0.5 text-[11px] font-semibold text-[#D8D1FB] sm:inline-flex">
                <Sparkles className="h-3 w-3 text-[#FFC700]" aria-hidden />
                New
              </span>
              <p className="truncate text-white/90">
                <strong className="font-semibold text-[#FFC700]">ASCI Plus</strong> — one-time Course Pass for coding labs, 1:1 mentors &amp; certificates.
              </p>
              <Link
                href="/#pass"
                className="shrink-0 font-semibold text-[#73B2F1] underline decoration-1 underline-offset-4 hover:text-white"
              >
                See details
              </Link>
            </div>
            <button
              type="button"
              onClick={() => setBannerOpen(false)}
              aria-label="Dismiss announcement"
              className="shrink-0 rounded-full p-1 text-white/70 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}

      <header
        id="site-header"
        className="sticky top-0 z-40 border-b border-[#E5E9F0] bg-white/95 backdrop-blur-md transition-transform duration-300 ease-out"
      >
        <div className="us-container flex h-[68px] items-center gap-4">
          {/* Brand */}
          <Link
            href="/"
            aria-label={`${BRAND.name} home`}
            className="inline-flex shrink-0 items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-[#0D6EFD] rounded-lg"
          >
            <Image
              src={BRAND.logo}
              alt=""
              width={36}
              height={34}
              priority
              className="h-8 w-8 rounded-lg object-contain"
            />
            <span className="text-[19px] font-bold tracking-[-0.025em] text-[#112C4D]">
              {BRAND.short}
              <span className="ml-1 font-semibold text-[#0D6EFD]">Academy</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full px-3 py-1.5 text-[13.5px] font-medium text-[#4A5568] transition-colors hover:bg-[#F2F8FE] hover:text-[#0D6EFD] focus-visible:outline-2 focus-visible:outline-[#0D6EFD]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Unstop-style centered Pill Search */}
          <form
            action="/courses"
            role="search"
            className="ml-auto hidden flex-1 max-w-[300px] items-center rounded-full border border-[#E5E9F0] bg-[#F6F8FA] px-3.5 transition-colors focus-within:border-[#0D6EFD] focus-within:bg-white md:flex"
          >
            <label htmlFor="header-search" className="sr-only">
              Search courses and opportunities
            </label>
            <Search className="h-4 w-4 shrink-0 text-[#64748B]" aria-hidden />
            <input
              id="header-search"
              name="q"
              type="search"
              placeholder="Search courses, Python, SQL..."
              className="h-9 min-w-0 flex-1 bg-transparent px-2.5 text-[13.5px] text-[#0A192D] outline-none placeholder:text-[#64748B]"
            />
          </form>

          {/* Right Unstop-style Utility Actions */}
          <div className="ml-auto flex shrink-0 items-center gap-2 md:ml-0">
            <Link
              href="/auth/signup/employer"
              className="us-pill-btn us-btn-outline hidden min-h-[38px] border-[#C2D0E3] bg-[#F2F8FE]/60 px-3.5 text-[13px] md:inline-flex"
            >
              <Briefcase className="h-3.5 w-3.5 text-[#0D6EFD]" aria-hidden />
              <span>For Employers</span>
            </Link>

            {signedIn ? (
              <Link href="/dashboard" className="us-pill-btn us-btn-primary min-h-[36px] px-3.5 text-[13px] sm:min-h-[38px] sm:px-4">
                Dashboard
              </Link>
            ) : (
              <Link href="/auth/login" className="us-pill-btn us-btn-primary min-h-[36px] px-3.5 text-[13px] sm:min-h-[38px] sm:px-4">
                <LogIn className="h-3.5 w-3.5" aria-hidden />
                <span>Login</span>
              </Link>
            )}

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-[#E5E9F0] bg-white text-[#0A192D] lg:hidden cursor-pointer"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-[#E5E9F0] bg-white px-4 py-4 lg:hidden">
            <form
              action="/courses"
              role="search"
              className="mb-3 flex items-center rounded-full border border-[#E5E9F0] bg-[#F6F8FA] px-3.5"
            >
              <Search className="h-4 w-4 text-[#64748B]" aria-hidden />
              <input
                name="q"
                type="search"
                placeholder="Search courses..."
                className="h-10 min-w-0 flex-1 bg-transparent px-2.5 text-[14px] text-[#0A192D] outline-none"
              />
            </form>
            <nav aria-label="Mobile" className="grid grid-cols-2 gap-1.5">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-2 text-[14px] font-medium text-[#112C4D] hover:bg-[#F2F8FE] hover:text-[#0D6EFD]"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="mt-3 flex flex-wrap gap-2 border-t border-[#E5E9F0] pt-3">
              <Link
                href="/auth/signup/employer"
                onClick={() => setMobileOpen(false)}
                className="us-pill-btn us-btn-outline flex-1 text-[13px]"
              >
                For Employers
              </Link>
              {!signedIn && (
                <Link
                  href="/auth/signup"
                  onClick={() => setMobileOpen(false)}
                  className="us-pill-btn us-btn-primary flex-1 text-[13px]"
                >
                  Sign up free
                </Link>
              )}
            </div>
          </div>
        )}
        <div className="scroll-progress h-0.5 origin-left scale-x-0 bg-[#0D6EFD]" aria-hidden />
      </header>
    </>
  );
}
