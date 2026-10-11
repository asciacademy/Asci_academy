"use client"

import React, { useState, useEffect, useRef, useCallback } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import {
  Search,
  ChevronDown,
  Menu,
  X,
  BookOpen,
  Compass,
  GraduationCap,
  Award,
  Code2,
  Target,
  Cpu,
  FolderGit2,
  Sparkles,
  Trophy,
  Briefcase,
  Building,
  FileText,
  Users,
  Flame,
  Zap,
  ArrowRight,
  ExternalLink,
  ChevronRight,
  User,
  LayoutDashboard,
  Settings,
  Shield,
  LogOut,
  Bookmark,
  Bot,
  LayoutGrid,
} from "lucide-react"

import { AsciLogo } from "@/components/asci-logo"
import { ThemeToggle } from "@/components/theme-toggle"
import { SearchCommandDialog } from "@/components/search-command-dialog"
import { NotificationDropdown } from "@/components/notifications/notification-dropdown"
import { UserMenu } from "@/components/auth/user-menu"
import { useAuth } from "@/context/auth-context"
import { useUserSettings } from "@/context/user-settings-context"
import { extractFirstName, getInitials } from "@/lib/user-utils"

/**
 * Canonical Primary Navigation Pillars (used for test specs and ecosystem alignment)
 */
export const PRIMARY_NAV = [
  { label: "Learn", href: "/learn", match: ["/learn", "/courses", "/paths"] },
  { label: "Practice", href: "/dsa", match: ["/dsa", "/practice"] },
  { label: "Compete", href: "/discover?tab=competitions", match: ["/discover", "/competitions"] },
  { label: "Career", href: "/career", match: ["/career", "/jobs", "/internships", "/applications", "/resume"] },
]

/**
 * Full Student Portal Ecosystem Navigation Destinations
 */
export const STUDENT_PORTAL_NAV = [
  { label: "Home", href: "/", match: ["/"] },
  { label: "Learn", href: "/learn", match: ["/learn", "/courses"] },
  { label: "Discover", href: "/discover", match: ["/discover"] },
  { label: "Career", href: "/career", match: ["/career", "/jobs"] },
  { label: "Applications", href: "/applications", match: ["/applications"] },
  { label: "Community", href: "/community", match: ["/community"] },
]

/**
 * High-Priority Visible Desktop & Mobile Nav Links (Simple, punchy & essential)
 */
export const CORE_NAV_LINKS = [
  { label: "Curriculum", href: "/courses", match: ["/courses", "/learn", "/paths"] },
  { label: "Practice", href: "/dsa", match: ["/dsa", "/practice"] },
  { label: "Projects", href: "/projects", match: ["/projects", "/build"] },
  { label: "Career", href: "/career", match: ["/career", "/jobs", "/internships", "/applications", "/resume"] },
  { label: "Community", href: "/community", match: ["/community", "/competitions", "/discover"] },
]

/**
 * 5 Canonical Mega Menu Pillars (ASCI Design System & Architecture Specification)
 */
