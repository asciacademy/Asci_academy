"use client"

import React from "react"
import Link from "next/link"
import { Briefcase, FileCheck, CheckCircle2, TrendingUp, Sparkles, ArrowRight, Bot, Target } from "lucide-react"

export function LandingCareerSection() {
  return (
    <section className="py-20 sm:py-28 bg-white dark:bg-[#0B0F17] border-b border-[#E2E8F0] dark:border-slate-800">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#DEEDFC] dark:bg-[#0073E6]/20 text-[#0073E6] text-xs font-mono font-bold uppercase tracking-wider">
            PLACEMENT OPERATING SYSTEM
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0F172A] dark:text-white leading-[1.15]">
            From learning to landing the role.
          </h2>
          <p className="text-base sm:text-lg text-[#64748B] dark:text-slate-300 leading-relaxed font-normal">
            No endless resume black holes. We replace cold applications with verified skill telemetry, automated ATS resume diagnostics, and direct interview fast-tracks with partner engineering orgs.
          </p>
        </div>

        {/* 6-Stage Career Pipeline Ribbon */}
        <div className="rounded-2xl bg-[#F6F3F2] dark:bg-slate-900/60 p-4 sm:p-5 border border-[#E2E8F0] dark:border-slate-800">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {[
              { step: "01", name: "Skills", desc: "Core CS Mastery" },
              { step: "02", name: "Projects", desc: "Production Proof" },
              { step: "03", name: "Assessment", desc: "Top 5% Diagnostic" },
              { step: "04", name: "Resume", desc: "ATS 90+ Score" },
              { step: "05", name: "Interview", desc: "Axel Mock Rounds" },
              { step: "06", name: "Opportunity", desc: "Direct Placements" },
            ].map((p, idx) => (
              <div
                key={p.name}
                className="p-3 rounded-xl bg-white dark:bg-slate-800 border border-[#E2E8F0]/80 dark:border-slate-700/80 space-y-1"
              >
                <div className="flex items-center justify-between text-[10px] font-mono font-bold text-[#64748B] dark:text-slate-400">
                  <span>{p.step}</span>
                  {idx === 5 ? (
                    <span className="text-[#0073E6]">★ HIRED</span>
                  ) : (
                    <span>→</span>
                  )}
                </div>
                <div className="font-bold text-xs text-[#0F172A] dark:text-white">
                  {p.name}
                </div>
                <div className="text-[11px] text-[#64748B] dark:text-slate-400">
                  {p.desc}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 2-Column Split: Career Tools vs. Live Career Readiness Visual (82%) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left: 4 Career OS Tools (6 cols) */}
          <div className="lg:col-span-6 space-y-4">
            {[
              {
                title: "ATS Resume Diagnostic Analyzer",
                desc: "Analyzes your resume against actual Tier-1 job descriptions. Flags weak action verbs, calculates quant metrics impact, and outputs calibrated LaTeX resumes.",
                tag: "ATS Score 94%",
              },
              {
                title: "Axel Socratic Mock Interviews",
                desc: "Live audio and code sandbox technical rounds with Axel. Covers system design trade-offs, edge-case probing, and behavioral communication.",
                tag: "Real-time Telemetry",
              },
              {
                title: "Standardized Skill Diagnostic",
                desc: "30-minute timed proctored evaluation. Scoring in the top percentile unlocks the Top 5% Talent Badge that bypasses recruiter screening.",
                tag: "Verified Badge",
              },
              {
                title: "Collegiate Job & Internship Discovery",
                desc: "Curated roles at high-growth engineering teams like Gravit, CRED, Swiggy, and Uber, with verified applicant leaderboards.",
                tag: "₹18L - ₹45L Range",
              },
            ].map((tool) => (
              <div
                key={tool.title}
                className="p-5 rounded-2xl bg-[#FBF9F8] dark:bg-slate-900/60 border border-[#E2E8F0] dark:border-slate-800 space-y-2 hover:border-[#0073E6] transition-colors"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-sm text-[#0F172A] dark:text-white">
                    {tool.title}
                  </h3>
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-[#DEEDFC] dark:bg-[#0073E6]/20 text-[#0073E6]">
                    {tool.tag}
                  </span>
                </div>
                <p className="text-xs text-[#64748B] dark:text-slate-400 leading-relaxed">
                  {tool.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Right: Career Readiness Visual Dashboard (6 cols) */}
          <div className="lg:col-span-6 rounded-3xl bg-[#0F172A] border border-slate-800 p-6 sm:p-8 text-white flex flex-col justify-between shadow-[0_16px_40px_rgba(0,0,0,0.15)] font-mono">
            <div className="space-y-6">
              {/* Header */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider block">
                    Student Career Telemetry
                  </span>
                  <span className="text-sm font-bold text-white">
                    Arjun Mehta (IIT Madras)
                  </span>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-[#0073E6]/20 text-[#0073E6] text-xs font-bold">
                  Top 5% Talent Verified
                </span>
              </div>

              {/* Huge Career Readiness Metric (82%) */}
              <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
                <div>
                  <span className="text-xs text-slate-400 block">
                    Overall Career Readiness Index
                  </span>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-4xl sm:text-5xl font-black text-[#0073E6]">
                      82%
                    </span>
                    <span className="text-xs text-slate-400">
                      (Interview-Ready Tier)
                    </span>
                  </div>
                </div>

                <div className="w-14 h-14 rounded-2xl bg-[#0073E6]/20 border border-[#0073E6]/40 flex items-center justify-center text-[#0073E6]">
                  <TrendingUp className="w-7 h-7" />
                </div>
              </div>

              {/* Skills Breakdown */}
              <div className="space-y-3 text-xs">
                <span className="text-slate-400 uppercase text-[11px] block font-semibold">
                  Competency Vector Breakdown
                </span>

                {[
                  { name: "Distributed Backend", score: 84, color: "bg-[#0073E6]" },
                  { name: "Data Structures & Algos", score: 78, color: "bg-[#0073E6]" },
                  { name: "AI & Agent Systems", score: 71, color: "bg-[#9333EA]" },
                  { name: "System Design & SRE", score: 63, color: "bg-[#F59E0B]" },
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

              {/* 4 Proof Stat Boxes */}
              <div className="grid grid-cols-4 gap-2 pt-2 text-center">
                <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-xl font-bold text-white block">7</span>
                  <span className="text-[10px] text-slate-400">Projects</span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-xl font-bold text-[#0073E6] block">142</span>
                  <span className="text-[10px] text-slate-400">Challenges</span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-xl font-bold text-[#0073E6] block">8</span>
                  <span className="text-[10px] text-slate-400">Interviews</span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-xl font-bold text-[#FFDD66] block">5</span>
                  <span className="text-[10px] text-slate-400">Certificates</span>
                </div>
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-slate-800 text-[10px] text-slate-500 italic">
              *Example candidate readiness metrics derived from sandboxed assessments.
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
