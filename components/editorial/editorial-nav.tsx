"use client"

import React, { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Search, Bell, Menu, X, ArrowRight } from "lucide-react"

interface EditorialNavProps {
  onSearchClick?: () => void
  user?: any
}

export function EditorialNav({ onSearchClick, user }: EditorialNavProps = {}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navItems = [
    { label: "Learn", href: "/courses" },
    { label: "Compete", href: "/competitions" },
    { label: "Build", href: "/projects" },
    { label: "Career", href: "/career" },
    { label: "Community", href: "/community" },
  ]

  return (
    <header className="sticky top-0 z-50 w-full bg-[#FFFFFF]/95 dark:bg-[#0B0E14]/95 backdrop-blur-md border-b border-[#E6E6E3] dark:border-white/10 transition-colors">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 h-[68px] flex items-center justify-between gap-4">
        {/* Brand Logo & Wordmark */}
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="relative w-8 h-8 rounded-lg bg-white dark:bg-[#161C26] p-1 flex items-center justify-center border border-[#E6E6E3] dark:border-white/20 overflow-hidden shadow-2xs group-hover:scale-105 transition-transform">
              <Image
                src="/images/asci-logo.png"
                alt="ASCI Academy Logo"
                width={32}
                height={32}
                className="w-full h-full object-contain"
                priority
              />
            </div>
            <div className="flex items-center gap-1.5 font-sans">
              <span className="font-bold text-lg tracking-tight text-[#111827] dark:text-white">
                ASCI<span className="text-[#F05A00]">.</span>
              </span>
              <span className="text-[11px] font-semibold tracking-wider uppercase text-[#667085] dark:text-gray-400">
                ACADEMY
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 text-sm font-medium text-[#667085] dark:text-gray-300">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="px-3 py-1.5 rounded-md hover:text-[#111827] dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Right Action Cluster */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Quick Search */}
          <button
            type="button"
            onClick={onSearchClick}
            aria-label="Search curriculum and opportunities"
            className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#E6E6E3] dark:border-white/10 bg-[#FAFAF8] dark:bg-white/5 text-xs text-[#667085] dark:text-gray-400 hover:border-[#F05A00]/50 transition-colors cursor-pointer"
          >
            <Search className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Search...</span>
            <kbd className="hidden sm:inline font-mono text-[10px] bg-white dark:bg-black/30 px-1.5 py-0.5 rounded border border-[#E6E6E3] dark:border-white/10">⌘K</kbd>
          </button>

          {/* Notifications */}
          <button
            type="button"
            aria-label="Notifications"
            className="p-2 rounded-full text-[#667085] dark:text-gray-400 hover:text-[#111827] dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
          >
            <Bell className="w-4 h-4" />
          </button>

          {/* Auth State CTAs */}
          {user ? (
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-[#111827] text-white dark:bg-white dark:text-[#111827] hover:bg-[#111827]/90 dark:hover:bg-white/90 transition-colors"
            >
              Dashboard
            </Link>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                href="/login"
                className="px-3 py-1.5 text-xs font-semibold text-[#111827] dark:text-white hover:text-[#F05A00] transition-colors"
              >
                Sign In
              </Link>
              <Link
                href="/register"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider bg-[#F05A00] text-white hover:bg-[#D94F00] shadow-xs hover:shadow transition-all"
              >
                <span>JOIN ASCI</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          )}

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-[#667085] dark:text-gray-400 hover:bg-black/5 dark:hover:bg-white/5"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#E6E6E3] dark:border-white/10 bg-white dark:bg-[#0B0E14] px-4 py-4 space-y-2">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-semibold text-[#111827] dark:text-white hover:bg-black/5 dark:hover:bg-white/5"
            >
              {item.label}
            </Link>
          ))}
          <div className="pt-3 border-t border-[#E6E6E3] dark:border-white/10 flex flex-col gap-2">
            <Link
              href="/login"
              className="w-full text-center py-2 text-sm font-semibold text-[#111827] dark:text-white"
            >
              Sign In
            </Link>
            <Link
              href="/register"
              className="w-full text-center py-2.5 rounded-full text-xs font-bold uppercase tracking-wider bg-[#F05A00] text-white"
            >
              JOIN ASCI
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
