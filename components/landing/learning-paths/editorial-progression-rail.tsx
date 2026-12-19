"use client"

import React from "react"
import { motion, useReducedMotion } from "framer-motion"
import { Check, ChevronRight, Sparkles } from "lucide-react"
import { LearningPath, PathStage, ProgressionTier } from "./types"
import { cn } from "@/lib/utils"

export interface EditorialProgressionRailProps {
  path: LearningPath
  activeStageId: string
  onSelectStage: (stage: PathStage) => void
}

const TIER_COLORS: Record<ProgressionTier, { bg: string; text: string; border: string }> = {
  START: {
    bg: "bg-[#F7F7F5] dark:bg-[#181818]",
    text: "text-[#666666] dark:text-[#94A3B8]",
    border: "border-[#E7E7E3] dark:border-[#262626]",
  },
  FOUNDATION: {
    bg: "bg-[#0D6EFD]/10",
    text: "text-[#0D6EFD] dark:text-[#38BDF8]",
    border: "border-[#0D6EFD]/25",
  },
  PRACTICE: {
    bg: "bg-[#F7F7F5] dark:bg-[#181818]",
    text: "text-[#151515] dark:text-[#EDEDED]",
    border: "border-[#E7E7E3] dark:border-[#262626]",
  },
  BUILD: {
    bg: "bg-[#F59E0B]/10",
    text: "text-[#D97706] dark:text-[#F59E0B]",
    border: "border-[#F59E0B]/30",
  },
  ADVANCED: {
    bg: "bg-[#0D6EFD]/10",
    text: "text-[#0D6EFD] dark:text-[#38BDF8]",
    border: "border-[#0D6EFD]/25",
  },
  CAREER: {
    bg: "bg-[#0D6EFD]/10",
    text: "text-[#0D6EFD] dark:text-[#38BDF8]",
    border: "border-[#0D6EFD]/30",
  },
}

/**
 * ============================================================================
 * EDITORIAL PROGRESSION RAIL (LEVEL 3 SCROLL STORYTELLING)
 * ============================================================================
 * 
 * - Nodes activate progressively as the user advances through the curriculum
 * - Connecting SVG/gradient path draws dynamically between stages
 * - Tactile micro-interactions on click/hover
 * - Zero green tokens (Obsidian, Pearl, Sapphire & Gold)
 * - Accessible: Respects prefers-reduced-motion
 */
export function EditorialProgressionRail({
  path,
  activeStageId,
  onSelectStage,
}: EditorialProgressionRailProps) {
  const prefersReduced = useReducedMotion()

  const activeIndex = Math.max(
    0,
    path.stages.findIndex((s) => s.id === activeStageId)
  )

  const progressFraction =
    path.stages.length > 1 ? activeIndex / (path.stages.length - 1) : 1

  return (
    <div className="relative w-full">
      {/* Universal Progression Tier Label Bar */}
      <div className="flex items-center justify-between px-1 pb-3 text-[11px] font-mono uppercase tracking-[0.06em] text-[#8A8A8A] border-b border-[#E7E7E3] dark:border-[#232D3F]">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B] animate-pulse" />
          <span>Curriculum Progression: START → CAREER</span>
        </div>
        <span className="hidden sm:inline">Click any node to inspect syllabus</span>
      </div>

      {/* Connected Nodes Stepper Grid */}
      <div className="relative mt-4">
        {/* Horizontal connector line for desktop (Static Background) */}
        <div
          className="hidden md:block absolute top-[26px] left-6 right-6 h-[2px] bg-[#E7E7E3] dark:bg-[#232D3F] z-0"
          aria-hidden="true"
        />

        {/* Horizontal Progressive Drawing Path Line */}
        <motion.div
          className="hidden md:block absolute top-[26px] left-6 right-6 h-[2px] bg-gradient-to-r from-[#0D6EFD] via-[#1C49C2] to-[#F59E0B] z-0 origin-left"
          initial={false}
          animate={{ scaleX: prefersReduced ? 1 : progressFraction }}
          transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
          aria-hidden="true"
        />

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-flow-col md:auto-cols-fr gap-3 relative z-10">
          {path.stages.map((stage, idx) => {
            const isActive = stage.id === activeStageId
            const isCompleted = idx < activeIndex
            const tierStyle = TIER_COLORS[stage.tier]

            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => onSelectStage(stage)}
                aria-selected={isActive}
                className={cn(
                  "group relative p-3 sm:p-4 rounded-[14px] text-left transition-all duration-200 cursor-pointer select-none",
                  "focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#0D6EFD]",
                  isActive
                    ? "bg-white dark:bg-[#161D2B] border-2 border-[#151515] dark:border-[#EDEDED] shadow-[0_4px_16px_rgba(0,0,0,0.06)] -translate-y-0.5"
                    : isCompleted
                    ? "bg-white dark:bg-[#111722] border border-[#0D6EFD]/30 dark:border-[#0D6EFD]/40 hover:-translate-y-0.5"
                    : "bg-[#FFFFFF] dark:bg-[#111722] border border-[#E7E7E3] dark:border-[#232D3F] hover:border-[#D8D8D3] dark:hover:border-[#334155] hover:-translate-y-0.5"
                )}
              >
                {/* Node Step Pin */}
                <div className="flex items-center justify-between gap-1 mb-2.5">
                  <span
                    className={cn(
                      "w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-mono font-semibold transition-all",
                      isActive
                        ? "bg-[#151515] text-[#FFFFFF] dark:bg-[#EDEDED] dark:text-[#111111] ring-2 ring-[#0D6EFD]/30 scale-110"
                        : isCompleted
                        ? "bg-[#0D6EFD]/10 text-[#0D6EFD] dark:text-[#38BDF8] border border-[#0D6EFD]/30"
                        : "bg-[#F7F7F5] dark:bg-[#181818] text-[#8A8A8A] group-hover:text-[#151515] border border-[#E7E7E3] dark:border-[#262626]"
                    )}
                  >
                    {isCompleted ? <Check className="w-3 h-3 text-[#0D6EFD] dark:text-[#38BDF8]" /> : `0${idx + 1}`}
                  </span>

                  <span
                    className={cn(
                      "text-[9.5px] font-mono font-bold px-1.5 py-0.5 rounded-[4px] border uppercase tracking-wider",
                      tierStyle.bg,
                      tierStyle.text,
                      tierStyle.border
                    )}
                  >
                    {stage.tier}
                  </span>
                </div>

                {/* Stage Title */}
                <div className="font-sans font-bold text-[15px] sm:text-[16px] text-[#151515] dark:text-[#EDEDED] leading-snug group-hover:text-[#0D6EFD] dark:group-hover:text-[#38BDF8] transition-colors">
                  {stage.title}
                </div>

                {/* Subtitle / summary */}
                <div className="text-[12px] font-sans text-[#666666] dark:text-[#94A3B8] line-clamp-2 mt-1 leading-normal">
                  {stage.practicalMilestone}
                </div>

                {/* Active Indicator Accent Bar */}
                {isActive && (
                  <motion.div
                    layoutId="activeStageIndicator"
                    className="absolute bottom-0 inset-x-3 h-[3px] bg-[#F59E0B] rounded-full"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
