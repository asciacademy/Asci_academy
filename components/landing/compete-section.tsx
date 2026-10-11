"use client"

import React, { useState, useEffect } from "react"
import Link from "next/link"
import { Trophy, Clock, Users, ArrowRight, Sparkles, Code, ShieldAlert } from "lucide-react"

export function LandingCompeteSection() {
  const [timeLeft, setTimeLeft] = useState({
    days: 6,
    hours: 14,
    minutes: 32,
    seconds: 48,
  })

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 }
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 }
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 }
        return prev
      })
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section id="compete" className="py-20 sm:py-28 bg-[#FAF8FF] dark:bg-[#0B0F17] border-b border-[#E2E8F0] dark:border-slate-800">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#DEEDFC] dark:bg-[#0073E6]/20 text-[#0073E6] text-xs font-mono font-bold uppercase tracking-wider">
              STAGE 04 — NATIONAL HACKATHONS
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0F172A] dark:text-white leading-[1.15]">
              Your next opportunity is waiting.
            </h2>
            <p className="text-base sm:text-lg text-[#475569] dark:text-slate-300 leading-relaxed font-normal">
              Test your engineering speed against thousands of collegiate developers. Win national prize pools, get scouted by tier-1 engineering orgs, and convert hackathon victories into pre-placement offers (PPOs).
            </p>
          </div>

          <div className="shrink-0">
            <Link
              href="/competitions"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0073E6] hover:bg-[#1C49C2] text-white text-xs font-bold transition-all shadow-xs active:scale-95 focus-visible:ring-2 focus-visible:ring-[#0073E6] outline-none"
            >
              <span>Explore All 12 Hackathons</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Featured HackSprint Spotlight Banner */}
        <div className="rounded-2xl bg-white dark:bg-slate-900 border-2 border-[#0073E6]/30 shadow-[0_12px_40px_rgba(28,73,194,0.06)] p-7 sm:p-10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#0073E6]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            {/* Left Hackathon Info (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 rounded-full bg-[#0073E6]/15 text-[#0073E6] text-xs font-mono font-bold flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#0073E6] animate-ping" />
                  Live Registration Open
                </span>
                <span className="text-xs text-[#64748B] dark:text-slate-400 font-mono">
                  ASCI Spring 2026 Season
                </span>
              </div>

              <div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] dark:text-white tracking-tight">
                  ASCI National Engineering HackSprint &apos;26
                </h3>
                <p className="text-sm sm:text-base text-[#475569] dark:text-slate-300 mt-2 leading-relaxed">
                  Theme: Autonomous Multi-Agent Infrastructure &amp; High-Throughput Storage Engines. Build scalable distributed systems with real concurrency benchmarks.
                </p>
              </div>

              {/* Metrics Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-2 border-y border-[#E2E8F0] dark:border-slate-800 text-xs font-mono">
                <div>
                  <span className="text-[10px] text-[#64748B] dark:text-slate-400 uppercase block font-semibold">
                    Prize Pool
                  </span>
                  <span className="text-lg font-black text-[#0073E6]">
                    ₹15,00,000
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-[#64748B] dark:text-slate-400 uppercase block font-semibold">
                    Team Size
                  </span>
                  <span className="text-lg font-bold text-[#0F172A] dark:text-white">
                    2 - 4 Members
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-[#64748B] dark:text-slate-400 uppercase block font-semibold">
                    Registered
                  </span>
                  <span className="text-lg font-bold text-[#0073E6]">
                    28,450+
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-[#64748B] dark:text-slate-400 uppercase block font-semibold">
                    Top Recruiters
                  </span>
                  <span className="text-lg font-bold text-[#0F172A] dark:text-white">
                    Gravit, CRED, Uber
                  </span>
                </div>
              </div>

              {/* Technologies Required */}
              <div className="flex items-center gap-2 flex-wrap text-xs">
                <span className="text-[#64748B] dark:text-slate-400 font-mono font-medium">
                  Technologies:
                </span>
                {["Rust", "Go", "TypeScript", "gRPC", "Docker", "WASM"].map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-md bg-[#F2F3FF] dark:bg-slate-800 text-[#0F172A] dark:text-slate-200 font-mono text-[11px] border border-[#E2E8F0] dark:border-slate-700"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Right Countdown Deck & CTA (5 cols) */}
            <div className="lg:col-span-5 rounded-2xl bg-[#FAF8FF] dark:bg-slate-800/80 p-6 sm:p-7 border border-[#E2E8F0] dark:border-slate-700/80 space-y-6 text-center">
              <div>
                <span className="text-xs font-mono font-bold text-[#64748B] dark:text-slate-400 uppercase tracking-wider block">
                  Registration Closes In
                </span>
                {/* Countdown Timer */}
                <div className="grid grid-cols-4 gap-2 pt-3 font-mono">
                  <div className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-[#E2E8F0] dark:border-slate-700">
                    <span className="text-2xl sm:text-3xl font-black text-[#0F172A] dark:text-white block">
                      0{timeLeft.days}
                    </span>
                    <span className="text-[10px] text-[#64748B] uppercase">Days</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-[#E2E8F0] dark:border-slate-700">
                    <span className="text-2xl sm:text-3xl font-black text-[#0F172A] dark:text-white block">
                      {timeLeft.hours}
                    </span>
                    <span className="text-[10px] text-[#64748B] uppercase">Hours</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-[#E2E8F0] dark:border-slate-700">
                    <span className="text-2xl sm:text-3xl font-black text-[#0F172A] dark:text-white block">
                      {timeLeft.minutes}
                    </span>
                    <span className="text-[10px] text-[#64748B] uppercase">Mins</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-[#E2E8F0] dark:border-slate-700">
                    <span className="text-2xl sm:text-3xl font-black text-[#0073E6] block">
                      {timeLeft.seconds}
                    </span>
                    <span className="text-[10px] text-[#64748B] uppercase">Secs</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2.5 pt-2">
                <Link
                  href="/competitions"
                  className="w-full py-3 rounded-full bg-[#0073E6] hover:bg-[#1C49C2] text-white text-xs font-bold transition-all shadow-xs flex items-center justify-center gap-2 cursor-pointer active:scale-95"
                >
                  <span>Register Squad Free</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <p className="text-[11px] text-[#64748B] dark:text-slate-400">
                  Automated teammate matchmaking available after squad registration.
                </p>
              </div>

              <div className="pt-2 text-[10px] text-slate-400 font-mono italic">
                *Demo preview metrics representative of ASCI Collegiate Series.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
