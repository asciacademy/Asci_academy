"use client"

import React, { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ThemeToggle } from "@/components/theme-toggle"
import { useAuth } from "@/context/auth-context"

export function StitchLandingNavbar() {
  const pathname = usePathname() || ""
  const loginHref = pathname && pathname !== "/" && pathname !== "/login" && pathname !== "/signup" ? `/login?next=${encodeURIComponent(pathname)}` : "/login"
  const signupHref = pathname && pathname !== "/" && pathname !== "/login" && pathname !== "/signup" ? `/signup?next=${encodeURIComponent(pathname)}` : "/signup"
  const { user } = useAuth()
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-surface-container-lowest/90 dark:bg-card/90 backdrop-blur-xl shadow-xs border-b border-outline-variant/30 py-3"
          : "bg-surface-container-lowest/60 dark:bg-background/60 backdrop-blur-md py-4 sm:py-5"
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo & Tagline */}
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center text-white shadow-xs group-hover:scale-105 transition-transform">
              <span className="font-extrabold text-base tracking-wider font-mono">A</span>
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-base tracking-tight text-on-surface">ASCI</span>
                <span className="text-xs px-1.5 py-0.2 rounded bg-secondary-container text-on-secondary-container font-bold font-mono">
                  ACADEMY
                </span>
              </div>
              <span className="text-[10px] text-on-surface-variant font-medium hidden sm:inline">
                by Gravit Systems
              </span>
            </div>
          </Link>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 bg-surface-container-low/70 dark:bg-muted/50 p-1 rounded-full border border-outline-variant/20 shadow-2xs">
          <Link
            href="/courses"
            className="px-3.5 py-1.5 rounded-full text-xs font-semibold text-on-surface-variant hover:text-on-surface hover:bg-surface-container-lowest dark:hover:bg-card transition-all"
          >
            Learn &amp; Courses
          </Link>
          <Link
            href="/dsa"
            className="px-3.5 py-1.5 rounded-full text-xs font-semibold text-on-surface-variant hover:text-on-surface hover:bg-surface-container-lowest dark:hover:bg-card transition-all"
          >
            Practice &amp; DSA
          </Link>
          <Link
            href="/axel"
            className="px-3.5 py-1.5 rounded-full text-xs font-semibold text-primary hover:bg-primary-fixed transition-all flex items-center gap-1"
          >
            <span className="material-symbols-outlined text-[15px]">smart_toy</span>
            <span>Axel AI</span>
          </Link>
          <Link
            href="/career"
            className="px-3.5 py-1.5 rounded-full text-xs font-semibold text-on-surface-variant hover:text-on-surface hover:bg-surface-container-lowest dark:hover:bg-card transition-all"
          >
            Career &amp; Jobs
          </Link>
          <Link
            href="/competitions"
            className="px-3.5 py-1.5 rounded-full text-xs font-semibold text-on-surface-variant hover:text-on-surface hover:bg-surface-container-lowest dark:hover:bg-card transition-all flex items-center gap-1"
          >
            <span>Compete</span>
            <span className="px-1.5 py-0.2 rounded-full bg-secondary-container text-[10px] font-bold text-on-secondary-container">
              Live
            </span>
          </Link>
          <Link
            href="/certificates"
            className="px-3.5 py-1.5 rounded-full text-xs font-semibold text-on-surface-variant hover:text-on-surface hover:bg-surface-container-lowest dark:hover:bg-card transition-all"
          >
            Credentials
          </Link>
        </nav>

        {/* Right CTA / Action Area */}
        <div className="flex items-center gap-2.5">
          <ThemeToggle />

          {user ? (
            <Link
              href="/"
              className="px-4 py-2 rounded-full bg-primary hover:bg-primary-container text-white text-xs font-bold transition-all shadow-xs flex items-center gap-1.5 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[16px]">dashboard</span>
              <span>Student Workspace</span>
            </Link>
          ) : (
            <>
              <Link
                href={loginHref}
                className="hidden sm:inline-flex px-4 py-2 rounded-full text-xs font-bold text-on-surface hover:bg-surface-container-low transition-colors"
              >
                Sign In
              </Link>
              <Link
                href={signupHref}
                className="px-5 py-2 rounded-full bg-primary-container hover:bg-primary text-white text-xs font-bold transition-all shadow-xs hover:shadow-md flex items-center gap-1.5 cursor-pointer"
              >
                <span>Enroll Free</span>
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </Link>
            </>
          )}

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle Navigation"
            className="lg:hidden w-9 h-9 rounded-full bg-surface-container-low flex items-center justify-center text-on-surface cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">
              {mobileMenuOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden px-4 pt-3 pb-6 bg-surface-container-lowest dark:bg-card border-b border-outline-variant/30 space-y-2 animate-in slide-in-from-top-4 duration-200">
          <Link
            href="/courses"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center justify-between p-2.5 rounded-xl hover:bg-surface-container text-xs font-bold text-on-surface"
          >
            <span>Learn &amp; Curriculum Catalog</span>
            <span className="material-symbols-outlined text-[16px]">chevron_right</span>
          </Link>
          <Link
            href="/dsa"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center justify-between p-2.5 rounded-xl hover:bg-surface-container text-xs font-bold text-on-surface"
          >
            <span>Practice &amp; DSA Arena</span>
            <span className="material-symbols-outlined text-[16px]">chevron_right</span>
          </Link>
          <Link
            href="/axel"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center justify-between p-2.5 rounded-xl hover:bg-surface-container text-xs font-bold text-primary"
          >
            <span>Axel AI Studio</span>
            <span className="material-symbols-outlined text-[16px]">chevron_right</span>
          </Link>
          <Link
            href="/career"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center justify-between p-2.5 rounded-xl hover:bg-surface-container text-xs font-bold text-on-surface"
          >
            <span>Career &amp; Placement Intelligence</span>
            <span className="material-symbols-outlined text-[16px]">chevron_right</span>
          </Link>
          <Link
            href="/competitions"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center justify-between p-2.5 rounded-xl hover:bg-surface-container text-xs font-bold text-on-surface"
          >
            <span>Compete &amp; National Hackathons</span>
            <span className="material-symbols-outlined text-[16px]">chevron_right</span>
          </Link>
          <Link
            href="/certificates"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center justify-between p-2.5 rounded-xl hover:bg-surface-container text-xs font-bold text-on-surface"
          >
            <span>Verifiable On-Chain Credentials</span>
            <span className="material-symbols-outlined text-[16px]">chevron_right</span>
          </Link>

          {!user && (
            <div className="pt-3 border-t border-outline-variant/20 flex gap-2">
              <Link
                href={loginHref}
                onClick={() => setMobileMenuOpen(false)}
                className="flex-1 py-2 text-center rounded-full bg-surface-container-low text-xs font-bold text-on-surface"
              >
                Sign In
              </Link>
              <Link
                href={signupHref}
                onClick={() => setMobileMenuOpen(false)}
                className="flex-1 py-2 text-center rounded-full bg-primary-container text-white text-xs font-bold"
              >
                Get Started Free
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  )
}
