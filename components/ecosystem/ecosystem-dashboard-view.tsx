"use client"

import React, { useState } from "react"
import Link from "next/link"
import { Play, ArrowRight, CheckCircle2, Trophy, Award, Briefcase, Sparkles, AlertCircle, TrendingUp, Zap, Target } from "lucide-react"

export function EcosystemDashboardView() {
  const [activeTab, setActiveTab] = useState<"overview" | "next_moves">("overview")

  return (
    <section className="py-10 sm:py-14 lg:py-16 bg-gray-50/60 dark:bg-[#080B10] border-t border-gray-200 dark:border-gray-800" data-purpose="ecosystem-dashboard-section">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Question Banner */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold tracking-wider uppercase bg-[#1C49C2]/10 dark:bg-[#F05A00]/10 text-[#1C49C2] dark:text-[#F05A00] mb-2 border border-[#1C49C2]/20 dark:border-[#F05A00]/20">
              <Sparkles className="w-3.5 h-3.5" />
              <span>THE 5-QUESTION CAREER TELEMETRY DASHBOARD</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-white tracking-tight">
              Good Morning, Theja 👋
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1 max-w-xl">
              Answering your five key questions in seconds: What you are learning, what to do next, open matched opportunities, achievements, and gaps to close.
            </p>
          </div>

          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-[#1C49C2] hover:bg-[#143796] dark:bg-[#F05A00] dark:hover:bg-[#D44F00] text-white shadow-sm transition-all"
          >
            <span>Open Full Dashboard</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* 5 Questions Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* ==============================================================
              01 — WHAT AM I LEARNING? (Lg col 7)
          ============================================================== */}
          <div className="lg:col-span-7 bg-white dark:bg-[#121620] rounded-2xl border border-gray-200 dark:border-gray-800 p-6 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-gray-100 dark:border-gray-800">
                <span className="text-[11px] font-mono font-bold text-gray-400 uppercase tracking-wider">
                  01 — WHAT AM I LEARNING?
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-purple-100 text-purple-700 dark:bg-purple-950/40 dark:text-purple-300">
                  ACTIVE TRACK
                </span>
              </div>

              <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="text-lg font-black text-gray-900 dark:text-white">
                    Machine Learning &amp; RAG Systems
                  </h3>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Module 08: Hybrid Vector Retrieval &amp; Reciprocal Rank Fusion
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <span className="text-2xl font-black text-[#1C49C2] dark:text-[#F05A00]">
                    72%
                  </span>
                  <span className="block text-[10px] font-bold text-gray-400 uppercase">
                    COMPLETED
                  </span>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mt-3 w-full bg-gray-100 dark:bg-gray-800 h-2.5 rounded-full overflow-hidden">
                <div className="h-full bg-[#1C49C2] dark:bg-[#F05A00] rounded-full w-[72%]" />
              </div>

              {/* Module Specs */}
              <div className="mt-4 grid grid-cols-3 gap-2 p-3 rounded-xl bg-gray-50 dark:bg-gray-800/60 text-xs">
                <div>
                  <span className="block text-[10px] text-gray-400 uppercase font-bold">Current Lesson</span>
                  <span className="font-bold text-gray-800 dark:text-gray-200">08.4 HNSW Graph Tuning</span>
                </div>
                <div>
                  <span className="block text-[10px] text-gray-400 uppercase font-bold">Est. Remaining</span>
                  <span className="font-bold text-gray-800 dark:text-gray-200">2 hrs 15 mins</span>
                </div>
                <div>
                  <span className="block text-[10px] text-gray-400 uppercase font-bold">Live Capstone</span>
                  <span className="font-bold text-emerald-600 dark:text-emerald-400">RAG Knowledge API</span>
                </div>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between">
              <span className="text-xs text-gray-500">Resume exactly where you left off</span>
              <Link
                href="/courses/ai-engineer/learn"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-[#1C49C2] hover:bg-[#143796] dark:bg-[#F05A00] dark:hover:bg-[#D44F00] text-white transition-all shadow-sm"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Continue Module 08</span>
              </Link>
            </div>
          </div>

          {/* ==============================================================
              02 — WHAT SHOULD I DO NEXT? (Lg col 5)
          ============================================================== */}
          <div className="lg:col-span-5 bg-white dark:bg-[#121620] rounded-2xl border border-gray-200 dark:border-gray-800 p-6 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-gray-100 dark:border-gray-800">
                <span className="text-[11px] font-mono font-bold text-gray-400 uppercase tracking-wider">
                  02 — WHAT SHOULD I DO NEXT?
                </span>
                <span className="flex items-center gap-1 text-[11px] font-bold text-[#F05A00]">
                  <Zap className="w-3.5 h-3.5" />
                  HIGH IMPACT
                </span>
              </div>

              <div className="mt-4 space-y-2.5">
                <Link
                  href="/courses/ai-engineer"
                  className="flex items-center justify-between p-3 rounded-xl bg-gray-50 dark:bg-gray-800/60 hover:bg-[#1C49C2]/10 dark:hover:bg-[#F05A00]/10 border border-gray-200/70 dark:border-gray-700 transition-all group"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="w-6 h-6 rounded-lg bg-blue-100 dark:bg-blue-900/50 text-[#1C49C2] dark:text-blue-300 flex items-center justify-center font-mono font-bold text-xs">
                      1
                    </span>
                    <div>
                      <span className="block text-xs font-extrabold text-gray-900 dark:text-white group-hover:text-[#1C49C2] dark:group-hover:text-[#F05A00]">
                        [ Finish ML Module 08 ]
                      </span>
                      <span className="text-[11px] text-gray-500">Unlocks RAG System Capstone</span>
                    </div>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-gray-400 group-hover:translate-x-0.5 transition-transform" />
                </Link>

                <Link
                  href="/opportunities/acme-labs-ai-engineer-intern"
                  className="flex items-center justify-between p-3 rounded-xl bg-gray-50 dark:bg-gray-800/60 hover:bg-emerald-500/10 border border-gray-200/70 dark:border-gray-700 transition-all group"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="w-6 h-6 rounded-lg bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300 flex items-center justify-center font-mono font-bold text-xs">
                      2
                    </span>
                    <div>
                      <span className="block text-xs font-extrabold text-gray-900 dark:text-white group-hover:text-emerald-600">
                        [ Apply: AI Internship @ Acme ]
                      </span>
                      <span className="text-[11px] text-gray-500">89% verified skill match</span>
                    </div>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-gray-400 group-hover:translate-x-0.5 transition-transform" />
                </Link>

                <Link
                  href="/competitions/microsoft-ai-challenge-2026"
                  className="flex items-center justify-between p-3 rounded-xl bg-gray-50 dark:bg-gray-800/60 hover:bg-purple-500/10 border border-gray-200/70 dark:border-gray-700 transition-all group"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="w-6 h-6 rounded-lg bg-purple-100 dark:bg-purple-900/50 text-purple-700 dark:text-purple-300 flex items-center justify-center font-mono font-bold text-xs">
                      3
                    </span>
                    <div>
                      <span className="block text-xs font-extrabold text-gray-900 dark:text-white group-hover:text-purple-600">
                        [ Join: Microsoft AI Hackathon ]
                      </span>
                      <span className="text-[11px] text-gray-500">12 days left • ₹10L Prize Pool</span>
                    </div>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-gray-400 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-gray-100 dark:border-gray-800 text-[11px] text-gray-400 flex items-center justify-between">
              <span>Calibrated via Personalization Engine</span>
              <span className="font-mono text-emerald-600 dark:text-emerald-400 font-bold">100% Deterministic</span>
            </div>
          </div>

          {/* ==============================================================
              04 — WHAT HAVE I ACHIEVED? (Lg col 4)
          ============================================================== */}
          <div className="lg:col-span-4 bg-white dark:bg-[#121620] rounded-2xl border border-gray-200 dark:border-gray-800 p-6 shadow-sm">
            <span className="text-[11px] font-mono font-bold text-gray-400 uppercase tracking-wider block pb-3 border-b border-gray-100 dark:border-gray-800">
              04 — WHAT HAVE I ACHIEVED?
            </span>

            <div className="grid grid-cols-2 gap-3 mt-4">
              <div className="p-3.5 rounded-xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200/60 dark:border-gray-700">
                <span className="text-2xl font-black text-gray-900 dark:text-white">12</span>
                <span className="block text-xs font-bold text-gray-500">Verified Skills</span>
              </div>
              <div className="p-3.5 rounded-xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200/60 dark:border-gray-700">
                <span className="text-2xl font-black text-gray-900 dark:text-white">08</span>
                <span className="block text-xs font-bold text-gray-500">Shipped Projects</span>
              </div>
              <div className="p-3.5 rounded-xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200/60 dark:border-gray-700">
                <span className="text-2xl font-black text-amber-500">03</span>
                <span className="block text-xs font-bold text-gray-500">Credentials</span>
              </div>
              <div className="p-3.5 rounded-xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200/60 dark:border-gray-700">
                <span className="text-2xl font-black text-purple-500">05</span>
                <span className="block text-xs font-bold text-gray-500">Challenges Won</span>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between text-xs">
              <span className="text-gray-500">Profile Readiness</span>
              <span className="font-bold text-emerald-600 dark:text-emerald-400">92% Top 5% Tier</span>
            </div>
          </div>

          {/* ==============================================================
              03 — WHAT OPPORTUNITIES ARE AVAILABLE? (Lg col 4)
          ============================================================== */}
          <div className="lg:col-span-4 bg-white dark:bg-[#121620] rounded-2xl border border-gray-200 dark:border-gray-800 p-6 shadow-sm">
            <span className="text-[11px] font-mono font-bold text-gray-400 uppercase tracking-wider block pb-3 border-b border-gray-100 dark:border-gray-800">
              03 — WHAT OPPORTUNITIES ARE AVAILABLE?
            </span>

            <div className="mt-4 space-y-2.5">
              <div className="p-3 rounded-xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200/60 dark:border-gray-700 flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-gray-900 dark:text-white block">AI Engineer Internship</span>
                  <span className="text-[11px] text-gray-500">Acme Labs • ₹45k/mo</span>
                </div>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                  89% Match
                </span>
              </div>

              <div className="p-3 rounded-xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200/60 dark:border-gray-700 flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-gray-900 dark:text-white block">Microsoft AI Challenge</span>
                  <span className="text-[11px] text-gray-500">₹10L Prize • 12 days left</span>
                </div>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-300">
                  Featured
                </span>
              </div>

              <div className="p-3 rounded-xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200/60 dark:border-gray-700 flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-gray-900 dark:text-white block">RAG Engineering Contest</span>
                  <span className="text-[11px] text-gray-500">ASCI Arena • Season 04</span>
                </div>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300">
                  This Sunday
                </span>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-gray-100 dark:border-gray-800 text-right">
              <Link href="/opportunities" className="text-xs font-bold text-[#1C49C2] dark:text-[#F05A00] hover:underline">
                View All 42 Matched →
              </Link>
            </div>
          </div>

          {/* ==============================================================
              05 — WHAT SHOULD I IMPROVE? (Lg col 4)
          ============================================================== */}
          <div className="lg:col-span-4 bg-white dark:bg-[#121620] rounded-2xl border border-gray-200 dark:border-gray-800 p-6 shadow-sm">
            <span className="text-[11px] font-mono font-bold text-gray-400 uppercase tracking-wider block pb-3 border-b border-gray-100 dark:border-gray-800">
              05 — WHAT SHOULD I IMPROVE?
            </span>

            <div className="mt-4 space-y-3">
              <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs">
                <div className="flex items-center gap-1.5 font-bold text-amber-700 dark:text-amber-400 mb-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  <span>Vector Database Indexing Latency</span>
                </div>
                <p className="text-[11px] text-gray-600 dark:text-gray-300 leading-relaxed">
                  Your last RAG benchmark showed 140ms p95 latency. Tuning HNSW M &amp; efSearch will boost your score to top 1%.
                </p>
              </div>

              <div className="p-3 rounded-xl bg-blue-500/10 border border-blue-500/20 text-xs">
                <div className="flex items-center gap-1.5 font-bold text-[#1C49C2] dark:text-blue-400 mb-1">
                  <Target className="w-3.5 h-3.5" />
                  <span>MCP Client Bridge Implementation</span>
                </div>
                <p className="text-[11px] text-gray-600 dark:text-gray-300 leading-relaxed">
                  Prerequisite for Tier-1 Autonomous Agent Fellowships. Completing Lesson 09 fills this gap.
                </p>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-gray-100 dark:border-gray-800 text-right">
              <Link href="/practice" className="text-xs font-bold text-[#1C49C2] dark:text-[#F05A00] hover:underline">
                Open Targeted Practice Lab →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
