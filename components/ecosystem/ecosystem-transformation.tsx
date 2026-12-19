"use client"

import React from "react"
import Link from "next/link"
import { ArrowDown, ArrowRight, ShieldCheck, Award, Briefcase, Trophy, Code2, Sparkles, CheckCircle2 } from "lucide-react"

export function EcosystemTransformation() {
  return (
    <section className="py-16 px-4 sm:px-6 bg-gray-50/70 dark:bg-[#080B10] border-t border-gray-200 dark:border-gray-800" data-purpose="ecosystem-transformation">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-[11px] font-mono font-bold tracking-widest text-[#1C49C2] dark:text-[#0D6EFD] uppercase block mb-1">
            THE ARCHITECTURAL SHIFT
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-white tracking-tight">
            From LMS to Career Engine
          </h2>
          <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mt-2">
            Most platforms stop at video playback. ASCI connects curriculum directly to open source capstones, verified hackathon proofs, and tier-1 recruiter pipelines.
          </p>
        </div>

        {/* The 4-Phase Connected Diagram matching Section 13 */}
        <div className="relative rounded-3xl bg-white dark:bg-[#121620] border-2 border-gray-200 dark:border-gray-800 p-6 sm:p-10 shadow-sm">
          {/* Phase 1: 3 INPUT PILLARS (LEARN | BUILD | COMPETE) */}
          <div>
            <span className="block text-center text-xs font-mono font-bold uppercase tracking-wider text-gray-400 mb-4">
              STAGE 01 · FOUNDATION PILLARS
            </span>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* LEARN */}
              <div className="p-5 rounded-2xl bg-blue-50/60 dark:bg-blue-950/20 border border-blue-200/80 dark:border-blue-800/40 space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="text-base font-black text-[#1C49C2] dark:text-blue-400">LEARN</h4>
                  <Code2 className="w-4 h-4 text-[#1C49C2]" />
                </div>
                <p className="text-xs text-gray-600 dark:text-gray-300">
                  Courses, role pipelines, and A2Z DSA sheets designed around actual engineering specs.
                </p>
                <div className="pt-2 flex flex-wrap gap-1 text-[11px] font-mono font-bold text-gray-500">
                  <span>• Courses</span> <span>• Paths</span> <span>• Skills</span>
                </div>
              </div>

              {/* BUILD */}
              <div className="p-5 rounded-2xl bg-purple-50/60 dark:bg-purple-950/20 border border-purple-200/80 dark:border-purple-800/40 space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="text-base font-black text-purple-700 dark:text-purple-400">BUILD</h4>
                  <Sparkles className="w-4 h-4 text-purple-600" />
                </div>
                <p className="text-xs text-gray-600 dark:text-gray-300">
                  Production capstones, memory visualizers, live compiler runs, and GitHub commits.
                </p>
                <div className="pt-2 flex flex-wrap gap-1 text-[11px] font-mono font-bold text-gray-500">
                  <span>• Projects</span> <span>• Portfolio</span> <span>• GitHub</span>
                </div>
              </div>

              {/* COMPETE */}
              <div className="p-5 rounded-2xl bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200/80 dark:border-amber-800/40 space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="text-base font-black text-amber-700 dark:text-amber-400">COMPETE</h4>
                  <Trophy className="w-4 h-4 text-amber-600" />
                </div>
                <p className="text-xs text-gray-600 dark:text-gray-300">
                  Global agentic hackathons, timed algorithm tournaments, and Elo leaderboards.
                </p>
                <div className="pt-2 flex flex-wrap gap-1 text-[11px] font-mono font-bold text-gray-500">
                  <span>• Hackathons</span> <span>• Contests</span> <span>• Elo Rank</span>
                </div>
              </div>
            </div>
          </div>

          {/* Arrow Divider */}
          <div className="my-6 flex items-center justify-center">
            <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-gray-100 dark:bg-gray-800 text-xs font-mono font-bold text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700">
              <ArrowDown className="w-3.5 h-3.5" />
              <span>DIRECT DISCOVERY ENGINE</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Phase 2: CAREER LAYER (JOBS & INTERNSHIPS) */}
          <div className="p-5 sm:p-6 rounded-2xl bg-gray-50 dark:bg-gray-800/40 border border-gray-200 dark:border-gray-700 text-center">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-gray-400 block mb-1">
              STAGE 02 · CAREER MARKETPLACE
            </span>
            <h3 className="text-xl font-black text-gray-900 dark:text-white">
              Direct Recruiter Matching
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4 max-w-lg mx-auto">
              <div className="p-3 bg-white dark:bg-[#121620] rounded-xl border border-gray-200 dark:border-gray-700 flex items-center justify-between text-xs font-bold">
                <span className="text-gray-800 dark:text-gray-200">Tier-1 Full-Time Jobs</span>
                <span className="text-emerald-600 font-mono">₹18-32 LPA</span>
              </div>
              <div className="p-3 bg-white dark:bg-[#121620] rounded-xl border border-gray-200 dark:border-gray-700 flex items-center justify-between text-xs font-bold">
                <span className="text-gray-800 dark:text-gray-200">Paid Summer Internships</span>
                <span className="text-emerald-600 font-mono">₹45k/mo</span>
              </div>
            </div>
          </div>

          {/* Arrow Divider */}
          <div className="my-6 flex items-center justify-center">
            <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-gray-100 dark:bg-gray-800 text-xs font-mono font-bold text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700">
              <ArrowDown className="w-3.5 h-3.5" />
              <span>VERIFIED PROOF PIPELINE</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Phase 3: ASCI PROFILE → VERIFIED SKILLS → CREDENTIAL */}
          <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-emerald-500/10 via-blue-500/10 to-amber-500/10 border-2 border-emerald-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 block mb-0.5">
                STAGE 03 · PERMANENT REPUTATION
              </span>
              <h4 className="text-lg font-black text-gray-900 dark:text-white">
                ASCI Profile → Verified Skills → Production Credential
              </h4>
              <p className="text-xs text-gray-600 dark:text-gray-400 mt-1 max-w-xl">
                Cryptographically verifiable proof-of-work recognized by partner hiring managers.
              </p>
            </div>

            <Link
              href="/signup"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold bg-[#1C49C2] hover:bg-[#143796] dark:bg-[#0D6EFD] dark:hover:bg-[#D44F00] text-white shadow-sm transition-all shrink-0"
            >
              <span>Build Your Identity</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
