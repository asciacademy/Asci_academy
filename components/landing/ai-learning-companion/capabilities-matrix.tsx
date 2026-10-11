"use client"

import React, { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  BookOpen,
  Code2,
  Bug,
  Boxes,
  Calendar,
  Mic,
  FileText,
  Compass,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Terminal,
} from "lucide-react"
import { AICapability } from "./types"
import { AI_CAPABILITIES } from "./data"
import { Badge } from "@/components/foundation/badge"
import { Button } from "@/components/foundation/button"
import { cn } from "@/lib/utils"

export interface CapabilitiesMatrixProps {
  initialCapabilityId?: string
}

const CAPABILITY_ICONS: Record<string, React.ReactNode> = {
  "ai-tutor": <BookOpen className="w-4 h-4" />,
  "ai-reviewer": <Code2 className="w-4 h-4" />,
  "ai-debugger": <Bug className="w-4 h-4" />,
  "ai-mentor": <Boxes className="w-4 h-4" />,
  "ai-planner": <Calendar className="w-4 h-4" />,
  "ai-interview": <Mic className="w-4 h-4" />,
  "ai-resume": <FileText className="w-4 h-4" />,
  "ai-career": <Compass className="w-4 h-4" />,
}

/**
 * ============================================================================
 * CAPABILITIES MATRIX (PHASE 5 — 8 PRACTICAL USE CASES)
 * ============================================================================
 * 
 * 1. AI Tutor (Explain difficult concepts)
 * 2. AI Code Reviewer (Review code and explain improvements)
 * 3. AI Debugger (Understand errors and debugging strategies)
 * 4. AI Project Mentor (Break complex projects into steps)
 * 5. AI Study Planner (Create personalized learning plans)
 * 6. AI Interview Coach (Practice technical interviews)
 * 7. AI Resume Assistant (Improve relevance and clarity)
 * 8. AI Career Guide (Connect skills and projects with target roles)
 */
