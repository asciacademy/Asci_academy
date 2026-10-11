"use client"

import React from "react"
import Link from "next/link"
import { ArrowRight, Sparkles, Award, ShieldCheck } from "lucide-react"
import { SparkStar, Starburst, HandDrawnArrow, SquiggleUnderline } from "./doodle-library"

export function EditorialFinalCta() {
  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-[#161C26] border-b border-[#E6E6E3] dark:border-white/10" data-purpose="editorial-final-cta">
      <div className="max-w-[1240px] mx-auto">
        <div className="relative p-10 sm:p-16 rounded-3xl bg-[#111111] text-white border border-[#E6E6E3] dark:border-white/10 overflow-hidden">
          {/* Decorative Sparkles & Doodles */}
          <SparkStar className="w-10 h-10 text-[#FACC15] absolute top-8 left-8" />
          <Starburst className="w-12 h-12 text-[#F05A00] absolute bottom-8 right-8" color="#F05A00" />

          <div className="relative z-10 max-w-2xl mx-auto text-center space-y-6">
            <span className="font-mono text-xs font-bold px-3 py-1 rounded-full bg-white/10 uppercase tracking-widest text-[#F05A00]">
              ✦ START BUILDING TODAY ✦
            </span>

            <h2 className="text-4xl sm:text-6xl font-black uppercase tracking-tight leading-[0.95]">
              READY TO BUILD <br />
              <span className="text-[#F05A00]">SOMETHING REAL?</span>
            </h2>

            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed max-w-lg mx-auto">
              Join thousands of developers who moved from watching videos to shipping real code, solving practice problems, and earning verified placements.
            </p>

            <div className="pt-4 flex flex-wrap items-center justify-center gap-4 text-xs font-bold">
              <Link
                href="/courses"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-[#F05A00] hover:bg-[#D95100] text-white uppercase tracking-wider transition-all transform hover:-translate-y-0.5"
              >
                <span>START LEARNING TODAY →</span>
              </Link>

              <Link
                href="/career"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/15 uppercase tracking-wider transition-all"
              >
                <span>VIEW CAREER TRACKS</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
