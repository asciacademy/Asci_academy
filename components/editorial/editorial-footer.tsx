"use client"

import React from "react"
import Link from "next/link"
import Image from "next/image"
import { SparkStar } from "./doodle-library"

export function EditorialFooter() {
  return (
    <footer className="bg-[#F5F9FF] dark:bg-[#111827] border-t border-[#E2E8F0] dark:border-white/10 py-16 px-4 sm:px-6 lg:px-8 font-sans text-xs">
      <div className="max-w-[1240px] mx-auto grid grid-cols-2 md:grid-cols-5 gap-8">
        {/* Brand Colophon (2 cols) */}
        <div className="col-span-2 space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="relative w-8 h-8 rounded-lg bg-white dark:bg-[#161C26] p-1 flex items-center justify-center border border-[#E2E8F0] dark:border-white/20 overflow-hidden">
              <Image
                src="/images/asci-logo.png"
                alt="ASCI Academy Logo"
                width={32}
                height={32}
                className="w-full h-full object-contain"
              />
            </div>
            <div className="flex items-center gap-1.5">
              <span className="font-sans font-bold text-lg tracking-tight text-[#111827] dark:text-white">
                ASCI<span className="text-[#0D6EFD]">.</span>
              </span>
              <span className="text-[11px] font-semibold tracking-wider uppercase text-[#667085] dark:text-gray-400">
                ACADEMY
              </span>
            </div>
          </div>

          <p className="text-gray-600 dark:text-gray-400 max-w-sm font-sans leading-relaxed text-xs">
            The engineering career ecosystem where learning leads to verified opportunities. Master systems, build capstones, and get discovered.
          </p>

          <div className="flex items-center gap-3 text-gray-500 font-bold">
            <span>LEARN</span>
            <span>•</span>
            <span>BUILD</span>
            <span>•</span>
            <span>COMPETE</span>
            <span>•</span>
            <span>CAREER</span>
          </div>
        </div>

        {/* Column 1: LEARN */}
        <div>
          <h4 className="font-black text-[#111827] dark:text-white uppercase tracking-wider mb-4">
            01 / LEARN
          </h4>
          <ul className="space-y-2 text-gray-600 dark:text-gray-400">
            <li><Link href="/courses" className="hover:text-[#1C49C2] dark:hover:text-[#F97316]">Courses Catalog</Link></li>
            <li><Link href="/paths" className="hover:text-[#1C49C2] dark:hover:text-[#F97316]">Learning Paths</Link></li>
            <li><Link href="/paths/ai-engineer" className="hover:text-[#1C49C2] dark:hover:text-[#F97316]">AI &amp; Machine Learning</Link></li>
            <li><Link href="/practice" className="hover:text-[#1C49C2] dark:hover:text-[#F97316]">Coding Practice</Link></li>
            <li><Link href="/programs/system-design" className="hover:text-[#1C49C2] dark:hover:text-[#F97316]">System Design</Link></li>
          </ul>
        </div>

        {/* Column 2: COMPETE */}
        <div>
          <h4 className="font-black text-[#111827] dark:text-white uppercase tracking-wider mb-4">
            02 / COMPETE
          </h4>
          <ul className="space-y-2 text-gray-600 dark:text-gray-400">
            <li><Link href="/projects" className="hover:text-[#1C49C2] dark:hover:text-[#F97316]">Guided Projects</Link></li>
            <li><Link href="/competitions" className="hover:text-[#1C49C2] dark:hover:text-[#F97316]">Contests &amp; Hackathons</Link></li>
            <li><Link href="/practice" className="hover:text-[#1C49C2] dark:hover:text-[#F97316]">Practice Hub</Link></li>
            <li><Link href="/dsa" className="hover:text-[#1C49C2] dark:hover:text-[#F97316]">Problem Solving</Link></li>
            <li><Link href="/portfolio" className="hover:text-[#1C49C2] dark:hover:text-[#F97316]">Portfolio Sync</Link></li>
          </ul>
        </div>

        {/* Column 3: CAREER */}
        <div>
          <h4 className="font-black text-[#111827] dark:text-white uppercase tracking-wider mb-4">
            03 / CAREER
          </h4>
          <ul className="space-y-2 text-gray-600 dark:text-gray-400">
            <li><Link href="/jobs" className="hover:text-[#1C49C2] dark:hover:text-[#F97316]">Tech Jobs</Link></li>
            <li><Link href="/internships" className="hover:text-[#1C49C2] dark:hover:text-[#F97316]">Internships</Link></li>
            <li><Link href="/resume" className="hover:text-[#1C49C2] dark:hover:text-[#F97316]">Resume Review</Link></li>
            <li><Link href="/profile" className="hover:text-[#1C49C2] dark:hover:text-[#F97316]">Your Profile</Link></li>
            <li><Link href="/community" className="hover:text-[#1C49C2] dark:hover:text-[#F97316]">Community Chat</Link></li>
          </ul>
        </div>
      </div>

      <div className="max-w-[1360px] mx-auto mt-12 pt-6 border-t border-gray-900/10 dark:border-white/10 flex flex-col sm:flex-row items-center justify-between text-gray-400 gap-2">
        <span>© 2026 ASCI ACADEMY • ARCHITECTURE V3.0 • ALL RIGHTS RESERVED</span>
        <div className="flex items-center gap-4">
          <Link href="/terms" className="hover:underline">TERMS</Link>
          <Link href="/privacy" className="hover:underline">PRIVACY</Link>
          <Link href="/security" className="hover:underline">SECURITY</Link>
        </div>
      </div>
    </footer>
  )
}
