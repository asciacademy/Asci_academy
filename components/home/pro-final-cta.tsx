"use client"

import React from "react"
import Link from "next/link"
import { ArrowRight, Code2, Sparkles, CheckCircle2 } from "lucide-react"

export function ProFinalCta() {
  return (
    <section aria-label="Start Learning Call to Action" className="w-full pt-4 pb-6">
      <div className="rounded-[20px] border border-[#1C4980]/50 bg-[#112C4D] text-white p-8 sm:p-12 lg:p-16 relative overflow-hidden shadow-2xl">
        {/* Subtle background glow with Unstop Blue */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#0073E6]/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl mx-auto text-center space-y-6">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0073E6]/20 border border-[#0073E6]/40 text-[#60A5FA] font-mono text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>JOIN THE 1% ENGINEERING COMMUNITY</span>
          </div>

          {/* Heading */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.1] font-sans">
            Master algorithms. Build real systems.<br />
            <span className="text-[#60A5FA]">Prove your capability.</span>
          </h2>

          {/* Subtitle */}
          <p className="text-sm sm:text-base text-[#CBD5E1] max-w-xl mx-auto leading-relaxed font-sans">
            Whether you are preparing for your first tech internship or aiming for a Tier-1 senior engineering role, ASCI gives you the exact problems, compilers, and contest divisions you need.
          </p>

          {/* Action Row (Strictly rounded-[9px] - Unstop Action Blue) */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              href="/signup"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-[9px] bg-[#0073E6] hover:bg-[#005CB8] text-white font-semibold text-sm transition-all shadow-md active:scale-[0.98] cursor-pointer"
            >
              <span>Create Free Account</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              href="/dsa"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-[9px] border border-[#1C4980] bg-[#163863] hover:bg-[#1C4980] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <Code2 className="w-4 h-4 text-[#60A5FA]" />
              <span>Explore 474 DSA Arena</span>
            </Link>
          </div>

          {/* Trust Guarantees */}
          <div className="pt-6 border-t border-[#1C4980]/50 flex flex-wrap items-center justify-center gap-6 text-xs font-mono text-[#94A3B8]">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#05C165]" />
              <span>100% Free Practice Tier</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#0073E6]" />
              <span>Instant In-Browser Compiler</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#FFC700]" />
              <span>Rated Weekly Contests</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
