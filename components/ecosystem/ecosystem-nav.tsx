"use client"

import React, { useState } from "react"
import Link from "next/link"
import {
  Search,
  Bell,
  Menu,
  X,
  ChevronDown,
  BookOpen,
  Trophy,
  FolderGit2,
  Briefcase,
  Users,
  Sparkles,
  ArrowRight,
  User,
  Shield,
  Code2,
  Cpu,
  Layers,
  FileCheck,
  Flame,
  Award,
} from "lucide-react"

interface NavMenuProps {
  label: string
  href: string
  items: { name: string; desc: string; href: string; badge?: string }[]
}

const NAV_MENUS: NavMenuProps[] = [
  {
    label: "Learn",
    href: "/learn",
    items: [
      { name: "Courses", desc: "Curated engineering courses", href: "/courses" },
      { name: "Learning Paths", desc: "Role-specific engineering pipelines", href: "/paths" },
      { name: "AI / ML", desc: "Transformers, RAG, PyTorch & Agents", href: "/paths/ai-engineer", badge: "HOT" },
      { name: "Programming", desc: "C++, Python, TypeScript, Go", href: "/programs/python" },
      { name: "DSA Sheet", desc: "474 curated interview challenges", href: "/dsa" },
      { name: "System Design", desc: "High-scale distributed systems", href: "/programs/system-design" },
    ],
  },
  {
    label: "Compete",
    href: "/competitions",
    items: [
      { name: "Hackathons", desc: "Global buildathons with ₹10L+ prize pools", href: "/competitions?type=hackathon" },
      { name: "Challenges", desc: "Bi-weekly timed speed coding", href: "/challenges" },
      { name: "Contests", desc: "National algorithmic tournaments", href: "/competitions" },
      { name: "Leaderboards", desc: "Real-time ranking & Elo ratings", href: "/competitions#leaderboard" },
    ],
  },
  {
    label: "Build",
    href: "/build",
    items: [
      { name: "Projects", desc: "Production capstone systems", href: "/projects" },
      { name: "Simulators", desc: "Interactive memory & compiler runners", href: "/practice" },
      { name: "Portfolio", desc: "Verifiable engineering showcase", href: "/portfolio" },
      { name: "GitHub Sync", desc: "Automated repo telemetry verification", href: "/settings" },
    ],
  },
  {
    label: "Careers",
    href: "/career",
    items: [
      { name: "Jobs", desc: "Tier-1 software & AI engineering roles", href: "/jobs" },
      { name: "Internships", desc: "Paid summer fellowships & co-ops", href: "/internships" },
      { name: "Career Tracks", desc: "Recruiter-calibrated hiring tracks", href: "/career" },
      { name: "Resume / ATS", desc: "Instant AI ATS score & optimizer", href: "/resume" },
    ],
  },
  {
    label: "Community",
    href: "/community",
    items: [
      { name: "Events", desc: "Live hackathons & engineering summits", href: "/community#events" },
      { name: "Discussions", desc: "Collaborative technical forums", href: "/community#discussions" },
      { name: "Masterclasses", desc: "Senior Staff Engineer workshops", href: "/community#masterclasses" },
    ],
  },
]