export function CapabilitiesMatrix({ initialCapabilityId = "ai-tutor" }: CapabilitiesMatrixProps) {
  const [selectedId, setSelectedId] = useState<string>(initialCapabilityId)
  const currentCapability =
    AI_CAPABILITIES.find((c) => c.id === selectedId) || AI_CAPABILITIES[0]

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="font-sans font-bold text-[20px] sm:text-[24px] text-[#151515] dark:text-[#EDEDED] tracking-[-0.01em]">
            8 Specialized Learning Copilots
          </h3>
          <p className="text-[13.5px] text-[#666666] dark:text-[#94A3B8] font-sans mt-0.5">
            Select a capability to inspect how AI enhances learning without replacing critical thinking.
          </p>
        </div>

        <span className="text-xs font-mono text-[#8A8A8A] px-3 py-1 rounded-[6px] bg-white dark:bg-[#181818] border border-[#E7E7E3] dark:border-[#262626] self-start sm:self-auto">
          Embedded Across All Tracks
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Left Column (5 cols): 8 Clickable Capability Tiles */}
        <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
          {AI_CAPABILITIES.map((cap) => {
            const isSelected = cap.id === currentCapability.id
            const icon = CAPABILITY_ICONS[cap.id]

            return (
              <button
                key={cap.id}
                type="button"
                onClick={() => setSelectedId(cap.id)}
                aria-selected={isSelected}
                className={cn(
                  "p-3.5 sm:p-4 rounded-[12px] text-left transition-all duration-150 cursor-pointer select-none",
                  "focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#151515] dark:focus-visible:ring-[#EDEDED]",
                  isSelected
                    ? "bg-white dark:bg-[#161D2B] border-2 border-[#151515] dark:border-[#EDEDED] shadow-[0_2px_12px_rgba(0,0,0,0.05)] -translate-y-0.5"
                    : "bg-[#F7F7F5] dark:bg-[#111722] border border-[#E7E7E3] dark:border-[#232D3F] hover:border-[#D8D8D3] dark:hover:border-[#334155] hover:bg-white dark:hover:bg-[#141B28]"
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={cn(
                        "w-8 h-8 rounded-[8px] flex items-center justify-center transition-colors",
                        isSelected
                          ? "bg-[#151515] text-[#FDFDFC] dark:bg-[#EDEDED] dark:text-[#111111]"
                          : "bg-white dark:bg-[#181818] text-[#666666] dark:text-[#94A3B8] border border-[#E7E7E3] dark:border-[#262626]"
                      )}
                    >
                      {icon}
                    </span>
                    <div>
                      <div className="font-sans font-bold text-[14.5px] text-[#151515] dark:text-[#EDEDED]">
                        {cap.title}
                      </div>
                      <div className="text-[11.5px] font-mono text-[#8A8A8A]">
                        {cap.role}
                      </div>
                    </div>
                  </div>

                  <span className="text-[10px] font-mono font-medium px-2 py-0.5 rounded-[4px] bg-[#0073E6]/10 text-[#0073E6] dark:text-[#38BDF8] border border-[#0073E6]/20 shrink-0">
                    {cap.impactLabel}
                  </span>
                </div>
              </button>
            )
          })}
        </div>

        {/* Right Column (7 cols): Deep Capability Inspector */}
        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentCapability.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="rounded-[16px] bg-white dark:bg-[#111722] border border-[#E7E7E3] dark:border-[#232D3F] p-6 sm:p-7 shadow-[0_4px_24px_rgba(0,0,0,0.03)] space-y-6"
            >
              {/* Header */}
              <div className="space-y-2 pb-4 border-b border-[#E7E7E3] dark:border-[#232D3F]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded-[5px] bg-[#F59E0B]/10 text-[#D97706] dark:text-[#F59E0B] border border-[#F59E0B]/25">
                      PRACTICAL USE CASE
                    </span>
                    <span className="text-[11px] font-mono text-[#8A8A8A]">
                      Integration: {currentCapability.toolIntegration}
                    </span>
                  </div>

                  <span className="text-xs font-mono font-semibold text-[#0073E6] flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Non-Generative Co-Pilot</span>
                  </span>
                </div>

                <h4 className="font-sans font-bold text-[22px] sm:text-[24px] text-[#151515] dark:text-[#EDEDED] leading-tight">
                  {currentCapability.title}: {currentCapability.role}
                </h4>

                <p className="text-[14px] sm:text-[15px] leading-relaxed text-[#666666] dark:text-[#94A3B8] font-sans">
                  {currentCapability.shortDescription}
                </p>
              </div>

              {/* Student Query Box */}
              <div className="p-4 rounded-[12px] bg-[#F7F7F5] dark:bg-[#161D2B] border border-[#E7E7E3] dark:border-[#232D3F] space-y-1.5">
                <div className="text-[11px] font-mono uppercase tracking-[0.06em] text-[#8A8A8A] font-semibold flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0073E6]" />
                  <span>Student Technical Query:</span>
                </div>
                <div className="text-[13.5px] font-mono text-[#151515] dark:text-[#EDEDED] leading-snug">
                  &ldquo;{currentCapability.promptExample}&rdquo;
                </div>
              </div>

              {/* Socratic AI Response Artifact Console */}
              <div className="rounded-[12px] bg-[#111111] border border-[#262626] overflow-hidden shadow-inner">
                <div className="flex items-center justify-between px-3.5 py-2 bg-[#181818] border-b border-[#262626] text-xs font-mono text-[#8A8A8A]">
                  <div className="flex items-center gap-1.5">
                    <Terminal className="w-3.5 h-3.5 text-[#F59E0B]" />
                    <span>Socratic Response</span>
                  </div>
                  <span className="text-[10.5px] text-[#0073E6] font-mono">First-Principles Guidance</span>
                </div>

                <div className="p-4 font-mono text-[12px] leading-relaxed text-[#EDEDED] space-y-3 overflow-x-auto">
                  <p className="text-[#EDEDED] leading-normal font-sans text-[13px]">
                    {currentCapability.responseSnippet.lead}
                  </p>

                  <pre className="p-3 rounded-[8px] bg-[#161616] border border-[#262626] text-[#EDEDED] text-[11.5px] whitespace-pre-wrap">
                    <code>{currentCapability.responseSnippet.codeOrDetails}</code>
                  </pre>
                </div>
              </div>

              {/* Pedagogical Takeaway */}
              <div className="p-4 rounded-[12px] bg-[#FFFBEB]/40 dark:bg-[#161D2B] border border-[#F59E0B]/30 space-y-1">
                <div className="text-[11px] font-mono uppercase tracking-[0.06em] text-[#D97706] dark:text-[#F59E0B] font-bold">
                  Why This Builds Lasting Competence:
                </div>
                <p className="text-[13px] font-sans text-[#151515] dark:text-[#EDEDED] leading-relaxed">
                  {currentCapability.responseSnippet.pedagogicalTakeaway}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
