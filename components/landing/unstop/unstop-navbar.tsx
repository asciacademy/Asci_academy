"use client"

import React, { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  Search,
  Menu,
  X,
  Briefcase,
  Trophy,
  BookOpen,
  Code2,
  GraduationCap,
  Users,
  Building2,
  ChevronDown,
  Sparkles,
} from "lucide-react"
import { AsciLogo } from "@/components/asci-logo"
import { cn } from "@/lib/utils"

export interface UnstopNavbarProps {
  onSearchClick?: () => void
}

const NAV_ITEMS = [
  {
    label: "Internships",
    href: "/internships",
    icon: Briefcase,
    description: "Verified engineering internships",
  },
  {
    label: "Jobs",
    href: "/jobs",
    icon: Building2,
    description: "Full-time & campus roles",
  },
  {
    label: "Competitions",
    href: "/competitions",
    icon: Trophy,
    description: "Hackathons, quizzes & contests",
    badge: "Live",
  },
  {
    label: "Mentorships",
    href: "/community",
    icon: Users,
    description: "1:1 guidance from engineers",
  },
  {
    label: "Courses",
    href: "/courses",
    icon: BookOpen,
    description: "47 engineering tracks",
  },
  {
    label: "Practice",
    href: "/dsa",
    icon: Code2,
    description: "470+ DSA problems",
  },
]

