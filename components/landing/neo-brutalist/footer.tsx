"use client"

import React from "react"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

const FOOTER_LINKS = [
  { label: "LEARN", href: "/learn" },
  { label: "COURSES", href: "/courses" },
  { label: "PRACTICE", href: "/practice" },
  { label: "CAREER", href: "/career" },
  { label: "ABOUT", href: "/about" },
  { label: "CONTACT", href: "/contact" },
]

export function BrutalistFooter() {
  return (
    <footer className="w-full bg-white border-t-[1.5px] border-[#0A0A0A]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#0A0A0A]/15">
          {/* LEFT: BRANDING */}
          <div className="flex flex-col">
            <span className="font-mono text-[11px] text-[#666666] uppercase tracking-[0.16em] mb-2">
              07 / 07 • COLOPHON
            </span>
            <Link
              href="/"
              className="font-black text-[clamp(40px,7vw,84px)] leading-none tracking-[-0.04em] uppercase text-[#0A0A0A] hover:text-[#1C49C2] transition-colors"
            >
              ASCI
            </Link>
            <span className="font-mono text-[12px] uppercase tracking-[0.14em] text-[#666666] mt-2">
              ACADEMY OF SOFTWARE CRAFT & INTELLIGENCE
            </span>
          </div>

          {/* RIGHT: NAVIGATION LINKS */}
          <nav className="flex flex-wrap gap-x-8 gap-y-3" aria-label="Footer Navigation">
            {FOOTER_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="group flex items-center gap-1 font-mono text-[13px] font-bold text-[#0A0A0A] hover:text-[#1C49C2] transition-colors uppercase tracking-wider"
              >
                <span>{link.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
            ))}
          </nav>
        </div>

        {/* BOTTOM METADATA BAR */}
        <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-[11px] text-[#666666]">
          <div className="flex items-center gap-2">
            <span>© {new Date().getFullYear()} ASCI ACADEMY</span>
            <span className="opacity-30">•</span>
            <span>BUILT FOR BUILDERS</span>
          </div>

          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 bg-[#10B981] rounded-full animate-pulse" />
              <span>SYS_READY // V2.5.0</span>
            </span>
            <span className="opacity-30">•</span>
            <Link href="/privacy" className="hover:text-[#0A0A0A] transition-colors">
              PRIVACY
            </Link>
            <span className="opacity-30">•</span>
            <Link href="/terms" className="hover:text-[#0A0A0A] transition-colors">
              TERMS
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
