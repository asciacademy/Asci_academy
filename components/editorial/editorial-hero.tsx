"use client"

import React from "react"
import Link from "next/link"
import { ArrowRight, Sparkles, Terminal, Code2, Trophy, Cpu, Network, Layers, Briefcase } from "lucide-react"
import { Asci3DIcon } from "@/components/icons/asci-3d-icon"
import {
  HandDrawnArrow,
  SquiggleUnderline,
  SparkStar,
  Starburst,
  OrganicBlob,
  SparkleIcon,
  HandDrawnSwoop,
} from "./doodle-library"

export function EditorialHero() {
  return (
    <section
      className="relative overflow-hidden bg-[#F5F9FF] dark:bg-[#111827] pt-8 pb-14 md:pt-14 md:pb-20 border-b border-[#E2E8F0] dark:border-white/10"
      data-purpose="editorial-hero"
    >
      {/* Organic Background Blobs */}
      <OrganicBlob variant="blue" className="top-8 -left-24 w-96 h-96 blur-3xl opacity-70" />
      <OrganicBlob variant="orange" className="bottom-4 right-0 w-[480px] h-[480px] blur-3xl opacity-60" />
      <OrganicBlob variant="purple" className="top-12 right-1/4 w-80 h-80 blur-2xl opacity-50" />
      <OrganicBlob variant="yellow" className="bottom-12 left-1/3 w-72 h-72 blur-2xl opacity-40" />

      {/* Floating Sparkles inspired by creative reference */}
      <SparkStar className="w-5 h-5 text-[#FACC15] absolute top-20 left-10 hidden sm:block animate-pulse" />
      <SparkStar className="w-6 h-6 text-[#F97316] absolute top-36 right-16 hidden sm:block animate-spin [animation-duration:9s]" />
      <SparkStar className="w-4 h-4 text-[#7C3AED] absolute bottom-28 left-16 hidden sm:block" />
      <SparkStar className="w-5 h-5 text-[#1C49C2] absolute bottom-36 right-1/4 hidden sm:block animate-bounce" />

      {/* Swiss Grid Subtle Background Lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#ffffff06_1px,transparent_1px),linear-gradient(to_bottom,#ffffff06_1px,transparent_1px)] bg-[size:48px_48px] pointer-events-none" />

      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Centerpiece Expressive Editorial Typography */}
        <div className="text-center max-w-5xl mx-auto pt-6 sm:pt-10 pb-6 space-y-6">
          <h1 className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-[84px] font-black text-[#111827] dark:text-white tracking-tight leading-[1.06] uppercase">
            <span>BUILD YOUR</span>{" "}
            <span className="inline-flex items-center align-middle mx-1 sm:mx-2">
              <span className="inline-flex items-center gap-2 px-4 sm:px-6 py-1 sm:py-2.5 bg-[#F97316] text-white rounded-full text-2xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight transform -rotate-1 hover:rotate-0 transition-transform">
                <span>ENGINEERING</span>
                <SparkStar className="w-4 sm:w-6 h-4 sm:h-6 text-[#FACC15] animate-pulse" />
              </span>
            </span>{" "}
            <br className="hidden sm:inline" />
            <span className="relative inline-flex items-center">
              <span>FUTURE</span>
              <span className="text-[#F97316]">.</span>
              <SquiggleUnderline className="absolute -bottom-2 sm:-bottom-3 left-0 w-full h-3 sm:h-5 text-[#F97316]" color="#F97316" />
            </span>
          </h1>

          {/* Connected Ecosystem Formula Equation */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-2 text-xs sm:text-sm font-mono font-bold text-gray-800 dark:text-gray-200">
            <span className="px-3 py-1 rounded-full bg-[#1C49C2]/10 text-[#1C49C2] dark:text-[#0D6EFD] border border-[#1C49C2]/20">
              Learn
            </span>
            <span className="text-gray-400">→</span>
            <span className="px-3 py-1 rounded-full bg-[#7C3AED]/10 text-[#7C3AED] border border-[#7C3AED]/20">
              Build
            </span>
            <span className="text-gray-400">→</span>
            <span className="px-3 py-1 rounded-full bg-[#F97316]/10 text-[#F97316] border border-[#F97316]/20">
              Compete
            </span>
            <span className="text-gray-400">→</span>
            <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 border border-emerald-500/20">
              Get Hired
            </span>
          </div>

          {/* Editorial Paragraph */}
          <p className="text-base sm:text-lg md:text-xl text-gray-700 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed font-normal">
            A friendly learning platform where anyone can master programming, AI, and software development. Learn by writing code, build real projects, and launch your engineering career.
          </p>
        </div>

        {/* Hero Sub-Row: Stats on Left + Dual Pill CTAs on Right */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-4 pb-10 border-t border-[#E2E8F0] dark:border-white/10 max-w-4xl mx-auto">
          {/* Sub-stats Counter */}
          <div className="text-left text-xs font-mono tracking-tight space-y-0.5">
            <p className="text-gray-400 font-sans uppercase font-bold text-[10px]">With more than</p>
            <div className="flex items-center gap-4 text-gray-900 dark:text-white font-black text-xs sm:text-sm">
              <span className="text-[#1C49C2] dark:text-[#0D6EFD]">5K+ ALUMNI</span>
              <span className="text-gray-300 dark:text-gray-700">•</span>
              <span className="text-[#F97316]">474+ PROBLEMS</span>
              <span className="text-gray-300 dark:text-gray-700">•</span>
              <span className="text-emerald-600">100% PROOF-OF-WORK</span>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 relative">
            <Link
              href="/courses"
              className="inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full font-mono font-bold text-xs sm:text-sm bg-[#F97316] hover:bg-[#ea580c] text-white transition-all transform hover:-translate-y-0.5"
            >
              <span>[ EXPLORE COURSES → ]</span>
              <span className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center">
                <ArrowRight className="w-3.5 h-3.5 text-white" />
              </span>
            </Link>

            <Link
              href="/jobs"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-mono font-bold text-xs sm:text-sm bg-white dark:bg-[#161C26] hover:bg-gray-50 dark:hover:bg-[#1A202C] text-gray-900 dark:text-white border-2 border-gray-900/20 dark:border-white/20 transition-all"
            >
              <span>[ EXPLORE JOBS ]</span>
            </Link>

            {/* Hand-drawn arrow doodle */}
            <div className="hidden lg:flex items-center gap-1.5 absolute -bottom-7 right-0 text-[11px] font-mono font-bold text-[#F97316]">
              <HandDrawnArrow direction="right-down" className="w-7 h-5 text-[#F97316]" color="#F97316" />
              <span className="tracking-wider">✦ BUILD SOMETHING REAL ✦</span>
            </div>
          </div>
        </div>

        {/* ==============================================================
            THE 4 CATEGORY SQUIRCLES (Inspired by creative reference)
        ============================================================== */}
        <div className="pt-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs font-black uppercase text-gray-900 dark:text-white tracking-wider">
                EXPLORE BY DOMAIN
              </span>
              <SparkStar className="w-3.5 h-3.5 text-[#FACC15]" />
            </div>
            <span className="font-mono text-[11px] text-gray-500 font-bold">
              4 PRODUCTION TRACKS
            </span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {/* Category 1: AI & AGENTS (Rose / Coral Squircle #FF8AA8) */}
            <Link
              href="/paths/ai-engineer"
              className="group aspect-[4/3] sm:aspect-square bg-[#FF8AA8] dark:bg-[#be185d] rounded-[24px] sm:rounded-[30px] p-5 flex flex-col justify-between border-2 border-[#111827] dark:border-white/20 hover:-translate-y-1 transition-all"
            >
              <div className="flex items-start justify-between">
                <span className="font-mono text-[11px] font-black uppercase text-[#111827] dark:text-white bg-white/70 dark:bg-black/40 px-2.5 py-1 rounded-md">
                  01 // AI
                </span>
                <span className="w-7 h-7 rounded-full bg-white/80 dark:bg-black/30 flex items-center justify-center text-[#111827] dark:text-white group-hover:bg-[#111827] group-hover:text-white transition-colors">
                  <ArrowRight className="w-3.5 h-3.5 transform -rotate-45" />
                </span>
              </div>

              {/* 3D Center Icon Display */}
              <div className="flex items-center justify-center my-auto py-2">
                <div className="w-16 h-16 sm:w-20 sm:h-20 bg-white/30 backdrop-blur-xs rounded-2xl flex items-center justify-center p-2 group-hover:scale-110 transition-transform">
                  <Asci3DIcon name="ai" size={60} alt="AI 3D Icon" />
                </div>
              </div>

              <div className="text-left">
                <h3 className="font-display font-black text-sm sm:text-base text-[#111827] dark:text-white tracking-tight uppercase leading-tight">
                  AI &amp; AGENTS
                </h3>
                <p className="font-mono text-[10px] sm:text-[11px] text-[#111827]/80 dark:text-white/80 font-bold mt-0.5">
                  Python • AI Models • Smart Tools
                </p>
              </div>
            </Link>

            {/* Category 2: SYSTEMS & DSA (Soft Lilac Squircle #A8B2FE) */}
            <Link
              href="/dsa"
              className="group aspect-[4/3] sm:aspect-square bg-[#A8B2FE] dark:bg-[#4338ca] rounded-[24px] sm:rounded-[30px] p-5 flex flex-col justify-between border-2 border-[#111827] dark:border-white/20 hover:-translate-y-1 transition-all"
            >
              <div className="flex items-start justify-between">
                <span className="font-mono text-[11px] font-black uppercase text-[#111827] dark:text-white bg-white/70 dark:bg-black/40 px-2.5 py-1 rounded-md">
                  02 // PRACTICE
                </span>
                <span className="w-7 h-7 rounded-full bg-white/80 dark:bg-black/30 flex items-center justify-center text-[#111827] dark:text-white group-hover:bg-[#111827] group-hover:text-white transition-colors">
                  <ArrowRight className="w-3.5 h-3.5 transform -rotate-45" />
                </span>
              </div>

              {/* 3D Center Icon Display */}
              <div className="flex items-center justify-center my-auto py-2">
                <div className="w-16 h-16 sm:w-20 sm:h-20 bg-white/30 backdrop-blur-xs rounded-2xl flex items-center justify-center p-2 group-hover:scale-110 transition-transform">
                  <Asci3DIcon name="systems" size={60} alt="Systems 3D Icon" />
                </div>
              </div>

              <div className="text-left">
                <h3 className="font-display font-black text-sm sm:text-base text-[#111827] dark:text-white tracking-tight uppercase leading-tight">
                  SYSTEMS &amp; DSA
                </h3>
                <p className="font-mono text-[10px] sm:text-[11px] text-[#111827]/80 dark:text-white/80 font-bold mt-0.5">
                  Arrays • Trees • Problem Solving
                </p>
              </div>
            </Link>

            {/* Category 3: CLOUD & DEVOPS (Teal / Cyan Squircle #77DFF2) */}
            <Link
              href="/courses"
              className="group aspect-[4/3] sm:aspect-square bg-[#77DFF2] dark:bg-[#0369a1] rounded-[24px] sm:rounded-[30px] p-5 flex flex-col justify-between border-2 border-[#111827] dark:border-white/20 hover:-translate-y-1 transition-all"
            >
              <div className="flex items-start justify-between">
                <span className="font-mono text-[11px] font-black uppercase text-[#111827] dark:text-white bg-white/70 dark:bg-black/40 px-2.5 py-1 rounded-md">
                  03 // DEV
                </span>
                <span className="w-7 h-7 rounded-full bg-white/80 dark:bg-black/30 flex items-center justify-center text-[#111827] dark:text-white group-hover:bg-[#111827] group-hover:text-white transition-colors">
                  <ArrowRight className="w-3.5 h-3.5 transform -rotate-45" />
                </span>
              </div>

              {/* 3D Center Icon Display */}
              <div className="flex items-center justify-center my-auto py-2">
                <div className="w-16 h-16 sm:w-20 sm:h-20 bg-white/30 backdrop-blur-xs rounded-2xl flex items-center justify-center p-2 group-hover:scale-110 transition-transform">
                  <Asci3DIcon name="cloud" size={60} alt="Cloud 3D Icon" />
                </div>
              </div>

              <div className="text-left">
                <h3 className="font-display font-black text-sm sm:text-base text-[#111827] dark:text-white tracking-tight uppercase leading-tight">
                  CLOUD &amp; DEVOPS
                </h3>
                <p className="font-mono text-[10px] sm:text-[11px] text-[#111827]/80 dark:text-white/80 font-bold mt-0.5">
                  Full Stack • Databases • Cloud
                </p>
              </div>
            </Link>

            {/* Category 4: HACKATHONS & JOBS (Amber Squircle #FFAA6B) */}
            <Link
              href="/competitions"
              className="group aspect-[4/3] sm:aspect-square bg-[#FFAA6B] dark:bg-[#c2410c] rounded-[24px] sm:rounded-[30px] p-5 flex flex-col justify-between border-2 border-[#111827] dark:border-white/20 hover:-translate-y-1 transition-all"
            >
              <div className="flex items-start justify-between">
                <span className="font-mono text-[11px] font-black uppercase text-[#111827] dark:text-white bg-white/70 dark:bg-black/40 px-2.5 py-1 rounded-md">
                  04 // CONTESTS
                </span>
                <span className="w-7 h-7 rounded-full bg-white/80 dark:bg-black/30 flex items-center justify-center text-[#111827] dark:text-white group-hover:bg-[#111827] group-hover:text-white transition-colors">
                  <ArrowRight className="w-3.5 h-3.5 transform -rotate-45" />
                </span>
              </div>

              {/* 3D Center Icon Display */}
              <div className="flex items-center justify-center my-auto py-2">
                <div className="w-16 h-16 sm:w-20 sm:h-20 bg-white/30 backdrop-blur-xs rounded-2xl flex items-center justify-center p-2 group-hover:scale-110 transition-transform">
                  <Asci3DIcon name="empty-badge" size={60} alt="Trophy 3D Icon" />
                </div>
              </div>

              <div className="text-left">
                <h3 className="font-display font-black text-sm sm:text-base text-[#111827] dark:text-white tracking-tight uppercase leading-tight">
                  HACKATHONS &amp; JOBS
                </h3>
                <p className="font-mono text-[10px] sm:text-[11px] text-[#111827]/80 dark:text-white/80 font-bold mt-0.5">
                  Online Contests • Verified Hiring
                </p>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
