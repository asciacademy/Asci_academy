"use client"

import React, { useState } from "react"
import { motion, AnimatePresence, useReducedMotion } from "framer-motion"
import {
  BookOpen,
  Code2,
  FolderGit2,
  FileCheck,
  Mic,
  Award,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  CheckCircle2,
  Check,
} from "lucide-react"
import { Button } from "@/components/foundation/button"
import { cn } from "@/lib/utils"

export interface CareerNarrativeStage {
  id: string
  stepNumber: number
  name: "Learn" | "Build" | "Portfolio" | "Resume" | "Interview" | "Opportunity"
  headline: string
  explanation: string
  deliverable: string
}

export const CAREER_NARRATIVE_STAGES: CareerNarrativeStage[] = [
  {
    id: "stage-learn",
    stepNumber: 1,
    name: "Learn",
    headline: "First-Principles Conceptual Understanding",
    explanation:
      "Master the mental models behind distributed systems, concurrency, memory layout, and modern frameworks rather than passive video tutorials.",
    deliverable:
      "Grounded conceptual foundation across algorithms, systems, and modern web architectures.",
  },
  {
    id: "stage-build",
    stepNumber: 2,
    name: "Build",
    headline: "Production-Grade Engineering Blueprints",
    explanation:
      "Ditch toy todo apps. Engineer full-stack applications with database migrations, background workers, authentication, and Docker containers.",
    deliverable:
      "Multi-tenant SaaS, distributed rate-limiters, and autonomous RAG search applications.",
  },
  {
    id: "stage-portfolio",
    stepNumber: 3,
    name: "Portfolio",
    headline: "Public Proof-of-Work Repositories & Case Studies",
    explanation:
      "Publish production GitHub repositories with comprehensive READMEs, Mermaid architectural diagrams, automated CI/CD, and live demo URLs.",
    deliverable:
      "Personal developer portfolio domain with audited 100/100 Lighthouse performance and architectural teardowns.",
  },
  {
    id: "stage-resume",
    stepNumber: 4,
    name: "Resume",
    headline: "ATS-Scored Resumes & System Design Defense",
    explanation:
      "Craft a single-page technical resume using the Google XYZ impact formula, optimize for ATS keyword parsers, and rehearse system design trade-offs.",
    deliverable:
      "90+ ATS-verified resume, behavioral STAR story bank, and whiteboard system design frameworks.",
  },
  {
    id: "stage-interview",
    stepNumber: 5,
    name: "Interview",
    headline: "Mock Interviews & Whiteboard System Defenses",
    explanation:
      "Rehearse live coding interviews and system design defenses under pressure with staff mentors and Axel Socratic coaching.",
    deliverable:
      "Demonstrated composure, clear trade-off articulation, and optimal space-time algorithmic execution.",
  },
  {
    id: "stage-opportunity",
    stepNumber: 6,
    name: "Opportunity",
    headline: "Targeted Outbound Outreach & Placement Pipelines",
    explanation:
      "Bypass resume black holes. Target verified engineering hiring managers, leverage alumni networks, and track application pipelines systematically.",
    deliverable:
      "Organized outbound pipeline with verified technical credentials and direct referral touchpoints.",
  },
]

const STAGE_ICONS = [
  <BookOpen key="1" className="w-4 h-4" />,
  <Code2 key="2" className="w-4 h-4" />,
  <FolderGit2 key="3" className="w-4 h-4" />,
  <FileCheck key="4" className="w-4 h-4" />,
  <Mic key="5" className="w-4 h-4" />,
  <Award key="6" className="w-4 h-4 text-[#F59E0B]" />,
]

/**
 * ============================================================================
 * CAREER JOURNEY STEPPER (LEVEL 3 SCROLL STORYTELLING)
 * ============================================================================
 * 
 * Exact 6-Stage Narrative Reveal:
 * Learn → Build → Portfolio → Resume → Interview → Opportunity
 * 
 * - Progressive connecting path animation
 * - Active stage illumination
 * - Zero green tokens (Obsidian, Pearl, Sapphire & Gold)
 * - Accessible: Respects prefers-reduced-motion
 */