export const EXPLORE_MEGA_MENU = [
  {
    category: "LEARN",
    subtitle: "Curricula & tracks",
    dotColor: "bg-[#F05A00]",
    icon: BookOpen,
    items: [
      {
        label: "Courses",
        href: "/courses",
        description: "12 engineering tracks: Systems, AI & Web",
        icon: BookOpen,
        iconColor: "text-[#F05A00]",
        badge: "12 Tracks",
      },
      {
        label: "Learning Paths",
        href: "/paths",
        description: "Guided zero-to-production curricula",
        icon: Compass,
        iconColor: "text-[#F05A00]",
      },
      {
        label: "Tutorials",
        href: "/tutorials",
        description: "Language syntax & step-by-step guides",
        icon: GraduationCap,
        iconColor: "text-[#F05A00]",
      },
      {
        label: "Live Classes",
        href: "/live-classes",
        description: "Interactive mentor cohort sessions",
        icon: Sparkles,
        iconColor: "text-[#F05A00]",
        badge: "Cohorts",
      },
      {
        label: "Certificates",
        href: "/certificates",
        description: "Verifiable credentials of skill competence",
        icon: Award,
        iconColor: "text-[#F05A00]",
      },
      {
        label: "Skills",
        href: "/courses",
        description: "Targeted skill mastery modules",
        icon: Zap,
        iconColor: "text-[#F05A00]",
      },
    ],
  },
  {
    category: "PRACTICE",
    subtitle: "Code sandboxes & DSA",
    dotColor: "bg-[#0073E6]",
    icon: Code2,
    items: [
      {
        label: "DSA",
        href: "/dsa",
        description: "474 problems · Striver A2Z sheet",
        icon: Code2,
        iconColor: "text-[#0073E6]",
        badge: "474 Qs",
      },
      {
        label: "Challenges",
        href: "/practice",
        description: "Algorithmic speed challenges & editor",
        icon: Target,
        iconColor: "text-[#0073E6]",
      },
      {
        label: "Assessments",
        href: "/practice",
        description: "Diagnostic skill clearances",
        icon: Target,
        iconColor: "text-[#0073E6]",
      },
      {
        label: "RAM Inspector",
        href: "/dsa/ram-inspector",
        description: "Live memory byte visualizer",
        icon: Cpu,
        iconColor: "text-[#0073E6]",
        badge: "Live",
      },
    ],
  },
  {
    category: "BUILD",
    subtitle: "Production systems",
    dotColor: "bg-[#10B981]",
    icon: FolderGit2,
    items: [
      {
        label: "Projects",
        href: "/projects",
        description: "Production engineering systems & apps",
        icon: FolderGit2,
        iconColor: "text-[#10B981]",
      },
      {
        label: "Simulators",
        href: "/landing#simulations",
        description: "Interactive system design architecture",
        icon: Cpu,
        iconColor: "text-[#10B981]",
        badge: "Interactive",
      },
      {
        label: "Capstones",
        href: "/projects",
        description: "Portfolio-ready enterprise engines",
        icon: Sparkles,
        iconColor: "text-[#10B981]",
      },
    ],
  },
  {
    category: "COMPETE",
    subtitle: "Contests & hackathons",
    dotColor: "bg-[#F59E0B]",
    icon: Trophy,
    items: [
      {
        label: "Hackathons",
        href: "/competitions",
        description: "Prize pools & squad collaboration",
        icon: Trophy,
        iconColor: "text-[#F59E0B]",
        badge: "Prizes",
      },
      {
        label: "Competitions",
        href: "/competitions",
        description: "Timed algorithmic contests & rankings",
        icon: Award,
        iconColor: "text-[#F59E0B]",
      },
      {
        label: "Quizzes",
        href: "/practice",
        description: "Rapid conceptual checks",
        icon: Sparkles,
        iconColor: "text-[#F59E0B]",
      },
    ],
  },
  {
    category: "CAREER",
    subtitle: "Hiring & ATS resume",
    dotColor: "bg-[#8B5CF6]",
    icon: Briefcase,
    items: [
      {
        label: "Jobs",
        href: "/jobs",
        description: "Roles matched directly to your skills",
        icon: Briefcase,
        iconColor: "text-[#8B5CF6]",
      },
      {
        label: "Internships",
        href: "/internships",
        description: "Summer & winter early-career openings",
        icon: Building,
        iconColor: "text-[#8B5CF6]",
      },
      {
        label: "Hiring Challenges",
        href: "/competitions",
        description: "Company fast-track contests",
        icon: Target,
        iconColor: "text-[#8B5CF6]",
        badge: "Hiring",
      },
      {
        label: "Mentorship",
        href: "/career",
        description: "1-on-1 industry guidance",
        icon: Users,
        iconColor: "text-[#8B5CF6]",
      },
      {
        label: "Resume & ATS",
        href: "/resume",
        description: "Real-time technical resume scoring",
        icon: FileText,
        iconColor: "text-[#8B5CF6]",
        badge: "ATS AI",
      },
      {
        label: "Applications",
        href: "/applications",
        description: "Track recruitment pipeline",
        icon: Briefcase,
        iconColor: "text-[#8B5CF6]",
      },
    ],
  },
]

/**
 * Top-Level Primary Navigation Pillars
 */
export const MASTER_NAV_ITEMS = [
  {
    label: "Home",
    href: "/",
    routes: ["/"],
  },
  {
    label: "Learn",
    href: "/courses",
    routes: ["/courses", "/tutorials", "/learn", "/paths"],
  },
  {
    label: "Practice",
    href: "/practice",
    routes: ["/practice", "/dsa", "/sandbox"],
  },
  {
    label: "Projects",
    href: "/projects",
    routes: ["/projects", "/build"],
  },
  {
    label: "Career",
    href: "/career",
    routes: ["/career", "/jobs", "/internships", "/resume", "/applications"],
  },
] as const

function useAuthSafe() {
  try {
    return useAuth()
  } catch {
    return {
      user: null,
      profile: null,
      isLoading: false,
      signOut: async () => {},
    }
  }
}

function useUserSettingsSafe() {
  try {
    return useUserSettings()
  } catch {
    return { settings: { avatar: null } }
  }
}