export function UnstopNavbar({ onSearchClick }: UnstopNavbarProps) {
  const pathname = usePathname()
  const loginHref = pathname && pathname !== "/" && pathname !== "/login" && pathname !== "/signup" ? `/login?next=${encodeURIComponent(pathname)}` : "/login"
  const signupHref = pathname && pathname !== "/" && pathname !== "/login" && pathname !== "/signup" ? `/signup?next=${encodeURIComponent(pathname)}` : "/signup"
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [exploreOpen, setExploreOpen] = useState(false)
  const exploreRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        onSearchClick?.()
      }
      if (e.key === "Escape") {
        setMobileOpen(false)
        setExploreOpen(false)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [onSearchClick])

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (exploreRef.current && !exploreRef.current.contains(e.target as Node)) {
        setExploreOpen(false)
      }
    }
    document.addEventListener("mousedown", onClick)
    return () => document.removeEventListener("mousedown", onClick)
  }, [])

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b border-[#E2E2E2] transition-shadow duration-200",
        scrolled ? "bg-white/95 backdrop-blur-md shadow-[0_1px_3px_rgba(0,0,0,0.06)]" : "bg-white"
      )}
    >
      <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center gap-3 lg:gap-5">
        <Link href="/" className="shrink-0 flex items-center gap-2" aria-label="ASCI Academy home">
          <AsciLogo size="md" showText />
        </Link>

        {/* Desktop nav — Unstop mega pattern */}
        <nav className="hidden xl:flex items-center gap-0.5 flex-1 min-w-0">
          {NAV_ITEMS.map((item) => {
            const active =
              pathname === item.href || (item.href !== "/" && pathname?.startsWith(item.href))
            return (
              <Link
                key={item.label}
                href={item.href}
                className={cn(
                  "relative px-2.5 py-2 text-[13px] font-semibold rounded-lg transition-colors whitespace-nowrap",
                  active
                    ? "text-[#0D6EFD] bg-[#F2F8FE]"
                    : "text-[#383838] hover:text-[#0D6EFD] hover:bg-[#F6F6F6]"
                )}
              >
                <span className="inline-flex items-center gap-1.5">
                  {item.label}
                  {item.badge && (
                    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-[#FFF8DE] text-[#B38600] border border-[#FFC700]/50">
                      {item.badge}
                    </span>
                  )}
                </span>
              </Link>
            )
          })}

          <div className="relative" ref={exploreRef}>
            <button
              type="button"
              onClick={() => setExploreOpen((v) => !v)}
              className={cn(
                "inline-flex items-center gap-1 px-2.5 py-2 text-[13px] font-semibold rounded-lg transition-colors",
                exploreOpen
                  ? "text-[#0D6EFD] bg-[#F2F8FE]"
                  : "text-[#383838] hover:text-[#0D6EFD] hover:bg-[#F6F6F6]"
              )}
            >
              More
              <ChevronDown className={cn("w-3.5 h-3.5 transition-transform", exploreOpen && "rotate-180")} />
            </button>
            {exploreOpen && (
              <div className="absolute top-full left-0 mt-2 w-[320px] rounded-xl border border-[#E2E2E2] bg-white p-2 shadow-[0_4px_16px_rgba(0,0,0,0.10)]">
                {[
                  { label: "Scholarships", href: "/opportunities", icon: GraduationCap, desc: "Funding & grants" },
                  { label: "Axel AI Mentor", href: "/axel", icon: Sparkles, desc: "Socratic coding help" },
                  { label: "Projects", href: "/projects", icon: Code2, desc: "Build & ship capstones" },
                  { label: "For Institutions", href: "/about", icon: Building2, desc: "Campus & university" },
                ].map((extra) => {
                  const Icon = extra.icon
                  return (
                    <Link
                      key={extra.label}
                      href={extra.href}
                      onClick={() => setExploreOpen(false)}
                      className="flex items-start gap-3 rounded-lg p-3 hover:bg-[#F2F8FE] transition-colors"
                    >
                      <span className="w-9 h-9 rounded-lg bg-[#F6F8FA] border border-[#E2E2E2] flex items-center justify-center text-[#1C4980]">
                        <Icon className="w-4 h-4" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[13px] font-semibold text-[#1C1C1C]">{extra.label}</span>
                        <span className="block text-[12px] text-[#727272]">{extra.desc}</span>
                      </span>
                    </Link>
                  )
                })}
              </div>
            )}
          </div>
        </nav>

        {/* Search */}
        <button
          type="button"
          onClick={onSearchClick}
          className="hidden md:flex items-center gap-2 h-10 flex-1 max-w-[280px] xl:max-w-[320px] px-3 rounded-full bg-[#F6F8FA] border border-[#E2E2E2] text-[13px] text-[#AFAFAF] hover:border-[#0D6EFD]/40 hover:bg-white transition-colors"
          aria-label="Search ASCI Academy"
        >
          <Search className="w-4 h-4 text-[#0D6EFD]" />
          <span className="truncate flex-1 text-left">Search opportunities...</span>
          <kbd className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-white border border-[#E2E2E2] text-[#727272]">
            ⌘K
          </kbd>
        </button>

        <div className="flex items-center gap-2 ml-auto shrink-0">
          <button
            type="button"
            onClick={onSearchClick}
            className="md:hidden p-2 rounded-lg text-[#727272] hover:bg-[#F6F6F6]"
            aria-label="Search"
          >
            <Search className="w-5 h-5" />
          </button>

          <Link
            href="/competitions"
            className="hidden lg:inline-flex items-center h-9 px-3.5 rounded-lg text-[13px] font-semibold text-[#1C4980] border border-[#E2E2E2] hover:bg-[#F6F8FA] transition-colors"
          >
            Host
          </Link>

          <Link
            href={loginHref}
            className="hidden sm:inline-flex items-center h-9 px-3.5 rounded-lg text-[13px] font-semibold text-[#383838] hover:text-[#0D6EFD] hover:bg-[#F6F6F6] transition-colors"
          >
            Login
          </Link>

          <Link
            href={signupHref}
            className="inline-flex items-center h-9 px-4 rounded-lg text-[13px] font-semibold text-white bg-[#0D6EFD] hover:bg-[#0B5ED7] shadow-sm transition-colors active:scale-[0.98]"
          >
            Sign Up
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="xl:hidden p-2 rounded-lg text-[#727272] hover:bg-[#F6F6F6]"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="xl:hidden border-t border-[#E2E2E2] bg-white px-4 py-4 shadow-lg">
          <nav className="grid grid-cols-1 gap-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-3 rounded-xl p-3 hover:bg-[#F2F8FE]"
                >
                  <span className="w-10 h-10 rounded-xl bg-[#F6F8FA] border border-[#E2E2E2] flex items-center justify-center text-[#1C4980]">
                    <Icon className="w-[18px] h-[18px]" />
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-[#1C1C1C]">{item.label}</span>
                    <span className="block text-xs text-[#727272]">{item.description}</span>
                  </span>
                </Link>
              )
            })}
          </nav>
        </div>
      )}
    </header>
  )
}
