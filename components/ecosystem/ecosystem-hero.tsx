"use client"

import React from "react"
import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Sparkles, Trophy, Briefcase, Code2, ShieldCheck, ChevronRight, Play } from "lucide-react"

export function EcosystemHero() {
  return (
    <section className="relative overflow-hidden bg-white dark:bg-[#0B0E14] pt-12 pb-16 md:pt-20 md:pb-24 border-b border-gray-200 dark:border-gray-800" data-purpose="ecosystem-hero">
      {/* Background Subtle Tech Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Core Value Proposition */}
          <div className="lg:col-span-7 text-left space-y-6">
            {/* Context Eyebrow matching prompt formula */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#1C49C2]/10 dark:bg-[#F05A00]/10 border border-[#1C49C2]/20 dark:border-[#F05A00]/20 text-[11px] font-mono font-bold text-[#1C49C2] dark:text-[#F05A00] tracking-wider uppercase">
              <span className="w-2 h-2 rounded-full bg-[#F05A00] animate-pulse" />
              <span>THE ENGINEERING CAREER ECOSYSTEM</span>
            </div>

            {/* Massive Headline matching Section 2 */}
            <h1 className="text-4xl sm:text-6xl lg:text-[68px] font-black text-gray-950 dark:text-white tracking-tight leading-[1.05]">
              BUILD THE SKILLS <br />
              <span className="text-[#1C49C2] dark:text-[#F05A00]">THAT BUILD</span> YOUR CAREER.
            </h1>

            {/* The 4-Stage Ecosystem Formula matching Section 1 & 2 */}
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs sm:text-sm font-extrabold text-gray-700 dark:text-gray-300">
              <span className="px-2.5 py-1 rounded-md bg-blue-50 dark:bg-blue-950/40 text-[#1C49C2] border border-blue-200 dark:border-blue-800">
                Learn
              </span>
              <span>→</span>
              <span className="px-2.5 py-1 rounded-md bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800">
                Build
              </span>
              <span>→</span>
              <span className="px-2.5 py-1 rounded-md bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
                Compete
              </span>
              <span>→</span>
              <span className="px-2.5 py-1 rounded-md bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                Get Hired
              </span>
            </div>

            <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 max-w-xl leading-relaxed">
              Not a static video catalog. ASCI is a unified career ecosystem where hands-on coding, production capstones, and global hackathons directly convert into verified job offers and internships.
            </p>

            {/* Dual CTAs matching Section 2 */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/courses"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold bg-[#1C49C2] hover:bg-[#143796] dark:bg-[#F05A00] dark:hover:bg-[#D44F00] text-white shadow-md hover:shadow-lg transition-all"
              >
                <span>[ Explore Courses ]</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/jobs"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold bg-white dark:bg-[#161C26] hover:bg-gray-50 dark:hover:bg-[#1C2330] text-gray-900 dark:text-white border-2 border-gray-200 dark:border-gray-700 shadow-sm transition-all"
              >
                <span>[ Explore Jobs ]</span>
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </Link>
            </div>

            {/* Live Metrics Proof */}
            <div className="pt-4 flex flex-wrap items-center gap-6 text-xs text-gray-500 dark:text-gray-400 border-t border-gray-100 dark:border-gray-800">
              <div>
                <span className="font-extrabold text-gray-900 dark:text-white text-sm">474+</span>
                <span className="block text-[11px]">Curated DSA Problems</span>
              </div>
              <div className="w-px h-7 bg-gray-200 dark:bg-gray-800" />
              <div>
                <span className="font-extrabold text-gray-900 dark:text-white text-sm">₹10L+</span>
                <span className="block text-[11px]">Active Hackathon Pools</span>
              </div>
              <div className="w-px h-7 bg-gray-200 dark:bg-gray-800" />
              <div>
                <span className="font-extrabold text-emerald-600 dark:text-emerald-400 text-sm">₹18-28 LPA</span>
                <span className="block text-[11px]">Verified Placement Range</span>
              </div>
            </div>
          </div>

          {/* Right Column: 3D Axel Companion Presence with Live Engineering HUD */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            {/* Background Halo */}
            <div className="absolute w-72 h-72 sm:w-80 sm:h-80 bg-gradient-to-tr from-[#1C49C2]/20 to-[#F05A00]/25 rounded-full blur-3xl pointer-events-none" />

            <div className="relative w-full max-w-md rounded-3xl bg-gray-50 dark:bg-[#121620] border-2 border-gray-200 dark:border-gray-800 p-6 shadow-xl overflow-hidden">
              {/* Axel Badge Header */}
              <div className="flex items-center justify-between pb-4 border-b border-gray-200 dark:border-gray-800">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-xs font-mono font-bold text-gray-900 dark:text-white uppercase tracking-wider">
                    AXEL_ENGINE // SENTRY 01
                  </span>
                </div>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-[#F05A00]/15 text-[#F05A00]">
                  v2.6 LIVE
                </span>
              </div>

              {/* 3D Axel Character Image */}
              <div className="relative w-full h-56 sm:h-64 my-3 flex items-center justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/axel-hero-companion.png"
                  alt="Axel 3D AI Engineering Mentor"
                  className="max-h-full w-auto object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Speech Bubble / Telemetry Pill */}
              <div className="p-3.5 rounded-2xl bg-white dark:bg-[#1A202C] border border-gray-200 dark:border-gray-700 shadow-sm space-y-1.5">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-bold text-[#1C49C2] dark:text-[#F05A00]">
                    &quot;Solve 1 challenge today → unlock Acme Labs AI Internship.&quot;
                  </span>
                </div>
                <div className="flex items-center justify-between text-[10px] font-mono text-gray-400">
                  <span>ACTIVE TARGET: AI ENGINEER</span>
                  <span className="text-emerald-500 font-bold">MATCH: 89%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
