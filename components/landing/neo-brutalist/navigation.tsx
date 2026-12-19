"use client"

import React, { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, ArrowUpRight, Terminal } from "lucide-react"
import { BrutalistButton } from "./primitives"

const NAV_LINKS = [
  { label: "LEARN", href: "/learn", number: "01" },
  { label: "PRACTICE", href: "/practice", number: "02" },
  { label: "BUILD", href: "/build", number: "03" },
  { label: "CAREER", href: "/career", number: "04" },
]

export function BrutalistNavbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30)
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Close mobile menu on route change
  useEffect(() => {
    let active = true
    queueMicrotask(() => { if (active) setIsMobileMenuOpen(false) })
    return () => { active = false }
  }, [pathname])

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
    }
  }, [isMobileMenuOpen])

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-white transition-all duration-200 ${
        isScrolled
          ? "border-b-[1.5px] border-[#0A0A0A] py-3 shadow-[0_2px_0_rgba(10,10,10,0.06)]"
          : "border-b border-[#0A0A0A]/15 py-4"
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* LEFT: ASCI LOGO + SYSTEM INDICATOR */}
        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="group flex items-center gap-2.5 text-[#0A0A0A] hover:text-[#1C49C2] transition-colors"
          >
            <div className="h-7 w-7 bg-[#0A0A0A] text-white flex items-center justify-center font-mono font-black text-[13px] border border-[#0A0A0A] group-hover:bg-[#1C49C2] group-hover:border-[#1C49C2] transition-colors">
              A
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-[17px] tracking-[-0.03em] leading-none uppercase">
                ASCI
              </span>
              <span className="font-mono text-[9px] tracking-[0.18em] text-[#666666] uppercase leading-tight mt-0.5">
                ACADEMY
              </span>
            </div>
          </Link>

          {/* SYSTEM INDICATOR (DESKTOP) */}
          <div className="hidden xl:flex items-center gap-2 pl-4 border-l border-[#0A0A0A]/15 font-mono text-[10px] tracking-[0.14em] text-[#666666] uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-[#10B981] animate-pulse" />
            <span>ONLINE • LEARN • BUILD • SHIP</span>
          </div>
        </div>

        {/* CENTER: DESKTOP NAVIGATION ITEMS */}
        <nav className="hidden md:flex items-center gap-8 lg:gap-10" aria-label="Main Navigation">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href || pathname?.startsWith(link.href + "/")
            return (
              <Link
                key={link.label}
                href={link.href}
                className="group relative py-1 text-[13px] font-mono tracking-[0.08em] font-bold text-[#0A0A0A] hover:text-[#1C49C2] transition-colors"
              >
                <span className="flex items-center gap-1.5">
                  <span className="text-[10px] text-[#666666] font-normal group-hover:text-[#1C49C2]">
                    {link.number}
                  </span>
                  <span>{link.label}</span>
                </span>
                {/* Active Indicator Underline */}
                {isActive && (
                  <span className="absolute -bottom-1 left-0 right-0 h-[2px] bg-[#1C49C2]" />
                )}
                <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-[#FF6B00] transition-all duration-200 group-hover:w-full" />
              </Link>
            )
          })}
        </nav>

        {/* RIGHT: ACTIONS (DESKTOP) */}
        <div className="hidden md:flex items-center gap-4">
          <Link
            href="/login"
            className="font-mono text-[12px] uppercase tracking-[0.1em] font-bold text-[#0A0A0A] hover:text-[#1C49C2] px-3 py-2 transition-colors"
          >
            LOG IN
          </Link>
          <BrutalistButton
            href="/signup"
            variant="primary"
            size="sm"
            withArrow
          >
            GET STARTED
          </BrutalistButton>
        </div>

        {/* MOBILE MENU TRIGGER */}
        <div className="flex md:hidden items-center gap-3">
          <Link
            href="/login"
            className="font-mono text-[11px] uppercase tracking-[0.08em] font-bold text-[#0A0A0A] px-2 py-1"
          >
            LOG IN
          </Link>
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="h-9 w-9 flex items-center justify-center border-[1.5px] border-[#0A0A0A] bg-white text-[#0A0A0A] active:bg-[#F4F3EF]"
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* MOBILE FULL-SCREEN BRUTALIST MENU */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="fixed inset-x-0 top-[57px] bottom-0 z-50 bg-white border-b border-[#0A0A0A] flex flex-col justify-between p-6 sm:p-8 md:hidden overflow-y-auto"
          >
            {/* Top Meta Bar */}
            <div className="flex items-center justify-between pb-4 border-b border-[#0A0A0A]/15 font-mono text-[11px] text-[#666666]">
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#10B981]" />
                <span>ONLINE • ASCI_OS</span>
              </span>
              <span>INDEX [4 TRACKS]</span>
            </div>

            {/* Giant Typography Navigation Links */}
            <nav className="flex flex-col gap-6 my-auto py-8">
              {NAV_LINKS.map((link, idx) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="group flex items-baseline justify-between border-b border-[#0A0A0A]/15 pb-4 text-[#0A0A0A] hover:text-[#1C49C2] transition-colors"
                >
                  <span className="font-extrabold text-[40px] tracking-[-0.04em] uppercase leading-none">
                    {link.label}
                  </span>
                  <div className="flex items-center gap-2 font-mono text-[14px] text-[#666666] group-hover:text-[#1C49C2]">
                    <span>{link.number}</span>
                    <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </Link>
              ))}
            </nav>

            {/* Bottom Actions */}
            <div className="flex flex-col gap-3 pt-4 border-t border-[#0A0A0A]/15">
              <BrutalistButton
                href="/signup"
                variant="primary"
                size="lg"
                className="w-full text-center"
              >
                START LEARNING NOW
              </BrutalistButton>
              <div className="text-center font-mono text-[11px] text-[#666666] mt-2">
                © ASCI ACADEMY • BUILT FOR BUILDERS
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
