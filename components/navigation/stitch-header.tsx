"use client"

import React, { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  Menu,
  Search,
  Sparkles,
  Flame,
  PlusCircle,
  LogIn,
  Trophy,
} from "lucide-react"
import { useAuth } from "@/context/auth-context"
import { SearchCommandDialog } from "@/components/search-command-dialog"
import { NotificationDropdown } from "@/components/notifications/notification-dropdown"
import { ThemeToggle } from "@/components/theme-toggle"
import { getInitials } from "@/lib/user-utils"

interface StitchHeaderProps {
  onToggleSidebar?: () => void
}

export function StitchHeader({ onToggleSidebar }: StitchHeaderProps) {
  const pathname = usePathname() || ""
  const loginHref = pathname && pathname !== "/" && pathname !== "/login" && pathname !== "/signup" ? `/login?next=${encodeURIComponent(pathname)}` : "/login"
  const { user, profile } = useAuth()
  const [searchOpen, setSearchOpen] = useState(false)
  const streakCount = profile?.streak_count || 7
  const xpPoints = profile?.xp || 2450

  const displayName =
    profile?.full_name ||
    user?.user_metadata?.full_name ||
    user?.email?.split("@")[0] ||
    "Student"

  const initials = getInitials(displayName)

  return (
    <>
      <header className="fixed top-0 left-0 lg:left-64 right-0 h-16 bg-white/95 dark:bg-[#0B0E14]/95 backdrop-blur-md z-40 flex items-center justify-between px-4 sm:px-6 lg:px-8 border-b border-[#E2E2E2] dark:border-white/10 transition-all font-sans">
        {/* Left Side: Mobile Menu Button & Search Input */}
        <div className="flex items-center gap-3 flex-1 max-w-xl">
          {/* Mobile hamburger button */}
          <button
            type="button"
            onClick={onToggleSidebar}
            aria-label="Toggle Navigation Menu"
            className="lg:hidden w-9 h-9 rounded-full bg-[#F2F8FE] dark:bg-[#161D2B] hover:bg-[#E2E2E2] flex items-center justify-center text-[#1F1F1F] dark:text-white transition-colors border border-[#E2E2E2] dark:border-white/10 cursor-pointer"
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Unstop Pill Search Bar Input */}
          <div
            onClick={() => setSearchOpen(true)}
            className="relative w-full cursor-pointer group"
          >
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#727272] transition-colors group-hover:text-[#0D6EFD]" />
            <input
              type="search"
              readOnly
              onClick={() => setSearchOpen(true)}
              placeholder="Search 12 Tracks, 474 DSA Problems, Capstones..."
              className="w-full pl-10 pr-12 h-10 rounded-full bg-[#F2F8FE] dark:bg-[#111722] text-[#1F1F1F] dark:text-white placeholder:text-[#727272] focus:outline-none focus:ring-2 focus:ring-[#0D6EFD]/30 text-xs sm:text-[13px] font-sans transition-all cursor-pointer border border-[#E2E2E2] dark:border-white/10 hover:border-[#0D6EFD]/60"
            />
            <kbd className="hidden sm:inline-block absolute right-3.5 top-1/2 -translate-y-1/2 text-[10px] px-1.5 py-0.5 rounded-full bg-white dark:bg-[#161D2B] text-[#727272] font-mono border border-[#E2E2E2] dark:border-white/10">
              ⌘K
            </kbd>
          </div>
        </div>

        {/* Right Side: Gamification Pills, Host CTA, User avatar */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* XP Specialist Pill */}
          <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F2F8FE] dark:bg-[#161D2B] border border-[#E2E2E2] dark:border-white/10 text-[#0D6EFD] text-xs font-semibold font-mono">
            <Sparkles className="w-3.5 h-3.5 text-[#0D6EFD]" />
            <span>{xpPoints.toLocaleString()} XP</span>
          </div>

          {/* Streak pill */}
          <div className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F2F8FE] dark:bg-[#161D2B] border border-[#E2E2E2] dark:border-white/10 text-[#1F1F1F] dark:text-white text-xs font-semibold">
            <Flame className="w-3.5 h-3.5 text-[#F2B705] fill-[#F2B705]" />
            <span>{streakCount} Day Streak</span>
          </div>

          {/* Host Contest / Sprint (Unstop button-secondary) */}
          <Link
            href="/competitions"
            className="hidden sm:flex items-center gap-1.5 px-4 h-9 rounded-full bg-[#DCEBFE] hover:bg-[#BFDCF9] text-[#174073] text-xs font-medium transition-all cursor-pointer"
          >
            <Trophy className="w-3.5 h-3.5 text-[#174073]" />
            <span>Sprint Arenas</span>
          </Link>

          {/* Notifications */}
          <NotificationDropdown />

          {/* Theme Switcher */}
          <ThemeToggle />

          {/* User Profile or Login */}
          {user ? (
            <Link
              href="/profile"
              aria-label="User Profile"
              className="w-9 h-9 rounded-full bg-[#0D6EFD] text-white border border-[#0D6EFD]/40 flex items-center justify-center text-xs font-bold shadow-xs hover:ring-2 hover:ring-[#0D6EFD]/50 transition-all"
            >
              {initials}
            </Link>
          ) : (
            <Link
              href={loginHref}
              className="flex items-center gap-1.5 px-4 h-9 rounded-full bg-[#0D6EFD] hover:bg-[#0B5ED7] text-white text-xs font-semibold transition-all shadow-xs"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>Sign In</span>
            </Link>
          )}
        </div>
      </header>

      {/* Global Command Palette */}
      <SearchCommandDialog open={searchOpen} onOpenChange={setSearchOpen} />
    </>
  )
}
