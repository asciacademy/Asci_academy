"use client"

import React, { useState } from "react"
import {
  FolderGit2,
  FileText,
  FileCheck,
  Mic,
  Terminal,
  Layers,
  Code2,
  Search,
  Briefcase,
  Send,
  BookOpen,
  ArrowRight,
  Sparkles,
} from "lucide-react"
import { CareerFeature, CareerFeatureCategory } from "./types"
import { CAREER_FEATURES } from "./data"
import { cn } from "@/lib/utils"

const FEATURE_ICONS: Record<string, React.ReactNode> = {
  FolderGit2: <FolderGit2 className="w-4 h-4" />,
  FileText: <FileText className="w-4 h-4" />,
  FileCheck: <FileCheck className="w-4 h-4" />,
  Mic: <Mic className="w-4 h-4" />,
  Terminal: <Terminal className="w-4 h-4" />,
  Layers: <Layers className="w-4 h-4" />,
  Code2: <Code2 className="w-4 h-4" />,
  Search: <Search className="w-4 h-4" />,
  Briefcase: <Briefcase className="w-4 h-4" />,
  Send: <Send className="w-4 h-4" />,
  BookOpen: <BookOpen className="w-4 h-4" />,
}

const CATEGORY_TABS: { id: "all" | CareerFeatureCategory; label: string }[] = [
  { id: "all", label: "All 11 Career Features" },
  { id: "interview_prep", label: "DSA & System Design" },
  { id: "resume_ats", label: "Resume & ATS Linting" },
  { id: "evidence", label: "Portfolio & Resources" },
  { id: "market_discovery", label: "Jobs & Internships" },
]

/**
 * ============================================================================
 * CAREER FEATURES GRID (PHASE 6)
 * ============================================================================
 * 
 * Displays the 11 concrete career readiness features requested.
 */
export function CareerFeaturesGrid() {
  const [activeCategory, setActiveCategory] = useState<"all" | CareerFeatureCategory>("all")

  const filteredFeatures =
    activeCategory === "all"
      ? CAREER_FEATURES
      : CAREER_FEATURES.filter((f) => f.category === activeCategory)

  return (
    <div className="space-y-6">
      {/* Header & Category Filters */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-sans font-bold text-[20px] sm:text-[24px] text-[#151515] dark:text-[#EDEDED] tracking-[-0.01em]">
            Comprehensive Career Tooling &amp; Infrastructure
          </h3>
          <p className="text-[13.5px] text-[#666666] dark:text-[#94A3B8] font-sans mt-0.5">
            Every practical resource needed to bridge the gap between technical skill and employment.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div
          className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar select-none"
          role="tablist"
        >
          {CATEGORY_TABS.map((tab) => {
            const isSelected = activeCategory === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(tab.id)}
                className={cn(
                  "px-3 py-1.5 rounded-[8px] text-[12.5px] font-sans font-medium whitespace-nowrap transition-all duration-150 cursor-pointer shrink-0",
                  "focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#151515] dark:focus-visible:ring-[#EDEDED]",
                  isSelected
                    ? "bg-[#151515] text-[#FFFFFF] dark:bg-[#EDEDED] dark:text-[#111111] shadow-[0_1px_3px_rgba(0,0,0,0.06)]"
                    : "bg-white dark:bg-[#181818] text-[#666666] dark:text-[#94A3B8] hover:text-[#151515] dark:hover:text-[#EDEDED] border border-[#E7E7E3] dark:border-[#262626]"
                )}
              >
                {tab.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* The 11 Features Editorial Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredFeatures.map((feat) => {
          const icon = FEATURE_ICONS[feat.iconName]

          return (
            <div
              key={feat.id}
              className="p-5 rounded-[14px] bg-white dark:bg-[#111722] border border-[#E7E7E3] dark:border-[#232D3F] space-y-3 flex flex-col justify-between transition-all duration-200 hover:border-[#D8D8D3] dark:hover:border-[#334155] hover:-translate-y-0.5 shadow-[0_2px_12px_rgba(0,0,0,0.02)]"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="w-8 h-8 rounded-[8px] bg-[#F7F7F5] dark:bg-[#181818] text-[#151515] dark:text-[#EDEDED] border border-[#E7E7E3] dark:border-[#262626] flex items-center justify-center">
                    {icon}
                  </span>
                  <span className="text-[10.5px] font-mono text-[#8A8A8A] uppercase tracking-wider">
                    {feat.category.replace("_", " ")}
                  </span>
                </div>

                <h4 className="font-sans font-bold text-[16px] text-[#151515] dark:text-[#EDEDED] leading-snug">
                  {feat.title}
                </h4>

                <p className="text-[13px] leading-relaxed text-[#666666] dark:text-[#94A3B8] font-sans">
                  {feat.description}
                </p>
              </div>

              {/* Tangible Output Strip */}
              <div className="pt-3 border-t border-[#E7E7E3] dark:border-[#232D3F] text-[11.5px] font-mono text-[#151515] dark:text-[#EDEDED]">
                <span className="text-[#8A8A8A] block text-[10px] uppercase tracking-wider mb-0.5">
                  Output:
                </span>
                {feat.concreteDeliverable}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
