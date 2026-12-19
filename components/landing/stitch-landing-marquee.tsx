"use client"

import React from "react"

const TRUSTED_LOGOS = [
  { name: "Google", domain: "Cloud & Systems" },
  { name: "Microsoft IDC", domain: "Azure Core" },
  { name: "Amazon", domain: "AWS & Robotics" },
  { name: "Gravit Systems", domain: "Executive Co-Founder" },
  { name: "Razorpay", domain: "Fintech Infra" },
  { name: "CRED", domain: "Dynamic Frontend" },
  { name: "Swiggy", domain: "High-Throughput Go" },
  { name: "IIT Madras", domain: "Research Collab" },
  { name: "BITS Pilani", domain: "Academic Partner" },
  { name: "NIT Surathkal", domain: "Systems Lab" },
  { name: "OpenAI Community", domain: "AI Frontier" },
]

export function StitchLandingMarquee() {
  return (
    <section className="relative py-7 sm:py-8 bg-[#F8FAFC] dark:bg-[#0B0E14] border-y border-slate-200/80 dark:border-white/10 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 mb-3.5 text-center">
        <p className="text-[11px] uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400 font-extrabold font-mono">
          Trusted by Engineering Leaders &amp; Collegiate Institutions Across India
        </p>
      </div>

      <div className="relative w-full flex overflow-x-hidden">
        {/* Left Fade Mask */}
        <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-r from-[#F8FAFC] to-transparent dark:from-[#0B0E14] dark:to-transparent z-10 pointer-events-none" />

        {/* Right Fade Mask */}
        <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-l from-[#F8FAFC] to-transparent dark:from-[#0B0E14] dark:to-transparent z-10 pointer-events-none" />

        {/* Infinite CSS Marquee Track */}
        <div 
          className="flex gap-4 sm:gap-6 items-center shrink-0 animate-marquee py-1 select-none"
          style={{ animationDuration: '45s' }}
        >
          {TRUSTED_LOGOS.concat(TRUSTED_LOGOS).map((logo, idx) => (
            <div
              key={`${logo.name}-${idx}`}
              className="flex items-center gap-2.5 px-4 py-2 rounded-full bg-white dark:bg-[#131B2E] shadow-2xs border border-slate-200/80 dark:border-white/10 hover:border-[#0D6EFD]/50 dark:hover:border-blue-400/50 transition-colors shrink-0"
            >
              <div className="w-2 h-2 rounded-full bg-[#0D6EFD]"></div>
              <span className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100 tracking-tight font-sans">
                {logo.name}
              </span>
              <span className="text-[10px] text-slate-500 dark:text-slate-400 font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-white/5 border border-slate-200/60 dark:border-white/5">
                {logo.domain}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
