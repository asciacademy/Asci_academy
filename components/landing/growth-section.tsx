"use client"

import React, { useState } from "react"
import Link from "next/link"
import {
  TrendingUp,
  Users2,
  Calendar,
  MessageSquare,
  FileCheck,
  Award,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  Bot,
  ExternalLink,
} from "lucide-react"

export function LandingGrowthSection() {
  const [activeTab, setActiveTab] = useState<"readiness" | "ama" | "pods">("readiness")

  return (
    <section
      id="grow"
      className="py-20 sm:py-28 bg-[#FAF8FF] dark:bg-[#0B0F17] border-b border-[#E2E8F0] dark:border-slate-800"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#DEEDFC] dark:bg-[#0D6EFD]/20 text-[#0D6EFD] text-xs font-mono font-bold uppercase tracking-wider">
              STAGE 07 — GROW
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0F172A] dark:text-white leading-[1.15]">
              Compounding craft. A lifelong guild.
            </h2>
            <p className="text-base sm:text-lg text-[#475569] dark:text-slate-300 leading-relaxed font-normal">
              Software engineering mastery doesn&apos;t end when you land your first job. ASCI provides a continuous compounding environment: collegiate study pods, senior staff architect AMAs, salary intelligence, and calibrated career readiness telemetry.
            </p>
          </div>

          <div className="shrink-0">
            <Link
              href="/community"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0D6EFD] hover:bg-[#1C49C2] text-white text-xs sm:text-sm font-bold transition-all shadow-xs active:scale-95 focus-visible:ring-2 focus-visible:ring-[#0D6EFD] outline-none"
            >
              <span>Join Collegiate Engineering Guild</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* 3 Pillars of Growth Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Senior Architect AMAs */}
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-[#E2E8F0] dark:border-slate-800 p-6 flex flex-col justify-between shadow-2xs hover:border-[#0D6EFD] transition-all space-y-4">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#F59E0B]/15 text-[#F59E0B] flex items-center justify-center">
                <Calendar className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-base text-[#0F172A] dark:text-white">
                Senior Staff Architect AMAs
              </h3>
              <p className="text-xs text-[#475569] dark:text-slate-400 leading-relaxed">
                Bi-weekly closed-door technical deep-dives with Principal and Staff Engineers from Google, Meta, and Gravit dissecting production post-mortems and distributed systems bugs.
              </p>
            </div>
            <div className="pt-4 border-t border-[#E2E8F0] dark:border-slate-800 text-xs text-[#0D6EFD] font-bold flex items-center gap-1">
              <span>View AMA schedule</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Card 2: Campus Engineering Pods */}
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-[#E2E8F0] dark:border-slate-800 p-6 flex flex-col justify-between shadow-2xs hover:border-[#0D6EFD] transition-all space-y-4">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#0D6EFD]/15 text-[#0D6EFD] flex items-center justify-center">
                <Users2 className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-base text-[#0F172A] dark:text-white">
                Collegiate Study Pods
              </h3>
              <p className="text-xs text-[#475569] dark:text-slate-400 leading-relaxed">
                Form study cohorts with high-velocity peers across IIT Madras, BITS Pilani, NIT Surathkal, and IIIT Hyderabad to solve daily Striver challenges and review pull requests.
              </p>
            </div>
            <div className="pt-4 border-t border-[#E2E8F0] dark:border-slate-800 text-xs text-[#0D6EFD] font-bold flex items-center gap-1">
              <span>Browse 140+ active pods</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Card 3: Salary & Career Telemetry */}
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-[#E2E8F0] dark:border-slate-800 p-6 flex flex-col justify-between shadow-2xs hover:border-[#0D6EFD] transition-all space-y-4">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#0D6EFD]/15 text-[#0D6EFD] flex items-center justify-center">
                <TrendingUp className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-base text-[#0F172A] dark:text-white">
                Calibrated Career Readiness
              </h3>
              <p className="text-xs text-[#475569] dark:text-slate-400 leading-relaxed">
                Understand your exact market readiness across four technical dimensions. Calculate real salary potential with verified compensation bands (₹18L - ₹55L CTC).
              </p>
            </div>
            <div className="pt-4 border-t border-[#E2E8F0] dark:border-slate-800 text-xs text-[#0D6EFD] font-bold flex items-center gap-1">
              <span>Calculate readiness score</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>
        </div>

        {/* 2-Column Showcase: Career Readiness Index (82%) vs. Upcoming Guild Events */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left: 82% Readiness Index Telemetry Card (7 cols) */}
          <div className="lg:col-span-7 rounded-2xl bg-[#0F172A] border border-slate-800 p-6 sm:p-8 text-white flex flex-col justify-between shadow-[0_12px_40px_rgba(0,0,0,0.15)] font-mono space-y-6">
            <div className="space-y-5">
              {/* Header */}
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider block">
                    Telemetry Benchmark
                  </span>
                  <span className="text-sm font-bold text-white">
                    Arjun Mehta • Top 5% Talent Pass Holder
                  </span>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-[#0D6EFD]/20 text-[#0D6EFD] text-xs font-bold">
                  Tier-1 Interview Ready
                </span>
              </div>

              {/* Big Metric Display */}
              <div className="p-5 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center justify-between">
                <div>
                  <span className="text-xs text-slate-400 block">
                    Composite Engineering Readiness Index
                  </span>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-4xl sm:text-5xl font-black text-[#0D6EFD]">
                      82%
                    </span>
                    <span className="text-xs text-slate-400">
                      (Direct Referral Range)
                    </span>
                  </div>
                </div>

                <div className="w-14 h-14 rounded-xl bg-[#0D6EFD]/20 border border-[#0D6EFD]/40 flex items-center justify-center text-[#0D6EFD]">
                  <TrendingUp className="w-7 h-7" />
                </div>
              </div>

              {/* Competency Bars */}
              <div className="space-y-3 text-xs">
                <span className="text-slate-400 uppercase text-[10px] block font-semibold">
                  Competency Vector Breakdown
                </span>

                {[
                  { name: "Distributed Backend & Concurrency", score: 84, color: "bg-[#0D6EFD]" },
                  { name: "Data Structures & Algorithmic Invariants", score: 78, color: "bg-[#0D6EFD]" },
                  { name: "AI Agent Architecture & LangGraph", score: 71, color: "bg-[#7C3AED]" },
                  { name: "System Design & Storage Engines", score: 63, color: "bg-[#F59E0B]" },
                ].map((s) => (
                  <div key={s.name} className="space-y-1">
                    <div className="flex justify-between text-[11px]">
                      <span className="text-slate-300">{s.name}</span>
                      <span className="font-bold text-white">{s.score}%</span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
                      <div className={`h-full ${s.color} rounded-full`} style={{ width: `${s.score}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-4 gap-2 pt-3 border-t border-slate-800 text-center text-xs">
              <div className="p-2 rounded-lg bg-slate-900 border border-slate-800">
                <span className="text-base font-bold text-white block">7</span>
                <span className="text-[10px] text-slate-400">Capstones</span>
              </div>
              <div className="p-2 rounded-lg bg-slate-900 border border-slate-800">
                <span className="text-base font-bold text-[#0D6EFD] block">142</span>
                <span className="text-[10px] text-slate-400">DSA Solved</span>
              </div>
              <div className="p-2 rounded-lg bg-slate-900 border border-slate-800">
                <span className="text-base font-bold text-[#0D6EFD] block">94%</span>
                <span className="text-[10px] text-slate-400">ATS Resume</span>
              </div>
              <div className="p-2 rounded-lg bg-slate-900 border border-slate-800">
                <span className="text-base font-bold text-[#F59E0B] block">₹36L</span>
                <span className="text-[10px] text-slate-400">Avg Band</span>
              </div>
            </div>
          </div>

          {/* Right: Upcoming Guild Events & Live AMAs (5 cols) */}
          <div className="lg:col-span-5 rounded-2xl bg-white dark:bg-slate-900 border border-[#E2E8F0] dark:border-slate-800 p-6 sm:p-7 flex flex-col justify-between shadow-2xs space-y-5">
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-[#E2E8F0] dark:border-slate-800">
                <span className="text-xs font-mono font-bold text-[#0D6EFD] uppercase tracking-wider">
                  Upcoming Guild Events
                </span>
                <span className="text-[11px] text-[#0D6EFD] font-mono font-bold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0D6EFD] animate-pulse" />
                  Live Syncs
                </span>
              </div>

              {/* Event 1 */}
              <div className="p-4 rounded-xl bg-[#FAF8FF] dark:bg-slate-800/60 border border-[#E2E8F0] dark:border-slate-700/60 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-[#F59E0B]/15 text-[#F59E0B]">
                    THIS SATURDAY • 6:00 PM IST
                  </span>
                  <span className="text-[11px] text-[#64748B] dark:text-slate-400 font-mono">480 Registered</span>
                </div>
                <h4 className="font-bold text-sm text-[#0F172A] dark:text-white leading-snug">
                  Cracking L4 Systems Design &amp; Storage Engine Concurrency
                </h4>
                <p className="text-xs text-[#475569] dark:text-slate-400">
                  Guest: Tanmay Deshmukh, Ex-Google SWE &amp; Distributed Systems Author.
                </p>
              </div>

              {/* Event 2 */}
              <div className="p-4 rounded-xl bg-[#FAF8FF] dark:bg-slate-800/60 border border-[#E2E8F0] dark:border-slate-700/60 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-[#0D6EFD]/15 text-[#0D6EFD]">
                    WEEKLY POD SYNC
                  </span>
                  <span className="text-[11px] text-[#64748B] dark:text-slate-400 font-mono">142 Members</span>
                </div>
                <h4 className="font-bold text-sm text-[#0F172A] dark:text-white leading-snug">
                  Striver SDE Sheet 30-Day Sprint (Graph &amp; DP Algorithms)
                </h4>
                <p className="text-xs text-[#475569] dark:text-slate-400">
                  Co-hosted by IIT Madras &amp; BITS Pilani Collegiate Chapters.
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-[#E2E8F0] dark:border-slate-800">
              <Link
                href="/community"
                className="w-full py-2.5 rounded-full bg-[#F2F3FF] hover:bg-[#DEEDFC] text-[#0D6EFD] text-xs font-bold transition-all flex items-center justify-center gap-1.5 active:scale-98"
              >
                <span>RSVP to Upcoming Events</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
