"use client"

import React, { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  Search,
  Menu,
  X,
  BookOpen,
  Code2,
  Briefcase,
  FolderGit2,
  Users,
  Compass,
  Sparkles,
  Command,
  Layers,
  ArrowRight,
} from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { P1Container, P1Button } from "./shared"
import { cn } from "@/lib/utils"

// ─── NAV LINK CONFIG ────────────────────────────────────────────────────────

const navLinks = [
  { label: "Explore", href: "/explore", icon: Compass },
  { label: "Courses", href: "/courses", icon: BookOpen },
  { label: "Learning Paths", href: "/paths", icon: Layers },
  { label: "Projects", href: "/projects", icon: FolderGit2 },
  { label: "Community", href: "/community", icon: Users },
  { label: "Career", href: "/career", icon: Briefcase },
]

// ─── NAVBAR ─────────────────────────────────────────────────────────────────

export interface P1NavbarProps {
  onSearchClick?: () => void
  activePath?: string
}

export function P1Navbar({ onSearchClick, activePath }: P1NavbarProps) {
  const rawPathname = usePathname()
  const currentPath = activePath || rawPathname || ""
  const loginHref = currentPath && currentPath !== "/" && currentPath !== "/login" && currentPath !== "/signup" ? `/login?next=${encodeURIComponent(currentPath)}` : "/login"
  const signupHref = currentPath && currentPath !== "/" && currentPath !== "/login" && currentPath !== "/signup" ? `/signup?next=${encodeURIComponent(currentPath)}` : "/signup"
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  // Scroll detection — compact mode after 16px
  useEffect(() => {
    let ticking = false
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          setScrolled(window.scrollY > 16)
          ticking = false
        })
        ticking = true
      }
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  // ⌘K keyboard shortcut
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        onSearchClick?.()
      }
      if (e.key === "Escape") setMobileOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [onSearchClick])

  // Body scroll lock on mobile menu
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : ""
    return () => { document.body.style.overflow = "" }
  }, [mobileOpen])

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
        scrolled
          ? "bg-[#08080A]/92 backdrop-blur-2xl border-b border-white/[0.06] shadow-[0_1px_2px_rgba(0,0,0,0.4)]"
          : "bg-transparent border-b border-transparent"
      )}
    >
      <P1Container>
        <nav
          className={cn(
            "flex items-center justify-between gap-4 transition-all duration-300",
            scrolled ? "h-14" : "h-[60px]"
          )}
          aria-label="Primary navigation"
        >
          {/* ── LEFT: Logo ── */}
          <Link
            href="/"
            className="flex items-center gap-2.5 shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]/50 rounded-lg pr-2"
          >
            {/* Logo mark */}
            <div
              className={cn(
                "relative rounded-[10px] bg-gradient-to-br from-[#7C3AED] to-[#D946EF] flex items-center justify-center transition-all duration-300",
                scrolled ? "w-7 h-7" : "w-8 h-8",
                "shadow-[0_2px_10px_rgba(139,92,246,0.35)]"
              )}
            >
              <span className="text-white text-sm font-extrabold tracking-tighter select-none">A</span>
              {/* Subtle inner shine */}
              <div className="absolute inset-0 rounded-[10px] bg-gradient-to-tr from-white/0 via-white/10 to-white/0 pointer-events-none" />
            </div>
            {/* Wordmark */}
            <div className="flex flex-col leading-none">
              <span className={cn(
                "font-bold text-white tracking-tight transition-all duration-300",
                scrolled ? "text-[15px]" : "text-base"
              )}>
                ASCI
              </span>
              <span className="text-[9px] text-[#6B7280] font-semibold tracking-[0.18em] uppercase mt-px">
                Academy
              </span>
            </div>
          </Link>

          {/* ── CENTER: Desktop Nav Links ── */}
          <div className="hidden lg:flex items-center gap-0.5">
            {navLinks.map((link) => {
              const isActive = activePath === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative px-3.5 py-2 text-[13px] font-medium rounded-lg transition-all duration-200 group",
                    isActive
                      ? "text-white"
                      : "text-[#8E8AA0] hover:text-white"
                  )}
                >
                  <span className="relative z-10">{link.label}</span>

                  {/* Hover bg pill */}
                  <span className={cn(
                    "absolute inset-0 rounded-lg transition-all duration-200 pointer-events-none",
                    isActive
                      ? "bg-white/[0.06]"
                      : "bg-transparent group-hover:bg-white/[0.04]"
                  )} />

                  {/* Active / hover bottom indicator */}
                  <span className={cn(
                    "absolute -bottom-[1px] left-1/2 -translate-x-1/2 h-[2px] rounded-full transition-all duration-250",
                    isActive
                      ? "w-5 bg-[#8B5CF6]"
                      : "w-0 group-hover:w-4 bg-gradient-to-r from-[#8B5CF6] to-[#D946EF]"
                  )} />
                </Link>
              )
            })}
          </div>

          {/* ── RIGHT: Actions (Rule 18: Button System) ── */}
          <div className="flex items-center gap-2">
            {/* Search trigger — desktop */}
            <button
              type="button"
              onClick={onSearchClick}
              className={cn(
                "hidden sm:flex items-center gap-2 px-3 rounded-xl border transition-colors duration-150 cursor-pointer group",
                scrolled ? "h-9" : "h-10",
                "bg-[#121217] border-[#262630] text-[#6B7280]",
                "hover:text-[#9CA3AF] hover:border-[#3E3E4C]"
              )}
              aria-label="Search courses — ⌘K"
            >
              <Search className="w-3.5 h-3.5 group-hover:text-[#7C3AED] transition-colors" />
              <span className="text-xs hidden md:inline">Search courses...</span>
              <kbd className="hidden lg:flex items-center gap-0.5 ml-2 text-[10px] font-mono font-medium text-[#6B7280] bg-white/[0.04] border border-[#262630] rounded px-1.5 py-0.5">
                <Command className="w-2.5 h-2.5" />K
              </kbd>
            </button>

            {/* Search trigger — mobile */}
            <button
              type="button"
              onClick={onSearchClick}
              className="sm:hidden flex items-center justify-center w-10 h-10 rounded-xl text-[#9CA3AF] hover:text-white hover:bg-white/[0.05] transition-colors cursor-pointer border border-[#262630]"
              aria-label="Search"
            >
              <Search className="w-4 h-4" />
            </button>

            {/* Auth — Login (Rule 18: Tertiary/Secondary) */}
            <Link
              href={loginHref}
              className={cn(
                "hidden sm:inline-flex items-center justify-center font-semibold rounded-xl transition-colors duration-150",
                "text-[#D1D5DB] hover:text-white hover:bg-white/[0.05]",
                scrolled ? "h-9 px-3 text-xs" : "h-10 px-3.5 text-sm"
              )}
            >
              Log In
            </Link>

            {/* Auth — Sign Up (Rule 18: Primary Filled Accent) */}
            <Link
              href={signupHref}
              className={cn(
                "inline-flex items-center justify-center font-semibold rounded-xl transition-colors duration-150 select-none",
                "bg-[#7C3AED] hover:bg-[#6D28D9] text-white shadow-xs",
                scrolled ? "h-9 px-3.5 text-xs gap-1.5" : "h-10 px-4 text-sm gap-2"
              )}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Sign Up</span>
              <span className="sm:hidden">Join</span>
            </Link>

            {/* Hamburger — mobile */}
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden flex items-center justify-center w-9 h-9 rounded-lg text-[#8E8AA0] hover:text-white hover:bg-white/[0.05] transition-all cursor-pointer"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              <AnimatePresence mode="wait" initial={false}>
                {mobileOpen ? (
                  <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}>
                    <X className="w-5 h-5" />
                  </motion.div>
                ) : (
                  <motion.div key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.15 }}>
                    <Menu className="w-5 h-5" />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          </div>
        </nav>
      </P1Container>

      {/* ── Mobile Menu Panel ── */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden fixed inset-0 top-14 bg-black/60 z-40"
              onClick={() => setMobileOpen(false)}
            />

            {/* Menu */}
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="lg:hidden fixed inset-x-0 top-14 z-50 bg-[#0C0C10] border-b border-white/[0.06] shadow-[0_16px_40px_rgba(0,0,0,0.6)] max-h-[calc(100dvh-56px)] overflow-y-auto"
            >
              <div className="px-3 py-4">
                {/* Search bar in mobile */}
                <button
                  type="button"
                  onClick={() => { setMobileOpen(false); onSearchClick?.() }}
                  className="w-full flex items-center gap-3 h-12 px-4 mb-3 rounded-xl bg-white/[0.04] border border-[#2E2E38] text-[#6B6780] text-sm cursor-pointer hover:border-[#8B5CF6]/30 transition-all"
                >
                  <Search className="w-4 h-4" />
                  <span>What do you want to learn?</span>
                </button>

                {/* Nav links */}
                <div className="space-y-0.5">
                  {navLinks.map((link, i) => {
                    const Icon = link.icon
                    const isActive = activePath === link.href
                    return (
                      <motion.div
                        key={link.href}
                        initial={{ opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.04, duration: 0.2 }}
                      >
                        <Link
                          href={link.href}
                          onClick={() => setMobileOpen(false)}
                          className={cn(
                            "flex items-center gap-3 px-4 py-3 rounded-xl text-[15px] font-medium transition-colors",
                            isActive
                              ? "text-white bg-white/[0.06]"
                              : "text-[#8E8AA0] hover:text-white hover:bg-white/[0.04]"
                          )}
                        >
                          <Icon className={cn("w-[18px] h-[18px]", isActive ? "text-[#8B5CF6]" : "text-[#555060]")} />
                          <span>{link.label}</span>
                          {isActive && (
                            <span className="ml-auto w-1.5 h-1.5 rounded-full bg-[#8B5CF6]" />
                          )}
                        </Link>
                      </motion.div>
                    )
                  })}
                </div>

                {/* Divider */}
                <div className="my-4 mx-4 h-px bg-gradient-to-r from-transparent via-[#2E2E38] to-transparent" />

                {/* Auth buttons */}
                <div className="flex flex-col gap-2 px-1">
                  <Link
                    href={loginHref}
                    className="flex items-center justify-center h-12 px-4 rounded-xl text-[15px] font-medium text-[#A8A3B8] border border-[#2E2E38] hover:border-[#8B5CF6]/40 hover:text-white transition-all"
                  >
                    Log In
                  </Link>
                  <Link
                    href={signupHref}
                    className="flex items-center justify-center gap-2 h-12 px-4 rounded-xl text-[15px] font-semibold text-white bg-gradient-to-r from-[#7C3AED] to-[#8B5CF6] shadow-[0_2px_12px_rgba(139,92,246,0.3)] hover:from-[#6D28D9] hover:to-[#7C3AED] active:scale-[0.98] transition-all"
                  >
                    <Sparkles className="w-4 h-4" />
                    Sign Up Free
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  )
}
