"use client"

import React, { useState } from "react"
import Link from "next/link"
import { Flame, ArrowRight, Calendar, Award, Code2, Zap } from "lucide-react"

export function PotdStreakBanner() {
  const [hasSolved, setHasSolved] = useState(false)
  const streakDays = [true, true, true, true, true, true, false]
  const dayLabels = ["M", "T", "W", "T", "F", "S", "S"]

  return (
    <section aria-label="Problem of the Day & Streak Tracker" className="w-full">
      <div className="rounded-[14px] border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#111722] p-5 sm:p-6 lg:p-7 shadow-card hover:shadow-card-hover transition-all">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          
          {/* Left Block: Streak Indicator & Problem Details */}
          <div className="space-y-3 max-w-2xl">
            {/* Eyebrow & Live Streak Counter */}
            <div className="flex items-center gap-3 flex-wrap">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#FFFBEF] dark:bg-[#FFC700]/15 border border-[#FDE68A] dark:border-[#FFC700]/30 text-[#D97706] dark:text-[#FBBF24] font-mono text-[11px] font-bold uppercase tracking-wider">
                <Flame className="w-3.5 h-3.5 fill-[#D97706] text-[#D97706]" />
                <span>14-DAY STREAK ACTIVE</span>
              </div>

              <span className="text-[#94A3B8] text-xs font-mono">•</span>
              <span className="text-xs font-mono text-[#64748B] dark:text-[#94A3B8]">
                Problem of the Day (POTD)
              </span>
              <span className="text-[#94A3B8] text-xs font-mono">•</span>
              <span className="text-xs font-mono text-[#0073E6] dark:text-[#60A5FA] font-semibold">
                +75 XP &amp; Contest Rating Shield
              </span>
            </div>

            {/* Problem Title & Meta */}
            <div>
              <div className="flex items-center gap-2.5 flex-wrap">
                <h3 className="font-sans font-bold text-xl sm:text-2xl text-[#112C4D] dark:text-white tracking-tight">
                  3. Longest Substring Without Repeating Characters
                </h3>
                <span className="px-2.5 py-0.5 rounded-full bg-[#FFFBEF] text-[#D97706] dark:bg-[#FFC700]/10 dark:text-[#FBBF24] border border-[#FDE68A] dark:border-[#FFC700]/25 text-[11px] font-mono font-semibold">
                  Medium · 1420 Rating
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#555555] dark:text-[#94A3B8] mt-1 leading-relaxed font-sans">
                Find the length of the longest substring without duplicate characters using optimal two-pointer sliding window invariant.
              </p>
            </div>

            {/* Tags & Community Stats */}
            <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px] font-mono">
              <span className="px-2.5 py-0.5 rounded-[5px] bg-[#F6F8FA] dark:bg-[#0B131F] border border-[#E2E8F0] dark:border-[#1E293B] text-[#475569] dark:text-[#CBD5E1]">
                Sliding Window
              </span>
              <span className="px-2.5 py-0.5 rounded-[5px] bg-[#F6F8FA] dark:bg-[#0B131F] border border-[#E2E8F0] dark:border-[#1E293B] text-[#475569] dark:text-[#CBD5E1]">
                Hash Table
              </span>
              <span className="px-2.5 py-0.5 rounded-[5px] bg-[#F6F8FA] dark:bg-[#0B131F] border border-[#E2E8F0] dark:border-[#1E293B] text-[#475569] dark:text-[#CBD5E1]">
                Two Pointers
              </span>
              <span className="text-[#64748B] dark:text-[#94A3B8] ml-1">
                4,129 solved today · 68.4% accuracy
              </span>
            </div>
          </div>

          {/* Right Block: Weekly Habit Heatmap & Action Button */}
          <div className="flex flex-col sm:flex-row lg:flex-col items-start lg:items-end justify-between gap-4 shrink-0 border-t lg:border-t-0 pt-4 lg:pt-0 border-[#E2E8F0] dark:border-[#1E293B]">
            
            {/* Weekly Habit Dots */}
            <div className="space-y-1.5 text-left lg:text-right">
              <div className="text-[11px] font-mono text-[#64748B] dark:text-[#94A3B8] flex items-center lg:justify-end gap-1.5">
                <Calendar className="w-3 h-3 text-[#0073E6]" />
                <span>This Week&apos;s Consistency</span>
              </div>
              <div className="flex items-center gap-1.5">
                {streakDays.map((isDone, idx) => (
                  <div key={idx} className="flex flex-col items-center gap-1">
                    <div
                      className={`w-6 h-6 rounded-[6px] flex items-center justify-center text-[10px] font-mono font-bold transition-all ${
                        isDone
                          ? "bg-[#0073E6] text-white shadow-xs"
                          : idx === 6
                          ? "border border-[#0073E6]/60 bg-[#F2F8FE] text-[#0073E6] animate-pulse"
                          : "bg-[#F6F8FA] dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-[#1E293B] text-[#94A3B8]"
                      }`}
                    >
                      {isDone ? "✓" : dayLabels[idx]}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* CTAs */}
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <Link
                href="/dsa"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-[9px] bg-[#0073E6] hover:bg-[#005CB8] text-white font-semibold text-xs sm:text-sm transition-all shadow-card active:scale-[0.98] cursor-pointer"
              >
                <span>Solve Today&apos;s POTD</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

          </div>

        </div>
      </div>
    </section>
  )
}
