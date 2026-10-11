"use client"

import React from "react"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

export function ClayTracksSection() {
  return (
    <section className="mt-6 p-6 sm:p-8 rounded-[32px] border border-gray-200/80 bg-white" data-purpose="our-tracks-section">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-7">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
          Our Class
        </h2>
        <p className="text-[11px] sm:text-xs text-gray-500 max-w-[240px] text-left sm:text-right leading-relaxed">
          This is some of the material that will be taught in the ASCI Academy engineering tracks
        </p>
      </div>

      {/* Tracks 3 Column Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Card 1: UI/UX & Full-Stack (Outlined White Card) */}
        <Link
          href="/paths/full-stack-developer"
          className="border border-gray-300 rounded-[24px] p-5 flex flex-col justify-between h-[360px] bg-white hover:border-gray-400 hover:shadow-md transition-all group"
          data-purpose="track-card-uiux"
        >
          <div>
            <div className="flex items-start justify-between">
              <h3 className="font-extrabold text-base sm:text-lg text-gray-900 leading-tight">
                UI &amp; Full-Stack<br />Engineering
              </h3>
              {/* Arrow Circle Button */}
              <span className="w-7 h-7 rounded-full bg-[#8E7DA7] text-white flex items-center justify-center group-hover:bg-[#715E8D] transition-colors shrink-0">
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </div>
            <p className="text-xs text-gray-500 mt-2.5 font-medium leading-relaxed">
              Learn to build responsive web applications with React 19 &amp; Next.js
            </p>
          </div>

          {/* Bottom Visual Mockup */}
          <div className="w-full h-36 bg-gradient-to-b from-[#FFF5F8] to-[#F1F4FF] rounded-xl p-2.5 flex flex-col justify-between overflow-hidden border border-gray-100 relative">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-rose-400" />
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
            </div>
            {/* Cute UI Mockup Elements */}
            <div className="flex items-center justify-center my-auto">
              <div className="bg-white rounded-lg shadow-sm border border-gray-200/80 p-2.5 w-full flex items-center gap-2">
                <div className="w-8 h-8 rounded bg-[#715E8D]/20 flex items-center justify-center text-[#715E8D] font-black text-xs">
                  UI
                </div>
                <div className="flex-1 space-y-1">
                  <div className="h-2 bg-gray-200 rounded w-4/5" />
                  <div className="h-1.5 bg-gray-100 rounded w-1/2" />
                </div>
                <span className="w-3 h-3 rounded-full bg-[#FFAE34]" />
              </div>
            </div>
            {/* Bottom floating toolbar */}
            <div className="flex justify-center gap-1">
              <span className="px-2 py-0.5 bg-white text-[9px] font-semibold text-gray-600 rounded-md border border-gray-200">
                React 19
              </span>
              <span className="px-2 py-0.5 bg-white text-[9px] font-semibold text-gray-600 rounded-md border border-gray-200">
                Next.js
              </span>
            </div>
          </div>
        </Link>

        {/* Card 2: AI & Systems (Purple Highlight Card Matching Reference Center) */}
        <Link
          href="/paths/ai-engineer"
          className="bg-[#715E8D] text-white rounded-[24px] p-5 flex flex-col justify-between h-[360px] shadow-lg transform md:-translate-y-1 hover:shadow-xl transition-all group"
          data-purpose="track-card-ai"
        >
          <div>
            <div className="flex items-start justify-between">
              <h3 className="font-extrabold text-base sm:text-lg text-white leading-tight">
                AI Engineering<br />&amp; Agents
              </h3>
              {/* Yellow/Amber Arrow Circle Button */}
              <span className="w-7 h-7 rounded-full bg-[#FFAE34] text-gray-900 flex items-center justify-center shadow-sm shrink-0">
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </div>
            <p className="text-xs text-white/80 mt-2.5 font-normal leading-relaxed">
              Build autonomous AI agent workflows, vector RAG, and LLM pipelines
            </p>
          </div>

          {/* Bottom Visual Mockup (Dark Motion/Compiler Editor) */}
          <div className="w-full h-36 bg-[#251E33] rounded-xl p-2.5 flex flex-col justify-between overflow-hidden border border-white/10 relative">
            <div className="flex items-center justify-between border-b border-white/10 pb-1.5">
              <span className="text-[9px] text-[#FFAE34] font-mono font-bold tracking-wider">
                AGENT LOOP // 60 FPS
              </span>
              <div className="flex gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
                <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
              </div>
            </div>
            {/* Canvas Grid with 3D Keyframe Icon */}
            <div className="relative flex items-center justify-center my-auto">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-tr from-[#FFAE34] to-pink-500 flex items-center justify-center shadow-md">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                </svg>
              </div>
            </div>
            {/* Timeline track graphic */}
            <div className="space-y-1">
              <div className="h-1.5 bg-white/10 rounded-full w-full overflow-hidden">
                <div className="h-full bg-[#FFAE34] w-3/5 rounded-full" />
              </div>
              <div className="flex justify-between text-[8px] text-white/40 font-mono">
                <span>00:00:02</span>
                <span className="text-[#FFAE34]">KEYFRAME #04</span>
                <span>00:00:10</span>
              </div>
            </div>
          </div>
        </Link>

        {/* Card 3: Systems Architecture & DSA (Outlined White Card) */}
        <Link
          href="/dsa"
          className="border border-gray-300 rounded-[24px] p-5 flex flex-col justify-between h-[360px] bg-white hover:border-gray-400 hover:shadow-md transition-all group"
          data-purpose="track-card-dsa"
        >
          <div>
            <div className="flex items-start justify-between">
              <h3 className="font-extrabold text-base sm:text-lg text-gray-900 leading-tight">
                Data Structures<br />&amp; Algorithms
              </h3>
              {/* Arrow Circle Button */}
              <span className="w-7 h-7 rounded-full bg-[#8E7DA7] text-white flex items-center justify-center group-hover:bg-[#715E8D] transition-colors shrink-0">
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </div>
            <p className="text-xs text-gray-500 mt-2.5 font-medium leading-relaxed">
              Step-through algorithm visualizers with 474 curated coding interview challenges
            </p>
          </div>

          {/* Bottom Visual Mockup (Brand / Architecture Board) */}
          <div className="w-full h-36 bg-gradient-to-tr from-gray-50 to-amber-50/50 rounded-xl p-2.5 flex flex-col justify-between overflow-hidden border border-gray-100 relative">
            <div className="flex items-center justify-between text-[9px] font-semibold text-gray-400 border-b border-gray-200/50 pb-1">
              <span>ALGORITHM SPEC</span>
              <span>v1.2</span>
            </div>
            {/* Color Palettes & Typo Swatches */}
            <div className="flex items-center justify-center gap-2 my-auto">
              <div className="w-7 h-7 rounded-full bg-[#715E8D] shadow-sm" />
              <div className="w-7 h-7 rounded-full bg-[#FFAE34] shadow-sm" />
              <div className="w-7 h-7 rounded-full bg-[#FF8AA8] shadow-sm" />
              <div className="w-7 h-7 rounded-full bg-[#77DFF2] shadow-sm" />
            </div>
            <div className="bg-white rounded px-2 py-1 border border-gray-200 flex justify-between items-center text-[9px]">
              <span className="font-bold text-gray-700">A2Z DSA Sheet</span>
              <span className="text-gray-400">100% Interactive</span>
            </div>
          </div>
        </Link>
      </div>

      {/* Small Pagination Dots matching reference below cards */}
      <div className="flex items-center justify-center gap-1.5 mt-6">
        <span className="w-1.5 h-1.5 rounded-full bg-[#715E8D]" />
        <span className="w-1 h-1 rounded-full bg-gray-300" />
        <span className="w-1 h-1 rounded-full bg-gray-300" />
        <span className="w-1 h-1 rounded-full bg-gray-300" />
      </div>
    </section>
  )
}