export function CareerJourneyStepper({ initialStageIndex = 0 }: { initialStageIndex?: number }) {
  const [activeStageIndex, setActiveStageIndex] = useState<number>(initialStageIndex)
  const prefersReduced = useReducedMotion()

  const currentStage = CAREER_NARRATIVE_STAGES[activeStageIndex] || CAREER_NARRATIVE_STAGES[0]

  const handleNext = () => {
    setActiveStageIndex((prev) => (prev < CAREER_NARRATIVE_STAGES.length - 1 ? prev + 1 : 0))
  }

  const handlePrev = () => {
    setActiveStageIndex((prev) => (prev > 0 ? prev - 1 : CAREER_NARRATIVE_STAGES.length - 1))
  }

  const progressFraction =
    CAREER_NARRATIVE_STAGES.length > 1
      ? activeStageIndex / (CAREER_NARRATIVE_STAGES.length - 1)
      : 1

  return (
    <div className="rounded-[20px] bg-white dark:bg-[#111722] border border-[#E7E7E3] dark:border-[#232D3F] p-6 sm:p-8 lg:p-10 shadow-[0_4px_24px_rgba(0,0,0,0.03)] overflow-hidden">
      {/* 1. Header & Stepper Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#E7E7E3] dark:border-[#232D3F]">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.06em] text-[#0073E6] font-semibold mb-1">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>The Merit-Based Career Sequence</span>
          </div>
          <h3 className="font-sans font-bold text-[20px] sm:text-[22px] text-[#151515] dark:text-[#EDEDED]">
            Learn → Build → Portfolio → Resume → Interview → Opportunity
          </h3>
        </div>

        {/* Stepper Navigation Buttons */}
        <div className="flex items-center gap-2 self-start md:self-auto">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous career stage"
            className="w-9 h-9 rounded-[8px] bg-[#F7F7F5] dark:bg-[#161D2B] border border-[#E7E7E3] dark:border-[#232D3F] flex items-center justify-center text-[#151515] dark:text-[#EDEDED] hover:bg-[#EBEBE8] dark:hover:bg-[#202020] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-xs font-mono text-[#8A8A8A] px-2">
            0{activeStageIndex + 1} / 0{CAREER_NARRATIVE_STAGES.length}
          </span>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next career stage"
            className="w-9 h-9 rounded-[8px] bg-[#F7F7F5] dark:bg-[#161D2B] border border-[#E7E7E3] dark:border-[#232D3F] flex items-center justify-center text-[#151515] dark:text-[#EDEDED] hover:bg-[#EBEBE8] dark:hover:bg-[#202020] transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* 2. Connected Nodes Stepper Bar (Horizontal) */}
      <div className="py-6 overflow-x-auto no-scrollbar">
        <div className="relative flex items-center justify-between min-w-[640px] px-3">
          {/* Timeline Track Line (Static Background) */}
          <div
            className="absolute top-1/2 -translate-y-1/2 left-8 right-8 h-[2px] bg-[#E7E7E3] dark:bg-[#232D3F] z-0"
            aria-hidden="true"
          />

          {/* Animated Connecting Path Line */}
          <motion.div
            className="absolute top-1/2 -translate-y-1/2 left-8 right-8 h-[2px] bg-gradient-to-r from-[#0073E6] via-[#1C49C2] to-[#F59E0B] z-0 origin-left"
            initial={false}
            animate={{ scaleX: prefersReduced ? 1 : progressFraction }}
            transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
            aria-hidden="true"
          />

          {CAREER_NARRATIVE_STAGES.map((stage, idx) => {
            const isCurrent = idx === activeStageIndex
            const isCompleted = idx < activeStageIndex

            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => setActiveStageIndex(idx)}
                className="group relative z-10 flex flex-col items-center gap-2 cursor-pointer select-none focus-visible:outline-hidden"
              >
                {/* Node Pill */}
                <div
                  className={cn(
                    "w-9 h-9 rounded-full flex items-center justify-center text-xs font-mono font-semibold transition-all duration-200",
                    isCurrent
                      ? "bg-[#151515] text-[#FDFDFC] dark:bg-[#EDEDED] dark:text-[#111111] ring-4 ring-[#0073E6]/25 dark:ring-[#0073E6]/40 scale-110 shadow-sm"
                      : isCompleted
                      ? "bg-[#0073E6] text-white border border-[#0073E6]"
                      : "bg-[#F7F7F5] dark:bg-[#161D2B] text-[#8A8A8A] border border-[#E7E7E3] dark:border-[#232D3F] group-hover:border-[#151515] dark:group-hover:border-[#EDEDED]"
                  )}
                >
                  {isCompleted ? <Check className="w-4 h-4 text-white" /> : STAGE_ICONS[idx]}
                </div>

                {/* Stage Title Label */}
                <span
                  className={cn(
                    "text-[12px] font-mono tracking-tight transition-colors whitespace-nowrap",
                    isCurrent
                      ? "font-bold text-[#151515] dark:text-[#EDEDED]"
                      : "text-[#8A8A8A] group-hover:text-[#151515] dark:group-hover:text-[#EDEDED]"
                  )}
                >
                  {stage.name}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* 3. Stage Detail Card (Focused narrative) */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStage.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-4 items-center"
        >
          {/* Left Column (7 cols): Narrative & Deliverable */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded-[5px] bg-[#151515] text-[#FDFDFC] dark:bg-[#EDEDED] dark:text-[#111111]">
                STAGE 0{currentStage.stepNumber} OF 06
              </span>
              <span className="text-[11px] font-mono text-[#0073E6] dark:text-[#38BDF8] px-2 py-0.5 rounded-[5px] bg-[#0073E6]/10 border border-[#0073E6]/20">
                {stageNameUpper(currentStage.name)} PHASE
              </span>
            </div>

            <h4 className="font-sans font-bold text-[22px] sm:text-[25px] text-[#151515] dark:text-[#EDEDED] leading-tight tracking-[-0.01em]">
              {currentStage.headline}
            </h4>

            <p className="text-[14px] sm:text-[15.5px] leading-relaxed text-[#666666] dark:text-[#94A3B8] font-sans">
              {currentStage.explanation}
            </p>

            {/* Tangible Output / Deliverable Box */}
            <div className="p-4 rounded-[12px] bg-[#F7F7F5] dark:bg-[#161D2B] border border-[#E7E7E3] dark:border-[#232D3F] space-y-1.5">
              <div className="text-[11px] font-mono uppercase tracking-[0.06em] text-[#D97706] dark:text-[#F59E0B] font-bold flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Verified Candidate Deliverable:</span>
              </div>
              <p className="text-[13px] font-sans text-[#151515] dark:text-[#EDEDED] font-medium leading-relaxed">
                {currentStage.deliverable}
              </p>
            </div>
          </div>

          {/* Right Column (5 cols): Milestone Progression Guide */}
          <div className="lg:col-span-5 p-5 sm:p-6 rounded-[14px] bg-[#FDFDFC] dark:bg-[#0B0E14] border border-[#E7E7E3] dark:border-[#232D3F] space-y-4">
            <div className="flex items-center justify-between text-xs font-mono text-[#8A8A8A] pb-3 border-b border-[#E7E7E3] dark:border-[#232D3F]">
              <span className="uppercase tracking-[0.06em] font-semibold text-[#151515] dark:text-[#EDEDED]">
                Career Preparedness Track
              </span>
              <span className="text-[#0073E6] dark:text-[#38BDF8] font-semibold flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0073E6] dark:bg-[#38BDF8]" />
                Stage Active
              </span>
            </div>

            <div className="space-y-2 text-[13px] font-sans text-[#666666] dark:text-[#94A3B8] leading-relaxed">
              <p>
                At the <strong className="text-[#151515] dark:text-[#EDEDED]">{currentStage.name}</strong> stage, students transition theoretical concepts into verifiable engineering proof-of-work that hiring teams can audit directly on GitHub.
              </p>
            </div>

            <div className="pt-2">
              <Button
                variant="secondary"
                size="sm"
                onClick={handleNext}
                className="w-full justify-between text-xs border-[#E7E7E3] dark:border-[#232D3F]"
                rightIcon={<ChevronRight className="w-4 h-4" />}
              >
                <span>
                  {activeStageIndex === CAREER_NARRATIVE_STAGES.length - 1
                    ? "Cycle Back to Learn Phase"
                    : `Next Stage: 0${activeStageIndex + 2} (${CAREER_NARRATIVE_STAGES[activeStageIndex + 1]?.name})`}
                </span>
              </Button>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

function stageNameUpper(name: string) {
  return name.toUpperCase()
}
