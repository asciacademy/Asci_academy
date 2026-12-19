"use client"

import React, { useState, useEffect, useRef, useCallback } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  ChevronDown,
  Search,
  Menu,
  X,
  BookOpen,
  Terminal,
  Cpu,
  Layers,
  ShieldCheck,
  Award,
  ArrowRight,
  Code2,
  FileCode2,
  Compass,
  Briefcase,
  Trophy,
  Users,
  Sparkles,
} from "lucide-react"
import { AsciLogo } from "@/components/asci-logo"
import { ThemeToggle } from "@/components/theme-toggle"
import { GlobalSearchModal } from "@/components/landing/search-modal"
import { cn } from "@/lib/utils"

export type NavMenuKey = "learn" | "practice" | "build" | "career" | "community" | null

export function LandingNavbar() {
  const pathname = usePathname() || ""
  const loginHref = pathname && pathname !== "/" && pathname !== "/login" && pathname !== "/signup" ? `/login?next=${encodeURIComponent(pathname)}` : "/login"
  const [activeMenu, setActiveMenu] = useState<NavMenuKey>(null)
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [mobileExpandedSection, setMobileExpandedSection] = useState<string | null>("learn")
  const [searchOpen, setSearchOpen] = useState(false)
  const [isMac, setIsMac] = useState(true)

  const navRef = useRef<HTMLElement>(null)
  const menuTimeoutRef = useRef<NodeJS.Timeout | null>(null)

  // Detect OS for shortcut hint
  useEffect(() => {
    if (typeof window === "undefined") return
    let active = true
    queueMicrotask(() => {
      if (active) setIsMac(/(Mac|iPhone|iPod|iPad)/i.test(navigator.userAgent))
    })
    return () => { active = false }
  }, [])

  // Handle scroll compression
  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY > 20
      setIsScrolled(scrolled)
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Global Keyboard Shortcuts (⌘K / Ctrl+K and ESC)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        setSearchOpen(true)
      } else if (e.key === "Escape") {
        setActiveMenu(null)
        setMobileMenuOpen(false)
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [])

  // Close menus on outside click
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setActiveMenu(null)
      }
    }
    document.addEventListener("mousedown", handleOutsideClick)
    return () => document.removeEventListener("mousedown", handleOutsideClick)
  }, [])

  // Body scroll lock on mobile menu open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }
    return () => {
      document.body.style.overflow = "unset"
    }
  }, [mobileMenuOpen])

  // Hover handlers with debounce
  const handleMouseEnter = (menuKey: NavMenuKey) => {
    if (menuTimeoutRef.current) clearTimeout(menuTimeoutRef.current)
    setActiveMenu(menuKey)
  }

  const handleMouseLeave = () => {
    menuTimeoutRef.current = setTimeout(() => {
      setActiveMenu(null)
    }, 120)
  }

  return (
    <>
      <header
        ref={navRef}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-200 ease-out select-none",
          isScrolled
            ? "h-[58px] bg-white/95 dark:bg-[#0B0E14]/95 backdrop-blur-md border-b border-[#E2E8F0] dark:border-[#232D3F] shadow-[0_1px_3px_0_rgba(11,14,20,0.04)] dark:shadow-none"
            : "h-[68px] bg-white/80 dark:bg-[#0B0E14]/80 backdrop-blur-md border-b border-[#E2E8F0]/70 dark:border-[#232D3F]/70"
        )}
      >
        <div className="max-w-[1240px] 2xl:max-w-[1400px] h-full mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* ================================================================ */}
          {/* LEFT: ASCI ACADEMY LOGO                                          */}
          {/* ================================================================ */}
          <Link
            href="/"
            aria-label="ASCI Academy Home"
            onClick={() => setActiveMenu(null)}
            className="flex items-center gap-2.5 rounded-[6px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-action-sapphire shrink-0 group"
          >
            <AsciLogo size={24} showBadge={false} />
            <span className="font-ui font-bold text-[15px] sm:text-[16px] text-obsidian dark:text-pearl tracking-[-0.015em] transition-colors group-hover:text-action-sapphire">
              ASCI Academy
            </span>
          </Link>

          {/* ================================================================ */}
          {/* CENTER: DESKTOP MEGA MENU TRIGGERS (Learn, Practice, Build, Career, Community) */}
          {/* ================================================================ */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-1 xl:gap-2 h-full"
            onMouseLeave={handleMouseLeave}
          >
            {/* 1. LEARN TRIGGER */}
            <div className="relative h-full flex items-center" onMouseEnter={() => handleMouseEnter("learn")}>
              <button
                type="button"
                aria-expanded={activeMenu === "learn"}
                aria-haspopup="true"
                onClick={() => setActiveMenu(activeMenu === "learn" ? null : "learn")}
                className={cn(
                  "inline-flex items-center gap-1 px-3 py-1.5 rounded-[8px] font-ui text-[13.5px] font-medium transition-colors select-none",
                  activeMenu === "learn"
                    ? "text-action-sapphire bg-[#0D6EFD]/10 font-semibold"
                    : "text-[#475569] dark:text-[#94A3B8] hover:text-obsidian dark:hover:text-pearl hover:bg-black/5 dark:hover:bg-white/5",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-action-sapphire"
                )}
              >
                <span>Learn</span>
                <ChevronDown
                  size={13}
                  className={cn("transition-transform duration-150 text-[#64748B]", activeMenu === "learn" && "rotate-180 text-action-sapphire")}
                  aria-hidden="true"
                />
              </button>

              {/* LEARN MEGA MENU PANEL */}
              {activeMenu === "learn" && (
                <div
                  role="region"
                  aria-label="Learn Menu"
                  className="absolute top-[calc(100%-4px)] left-0 w-[640px] p-5 rounded-[12px] bg-white dark:bg-[#111722] border border-[#E2E8F0] dark:border-[#232D3F] shadow-[0_12px_36px_rgba(11,14,20,0.08)] dark:shadow-[0_16px_40px_rgba(0,0,0,0.5)] animate-in fade-in slide-in-from-top-1.5 duration-200 ease-out"
                >
                  <div className="grid grid-cols-12 gap-6">
                    {/* Left Column: 5 Main Links */}
                    <div className="col-span-7 space-y-1">
                      <div className="font-mono text-[10px] uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8] font-semibold px-2.5 pb-1">
                        STRUCTURED DISCIPLINES
                      </div>

                      {[
                        { title: "Curriculum", desc: "Complete 47-course technical catalog", href: "/courses", icon: BookOpen },
                        { title: "Courses", desc: "Foundational syntax to advanced systems", href: "/courses", icon: Layers },
                        { title: "DSA", desc: "474 Invariant-tested algorithmic challenges", href: "/dsa", icon: Code2 },
                        { title: "AI / ML", desc: "PyTorch, vector embeddings & RAG pipelines", href: "/courses#ai", icon: Cpu },
                        { title: "System Design", desc: "Distributed storage, caching & RPC protocols", href: "/courses#systems", icon: Terminal },
                      ].map((item) => {
                        const Icon = item.icon
                        return (
                          <Link
                            key={item.title}
                            href={item.href}
                            onClick={() => setActiveMenu(null)}
                            className="p-2 rounded-[8px] flex items-start gap-3 hover:bg-[#F8FAFC] dark:hover:bg-[#0B0E14] transition-colors group"
                          >
                            <div className="p-1.5 rounded-[6px] bg-[#F1F5F9] dark:bg-[#0B0E14] text-[#64748B] group-hover:text-action-sapphire transition-colors mt-0.5 shrink-0">
                              <Icon size={14} />
                            </div>
                            <div className="min-w-0">
                              <div className="font-ui text-[13.5px] font-semibold text-obsidian dark:text-pearl group-hover:text-action-sapphire transition-colors leading-tight">
                                {item.title}
                              </div>
                              <div className="font-ui text-[11.5px] text-[#64748B] dark:text-[#94A3B8] truncate mt-0.5">
                                {item.desc}
                              </div>
                            </div>
                          </Link>
                        )
                      })}
                    </div>

                    {/* Right Column: Featured Cards */}
                    <div className="col-span-5 space-y-3 border-l border-[#E2E8F0] dark:border-[#232D3F] pl-5">
                      <div className="font-mono text-[10px] uppercase tracking-wider text-action-sapphire font-semibold">
                        FEATURED TRACKS
                      </div>

                      <Link
                        href="/courses"
                        onClick={() => setActiveMenu(null)}
                        className="block p-3 rounded-[8px] bg-[#F8FAFC] dark:bg-[#0B0E14] border border-[#E2E8F0] dark:border-[#232D3F] hover:border-action-sapphire/40 transition-all group"
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-ui text-[12.5px] font-bold text-obsidian dark:text-pearl group-hover:text-action-sapphire transition-colors">
                            AI Engineering
                          </span>
                          <span className="font-mono text-[9px] uppercase px-1.5 py-0.5 rounded bg-action-sapphire/10 text-action-sapphire font-semibold">
                            Hot
                          </span>
                        </div>
                        <p className="font-ui text-[11px] text-[#64748B] dark:text-[#94A3B8] leading-relaxed">
                          Agentic architectures, tool use (MCP), and vector RAG pipelines.
                        </p>
                      </Link>

                      <Link
                        href="/courses"
                        onClick={() => setActiveMenu(null)}
                        className="block p-3 rounded-[8px] bg-[#F8FAFC] dark:bg-[#0B0E14] border border-[#E2E8F0] dark:border-[#232D3F] hover:border-action-sapphire/40 transition-all group"
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-ui text-[12.5px] font-bold text-obsidian dark:text-pearl group-hover:text-action-sapphire transition-colors">
                            System Design
                          </span>
                          <span className="font-mono text-[9px] uppercase px-1.5 py-0.5 rounded bg-[#F1F5F9] dark:bg-[#111722] text-[#64748B] font-semibold">
                            Core
                          </span>
                        </div>
                        <p className="font-ui text-[11px] text-[#64748B] dark:text-[#94A3B8] leading-relaxed">
                          Raft consensus, write-ahead logs, and memory paging.
                        </p>
                      </Link>
                    </div>
                  </div>

                  {/* Bottom Full-Width CTA */}
                  <div className="mt-4 pt-3 border-t border-[#E2E8F0] dark:border-[#232D3F] flex items-center justify-between">
                    <span className="font-mono text-[11px] text-[#64748B] dark:text-[#94A3B8]">
                      47 Verified Engineering Syllabi
                    </span>
                    <Link
                      href="/courses"
                      onClick={() => setActiveMenu(null)}
                      className="inline-flex items-center gap-1.5 font-ui text-[12.5px] font-semibold text-action-sapphire hover:text-brand-sapphire group transition-colors"
                    >
                      <span>Explore Curriculum</span>
                      <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* 2. PRACTICE TRIGGER */}
            <div className="relative h-full flex items-center" onMouseEnter={() => handleMouseEnter("practice")}>
              <button
                type="button"
                aria-expanded={activeMenu === "practice"}
                aria-haspopup="true"
                onClick={() => setActiveMenu(activeMenu === "practice" ? null : "practice")}
                className={cn(
                  "inline-flex items-center gap-1 px-3 py-1.5 rounded-[8px] font-ui text-[13.5px] font-medium transition-colors select-none",
                  activeMenu === "practice"
                    ? "text-action-sapphire bg-[#0D6EFD]/10 font-semibold"
                    : "text-[#475569] dark:text-[#94A3B8] hover:text-obsidian dark:hover:text-pearl hover:bg-black/5 dark:hover:bg-white/5",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-action-sapphire"
                )}
              >
                <span>Practice</span>
                <ChevronDown
                  size={13}
                  className={cn("transition-transform duration-150 text-[#64748B]", activeMenu === "practice" && "rotate-180 text-action-sapphire")}
                  aria-hidden="true"
                />
              </button>

              {/* PRACTICE MEGA MENU PANEL */}
              {activeMenu === "practice" && (
                <div
                  role="region"
                  aria-label="Practice Menu"
                  className="absolute top-[calc(100%-4px)] left-0 w-[540px] p-5 rounded-[12px] bg-white dark:bg-[#111722] border border-[#E2E8F0] dark:border-[#232D3F] shadow-[0_12px_36px_rgba(11,14,20,0.08)] dark:shadow-[0_16px_40px_rgba(0,0,0,0.5)] animate-in fade-in slide-in-from-top-1.5 duration-200 ease-out"
                >
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8] font-semibold px-1 pb-3">
                    INTERACTIVE INSTRUMENTS &amp; PROBLEM ARENA
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    {[
                      { title: "DSA Arena", desc: "474 Striver & Blind 75 tasks with compiler test runner", href: "/dsa", icon: Code2, badge: "474 Katas" },
                      { title: "Simulations", desc: "Step-through memory models and graph traversal BFS", href: "#simulation", icon: Terminal, badge: "Interactive" },
                      { title: "Assessments", desc: "Time-bounded invariant evaluations and unit benchmarks", href: "/challenges", icon: ShieldCheck },
                      { title: "Challenges", desc: "Weekly algorithmic katas and edge-case drills", href: "/challenges", icon: Trophy, badge: "Weekly" },
                    ].map((item) => {
                      const Icon = item.icon
                      return (
                        <Link
                          key={item.title}
                          href={item.href}
                          onClick={() => setActiveMenu(null)}
                          className="p-3 rounded-[8px] border border-[#E2E8F0]/80 dark:border-[#232D3F]/80 hover:border-action-sapphire/50 bg-[#F8FAFC]/50 dark:bg-[#0B0E14]/50 flex flex-col justify-between gap-2 group transition-all"
                        >
                          <div className="flex items-center justify-between">
                            <div className="p-1.5 rounded-[6px] bg-white dark:bg-[#111722] border border-[#E2E8F0] dark:border-[#232D3F] text-action-sapphire">
                              <Icon size={14} />
                            </div>
                            {item.badge && (
                              <span className="font-mono text-[9px] uppercase px-1.5 py-0.5 rounded bg-action-sapphire/10 text-action-sapphire font-semibold">
                                {item.badge}
                              </span>
                            )}
                          </div>
                          <div>
                            <div className="font-ui text-[13px] font-bold text-obsidian dark:text-pearl group-hover:text-action-sapphire transition-colors">
                              {item.title}
                            </div>
                            <div className="font-ui text-[11px] text-[#64748B] dark:text-[#94A3B8] leading-relaxed mt-0.5">
                              {item.desc}
                            </div>
                          </div>
                        </Link>
                      )
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* 3. BUILD TRIGGER */}
            <div className="relative h-full flex items-center" onMouseEnter={() => handleMouseEnter("build")}>
              <button
                type="button"
                aria-expanded={activeMenu === "build"}
                aria-haspopup="true"
                onClick={() => setActiveMenu(activeMenu === "build" ? null : "build")}
                className={cn(
                  "inline-flex items-center gap-1 px-3 py-1.5 rounded-[8px] font-ui text-[13.5px] font-medium transition-colors select-none",
                  activeMenu === "build"
                    ? "text-action-sapphire bg-[#0D6EFD]/10 font-semibold"
                    : "text-[#475569] dark:text-[#94A3B8] hover:text-obsidian dark:hover:text-pearl hover:bg-black/5 dark:hover:bg-white/5",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-action-sapphire"
                )}
              >
                <span>Build</span>
                <ChevronDown
                  size={13}
                  className={cn("transition-transform duration-150 text-[#64748B]", activeMenu === "build" && "rotate-180 text-action-sapphire")}
                  aria-hidden="true"
                />
              </button>

              {/* BUILD MEGA MENU PANEL */}
              {activeMenu === "build" && (
                <div
                  role="region"
                  aria-label="Build Menu"
                  className="absolute top-[calc(100%-4px)] left-0 w-[540px] p-5 rounded-[12px] bg-white dark:bg-[#111722] border border-[#E2E8F0] dark:border-[#232D3F] shadow-[0_12px_36px_rgba(11,14,20,0.08)] dark:shadow-[0_16px_40px_rgba(0,0,0,0.5)] animate-in fade-in slide-in-from-top-1.5 duration-200 ease-out"
                >
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8] font-semibold px-1 pb-3">
                    PRODUCTION CAPSTONES &amp; SYSTEMS ARCHITECTURE
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    {[
                      { title: "Projects", desc: "Production capstones solving real concurrency & latency constraints", href: "/projects", icon: Layers, badge: "Production" },
                      { title: "Labs", desc: "Multi-language code sandboxes with live compiler toolchains", href: "/practice", icon: Terminal },
                      { title: "Guided Builds", desc: "Step-by-step milestone engineering with automated rubrics", href: "/projects", icon: FileCode2 },
                      { title: "Open Source", desc: "Inspectable code diffs and GitHub pull request submissions", href: "/projects", icon: Compass, badge: "Verified" },
                    ].map((item) => {
                      const Icon = item.icon
                      return (
                        <Link
                          key={item.title}
                          href={item.href}
                          onClick={() => setActiveMenu(null)}
                          className="p-3 rounded-[8px] border border-[#E2E8F0]/80 dark:border-[#232D3F]/80 hover:border-action-sapphire/50 bg-[#F8FAFC]/50 dark:bg-[#0B0E14]/50 flex flex-col justify-between gap-2 group transition-all"
                        >
                          <div className="flex items-center justify-between">
                            <div className="p-1.5 rounded-[6px] bg-white dark:bg-[#111722] border border-[#E2E8F0] dark:border-[#232D3F] text-action-sapphire">
                              <Icon size={14} />
                            </div>
                            {item.badge && (
                              <span className="font-mono text-[9px] uppercase px-1.5 py-0.5 rounded bg-action-sapphire/10 text-action-sapphire font-semibold">
                                {item.badge}
                              </span>
                            )}
                          </div>
                          <div>
                            <div className="font-ui text-[13px] font-bold text-obsidian dark:text-pearl group-hover:text-action-sapphire transition-colors">
                              {item.title}
                            </div>
                            <div className="font-ui text-[11px] text-[#64748B] dark:text-[#94A3B8] leading-relaxed mt-0.5">
                              {item.desc}
                            </div>
                          </div>
                        </Link>
                      )
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* 4. CAREER TRIGGER */}
            <div className="relative h-full flex items-center" onMouseEnter={() => handleMouseEnter("career")}>
              <button
                type="button"
                aria-expanded={activeMenu === "career"}
                aria-haspopup="true"
                onClick={() => setActiveMenu(activeMenu === "career" ? null : "career")}
                className={cn(
                  "inline-flex items-center gap-1 px-3 py-1.5 rounded-[8px] font-ui text-[13.5px] font-medium transition-colors select-none",
                  activeMenu === "career"
                    ? "text-action-sapphire bg-[#0D6EFD]/10 font-semibold"
                    : "text-[#475569] dark:text-[#94A3B8] hover:text-obsidian dark:hover:text-pearl hover:bg-black/5 dark:hover:bg-white/5",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-action-sapphire"
                )}
              >
                <span>Career</span>
                <ChevronDown
                  size={13}
                  className={cn("transition-transform duration-150 text-[#64748B]", activeMenu === "career" && "rotate-180 text-action-sapphire")}
                  aria-hidden="true"
                />
              </button>

              {/* CAREER MEGA MENU PANEL */}
              {activeMenu === "career" && (
                <div
                  role="region"
                  aria-label="Career Menu"
                  className="absolute top-[calc(100%-4px)] left-0 w-[560px] p-5 rounded-[12px] bg-white dark:bg-[#111722] border border-[#E2E8F0] dark:border-[#232D3F] shadow-[0_12px_36px_rgba(11,14,20,0.08)] dark:shadow-[0_16px_40px_rgba(0,0,0,0.5)] animate-in fade-in slide-in-from-top-1.5 duration-200 ease-out"
                >
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8] font-semibold px-1 pb-3">
                    VERIFIABLE EVIDENCE &amp; OPPORTUNITIES PIPELINE
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    {[
                      { title: "Jobs", desc: "Tier-1 engineering roles evaluating audited portfolios", href: "/jobs", icon: Briefcase, badge: "Direct Track" },
                      { title: "Internships", desc: "Fast-track engineering internships with pre-placement offers", href: "/internships", icon: Briefcase, badge: "PPO" },
                      { title: "Hackathons", desc: "National HackSprint with verified code review rounds", href: "/competitions", icon: Trophy, badge: "Architecture" },
                      { title: "Resume", desc: "Technical resume optimizer evaluating project impact bullets", href: "/resume/optimizer", icon: FileCode2 },
                      { title: "Credentials", desc: "Cryptographically verified SHA-256 engineering certificates", href: "/certificates", icon: ShieldCheck, badge: "SHA-256" },
                    ].map((item) => {
                      const Icon = item.icon
                      return (
                        <Link
                          key={item.title}
                          href={item.href}
                          onClick={() => setActiveMenu(null)}
                          className="p-3 rounded-[8px] border border-[#E2E8F0]/80 dark:border-[#232D3F]/80 hover:border-action-sapphire/50 bg-[#F8FAFC]/50 dark:bg-[#0B0E14]/50 flex flex-col justify-between gap-1.5 group transition-all"
                        >
                          <div className="flex items-center justify-between">
                            <div className="p-1.5 rounded-[6px] bg-white dark:bg-[#111722] border border-[#E2E8F0] dark:border-[#232D3F] text-action-sapphire">
                              <Icon size={14} />
                            </div>
                            {item.badge && (
                              <span className="font-mono text-[9px] uppercase px-1.5 py-0.5 rounded bg-action-sapphire/10 text-action-sapphire font-semibold">
                                {item.badge}
                              </span>
                            )}
                          </div>
                          <div>
                            <div className="font-ui text-[13px] font-bold text-obsidian dark:text-pearl group-hover:text-action-sapphire transition-colors">
                              {item.title}
                            </div>
                            <div className="font-ui text-[11px] text-[#64748B] dark:text-[#94A3B8] leading-relaxed mt-0.5">
                              {item.desc}
                            </div>
                          </div>
                        </Link>
                      )
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* 5. COMMUNITY TRIGGER */}
            <div className="relative h-full flex items-center" onMouseEnter={() => handleMouseEnter("community")}>
              <button
                type="button"
                aria-expanded={activeMenu === "community"}
                aria-haspopup="true"
                onClick={() => setActiveMenu(activeMenu === "community" ? null : "community")}
                className={cn(
                  "inline-flex items-center gap-1 px-3 py-1.5 rounded-[8px] font-ui text-[13.5px] font-medium transition-colors select-none",
                  activeMenu === "community"
                    ? "text-action-sapphire bg-[#0D6EFD]/10 font-semibold"
                    : "text-[#475569] dark:text-[#94A3B8] hover:text-obsidian dark:hover:text-pearl hover:bg-black/5 dark:hover:bg-white/5",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-action-sapphire"
                )}
              >
                <span>Community</span>
                <ChevronDown
                  size={13}
                  className={cn("transition-transform duration-150 text-[#64748B]", activeMenu === "community" && "rotate-180 text-action-sapphire")}
                  aria-hidden="true"
                />
              </button>

              {/* COMMUNITY MEGA MENU PANEL */}
              {activeMenu === "community" && (
                <div
                  role="region"
                  aria-label="Community Menu"
                  className="absolute top-[calc(100%-4px)] left-0 w-[540px] p-5 rounded-[12px] bg-white dark:bg-[#111722] border border-[#E2E8F0] dark:border-[#232D3F] shadow-[0_12px_36px_rgba(11,14,20,0.08)] dark:shadow-[0_16px_40px_rgba(0,0,0,0.5)] animate-in fade-in slide-in-from-top-1.5 duration-200 ease-out"
                >
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8] font-semibold px-1 pb-3">
                    TECHNICAL DISCOURSE &amp; PEER REVIEW
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    {[
                      { title: "Masterclasses", desc: "Live weekly architecture teardowns and deep dives", href: "/community", icon: Users, badge: "Thursdays" },
                      { title: "Mentorship", desc: "Line-by-line code review discussions with senior engineers", href: "/community", icon: Compass },
                      { title: "Events", desc: "Upcoming technical demos, paper readings, and RFC debates", href: "/community", icon: Trophy, badge: "Upcoming" },
                      { title: "Discussions", desc: "Quiet, technical discourse free of social-media noise", href: "/community", icon: BookOpen },
                    ].map((item) => {
                      const Icon = item.icon
                      return (
                        <Link
                          key={item.title}
                          href={item.href}
                          onClick={() => setActiveMenu(null)}
                          className="p-3 rounded-[8px] border border-[#E2E8F0]/80 dark:border-[#232D3F]/80 hover:border-action-sapphire/50 bg-[#F8FAFC]/50 dark:bg-[#0B0E14]/50 flex flex-col justify-between gap-2 group transition-all"
                        >
                          <div className="flex items-center justify-between">
                            <div className="p-1.5 rounded-[6px] bg-white dark:bg-[#111722] border border-[#E2E8F0] dark:border-[#232D3F] text-action-sapphire">
                              <Icon size={14} />
                            </div>
                            {item.badge && (
                              <span className="font-mono text-[9px] uppercase px-1.5 py-0.5 rounded bg-action-sapphire/10 text-action-sapphire font-semibold">
                                {item.badge}
                              </span>
                            )}
                          </div>
                          <div>
                            <div className="font-ui text-[13px] font-bold text-obsidian dark:text-pearl group-hover:text-action-sapphire transition-colors">
                              {item.title}
                            </div>
                            <div className="font-ui text-[11px] text-[#64748B] dark:text-[#94A3B8] leading-relaxed mt-0.5">
                              {item.desc}
                            </div>
                          </div>
                        </Link>
                      )
                    })}
                  </div>
                </div>
              )}
            </div>
          </nav>

          {/* ================================================================ */}
          {/* RIGHT: SEARCH, SIGN IN, START LEARNING                           */}
          {/* ================================================================ */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            {/* 1. Global Search Button */}
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Open global search (⌘K)"
              className="inline-flex items-center gap-2 h-[38px] px-3 rounded-[10px] bg-[#F1F5F9]/80 dark:bg-[#111722] hover:bg-[#E2E8F0] dark:hover:bg-[#18212F] text-[#64748B] dark:text-[#94A3B8] border border-pearl-border dark:border-obsidian-border transition-colors font-ui text-[13px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-action-sapphire"
            >
              <Search size={14} className="shrink-0" />
              <span className="hidden sm:inline">Search</span>
              <kbd className="hidden md:inline-flex items-center px-1.5 py-0.5 rounded-[4px] bg-white dark:bg-[#0B0E14] border border-[#E2E8F0] dark:border-[#232D3F] font-mono text-[10px] text-[#64748B] dark:text-[#94A3B8]">
                {isMac ? "⌘K" : "Ctrl+K"}
              </kbd>
            </button>

            {/* 2. Theme Toggle */}
            <div className="hidden sm:block">
              <ThemeToggle />
            </div>

            {/* 3. Sign In Link */}
            <Link
              href={loginHref}
              className="hidden sm:inline-flex items-center justify-center font-ui text-[13.5px] font-medium text-[#475569] dark:text-[#94A3B8] hover:text-obsidian dark:hover:text-pearl transition-colors px-2.5 py-1.5 rounded-[8px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-action-sapphire"
            >
              Sign In
            </Link>

            {/* 4. Start Learning CTA Button */}
            <Link
              href="/courses"
              className={cn(
                "inline-flex items-center justify-center h-[38px] px-4 text-[13.5px] font-ui font-semibold rounded-[10px]",
                "bg-action-sapphire hover:bg-brand-sapphire text-white shadow-none transition-all duration-150 ease-out",
                "hover:-translate-y-[1px] active:scale-[0.98]",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-action-sapphire focus-visible:ring-offset-2 dark:focus-visible:ring-offset-obsidian"
              )}
            >
              Start Learning
            </Link>

            {/* 5. Mobile Drawer Toggle Button */}
            <button
              type="button"
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden min-w-[44px] min-h-[44px] flex items-center justify-center p-2 rounded-[8px] text-[#475569] dark:text-[#94A3B8] hover:text-obsidian dark:hover:text-pearl hover:bg-black/5 dark:hover:bg-white/5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-action-sapphire"
            >
              {mobileMenuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      {/* ==================================================================== */}
      {/* MOBILE FULL-WIDTH DRAWER                                             */}
      {/* ==================================================================== */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 top-[58px] z-40 lg:hidden bg-white/98 dark:bg-[#0B0E14]/98 backdrop-blur-xl border-t border-[#E2E8F0] dark:border-[#232D3F] flex flex-col justify-between overflow-y-auto animate-in slide-in-from-top-4 duration-200"
        >
          <div className="p-4 sm:p-6 space-y-4">
            {/* Mobile Search Button */}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false)
                setSearchOpen(true)
              }}
              className="w-full h-[44px] px-4 rounded-[10px] bg-[#F1F5F9] dark:bg-[#111722] border border-[#E2E8F0] dark:border-[#232D3F] flex items-center justify-between font-ui text-[14px] text-[#64748B] dark:text-[#94A3B8]"
            >
              <span className="flex items-center gap-2">
                <Search size={16} />
                <span>Search courses, problems, projects...</span>
              </span>
              <kbd className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-white dark:bg-[#0B0E14] border border-[#E2E8F0] dark:border-[#232D3F]">
                {isMac ? "⌘K" : "Ctrl+K"}
              </kbd>
            </button>

            {/* Mobile Navigation Groups Accordion */}
            <div className="space-y-2 pt-2 divide-y divide-[#E2E8F0] dark:divide-[#232D3F]">
              {/* Group 1: Learn */}
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setMobileExpandedSection(mobileExpandedSection === "learn" ? null : "learn")}
                  className="w-full py-2.5 flex items-center justify-between font-ui text-[15px] font-bold text-obsidian dark:text-pearl select-none"
                >
                  <span>Learn</span>
                  <ChevronDown size={16} className={cn("transition-transform duration-150 text-[#64748B]", mobileExpandedSection === "learn" && "rotate-180")} />
                </button>
                {mobileExpandedSection === "learn" && (
                  <div className="pl-2 pb-3 space-y-1 pt-1 font-ui text-[14px]">
                    {[
                      { label: "Curriculum Map", href: "/courses" },
                      { label: "Courses Catalog", href: "/courses" },
                      { label: "DSA Arena (474 Katas)", href: "/dsa" },
                      { label: "AI / ML Systems", href: "/courses#ai" },
                      { label: "System Design", href: "/courses#systems" },
                      { label: "Explore Curriculum →", href: "/courses", isCta: true },
                    ].map((item) => (
                      <Link
                        key={item.label}
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={cn(
                          "block py-2 px-3 rounded-[6px] transition-colors",
                          item.isCta
                            ? "text-action-sapphire font-semibold"
                            : "text-[#475569] dark:text-[#94A3B8] hover:bg-black/5 dark:hover:bg-white/5 hover:text-obsidian dark:hover:text-pearl"
                        )}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Group 2: Practice */}
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setMobileExpandedSection(mobileExpandedSection === "practice" ? null : "practice")}
                  className="w-full py-2.5 flex items-center justify-between font-ui text-[15px] font-bold text-obsidian dark:text-pearl select-none"
                >
                  <span>Practice</span>
                  <ChevronDown size={16} className={cn("transition-transform duration-150 text-[#64748B]", mobileExpandedSection === "practice" && "rotate-180")} />
                </button>
                {mobileExpandedSection === "practice" && (
                  <div className="pl-2 pb-3 space-y-1 pt-1 font-ui text-[14px]">
                    {[
                      { label: "DSA Problem Arena", href: "/dsa" },
                      { label: "Algorithmic Simulations", href: "#simulation" },
                      { label: "Timed Assessments", href: "/challenges" },
                      { label: "Weekly Coding Challenges", href: "/challenges" },
                    ].map((item) => (
                      <Link
                        key={item.label}
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="block py-2 px-3 rounded-[6px] text-[#475569] dark:text-[#94A3B8] hover:bg-black/5 dark:hover:bg-white/5 hover:text-obsidian dark:hover:text-pearl transition-colors"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Group 3: Build */}
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setMobileExpandedSection(mobileExpandedSection === "build" ? null : "build")}
                  className="w-full py-2.5 flex items-center justify-between font-ui text-[15px] font-bold text-obsidian dark:text-pearl select-none"
                >
                  <span>Build</span>
                  <ChevronDown size={16} className={cn("transition-transform duration-150 text-[#64748B]", mobileExpandedSection === "build" && "rotate-180")} />
                </button>
                {mobileExpandedSection === "build" && (
                  <div className="pl-2 pb-3 space-y-1 pt-1 font-ui text-[14px]">
                    {[
                      { label: "Production Capstone Projects", href: "/projects" },
                      { label: "Interactive Compiler Labs", href: "/practice" },
                      { label: "Guided System Builds", href: "/projects" },
                      { label: "Open Source Codebases", href: "/projects" },
                    ].map((item) => (
                      <Link
                        key={item.label}
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="block py-2 px-3 rounded-[6px] text-[#475569] dark:text-[#94A3B8] hover:bg-black/5 dark:hover:bg-white/5 hover:text-obsidian dark:hover:text-pearl transition-colors"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Group 4: Career */}
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setMobileExpandedSection(mobileExpandedSection === "career" ? null : "career")}
                  className="w-full py-2.5 flex items-center justify-between font-ui text-[15px] font-bold text-obsidian dark:text-pearl select-none"
                >
                  <span>Career</span>
                  <ChevronDown size={16} className={cn("transition-transform duration-150 text-[#64748B]", mobileExpandedSection === "career" && "rotate-180")} />
                </button>
                {mobileExpandedSection === "career" && (
                  <div className="pl-2 pb-3 space-y-1 pt-1 font-ui text-[14px]">
                    {[
                      { label: "Direct-Track Engineering Jobs", href: "/jobs" },
                      { label: "High-Impact Internships", href: "/internships" },
                      { label: "National Hackathons & Contests", href: "/competitions" },
                      { label: "Technical Resume Optimizer", href: "/resume/optimizer" },
                      { label: "SHA-256 Verifiable Credentials", href: "/certificates" },
                    ].map((item) => (
                      <Link
                        key={item.label}
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="block py-2 px-3 rounded-[6px] text-[#475569] dark:text-[#94A3B8] hover:bg-black/5 dark:hover:bg-white/5 hover:text-obsidian dark:hover:text-pearl transition-colors"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Group 5: Community */}
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setMobileExpandedSection(mobileExpandedSection === "community" ? null : "community")}
                  className="w-full py-2.5 flex items-center justify-between font-ui text-[15px] font-bold text-obsidian dark:text-pearl select-none"
                >
                  <span>Community</span>
                  <ChevronDown size={16} className={cn("transition-transform duration-150 text-[#64748B]", mobileExpandedSection === "community" && "rotate-180")} />
                </button>
                {mobileExpandedSection === "community" && (
                  <div className="pl-2 pb-3 space-y-1 pt-1 font-ui text-[14px]">
                    {[
                      { label: "Architecture Masterclasses", href: "/community" },
                      { label: "1-on-1 Engineering Mentorship", href: "/community" },
                      { label: "Technical Community Events", href: "/community" },
                      { label: "Architectural Discussions", href: "/community" },
                    ].map((item) => (
                      <Link
                        key={item.label}
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="block py-2 px-3 rounded-[6px] text-[#475569] dark:text-[#94A3B8] hover:bg-black/5 dark:hover:bg-white/5 hover:text-obsidian dark:hover:text-pearl transition-colors"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Mobile Bottom Conversion Block */}
          <div className="p-4 sm:p-6 border-t border-[#E2E8F0] dark:border-[#232D3F] space-y-3 bg-[#F8FAFC] dark:bg-[#0B0E14]">
            <Link
              href="/courses"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full min-h-[46px] inline-flex items-center justify-center font-ui text-[14px] font-semibold text-white bg-action-sapphire rounded-[10px] active:scale-[0.98] transition-all"
            >
              Start Learning
            </Link>
            <div className="flex items-center justify-between gap-3">
              <Link
                href={loginHref}
                onClick={() => setMobileMenuOpen(false)}
                className="w-full min-h-[42px] inline-flex items-center justify-center font-ui text-[13.5px] font-medium text-obsidian dark:text-pearl bg-white dark:bg-[#111722] border border-pearl-border dark:border-obsidian-border rounded-[10px] transition-all"
              >
                Sign In
              </Link>
              <div className="shrink-0">
                <ThemeToggle />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Global Search Modal */}
      <GlobalSearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  )
}