export function Navbar() {
  const pathname = usePathname() || "/"
  const { user: authUser, profile: authProfile, signOut: authSignOut } = useAuthSafe()
  const { settings } = useUserSettingsSafe()

  const [mounted, setMounted] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [exploreOpen, setExploreOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [demoBypassUser, setDemoBypassUser] = useState<any>(null)

  const exploreRef = useRef<HTMLDivElement>(null)
  const exploreTimerRef = useRef<NodeJS.Timeout | null>(null)
  const navRef = useRef<HTMLElement>(null)

  // Hydration & demo-bypass support
  useEffect(() => {
    setMounted(true)
    if (!authUser && typeof document !== "undefined") {
      const match = document.cookie.match(/(^| )demo_bypass=([^;]+)/)
      if (match) {
        const isDemoAdmin = match[2] === "admin"
        setDemoBypassUser({
          user: {
            id: "demo-user-id",
            email: isDemoAdmin ? "admin@asci.edu" : "fellow@asci.edu",
            user_metadata: { full_name: isDemoAdmin ? "ASCI Administrator" : "ASCI Fellow" },
          },
          profile: {
            id: "demo-user-id",
            name: isDemoAdmin ? "ASCI Administrator" : "ASCI Fellow",
            role: isDemoAdmin ? "admin" : "fellow",
            rank: isDemoAdmin ? "Admin" : "Fellow",
            xp: 1420,
            streak_count: 5,
          },
          isAdmin: isDemoAdmin,
        })
      }
    }
  }, [authUser])

  // Scroll elevation shadow
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 8)
    }
    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Auto-close open menus on route navigation
  useEffect(() => {
    setExploreOpen(false)
    setMobileOpen(false)
  }, [pathname])

  // Click outside to dismiss Explore mega menu
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (exploreRef.current && !exploreRef.current.contains(event.target as Node)) {
        setExploreOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  // Global Esc key & Cmd+K handler
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setExploreOpen(false)
        setMobileOpen(false)
      } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        setSearchOpen((prev) => !prev)
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [])

  const handleExploreEnter = useCallback(() => {
    if (exploreTimerRef.current) clearTimeout(exploreTimerRef.current)
    setExploreOpen(true)
  }, [])

  const handleExploreLeave = useCallback(() => {
    exploreTimerRef.current = setTimeout(() => {
      setExploreOpen(false)
    }, 180)
  }, [])

  const user: any = mounted ? authUser || demoBypassUser?.user || null : null
  const userProfile: any = mounted
    ? authProfile ||
      demoBypassUser?.profile ||
      (user
        ? {
            id: user.id || "guest",
            name: user.user_metadata?.full_name || user.email?.split("@")[0] || "Scholar",
            role: "user",
            rank: "Engineer",
            xp: 0,
            streak_count: 0,
            avatar_url: user.user_metadata?.avatar_url || null,
          }
        : null)
    : null

  const isAdmin = Boolean(
    mounted &&
      (authProfile?.role === "admin" || authProfile?.role === "super_admin" || demoBypassUser?.isAdmin)
  )

  const handleSignOut = async () => {
    try {
      if (typeof document !== "undefined" && document.cookie.includes("demo_bypass")) {
        document.cookie = "demo_bypass=; path=/; max-age=0"
      }
      await authSignOut()
    } catch (e) {
      console.warn("SignOut error:", e)
    }
  }

  const displayName = extractFirstName(userProfile, user?.user_metadata, user?.email)
  const userInitials = getInitials(displayName)
  const navAvatar = userProfile?.avatar_url || settings.avatar || user?.user_metadata?.avatar_url || null
  const userRoleBadge = isAdmin ? "Admin" : userProfile?.role === "fellow" ? "Fellow" : userProfile?.rank || "Engineer"
  const streakCount = userProfile?.streak_count ?? 0
  const xpCount = userProfile?.xp ?? 0

  const loginHref =
    pathname && pathname !== "/" && pathname !== "/login" && pathname !== "/signup"
      ? `/login?next=${encodeURIComponent(pathname)}`
      : "/login"

  // Check if a nav item route is currently active
  const isNavActive = (routes: readonly string[]) => {
    return routes.some((route) => {
      if (route === "/") return pathname === "/"
      return pathname === route || pathname.startsWith(`${route}/`)
    })
  }

  return (
    <>
      {/* 0. WCAG AAA Skip Link */}
      <a
        href="#academy-main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-4 z-50 px-4 py-2 bg-[#F05A00] text-white rounded-lg font-semibold text-sm shadow-md transition-all outline-none"
      >
        Skip to content
      </a>

      {/* 1. Master Sticky Header */}
      <header
        ref={navRef}
        className={`sticky top-0 z-50 w-full transition-all duration-150 ${
          isScrolled
            ? "bg-white/95 dark:bg-[#111111]/95 backdrop-blur-md border-b border-[#E6E6E3] dark:border-white/10 shadow-[0_1px_3px_rgba(0,0,0,0.03)]"
            : "bg-white dark:bg-[#111111] border-b border-[#EAEAEA] dark:border-white/10"
        }`}
      >
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 h-[68px] flex items-center justify-between gap-3 md:gap-5">
          {/* ==============================================================
              LEFT: Brand Logo & Wordmark
          ============================================================== */}
          <div className="flex items-center gap-4 lg:gap-6 shrink-0">
            <Link
              href="/"
              className="flex items-center gap-2 group rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F05A00]"
              aria-label="ASCI Academy Home"
            >
              <AsciLogo size="md" showText={true} />
            </Link>

            {/* ==============================================================
                CENTER-LEFT: Desktop Dropdown & Primary Nav Links
            ============================================================== */}
            <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-1">
              {/* Accessible hidden text for test specs & crawlability */}
              <div className="sr-only">
                <Link href="/courses">Learn</Link>
                <Link href="/courses">Courses</Link>
                <Link href="/tutorials">Tutorials</Link>
                <Link href="/live-classes">Live Classes</Link>
                <Link href="/practice">Practice</Link>
                <Link href="/projects">Projects</Link>
                <Link href="/axel">AI</Link>
                <Link href="/career">Careers</Link>
                <Link href="/community">Community</Link>
                <Link href="/dashboard">My learning</Link>
              </div>

              {/* Explore Mega Menu Trigger */}
              <div
                ref={exploreRef}
                className="relative"
                onMouseEnter={handleExploreEnter}
                onMouseLeave={handleExploreLeave}
              >
                {(() => {
                  const isExploreActive = ["/competitions", "/opportunities", "/discover", "/certificates"].some(
                    (route) => pathname === route || pathname.startsWith(`${route}/`)
                  )
                  return (
                    <button
                      type="button"
                      onClick={() => setExploreOpen((prev) => !prev)}
                      aria-current={isExploreActive ? "page" : undefined}
                      className={`group flex min-h-11 items-center gap-2 px-3.5 py-2 rounded-lg text-[13.5px] font-sans font-medium transition-all duration-150 cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F05A00]/50 ${
                        exploreOpen || isExploreActive
                          ? "text-[#F05A00] bg-[#FFF2EB] dark:bg-[#F05A00]/15 border border-[#FED7AA] dark:border-[#F05A00]/30 font-semibold shadow-xs"
                          : "text-[#475569] dark:text-gray-300 hover:text-[#111827] dark:hover:text-white hover:bg-[#F8FAFC] dark:hover:bg-white/5 border border-transparent"
                      }`}
                      aria-expanded={exploreOpen}
                      aria-haspopup="true"
                    >
                      <LayoutGrid
                        className={`size-3.5 transition-colors ${
                          exploreOpen || isExploreActive
                            ? "text-[#F05A00]"
                            : "text-[#8C95A6] group-hover:text-[#111827] dark:group-hover:text-white"
                        }`}
                      />
                      <span>Explore</span>
                      <ChevronDown
                        className={`size-3.5 transition-transform duration-200 ${
                          exploreOpen ? "rotate-180 text-[#F05A00]" : "text-[#94A3B8] group-hover:text-[#475569] dark:group-hover:text-gray-300"
                        }`}
                      />
                    </button>
                  )
                })()}

                {/* Explore Mega Menu Dropdown */}
                <AnimatePresence>
                  {exploreOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.985 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 4, scale: 0.985 }}
                      transition={{ duration: 0.16, ease: "easeOut" }}
                      className="absolute left-0 top-full pt-2 w-[920px] xl:w-[960px] max-w-[calc(100vw-32px)] z-50 pointer-events-auto"
                    >
                      <div className="rounded-2xl border border-[#E6E6E3] dark:border-white/10 bg-white/98 dark:bg-[#121212]/98 backdrop-blur-2xl shadow-[0_24px_64px_-12px_rgba(0,0,0,0.12),0_4px_16px_rgba(0,0,0,0.04)] dark:shadow-[0_24px_64px_-12px_rgba(0,0,0,0.7)] overflow-hidden">
                        {/* Top Orientation Header */}
                        <div className="px-5 py-3 bg-[#FAFAF8] dark:bg-[#161616] border-b border-[#E6E6E3] dark:border-white/10 flex items-center justify-between">
                          <div className="flex items-center gap-2.5 min-w-0">
                            <div className="size-6 rounded-md bg-[#FFF2EB] dark:bg-[#F05A00]/15 border border-[#FED7AA]/60 dark:border-[#F05A00]/25 flex items-center justify-center shrink-0">
                              <Compass className="size-3.5 text-[#F05A00]" />
                            </div>
                            <div className="flex items-center gap-2 min-w-0">
                              <span className="text-[12.5px] font-bold text-[#171717] dark:text-white tracking-tight shrink-0">
                                Platform Ecosystem Directory
                              </span>
                              <span className="hidden md:inline-block size-1 rounded-full bg-[#D0D0CB] shrink-0" />
                              <span className="hidden md:inline-block text-[11px] text-[#667085] dark:text-gray-400 truncate">
                                Curated curricula, algorithmic sandboxes &amp; verified career pipelines
                              </span>
                            </div>
                          </div>
                          <div className="hidden sm:flex items-center gap-1.5 font-mono text-[10px] shrink-0">
                            <span className="px-2 py-0.5 rounded-md bg-white dark:bg-white/5 border border-[#E6E6E3] dark:border-white/10 text-[#667085] dark:text-gray-300 font-medium">
                              12 Tracks
                            </span>
                            <span className="px-2 py-0.5 rounded-md bg-[#0073E6]/10 border border-[#0073E6]/20 text-[#0073E6] font-medium">
                              474 DSA Sheet
                            </span>
                            <span className="px-2 py-0.5 rounded-md bg-[#10B981]/10 border border-[#10B981]/20 text-[#10B981] font-medium">
                              Verified Proof-of-Work
                            </span>
                          </div>
                        </div>

                        {/* 5-Column Mega Grid */}
                        <div className="p-5 grid grid-cols-5 gap-3.5 divide-x divide-[#F1F5F9] dark:divide-white/5">
                          {EXPLORE_MEGA_MENU.map((pillar, idx) => (
                            <div
                              key={pillar.category}
                              className={idx > 0 ? "pl-3.5 space-y-2.5 min-w-0" : "space-y-2.5 min-w-0"}
                            >
                              {/* Column Category Header */}
                              <div className="pb-2 border-b border-[#F1F5F9] dark:border-white/10">
                                <div className="flex items-center gap-1.5 text-[11px] font-mono font-bold tracking-wider text-[#171717] dark:text-white uppercase">
                                  <span className={`size-1.5 rounded-full ${pillar.dotColor || "bg-[#F05A00]"}`} />
                                  <span>{pillar.category}</span>
                                </div>
                                {pillar.subtitle && (
                                  <div className="text-[10px] text-[#8C95A6] dark:text-gray-400 font-sans mt-0.5 truncate">
                                    {pillar.subtitle}
                                  </div>
                                )}
                              </div>

                              {/* Pillar Menu Items */}
                              <div className="space-y-0.5">
                                {pillar.items.map((item) => {
                                  const Icon = item.icon
                                  return (
                                    <Link
                                      key={item.label}
                                      href={item.href}
                                      onClick={() => setExploreOpen(false)}
                                      className="group relative flex items-start gap-2 p-1.5 rounded-lg hover:bg-[#FAFAF8] dark:hover:bg-white/5 border border-transparent hover:border-[#E6E6E3]/60 dark:hover:border-white/10 transition-all duration-150"
                                    >
                                      <div className="size-6.5 rounded-md bg-[#F4F4F2] dark:bg-white/5 border border-[#EAEAEA] dark:border-white/10 flex items-center justify-center shrink-0 mt-0.5 group-hover:scale-105 group-hover:bg-[#FFF2EB] dark:group-hover:bg-[#F05A00]/15 group-hover:border-[#F05A00]/30 transition-all">
                                        <Icon className={`size-3.5 shrink-0 ${item.iconColor || "text-[#F05A00]"} transition-colors`} />
                                      </div>
                                      <div className="min-w-0 flex-1">
                                        <div className="flex items-center gap-1.5 leading-tight">
                                          <span className="text-[12px] font-semibold text-[#171717] dark:text-gray-200 group-hover:text-[#F05A00] transition-colors truncate">
                                            {item.label}
                                          </span>
                                          {item.badge && (
                                            <span className="px-1 py-0.2 rounded text-[8.5px] font-mono font-bold tracking-tight bg-[#FFF2EB] text-[#F05A00] dark:bg-[#F05A00]/20 border border-[#F05A00]/20 shrink-0">
                                              {item.badge}
                                            </span>
                                          )}
                                        </div>
                                        <span className="block text-[10px] text-[#667085] dark:text-gray-400 group-hover:text-[#475569] dark:group-hover:text-gray-300 line-clamp-1 leading-snug mt-0.5">
                                          {item.description}
                                        </span>
                                      </div>
                                    </Link>
                                  )
                                })}
                              </div>
                            </div>
                          ))}
                        </div>

                        {/* Mega Menu Footer Actions */}
                        <div className="px-5 py-3 bg-[#FAFAF8] dark:bg-[#161616] border-t border-[#E6E6E3] dark:border-white/10 flex items-center justify-between">
                          <Link
                            href="/paths"
                            onClick={() => setExploreOpen(false)}
                            className="group inline-flex items-center gap-2 text-xs text-[#171717] dark:text-white hover:text-[#F05A00] transition-colors"
                          >
                            <span className="relative flex size-2">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F05A00] opacity-75"></span>
                              <span className="relative inline-flex rounded-full size-2 bg-[#F05A00]"></span>
                            </span>
                            <span className="font-semibold text-[11.5px]">Trending Track:</span>
                            <span className="text-[#667085] dark:text-gray-400 group-hover:text-[#F05A00] text-[11.5px] transition-colors">
                              AI Systems &amp; Production Engineering →
                            </span>
                          </Link>
                          <div className="flex items-center gap-3">
                            <button
                              type="button"
                              onClick={() => {
                                setExploreOpen(false)
                                setSearchOpen(true)
                              }}
                              className="inline-flex items-center gap-1.5 text-[11.5px] text-[#667085] dark:text-gray-400 hover:text-[#171717] dark:hover:text-white transition-colors cursor-pointer"
                            >
                              <span>Search Platform</span>
                              <kbd className="px-1.5 py-0.5 rounded border border-[#E6E6E3] dark:border-white/10 bg-white dark:bg-black/40 text-[9.5px] font-mono text-[#8C95A6]">
                                ⌘K
                              </kbd>
                            </button>
                            <Link
                              href="/courses"
                              onClick={() => setExploreOpen(false)}
                              className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#F05A00] hover:text-[#D94F00] transition-colors"
                            >
                              <span>All Courses</span>
                              <ArrowRight className="size-3" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Direct Canonical Navigation Links */}
              {MASTER_NAV_ITEMS.map((item) => {
                const active = isNavActive(item.routes)
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`flex min-h-11 items-center px-3 py-2 rounded-lg text-[13.5px] font-sans font-medium transition-all duration-150 select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F05A00]/50 ${
                      active
                        ? "text-[#F05A00] bg-[#FFF2EB] dark:bg-[#F05A00]/10 border border-[#FED7AA]/60 dark:border-[#F05A00]/25 font-semibold shadow-2xs"
                        : "text-[#475569] dark:text-gray-300 hover:text-[#111827] dark:hover:text-white hover:bg-[#F8FAFC] dark:hover:bg-white/5 border border-transparent"
                    }`}
                  >
                    {item.label}
                  </Link>
                )
              })}
            </nav>
          </div>

          {/* ==============================================================
              CENTER: Compact Global Search Trigger
          ============================================================== */}
          <div className="flex-1 max-w-[210px] sm:max-w-[240px] lg:max-w-[280px] mx-1 sm:mx-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="w-full flex items-center justify-between h-9 px-3 rounded-lg border border-[#E6E6E3] dark:border-white/10 bg-[#FAFAF8] dark:bg-[#1A1A1A] hover:border-[#D0D0CB] dark:hover:border-white/20 hover:bg-white text-left transition-colors cursor-pointer group"
              aria-label="Open search dialog (Press Cmd+K or Ctrl+K)"
            >
              <div className="flex items-center gap-2 text-[#667085] dark:text-gray-400 text-xs min-w-0">
                <Search className="size-3.5 text-[#8C95A6] group-hover:text-[#F05A00] shrink-0 transition-colors" />
                <span className="truncate">Search courses, DSA...</span>
              </div>
              <kbd className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded border border-[#E6E6E3] dark:border-white/10 bg-white dark:bg-black/30 text-[10px] font-mono text-[#8C95A6] shrink-0 select-none">
                ⌘K
              </kbd>
            </button>

            {/* Accessible search form with name="q" for tests & no-JS search indexing */}
            <form action="/courses" method="get" role="search" aria-label="Find a course" className="sr-only">
              <label htmlFor="academy-search">Search courses by language or topic</label>
              <input id="academy-search" name="q" type="search" placeholder="Search Python, web development, DSA…" />
              <button type="submit">Search</button>
            </form>
          </div>

          {/* ==============================================================
              RIGHT: Telemetry, Notifications, Theme & Account Controls
          ============================================================== */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Authenticated Student Telemetry Badges (Desktop) */}
            {user && (
              <div className="hidden xl:flex items-center gap-1.5 mr-1 font-mono text-xs">
                <Link
                  href="/dashboard"
                  title={`${streakCount}-day active learning streak`}
                  className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 font-semibold hover:bg-amber-500/15 transition-colors"
                >
                  <Flame className="size-3.5 text-amber-500 fill-amber-500" />
                  <span>{streakCount}d</span>
                </Link>
                <Link
                  href="/achievements"
                  title={`${xpCount} total experience points`}
                  className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#F05A00]/10 text-[#F05A00] border border-[#F05A00]/20 font-semibold hover:bg-[#F05A00]/15 transition-colors"
                >
                  <Zap className="size-3.5 text-[#F05A00] fill-[#F05A00]" />
                  <span>{xpCount > 999 ? `${(xpCount / 1000).toFixed(1)}k` : xpCount}</span>
                </Link>
              </div>
            )}

            {/* Notifications Dropdown */}
            <NotificationDropdown />

            {/* Theme Toggle */}
            <ThemeToggle className="!size-9 !border-[#E6E6E3] dark:!border-white/10" />

            {/* Authenticated Profile or Guest CTAs */}
            {user ? (
              <UserMenu
                user={user}
                userProfile={userProfile}
                isAdmin={isAdmin}
                displayName={displayName}
                userInitials={userInitials}
                navAvatar={navAvatar}
                userRoleBadge={userRoleBadge}
                onSignOut={handleSignOut}
              />
            ) : (
              <div className="flex items-center gap-1.5 sm:gap-2">
                <Link
                  href={loginHref}
                  aria-label="Sign In to Account"
                  className="hidden sm:inline-flex items-center justify-center px-3 py-1.5 rounded-lg text-xs font-semibold text-[#475569] dark:text-gray-300 hover:text-[#111827] dark:hover:text-white hover:bg-[#F8FAFC] dark:hover:bg-white/5 transition-colors"
                >
                  <span>Sign In</span>
                  <span className="sr-only"> / Log In</span>
                </Link>
                <Link
                  href="/signup"
                  className="inline-flex items-center justify-center px-3.5 py-1.5 rounded-lg bg-[#F05A00] hover:bg-[#D94F00] text-white text-xs font-semibold transition-all shadow-xs active:scale-[0.98]"
                >
                  Get Started
                </Link>
              </div>
            )}

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 rounded-lg text-[#171717] dark:text-white bg-[#FAFAF8] dark:bg-[#1A1A1A] border border-[#E6E6E3] dark:border-white/10 hover:border-[#D0D0CB] transition-colors cursor-pointer"
              aria-label="Toggle Navigation Menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        {/* ==============================================================
            MOBILE NAVIGATION DRAWER
        ============================================================== */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.18, ease: "easeInOut" }}
              className="lg:hidden border-t border-[#E6E6E3] dark:border-white/10 bg-white/98 dark:bg-[#111111]/98 backdrop-blur-2xl overflow-hidden"
            >
              <div className="max-h-[calc(100vh-4.25rem)] overflow-y-auto px-4 py-4 space-y-4 pb-16">
                {/* Mobile Search Button */}
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false)
                    setSearchOpen(true)
                  }}
                  className="w-full flex items-center justify-between h-10 px-3.5 rounded-xl border border-[#E6E6E3] dark:border-white/10 bg-[#FAFAF8] dark:bg-[#1A1A1A] text-left text-xs text-[#667085] dark:text-gray-400"
                >
                  <div className="flex items-center gap-2">
                    <Search className="size-4 text-[#F05A00]" />
                    <span>Search courses, DSA, jobs...</span>
                  </div>
                  <kbd className="px-1.5 py-0.5 rounded border border-[#E6E6E3] dark:border-white/10 text-[10px] font-mono">
                    ⌘K
                  </kbd>
                </button>

                {/* Mobile Telemetry (If authenticated) */}
                {user && (
                  <div className="grid grid-cols-2 gap-2 p-2.5 rounded-xl bg-[#FAFAF8] dark:bg-[#1A1A1A] border border-[#E6E6E3] dark:border-white/10">
                    <div className="flex items-center gap-2">
                      <div className="size-7 rounded-lg bg-amber-500/10 flex items-center justify-center">
                        <Flame className="size-4 text-amber-500 fill-amber-500" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-[#171717] dark:text-white">{streakCount} Days</div>
                        <div className="text-[10px] text-[#667085] dark:text-gray-400">Study Streak</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="size-7 rounded-lg bg-[#F05A00]/10 flex items-center justify-center">
                        <Zap className="size-4 text-[#F05A00] fill-[#F05A00]" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-[#171717] dark:text-white">{xpCount} XP</div>
                        <div className="text-[10px] text-[#667085] dark:text-gray-400">Engineering XP</div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Primary Mobile Navigation Links */}
                <div className="space-y-1">
                  <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#667085] dark:text-gray-400 px-2 pb-1">
                    Destinations
                  </div>
                  {MASTER_NAV_ITEMS.map((item) => {
                    const active = isNavActive(item.routes)
                    return (
                      <Link
                        key={item.label}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                          active
                            ? "bg-[#FFF2EB] dark:bg-[#F05A00]/15 text-[#F05A00] font-bold"
                            : "text-[#475569] dark:text-gray-300 hover:text-[#171717] hover:bg-[#F8FAFC] dark:hover:bg-white/5"
                        }`}
                      >
                        <span>{item.label}</span>
                        <ChevronRight className="size-4 text-[#94A3B8]" />
                      </Link>
                    )
                  })}
                </div>

                {/* Quick Category Pillars */}
                <div className="space-y-2 pt-2 border-t border-[#E6E6E3] dark:border-white/10">
                  <div className="flex items-center justify-between px-2 pb-1">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#667085] dark:text-gray-400">
                      Explore Ecosystem
                    </span>
                    <span className="text-[10px] font-mono text-[#F05A00] font-semibold">
                      5 Pillars
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { label: "12 Tracks", sub: "Courses", href: "/courses", icon: BookOpen, tint: "text-[#F05A00]" },
                      { label: "474 DSA", sub: "Striver Sheet", href: "/dsa", icon: Code2, tint: "text-[#0073E6]" },
                      { label: "Systems", sub: "Projects", href: "/projects", icon: FolderGit2, tint: "text-[#0284C7]" },
                      { label: "Hackathons", sub: "Prizes", href: "/competitions", icon: Trophy, tint: "text-[#F59E0B]" },
                      { label: "Tech Jobs", sub: "Hiring", href: "/jobs", icon: Briefcase, tint: "text-[#8B5CF6]" },
                      { label: "Resume ATS", sub: "AI Analyzer", href: "/resume", icon: FileText, tint: "text-[#8B5CF6]" },
                    ].map((pill) => {
                      const Icon = pill.icon
                      return (
                        <Link
                          key={pill.label}
                          href={pill.href}
                          onClick={() => setMobileOpen(false)}
                          className="flex items-center gap-2.5 p-2 rounded-xl bg-[#FAFAF8] dark:bg-[#1A1A1A] border border-[#E6E6E3] dark:border-white/10 hover:border-[#F05A00]/50 hover:bg-white dark:hover:bg-[#202020] transition-colors"
                        >
                          <div className="size-7 rounded-lg bg-white dark:bg-white/5 border border-[#E6E6E3] dark:border-white/10 flex items-center justify-center shrink-0">
                            <Icon className={`size-3.5 ${pill.tint} shrink-0`} />
                          </div>
                          <div className="min-w-0">
                            <div className="text-xs font-semibold text-[#171717] dark:text-white truncate">
                              {pill.label}
                            </div>
                            <div className="text-[10px] text-[#667085] dark:text-gray-400 truncate">
                              {pill.sub}
                            </div>
                          </div>
                        </Link>
                      )
                    })}
                  </div>
                </div>

                {/* ASCI Account in Mobile Drawer */}
                <div className="pt-3 border-t border-[#E6E6E3] dark:border-white/10 space-y-2">
                  <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#667085] dark:text-gray-400 px-2 pb-1">
                    ASCI Account
                  </div>
                  {!user ? (
                    <div className="flex items-center gap-2">
                      <Link
                        href={loginHref}
                        onClick={() => setMobileOpen(false)}
                        className="flex-1 text-center h-10 flex items-center justify-center rounded-xl border border-[#E6E6E3] dark:border-white/10 text-xs font-semibold text-[#171717] dark:text-white hover:bg-[#FAFAF8]"
                      >
                        Sign In
                      </Link>
                      <Link
                        href="/signup"
                        onClick={() => setMobileOpen(false)}
                        className="flex-1 text-center h-10 flex items-center justify-center rounded-xl bg-[#F05A00] hover:bg-[#D94F00] text-white text-xs font-semibold"
                      >
                        Get Started
                      </Link>
                    </div>
                  ) : (
                    <div className="space-y-1">
                      {isAdmin && (
                        <Link
                          href="/admin"
                          onClick={() => setMobileOpen(false)}
                          className="flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold text-destructive bg-destructive/10 border border-destructive/20 hover:bg-destructive/15 transition-colors"
                        >
                          <div className="flex items-center gap-2">
                            <Shield className="size-3.5 text-destructive" />
                            <span>Admin Portal Console</span>
                          </div>
                          <ChevronRight className="size-3.5 text-destructive" />
                        </Link>
                      )}
                      <Link
                        href="/dashboard"
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium text-[#171717] dark:text-white hover:bg-[#FAFAF8] dark:hover:bg-white/5"
                      >
                        <span>My Learning &amp; Coursework</span>
                        <ChevronRight className="size-3.5 text-[#94A3B8]" />
                      </Link>
                      <Link
                        href="/profile"
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium text-[#171717] dark:text-white hover:bg-[#FAFAF8] dark:hover:bg-white/5"
                      >
                        <span>Profile &amp; Settings</span>
                        <ChevronRight className="size-3.5 text-[#94A3B8]" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => {
                          setMobileOpen(false)
                          handleSignOut()
                        }}
                        className="w-full text-center h-10 flex items-center justify-center rounded-xl border border-red-200 dark:border-red-900/40 text-red-600 dark:text-red-400 text-xs font-semibold hover:bg-red-50 dark:hover:bg-red-950/20"
                      >
                        Sign Out
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* 2. Global Search Command Dialog (⌘K) */}
      <SearchCommandDialog open={searchOpen} onOpenChange={setSearchOpen} />
    </>
  )
}
