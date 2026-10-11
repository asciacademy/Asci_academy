"use client"

import React, { useState } from "react"
import Link from "next/link"
import { ArrowRight, CheckCircle2, ShieldCheck, Terminal, Sparkles, Code2, Trophy, Compass } from "lucide-react"

export function LandingFinalCTA() {
  const [selectedTrack, setSelectedTrack] = useState<string>("placement")

  return (
    <section className="py-24 sm:py-32 bg-[#FAF8FF] relative overflow-hidden border-b border-[#E2E8F0]">
      {/* Subtle Blue Visual Depth */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-[#0073E6]/6 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
        {/* Eyebrow */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E2E8F0] shadow-2xs">
          <span className="w-2 h-2 rounded-full bg-[#0073E6] animate-pulse" />
          <span className="text-xs font-mono font-bold text-[#1C49C2] tracking-wider uppercase">
            ACADEMY OF SOFTWARE CRAFT &amp; INTELLIGENCE
          </span>
        </div>

        {/* Heading */}
        <div className="space-y-3">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#0F172A] leading-[1.12]">
            Your engineering journey starts here.
          </h2>
          <div className="text-lg sm:text-xl text-[#475569] font-medium space-y-1">
            <p>Learn the skills. Build the proof.</p>
            <p className="text-[#0073E6] font-bold">Discover the opportunity.</p>
          </div>
        </div>

        {/* Goal Selector (Tailors your onboarding journey) */}
        <div className="max-w-xl mx-auto p-1.5 rounded-2xl bg-white border border-[#E2E8F0] shadow-2xs">
          <div className="text-xs font-mono text-[#64748B] mb-2 px-2 text-left font-semibold">
            Choose your starting path:
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {[
              { id: "placement", icon: Trophy, label: "Placement 2025/26", hint: "Top 5% Diagnostic" },
              { id: "systems", icon: Code2, label: "Systems & Backend", hint: "Go, Rust & Distributed" },
              { id: "dsa", icon: Terminal, label: "DSA & Striver 474", hint: "Algorithmic Master" },
            ].map((p) => {
              const Icon = p.icon
              const isSelected = selectedTrack === p.id
              return (
                <button
                  key={p.id}
                  onClick={() => setSelectedTrack(p.id)}
                  className={`p-3 rounded-xl text-left transition-all cursor-pointer focus:outline-hidden focus:ring-2 focus:ring-[#0073E6] active:scale-95 ${
                    isSelected
                      ? "bg-[#F2F3FF] border border-[#DEEDFC] text-[#1C49C2]"
                      : "hover:bg-[#FAF8FF] border border-transparent text-[#475569]"
                  }`}
                >
                  <div className="flex items-center gap-1.5">
                    <Icon className={`w-3.5 h-3.5 ${isSelected ? "text-[#1C49C2]" : "text-[#64748B]"}`} />
                    <span className="text-xs font-bold font-sans">{p.label}</span>
                  </div>
                  <span className="text-[10px] font-mono text-[#64748B] block mt-0.5">
                    {p.hint}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Dual Actions */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <Link
            href={`/signup?track=${selectedTrack}`}
            className="px-8 py-4 rounded-full bg-[#1C49C2] hover:bg-[#0073E6] text-white text-base font-bold transition-all shadow-[0_4px_16px_rgba(28,73,194,0.25)] hover:shadow-[0_6px_20px_rgba(28,73,194,0.35)] flex items-center gap-2.5 active:scale-95 focus:outline-hidden focus:ring-2 focus:ring-[#0073E6] focus:ring-offset-2 cursor-pointer"
          >
            <span>Start Learning Free</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <Link
            href="/courses"
            className="px-7 py-4 rounded-full bg-white hover:bg-[#F2F3FF] text-[#0F172A] text-base font-bold transition-all border border-[#E2E8F0] shadow-2xs hover:shadow-xs flex items-center gap-2 active:scale-95 focus:outline-hidden focus:ring-2 focus:ring-[#0073E6] focus:ring-offset-2 cursor-pointer"
          >
            <Compass className="w-4 h-4 text-[#0073E6]" />
            <span>Explore Curriculum</span>
          </Link>
        </div>

        {/* Reassuring Signals */}
        <div className="flex flex-wrap items-center justify-center gap-6 pt-4 text-xs text-[#64748B] font-medium font-mono">
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-[#0073E6]" />
            <span>No credit card required</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-[#0073E6]" />
            <span>474+ free algorithmic challenges</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-[#0073E6]" />
            <span>Instant compiler sandbox</span>
          </div>
        </div>
      </div>
    </section>
  )
}
