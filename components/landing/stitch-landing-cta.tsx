"use client"

import React from "react"
import Link from "next/link"

export function StitchLandingCTA() {
  return (
    <section className="py-16 sm:py-24 bg-surface dark:bg-background">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl bg-gradient-to-r from-primary via-primary-container to-surface-tint p-8 sm:p-14 lg:p-20 text-white shadow-xl overflow-hidden text-center flex flex-col items-center gap-6">
          {/* Decorative Glow Orbs */}
          <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-white/10 blur-3xl pointer-events-none"></div>
          <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-secondary-fixed/20 blur-3xl pointer-events-none"></div>

          <div className="relative z-10 max-w-3xl space-y-4">
            <span className="px-3.5 py-1 rounded-full bg-secondary-container text-on-secondary-container text-xs font-black tracking-wider uppercase font-mono shadow-xs">
              ACCELERATE YOUR JOURNEY TODAY
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Ready to Prove Your Engineering Caliber?
            </h2>

            <p className="text-sm sm:text-base text-primary-fixed max-w-xl mx-auto leading-relaxed">
              Join 28,450+ students mastering computer science foundations, passing real testcases, and securing direct placement offers.
            </p>
          </div>

          <div className="relative z-10 flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              href="/signup"
              className="px-8 py-3.5 rounded-full bg-secondary-container hover:bg-secondary-fixed text-on-secondary-container text-xs sm:text-sm font-extrabold transition-all shadow-md hover:shadow-lg flex items-center gap-2 cursor-pointer active:scale-95"
            >
              <span>Create Free Student Account</span>
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </Link>

            <Link
              href="/contact"
              className="px-6 py-3.5 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer"
            >
              <span>University &amp; Enterprise Partnerships</span>
            </Link>
          </div>

          <div className="relative z-10 flex items-center justify-center gap-6 pt-4 text-xs text-primary-fixed/80 flex-wrap">
            <span>✓ No credit card required</span>
            <span>✓ Instant access to 47+ curricula</span>
            <span>✓ 474+ Striver DSA problems</span>
            <span>✓ Axel AI Socratic mentor</span>
          </div>
        </div>
      </div>
    </section>
  )
}
