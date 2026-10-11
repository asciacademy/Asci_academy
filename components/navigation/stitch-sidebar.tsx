"use client"

import React, { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard,
  BookOpen,
  Terminal,
  FolderGit2,
  Trophy,
  Target,
  Users,
  Sparkles,
  Settings,
  Search,
  Flame,
  X,
  Compass,
} from "lucide-react"
import { useAuth } from "@/context/auth-context"
import { SearchCommandDialog } from "@/components/search-command-dialog"
import { AsciLogo } from "@/components/asci-logo"

interface StitchSidebarProps {
  className?: string
  onClose?: () => void
}

export function StitchSidebar({ className = "", onClose }: StitchSidebarProps) {
  const pathname = usePathname()
  const { user, profile } = useAuth()
  const [searchOpen, setSearchOpen] = useState(false)
  const streakCount = profile?.streak_count || 7

  const navItems = [
    {
      label: "Home",
      href: "/",
      icon: LayoutDashboard,
      active: pathname === "/" || pathname === "/dashboard",
    },
    {
      label: "Curriculum",
      href: "/courses",
      icon: BookOpen,
      count: "12 Tracks",
      active: pathname.startsWith("/courses") || pathname.startsWith("/learn"),
    },
    {
      label: "Practice Arena",
      href: "/dsa",
      icon: Terminal,
      count: "474",
      active: pathname.startsWith("/dsa") || pathname.startsWith("/practice"),
    },
    {
      label: "Projects & Sandbox",
      href: "/projects",
      icon: FolderGit2,
      active: pathname.startsWith("/projects") || pathname.startsWith("/build") || pathname.startsWith("/sandbox"),
    },
    {
      label: "Career Radar",
      href: "/career",
      icon: Target,
      badge: "Hiring",
      badgeClass: "bg-[#DCEBFE] text-[#174073] font-bold",
      active: pathname.startsWith("/career") || pathname.startsWith("/jobs") || pathname.startsWith("/internships") || pathname.startsWith("/opportunities"),
    },
    {
      label: "Competitions",
      href: "/competitions",
      icon: Trophy,
      badge: "Live",
      badgeClass: "bg-[#0073E6] text-white font-semibold",
      active: pathname.startsWith("/competitions") || pathname.startsWith("/challenges"),
    },
    {
      label: "Community",
      href: "/community",
      icon: Users,
      active: pathname.startsWith("/community"),
    },
    {
      label: "Axel Socratic AI",
      href: "/axel",
      icon: Sparkles,
      badge: "Mentor",
      badgeClass: "bg-[#DCEBFE] text-[#0073E6] border border-[#BFDCF9] dark:border-white/10 font-semibold",
      active: pathname.startsWith("/axel"),
    },
  ]

  return (
    <>
      <aside
        className={`fixed left-0 top-0 h-full w-64 bg-white dark:bg-[#0B0E14] z-50 flex flex-col justify-between border-r border-[#E2E2E2] dark:border-white/10 transition-transform ${className}`}
      >
        <div className="flex flex-col">
          {/* Brand header */}
          <div className="h-16 px-4 flex items-center justify-between border-b border-[#E2E2E2] dark:border-white/10">
            <Link
              href="/"
              onClick={onClose}
              className="flex items-center gap-2.5 transition-opacity hover:opacity-90"
            >
              <AsciLogo size={30} showBadge={true} badgeText="Platform" />
            </Link>

            {onClose && (
              <button
                type="button"
                onClick={onClose}
                aria-label="Close Sidebar"
                className="w-8 h-8 rounded-full bg-[#F2F8FE] dark:bg-[#161D2B] hover:bg-[#E2E2E2] flex items-center justify-center text-[#1F1F1F] dark:text-white lg:hidden transition-colors border border-[#E2E2E2] dark:border-white/10 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Navigation link list */}
          <nav className="flex flex-col gap-1 px-3 pt-3 font-sans" aria-label="Sidebar Navigation">
            {navItems.map((item) => {
              const isActive = item.active
              const Icon = item.icon

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl transition-all duration-150 text-[13px] ${
                    isActive
                      ? "bg-[#DCEBFE] text-[#0073E6] dark:bg-[#161D2B] dark:text-white font-semibold"
                      : "text-[#383838] dark:text-neutral-400 hover:bg-[#F2F8FE] dark:hover:bg-[#161D2B] hover:text-[#0073E6]"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon
                      className={`w-4 h-4 shrink-0 ${
                        isActive
                          ? "text-[#0073E6] dark:text-white"
                          : "text-[#727272]"
                      }`}
                    />
                    <span className="font-medium tracking-tight">
                      {item.label}
                    </span>
                  </div>

                  {item.count && (
                    <span
                      className={`text-[10.5px] px-2 py-0.5 rounded-full font-mono ${
                        isActive
                          ? "bg-white text-[#0073E6] dark:bg-white/10 dark:text-white font-bold"
                          : "bg-[#F2F8FE] dark:bg-[#161D2B] text-[#727272] border border-[#E2E2E2] dark:border-white/10"
                      }`}
                    >
                      {item.count}
                    </span>
                  )}

                  {item.badge && (
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wider ${
                        isActive
                          ? "bg-[#0073E6] text-white"
                          : item.badgeClass
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </Link>
              )
            })}
          </nav>
        </div>

        {/* Bottom Utility Strip */}
        <div className="p-3 flex flex-col gap-2 border-t border-[#E2E2E2] dark:border-white/10 font-sans">
          {/* Streak capsule */}
          <div className="flex items-center justify-between px-3.5 py-2 rounded-full bg-[#F2F8FE] dark:bg-[#111722] border border-[#E2E2E2] dark:border-white/10">
            <div className="flex items-center gap-2">
              <Flame className="w-4 h-4 text-[#F2B705] fill-[#F2B705]" />
              <span className="text-xs font-semibold text-[#1F1F1F] dark:text-white">
                {streakCount} Days Streak
              </span>
            </div>
            <span className="text-xs font-mono font-bold text-[#0073E6]">
              +{streakCount * 10} XP
            </span>
          </div>

          {/* Quick Search Shortcut */}
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="w-full flex items-center justify-between px-3.5 py-2 rounded-full bg-white dark:bg-[#161D2B] hover:bg-[#F2F8FE] dark:hover:bg-[#232D3F] text-[#727272] hover:text-[#1F1F1F] transition-colors border border-[#E2E2E2] dark:border-white/10 text-left cursor-pointer"
          >
            <div className="flex items-center gap-2">
              <Search className="w-3.5 h-3.5 text-[#0073E6]" />
              <span className="text-xs font-medium">Quick Search</span>
            </div>
            <kbd className="text-[10px] px-1.5 py-0.5 rounded-full bg-[#F2F8FE] dark:bg-[#0B0E14] text-[#174073] dark:text-neutral-400 font-mono border border-[#E2E2E2] dark:border-white/10">
              ⌘K
            </kbd>
          </button>

          {/* Preferences */}
          <Link
            href="/settings"
            onClick={onClose}
            className="flex items-center gap-2.5 px-3.5 py-1.5 rounded-full text-[#727272] hover:bg-[#F2F8FE] dark:hover:bg-[#161D2B] hover:text-[#0073E6] transition-colors text-xs font-medium"
          >
            <Settings className="w-3.5 h-3.5" />
            <span>Workspace Settings</span>
          </Link>
        </div>
      </aside>

      {/* Global Command Palette */}
      <SearchCommandDialog open={searchOpen} onOpenChange={setSearchOpen} />
    </>
  )
}
