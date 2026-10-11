"use client"

import React, { useState } from "react"
import Link from "next/link"
import {
  Flame,
  Zap,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Calendar,
  Sparkles,
  Award,
  ChevronRight,
  TrendingUp,
  Target,
  Code2,
} from "lucide-react"

export function LandingMomentumSection() {
  const [activeDay, setActiveDay] = useState<number>(6) // Saturday / 7th day

  const DAYS = [
    { day: "Mon", completed: true },
    { day: "Tue", completed: true },
    { day: "Wed", completed: true },
    { day: "Thu", completed: true },
    { day: "Fri", completed: true },
    { day: "Sat", completed: true },
    { day: "Sun", completed: true },
  ]

  const SKILLS = [
    { name: "Python", pct: 92, filled: 10, total: 10, color: "bg-[#1C49C2]", tag: "Mastery" },
    { name: "DSA", pct: 54, filled: 6, total: 10, color: "bg-[#0073E6]", tag: "In-Progress" },
    { name: "ML", pct: 71, filled: 7, total: 10, color: "bg-[#1C49C2]", tag: "Proficient" },
    { name: "LLMs", pct: 48, filled: 5, total: 10, color: "bg-[#0073E6]", tag: "Focus Area" },
  ]

  return (
    <section id="momentum" className="py-20 sm:py-24 lg:py-28 bg-[#FAF8FF] border-b border-[#E2E8F0]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-12 space-y-12 sm:space-y-16">
        
        {/* ==================================================
            1. SECTION HEADER (Exact Specification)
            Headline: "See your progress. Know what's next."
            Subtle progress, not a children's game.
            ================================================== */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#DEEDFC] text-[#1C49C2] text-xs font-mono font-bold uppercase tracking-wider">
              MOMENTUM SYSTEM
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0F172A] leading-[1.15]">
              See your progress. Know what&apos;s next.
            </h2>
            <p className="text-base sm:text-lg text-[#475569] leading-relaxed font-normal">
              Every solved invariant, code submission, and architectural review compounds into verifiable momentum. Built for disciplined craft, not superficial gamification.
            </p>
          </div>

          <div className="shrink-0">
            <Link
              href="/courses"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-[#F2F3FF] text-[#0F172A] border border-[#E2E8F0] text-xs font-bold transition-all shadow-2xs hover:shadow-xs active:scale-95 cursor-pointer focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#0073E6] focus-visible:ring-offset-2"
            >
              <span>Explore Curriculum Tracks</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* ==================================================
            2. THE MOMENTUM CONSOLE (Mature, Developer-First Layout)
            3-Column Bento Grid:
            Col 1: Level, Title, XP, Streak, Weekly Goal
            Col 2: Skill Mastery (Python, DSA, ML, LLMs)
            Col 3: Next Milestone (2,000 XP, Advanced AI badge)
            ================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* ==================================================
              PANEL 1: LEVEL, STATUS & STREAK (4 Columns)
              LEVEL 12 | Software Builder | 1,840 XP | 🔥 7 day streak | Weekly goal: 3 / 5
              ================================================== */}
          <div className="lg:col-span-4 bg-white rounded-3xl border border-[#E2E8F0] p-6 sm:p-7 shadow-xs flex flex-col justify-between space-y-6">
            
            {/* Top Identity Block */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#64748B]">
                  CURRENT STATUS
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#DEEDFC] text-[#1C49C2] font-mono font-bold text-xs">
                  Active Sprint
                </span>
              </div>

              {/* LEVEL 12 & Software Builder */}
              <div>
                <div className="inline-block px-3 py-1 rounded-lg bg-[#1C49C2] text-white font-mono font-extrabold text-sm mb-2 shadow-2xs">
                  LEVEL 12
                </div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-[#0F172A] tracking-tight">
                  Software Builder
                </h3>
                <p className="text-xs text-[#64748B] mt-0.5">
                  Production Capstone &amp; Systems Readiness Track
                </p>
              </div>

              {/* XP Counter: 1,840 XP */}
              <div className="p-4 rounded-2xl bg-[#FAF8FF] border border-[#DEEDFC] space-y-2">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-[#64748B]">Total Experience:</span>
                  <span className="text-base font-extrabold text-[#0F172A]">1,840 XP</span>
                </div>
                <div className="w-full h-2 rounded-full bg-[#E2E8F0] overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#1C49C2] to-[#0073E6] rounded-full"
                    style={{ width: "92%" }}
                  />
                </div>
                <div className="flex items-center justify-between text-[11px] font-mono text-[#64748B]">
                  <span>Progress to Level 13</span>
                  <span className="text-[#1C49C2] font-semibold">160 XP to next level</span>
                </div>
              </div>
            </div>

            {/* Middle: Streak Block (🔥 7 day streak) with Selective Amber */}
            <div className="p-4 rounded-2xl bg-[#FFFBEB] border border-[#FDE68A] space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {/* Selective Amber Accent */}
                  <span className="text-lg">🔥</span>
                  <h4 className="text-sm font-bold text-[#92400E]">
                    7 day streak
                  </h4>
                </div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#B45309] bg-white/80 px-2 py-0.5 rounded-md border border-[#FDE68A]">
                  Top 8% Consistency
                </span>
              </div>

              {/* 7 Day Consistency Matrix */}
              <div className="grid grid-cols-7 gap-1.5 pt-1">
                {DAYS.map((d, i) => (
                  <div key={d.day} className="text-center space-y-1">
                    <div className="w-full h-7 rounded-lg bg-[#F59E0B] text-white flex items-center justify-center font-mono text-[11px] font-bold shadow-2xs">
                      ✓
                    </div>
                    <span className="text-[10px] font-mono text-[#78350F] block">
                      {d.day}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom: Weekly Goal: 3 / 5 sessions */}
            <div className="pt-2 border-t border-[#F1F5F9] space-y-2">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-[#64748B]">Weekly goal:</span>
                <span className="font-bold text-[#0F172A] text-sm">3 / 5 sessions</span>
              </div>

              {/* 5 Distinct Session Blocks */}
              <div className="grid grid-cols-5 gap-2">
                {[1, 2, 3, 4, 5].map((sessionNum) => {
                  const isDone = sessionNum <= 3
                  return (
                    <div
                      key={sessionNum}
                      className={`h-2.5 rounded-md transition-all ${
                        isDone
                          ? "bg-[#1C49C2] shadow-2xs"
                          : "bg-[#E2E8F0] border border-dashed border-[#CBD5E1]"
                      }`}
                    />
                  )
                })}
              </div>
              <span className="text-[11px] text-[#64748B] block text-right font-mono">
                2 sessions remaining this week
              </span>
            </div>

          </div>

          {/* ==================================================
              PANEL 2: SKILL MASTERY (5 Columns)
              Python: 92% | DSA: 54% | ML: 71% | LLMs: 48%
              ================================================== */}
          <div className="lg:col-span-5 bg-white rounded-3xl border border-[#E2E8F0] p-6 sm:p-7 shadow-xs flex flex-col justify-between space-y-6">
            
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#1C49C2]">
                  TELEMETRY MATRIX
                </span>
                <span className="text-xs font-mono text-[#64748B]">
                  Continuous Code Evaluation
                </span>
              </div>
              <h3 className="text-xl font-extrabold text-[#0F172A] tracking-tight">
                Skill Mastery
              </h3>
              <p className="text-xs text-[#475569]">
                Calculated strictly from passed automated test suites, Big-O checks, and capstone code reviews.
              </p>
            </div>

            {/* The 4 Skills with Developer Progress Blocks & Exact Percentages */}
            <div className="space-y-4">
              {SKILLS.map((skill) => (
                <div
                  key={skill.name}
                  className="p-3.5 rounded-2xl bg-[#FAF8FF] border border-[#DEEDFC] space-y-2"
                >
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-[#0F172A] text-sm font-mono">
                        {skill.name}
                      </span>
                      <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-md bg-white border border-[#E2E8F0] text-[#64748B]">
                        {skill.tag}
                      </span>
                    </div>
                    <span className="font-mono font-extrabold text-sm text-[#0F172A]">
                      {skill.pct}%
                    </span>
                  </div>

                  {/* Terminal Block Indicator: ████████░░ */}
                  <div className="flex items-center gap-1 font-mono text-xs">
                    {Array.from({ length: skill.total }).map((_, blockIdx) => {
                      const isFilled = blockIdx < skill.filled
                      return (
                        <div
                          key={blockIdx}
                          className={`flex-1 h-3 rounded-xs transition-colors ${
                            isFilled
                              ? `${skill.color}`
                              : "bg-[#E2E8F0]"
                          }`}
                        />
                      )
                    })}
                  </div>

                  <div className="flex items-center justify-between text-[10px] font-mono text-[#94A3B8]">
                    <span>0% Foundational</span>
                    <span>100% Production</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Micro Guidance */}
            <div className="pt-2 border-t border-[#F1F5F9] flex items-center justify-between text-xs font-mono text-[#64748B]">
              <span>Evaluated by ASCI Test Runner</span>
              <span className="text-[#1C49C2] font-semibold">Updated 14m ago</span>
            </div>

          </div>

          {/* ==================================================
              PANEL 3: NEXT MILESTONE (3 Columns)
              Next: 2,000 XP | Reward: Advanced AI badge
              Blue remains dominant interaction color.
              ================================================== */}
          <div className="lg:col-span-3 bg-white rounded-3xl border border-[#E2E8F0] p-6 sm:p-7 shadow-xs flex flex-col justify-between space-y-6">
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#1C49C2]">
                  FORWARD HORIZON
                </span>
                <span className="w-2 h-2 rounded-full bg-[#1C49C2] animate-pulse" />
              </div>

              <div>
                <span className="text-xs font-mono text-[#64748B] block uppercase">
                  Target Goal
                </span>
                <h3 className="text-2xl font-extrabold text-[#0F172A] tracking-tight">
                  Next: 2,000 XP
                </h3>
                <p className="text-xs text-[#475569] mt-1 leading-relaxed">
                  Only 160 XP remaining to unlock the senior AI verification tier.
                </p>
              </div>

              {/* Reward Block: Advanced AI badge */}
              <div className="p-4 rounded-2xl bg-gradient-to-br from-[#FAF8FF] to-[#DEEDFC]/50 border border-[#DEEDFC] space-y-3 text-center sm:text-left">
                <div className="flex items-center gap-3">
                  {/* Subtle, refined badge emblem — not a cartoon sticker */}
                  <div className="w-12 h-12 rounded-xl bg-[#0F172A] border-2 border-[#0073E6] text-[#0073E6] flex items-center justify-center shadow-xs shrink-0 font-mono font-bold text-xs">
                    <Award className="w-6 h-6 text-[#F2B705]" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-[#64748B] uppercase block">
                      Milestone Reward
                    </span>
                    <h4 className="text-xs font-bold text-[#0F172A] leading-tight">
                      Advanced AI badge
                    </h4>
                    <span className="text-[10px] font-mono text-[#0073E6] font-semibold">
                      Unlocks Tier-1 Partner Fast-Track
                    </span>
                  </div>
                </div>
              </div>

              {/* Recommended Action to Earn the 160 XP */}
              <div className="p-3.5 rounded-xl bg-[#FAF8FF] border border-[#DEEDFC] text-xs font-mono space-y-1.5">
                <span className="text-[10px] text-[#64748B] uppercase font-bold block">
                  Recommended Action:
                </span>
                <div className="text-[#0F172A] font-semibold text-xs leading-tight">
                  Complete &apos;Self-Attention Math&apos; in LLM Foundations
                </div>
                <div className="text-[11px] text-[#1C49C2] font-bold">
                  +100 XP upon passing all 8 invariants
                </div>
              </div>
            </div>

            {/* Dominant Blue CTA Button */}
            <div className="space-y-2 pt-2">
              <Link
                href="/courses#llm-foundations"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#1C49C2] hover:bg-[#0073E6] text-white text-xs font-bold transition-all shadow-[0_2px_12px_rgba(28,73,194,0.2)] hover:shadow-[0_4px_16px_rgba(0,115,230,0.3)] active:scale-95 cursor-pointer"
              >
                <span>Continue Toward 2,000 XP</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <span className="text-[10px] font-mono text-[#94A3B8] text-center block">
                Estimated time to milestone: ~45 mins
              </span>
            </div>

          </div>

        </div>

        {/* ==================================================
            3. MOMENTUM PRINCIPLE FOOTER BAR
            "Gamification should communicate progress, not distract from learning."
            ================================================== */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#E2E8F0] shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs font-mono">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#DEEDFC] text-[#1C49C2] flex items-center justify-center shrink-0 font-bold">
              ⚡
            </div>
            <div>
              <span className="font-bold text-[#0F172A] block">
                ASCI Momentum Principle:
              </span>
              <span className="text-[#64748B]">
                Disciplined daily consistency beats cramming. Measured by execution telemetry, not superficial streaks.
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0 text-[#1C49C2] font-semibold">
            <span>Streak Freeze Active</span>
            <span>•</span>
            <span>Zero Spam Notifications</span>
          </div>
        </div>

      </div>
    </section>
  )
}
