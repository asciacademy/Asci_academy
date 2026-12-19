"use client"

import React from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  CheckCircle2,
  Terminal,
  Layers,
  Wrench,
  Clock,
  Briefcase,
  ArrowRight,
  Flame,
} from "lucide-react"
import { LearningPath, PathStage } from "./types"
import { Badge } from "@/components/foundation/badge"
import { Button } from "@/components/foundation/button"

export interface PathStageInspectorProps {
  path: LearningPath
  stage: PathStage
}

/**
 * Path Stage Inspector
 * 
 * Deep contextual inspector revealing:
 * - Specific pedagogical objectives
 * - Verified skills and tooling
 * - Practical proof-of-work milestone
 * - Path capstone project summary
 */
export function PathStageInspector({ path, stage }: PathStageInspectorProps) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={stage.id}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.22, ease: "easeOut" }}
        className="rounded-[16px] bg-white dark:bg-[#111722] border border-[#E7E7E3] dark:border-[#232D3F] p-6 sm:p-8 shadow-[0_4px_24px_rgba(0,0,0,0.04)]"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Column (7 cols): Stage Deep-Dive */}
          <div className="lg:col-span-7 space-y-5">
            {/* Stage Eyebrow & Index */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-mono font-semibold px-2 py-0.5 rounded-[5px] bg-[#151515] text-[#FFFFFF] dark:bg-[#EDEDED] dark:text-[#111111]">
                STEP 0{stage.stepIndex} OF {path.stages.length}
              </span>
              <Badge variant="accent">{stage.tier} TIER</Badge>
              <Badge variant="neutral">{path.title}</Badge>
            </div>

            {/* Stage Title */}
            <div>
              <h3 className="font-sans font-bold text-[22px] sm:text-[26px] text-[#151515] dark:text-[#EDEDED] tracking-[-0.02em] leading-tight">
                {stage.title}: Technical Mastery
              </h3>
              <p className="mt-2 text-[14.5px] sm:text-[15.5px] leading-[1.65] text-[#666666] dark:text-[#94A3B8] font-sans">
                {stage.description}
              </p>
            </div>

            {/* Practical Proof Milestone (Crucial: ASCI is about practical capability!) */}
            <div className="p-4 rounded-[12px] bg-[#F7F7F5] dark:bg-[#161D2B] border border-[#E7E7E3] dark:border-[#232D3F] space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.06em] text-[#D97706] dark:text-[#F59E0B] font-bold">
                <Flame className="w-3.5 h-3.5" />
                <span>Hands-on Practical Milestone</span>
              </div>
              <p className="text-[13.5px] font-sans text-[#151515] dark:text-[#EDEDED] font-medium leading-relaxed">
                {stage.practicalMilestone}
              </p>
            </div>

            {/* Skills Learned Checklist */}
            <div className="space-y-2.5">
              <div className="text-[11px] font-mono uppercase tracking-[0.06em] text-[#8A8A8A] font-semibold">
                Core Capabilities Acquired:
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {stage.skillsLearned.map((skill, i) => (
                  <div key={i} className="flex items-center gap-2 text-[13px] font-sans text-[#151515] dark:text-[#EDEDED]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#0D6EFD] shrink-0" />
                    <span>{skill}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tooling Tags */}
            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#E7E7E3] dark:border-[#232D3F]">
              <span className="text-[11px] font-mono text-[#8A8A8A] uppercase tracking-[0.06em] mr-1">
                Tools &amp; Libs:
              </span>
              {stage.tools.map((tool) => (
                <span
                  key={tool}
                  className="px-2.5 py-1 rounded-[6px] text-[11.5px] font-mono font-medium bg-[#F7F7F5] dark:bg-[#181818] text-[#151515] dark:text-[#EDEDED] border border-[#E7E7E3] dark:border-[#262626]"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          {/* Right Column (5 cols): Path Outcome & Capstone Summary */}
          <div className="lg:col-span-5 p-5 sm:p-6 rounded-[14px] bg-[#FFFFFF] dark:bg-[#0B0E14] border border-[#E7E7E3] dark:border-[#232D3F] space-y-5">
            <div className="flex items-center justify-between text-xs font-mono text-[#8A8A8A] pb-3 border-b border-[#E7E7E3] dark:border-[#232D3F]">
              <span className="uppercase tracking-[0.06em] font-semibold">Track Blueprint</span>
              <span className="flex items-center gap-1.5 text-[#151515] dark:text-[#EDEDED] font-bold">
                <Clock className="w-3.5 h-3.5 text-[#F59E0B]" />
                {path.estimatedWeeks}
              </span>
            </div>

            {/* Capstone Preview */}
            <div className="space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-mono text-[#0D6EFD] uppercase tracking-[0.06em] font-bold">
                <Layers className="w-3.5 h-3.5" />
                <span>Capstone Project Outcome</span>
              </div>
              <h4 className="font-sans font-bold text-[15px] sm:text-[16px] text-[#151515] dark:text-[#EDEDED] leading-snug">
                {path.capstoneProject.title}
              </h4>
              <p className="text-[12.5px] font-sans text-[#666666] dark:text-[#94A3B8] leading-relaxed">
                {path.capstoneProject.summary}
              </p>
            </div>

            {/* Target Job Roles */}
            <div className="space-y-2 pt-3 border-t border-[#E7E7E3] dark:border-[#232D3F]">
              <div className="flex items-center gap-1.5 text-xs font-mono text-[#8A8A8A] uppercase tracking-[0.06em] font-semibold">
                <Briefcase className="w-3.5 h-3.5" />
                <span>Prepares You For</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {path.targetRoles.map((role) => (
                  <span
                    key={role}
                    className="px-2.5 py-0.5 rounded-[5px] text-[11.5px] font-sans font-medium bg-[#0D6EFD]/10 text-[#0D6EFD] dark:text-[#38BDF8] border border-[#0D6EFD]/20"
                  >
                    {role}
                  </span>
                ))}
              </div>
            </div>

            {/* Track Call to Action */}
            <div className="pt-2">
              <Button
                variant="primary"
                size="md"
                href={`/paths?track=${path.id}`}
                className="w-full justify-center"
                rightIcon={<ArrowRight className="w-4 h-4" />}
              >
                Start This Path
              </Button>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}
