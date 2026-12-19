"use client"

import React, { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Search, Menu, X, ArrowRight } from "lucide-react"
import { LandingContainer } from "./shared"
import { AsciLogo } from "@/components/asci-logo"
import { ThemeToggle } from "@/components/theme-toggle"
import { cn } from "@/lib/utils"

export interface NavbarProps {
  onSearchClick?: () => void
  user?: {
    id: string
    email?: string
    user_metadata?: { name?: string; full_name?: string }
  } | null
}

export function RedesignNavbar({ onSearchClick, user }: NavbarProps) {
  const pathname = usePathname()
  const loginHref = pathname && pathname !== "/" && pathname !== "/login" && pathname !== "/signup" ? `/login?next=${encodeURIComponent(pathname)}` : "/login"
  const signupHref = pathname && pathname !== "/" && pathname !== "/login" && pathname !== "/signup" ? `/signup?next=${encodeURIComponent(pathname)}` : "/signup"
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const navRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12)
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        onSearchClick?.()
      } else if (e.key === "Escape") {
        setMobileMenuOpen(false)
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [onSearchClick])

  // Exact real routes per Section 11 of LMS Redesign Specification
  const navLinks = [
    { label: "Learn", href: "/courses" },
    { label: "Practice", href: "/dsa" },
    { label: "Projects", href: "/projects" },
    { label: "Challenges", href: "/challenges" },
    { label: "Career", href: "/career" },
  ]

  return (
    <header
      ref={navRef}
      className={cn(
        "sticky top-0 z-40 w-full transition-all duration-200 border-b",
        isScrolled
          ? "bg-white/90 dark:bg-[#0B0E14]/90 backdrop-blur-md border-slate-200/80 dark:border-white/10 shadow-xs"
          : "bg-white dark:bg-[#0B0E14] border-slate-200/60 dark:border-white/5"
      )}
    >
      <LandingContainer>
        <div className="flex items-center justify-between h-16">
          {/* Left: Brand Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C4980]/20 rounded-lg group"
          >
            <AsciLogo size="md" showText={true} />
          </Link>

          {/* Center: Clean, focused navigation links */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {navLinks.map((link) => {
              const isActive =
                pathname === link.href ||
                (link.href !== "/" && pathname?.startsWith(link.href))

              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={cn(
                    "px-3.5 py-1.5 text-sm font-medium rounded-full transition-colors select-none",
                    isActive
                      ? "text-[#1C4980] dark:text-blue-400 bg-blue-50/80 dark:bg-white/5 font-semibold"
                      : "text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100/70 dark:hover:bg-white/5"
                  )}
                >
                  {link.label}
                </Link>
              )
            })}
          </nav>

          {/* Right: Search, Theme Toggle & Auth */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Minimal Search Trigger Pill (⌘K) */}
            <button
              type="button"
              onClick={onSearchClick}
              className="flex items-center gap-2 h-9 px-2.5 sm:px-3 text-xs text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white bg-slate-100/80 hover:bg-slate-200/70 dark:bg-white/5 dark:hover:bg-white/10 rounded-full transition-colors font-sans cursor-pointer border border-transparent hover:border-slate-200 dark:hover:border-white/10"
              aria-label="Search (⌘K)"
              title="Search (⌘K)"
            >
              <Search className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
              <span className="hidden sm:inline font-medium">Search</span>
              <kbd className="hidden sm:inline-flex text-[10px] px-1.5 py-0.5 rounded bg-white dark:bg-black/30 border border-slate-200/80 dark:border-white/10 text-slate-400 font-mono">
                ⌘K
              </kbd>
            </button>

            {/* Theme Toggle */}
            <ThemeToggle />

            {/* Auth Actions: Real authentication state */}
            {user ? (
              <Link
                href="/dashboard"
                className="inline-flex items-center justify-center h-9 px-4 rounded-full text-xs font-bold text-white bg-[#0D6EFD] hover:bg-[#1C49C2] shadow-xs hover:shadow-md transition-all active:scale-[0.98]"
              >
                Dashboard
              </Link>
            ) : (
              <>
                <Link
                  href={loginHref}
                  className="hidden sm:inline-flex text-xs sm:text-sm font-semibold text-slate-700 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white px-3 py-1.5 rounded-full transition-colors"
                >
                  Sign In
                </Link>

                <Link
                  href={signupHref}
                  className="inline-flex items-center justify-center h-9 px-4 rounded-full text-xs font-bold text-white bg-[#0D6EFD] hover:bg-[#1C49C2] shadow-xs hover:shadow-md transition-all active:scale-[0.98]"
                >
                  Get Started
                </Link>
              </>
            )}

            {/* Mobile Hamburger Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white rounded-lg hover:bg-slate-100 dark:hover:bg-white/5 cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </LandingContainer>

      {/* Mobile Drawer (Real routes only per Rule 11) */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-slate-200 dark:border-white/10 bg-white dark:bg-[#0B0E14] px-4 py-4 animate-in slide-in-from-top-2 duration-150 shadow-lg">
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between p-3 rounded-xl text-slate-800 dark:text-slate-200 hover:bg-slate-100/70 dark:hover:bg-white/5 font-medium text-sm transition-colors"
              >
                <span>{link.label}</span>
                <ArrowRight className="w-4 h-4 text-slate-400" />
              </Link>
            ))}

            <div className="pt-3 mt-2 border-t border-slate-200 dark:border-white/10 flex flex-col gap-2">
              {user ? (
                <Link
                  href="/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full h-10 flex items-center justify-center text-sm font-bold text-white bg-[#0D6EFD] hover:bg-[#1C49C2] rounded-xl shadow-xs transition-colors"
                >
                  Go to Dashboard
                </Link>
              ) : (
                <>
                  <Link
                    href={loginHref}
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full h-10 flex items-center justify-center text-sm font-semibold text-slate-800 dark:text-white border border-slate-200 dark:border-white/10 rounded-xl hover:bg-slate-50 dark:hover:bg-white/5 transition-colors"
                  >
                    Sign In
                  </Link>
                  <Link
                    href={signupHref}
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full h-10 flex items-center justify-center text-sm font-bold text-white bg-[#0D6EFD] hover:bg-[#1C49C2] rounded-xl shadow-xs transition-colors"
                  >
                    Get Started
                  </Link>
                </>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
