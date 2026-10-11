"use client"

import React, { useState } from "react"
import { Search, X, BookOpen, Cpu, Layers, Award, Terminal, Code2, ShieldCheck, Users, Briefcase, Globe } from "lucide-react"
import { LandingContainer } from "./shared"
import { cn } from "@/lib/utils"

export interface QuickDiscoveryProps {
  onSearch?: (query: string) => void
  onTagSelect?: (tag: string) => void
  selectedTag?: string
}

const TRENDING_TAGS = [
  "Internships",
  "Jobs",
  "Competitions",
  "Mock Tests",
  "Mock Interviews",
  "Hackathons",
  "Mentorships",
  "Courses",
  "100 Days to Code"
]

export function QuickDiscoveryBar({
  onSearch,
  onTagSelect,
  selectedTag,
}: QuickDiscoveryProps) {
  const [searchTerm, setSearchTerm] = useState("")

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value
    setSearchTerm(val)
    onSearch?.(val)
  }

  const handleClear = () => {
    setSearchTerm("")
    onSearch?.("")
  }

  const handleTagClick = (tag: string) => {
    const nextTag = selectedTag === tag ? "" : tag
    onTagSelect?.(nextTag)
  }

  return (
    <section className="w-full py-8 sm:py-10 bg-white dark:bg-[#0B0E14] border-b border-slate-200/80 dark:border-white/10">
      <LandingContainer>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
          {/* Left Title & Live Search Input */}
          <div className="flex-1 max-w-xl">
            <label
              htmlFor="discovery-search-input"
              className="block text-xs font-semibold uppercase tracking-wider text-[#1C4980] dark:text-blue-400 mb-2"
            >
              Explore Opportunities & Learning
            </label>
            <div className="relative flex items-center">
              <Search className="absolute left-3.5 w-4 h-4 text-slate-400 pointer-events-none" />
              <input
                id="discovery-search-input"
                type="text"
                value={searchTerm}
                onChange={handleInputChange}
                placeholder="Search tracks, competitions, hackathons, mock tests, jobs..."
                className="w-full h-11 pl-10 pr-24 text-sm text-slate-900 dark:text-white bg-slate-50 dark:bg-[#161F36] border border-slate-200 dark:border-white/10 rounded-xl placeholder:text-slate-400 focus:bg-white dark:focus:bg-[#161F36] focus:outline-none focus:ring-2 focus:ring-[#1C4980] focus:border-transparent transition-all font-sans"
              />
              <div className="absolute right-1.5 flex items-center gap-1">
                {searchTerm && (
                  <button
                    type="button"
                    onClick={handleClear}
                    className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-white rounded-full cursor-pointer"
                    aria-label="Clear search"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => onSearch?.(searchTerm)}
                  className="px-3.5 py-1.5 rounded-lg bg-[#1C4980] hover:bg-[#153a66] text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer"
                >
                  Search
                </button>
              </div>
            </div>
          </div>

          {/* Right Trending Filter Pills */}
          <div className="flex flex-col md:items-end">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
              Trending Topics
            </span>
            <div className="flex flex-wrap items-center gap-1.5">
              {TRENDING_TAGS.map((tag) => {
                const isSelected = selectedTag === tag
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => handleTagClick(tag)}
                    className={cn(
                      "text-xs px-3 py-1.5 rounded-full border transition-all duration-150 select-none cursor-pointer font-sans",
                      isSelected
                        ? "bg-[#1C4980] text-white border-[#1C4980] font-semibold shadow-xs"
                        : "bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-white/10 hover:border-blue-300 hover:text-[#1C4980] hover:bg-blue-50/50 dark:hover:bg-white/10"
                    )}
                  >
                    {tag}
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </LandingContainer>
    </section>
  )
}

/**
 * 04 — TRUST / PLATFORM VALUE STATS
 * Crisp, honest telemetry metrics with Obsidian, Pearl & Sapphire design system
 */
export function PlatformTrustStats() {
  const stats = [
    {
      label: "Active Learners",
      value: "1.2M+",
      subtext: "Engineers worldwide",
      icon: Users,
    },
    {
      label: "Code Executions",
      value: "2.3M+",
      subtext: "Evaluated in sandbox",
      icon: Code2,
    },
    {
      label: "Opportunities",
      value: "14K+",
      subtext: "Hackathons & jobs",
      icon: Briefcase,
    },
    {
      label: "Hiring Partners",
      value: "4.2K+",
      subtext: "Top tech companies",
      icon: Layers,
    },
    {
      label: "Global Reach",
      value: "78+",
      subtext: "Countries represented",
      icon: Globe,
    },
  ]

  return (
    <section className="relative w-full py-10 sm:py-14 bg-white dark:bg-[#0B0E14] border-b border-slate-200/80 dark:border-white/10 overflow-hidden">
      {/* Subtle atmospheric ambient glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(0,115,230,0.05),transparent)] pointer-events-none" />

      <LandingContainer>
        {/* Telemetry Status Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 sm:mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-blue-50/80 dark:bg-white/5 border border-blue-200/70 dark:border-white/10 text-[#1C49C2] dark:text-blue-400 w-fit shadow-2xs backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#1C49C2] dark:bg-blue-400"></span>
            </span>
            <span className="font-mono text-[11px] uppercase tracking-wider font-bold">
              Live Platform Telemetry
            </span>
          </div>
          <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
            Real-time aggregate activity across 200+ curricula
          </div>
        </div>

        {/* 5-Card Bento Telemetry Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 sm:gap-4 lg:gap-5">
          {stats.map((stat, idx) => {
            const Icon = stat.icon
            return (
              <div
                key={stat.label}
                className={cn(
                  "group relative p-5 rounded-2xl bg-[#F8FAFC] dark:bg-[#111726]/80 border border-slate-200/80 dark:border-white/10",
                  "hover:border-[#1C49C2]/40 dark:hover:border-blue-400/40 hover:shadow-md hover:-translate-y-1 transition-all duration-300",
                  "flex flex-col justify-between overflow-hidden shadow-2xs",
                  idx === 4 && "sm:col-span-2 lg:col-span-1"
                )}
              >
                {/* Top specular border highlight on hover */}
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                {/* Top Row: Icon + Sequence Pill */}
                <div className="flex items-center justify-between mb-4">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-white dark:bg-white/10 border border-slate-200/80 dark:border-white/10 text-[#1C49C2] dark:text-blue-400 shadow-2xs group-hover:scale-105 transition-transform">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-[11px] font-mono text-slate-400 dark:text-slate-500">
                    0{idx + 1}
                  </span>
                </div>

                {/* Stat Value */}
                <div className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-none">
                  {stat.value}
                </div>

                {/* Label & Description */}
                <div className="mt-2.5">
                  <div className="text-sm font-bold text-slate-800 dark:text-slate-100 tracking-tight">
                    {stat.label}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">
                    {stat.subtext}
                  </div>
                </div>

                {/* Bottom subtle blue accent line on hover */}
                <div className="absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-transparent via-[#1C49C2] dark:via-blue-400 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            )
          })}
        </div>
      </LandingContainer>
    </section>
  )
}