export function EcosystemNav() {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white/95 dark:bg-[#0B0E14]/95 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 transition-colors">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 group shrink-0">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-[#1C49C2] to-[#0D6EFD] flex items-center justify-center text-white font-black text-sm shadow-sm group-hover:scale-105 transition-transform">
            ▲
          </div>
          <div className="flex flex-col">
            <span className="font-black text-base sm:text-lg tracking-tight text-gray-900 dark:text-white leading-none">
              ASCI<span className="text-[#0D6EFD]">.</span>
            </span>
            <span className="text-[9px] font-mono font-bold tracking-widest text-gray-400 uppercase">
              CAREER ECOSYSTEM
            </span>
          </div>
        </Link>

        {/* Desktop Primary Nav Pillars matching Section 3 */}
        <nav className="hidden lg:flex items-center gap-1">
          {NAV_MENUS.map((menu) => (
            <div
              key={menu.label}
              className="relative"
              onMouseEnter={() => setActiveDropdown(menu.label)}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <Link
                href={menu.href}
                className="px-3.5 py-2 rounded-xl text-xs font-bold text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800/60 inline-flex items-center gap-1 transition-all"
              >
                <span>{menu.label}</span>
                <ChevronDown className="w-3 h-3 opacity-60" />
              </Link>

              {/* Dropdown Menu */}
              {activeDropdown === menu.label && (
                <div className="absolute top-full left-0 w-72 pt-1.5 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                  <div className="p-2 rounded-2xl bg-white dark:bg-[#121620] border border-gray-200 dark:border-gray-800 shadow-xl space-y-1">
                    {menu.items.map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        className="flex items-start justify-between p-2.5 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800/80 transition-colors group"
                      >
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="text-xs font-bold text-gray-900 dark:text-white group-hover:text-[#1C49C2] dark:group-hover:text-[#0D6EFD]">
                              {item.name}
                            </span>
                            {item.badge && (
                              <span className="px-1.5 py-0.2 rounded text-[9px] font-bold bg-[#0D6EFD]/15 text-[#0D6EFD]">
                                {item.badge}
                              </span>
                            )}
                          </div>
                          <span className="block text-[11px] text-gray-500 mt-0.5">
                            {item.desc}
                          </span>
                        </div>
                        <ArrowRight className="w-3 h-3 text-gray-400 group-hover:text-[#1C49C2] dark:group-hover:text-[#0D6EFD] group-hover:translate-x-0.5 transition-all mt-1 opacity-0 group-hover:opacity-100" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Right Action Controls: Search, Notifications, Sign In / Profile */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* Search Trigger */}
          <Link
            href="/search"
            className="p-2 rounded-xl text-gray-500 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            title="Search Platform"
          >
            <Search className="w-4 h-4" />
          </Link>

          {/* Notifications */}
          <Link
            href="/notifications"
            className="p-2 rounded-xl text-gray-500 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors relative"
            title="Notifications"
          >
            <Bell className="w-4 h-4" />
            <span className="w-2 h-2 rounded-full bg-[#0D6EFD] absolute top-1.5 right-1.5" />
          </Link>

          {/* Sign In CTA */}
          <Link
            href="/login"
            className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold text-gray-700 dark:text-gray-200 hover:text-[#1C49C2] dark:hover:text-[#0D6EFD] px-3 py-2"
          >
            Sign In
          </Link>

          {/* Get Started / Join CTA */}
          <Link
            href="/signup"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-xl text-xs font-bold bg-[#1C49C2] hover:bg-[#143796] dark:bg-[#0D6EFD] dark:hover:bg-[#D44F00] text-white shadow-sm transition-all"
          >
            <span>Explore Jobs</span>
            <ArrowRight className="w-3 h-3" />
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
            aria-label="Toggle navigation"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white dark:bg-[#0B0E14] border-b border-gray-200 dark:border-gray-800 px-4 py-5 space-y-4">
          {NAV_MENUS.map((menu) => (
            <div key={menu.label} className="space-y-1.5">
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-gray-400 block px-2">
                {menu.label}
              </span>
              <div className="grid grid-cols-2 gap-1.5">
                {menu.items.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-2 rounded-lg bg-gray-50 dark:bg-gray-800/60 text-xs font-bold text-gray-800 dark:text-gray-200"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>
          ))}
          <div className="pt-3 border-t border-gray-100 dark:border-gray-800 flex gap-2">
            <Link
              href="/login"
              onClick={() => setMobileMenuOpen(false)}
              className="flex-1 text-center py-2 text-xs font-bold bg-gray-100 dark:bg-gray-800 rounded-xl"
            >
              Sign In
            </Link>
            <Link
              href="/signup"
              onClick={() => setMobileMenuOpen(false)}
              className="flex-1 text-center py-2 text-xs font-bold bg-[#1C49C2] dark:bg-[#0D6EFD] text-white rounded-xl"
            >
              Get Started
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
