"use client"

import React, { useState } from "react"
import { motion, AnimatePresence, useReducedMotion } from "framer-motion"
import {
  Lightbulb,
  Search,
  Palette,
  Code2,
  CheckCircle,
  Rocket,
  Award,
  ChevronLeft,
  ChevronRight,
  Terminal,
  Layers,
  ArrowRight,
  Check,
} from "lucide-react"
import { EvolutionStep, EvolutionPhase } from "./types"
import { EVOLUTION_STEPS } from "./data"
import { Button } from "@/components/foundation/button"
import { cn } from "@/lib/utils"

export interface ScrollStoryStepperProps {
  initialPhaseIndex?: number
}

const PHASE_ICONS: Record<EvolutionPhase, React.ReactNode> = {
  Idea: <Lightbulb className="w-4 h-4" />,
  Research: <Search className="w-4 h-4" />,
  Design: <Palette className="w-4 h-4" />,
  Code: <Code2 className="w-4 h-4" />,
  Test: <CheckCircle className="w-4 h-4" />,
  Deploy: <Rocket className="w-4 h-4" />,
  Portfolio: <Award className="w-4 h-4" />,
}

/**
 * ============================================================================
 * SCROLL STORY STEPPER: IDEA → DESIGN → CODE → TEST → DEPLOY
 * ============================================================================
 * 
 * Continuous visual story showing how a production product evolves:
 * Idea → Design → Code → Test → Deploy
 * 
 * - Progressive connecting path animation
 * - Active stage illumination
 * - Zero green tokens (Obsidian, Pearl, Sapphire & Gold)
 * - Accessible: Respects prefers-reduced-motion
 */
export function ScrollStoryStepper({ initialPhaseIndex = 0 }: ScrollStoryStepperProps) {
  const [activeStepIndex, setActiveStepIndex] = useState<number>(initialPhaseIndex)
  const prefersReduced = useReducedMotion()

  const currentStep = EVOLUTION_STEPS[activeStepIndex] || EVOLUTION_STEPS[0]

  const handleNext = () => {
    setActiveStepIndex((prev) => (prev < EVOLUTION_STEPS.length - 1 ? prev + 1 : 0))
  }

  const handlePrev = () => {
    setActiveStepIndex((prev) => (prev > 0 ? prev - 1 : EVOLUTION_STEPS.length - 1))
  }

  const progressFraction =
    EVOLUTION_STEPS.length > 1
      ? activeStepIndex / (EVOLUTION_STEPS.length - 1)
      : 1

  return (
    <div className="rounded-[20px] bg-white dark:bg-[#111722] border border-[#E7E7E3] dark:border-[#232D3F] p-6 sm:p-8 lg:p-10 shadow-[0_8px_30px_rgba(0,0,0,0.04)] overflow-hidden">
      {/* 1. Header & Stepper Control Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#E7E7E3] dark:border-[#232D3F]">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.06em] text-[#0073E6] font-semibold mb-1">
            <Layers className="w-3.5 h-3.5" />
            <span>Continuous Visual Story</span>
          </div>
          <h3 className="font-sans font-bold text-[20px] sm:text-[22px] text-[#151515] dark:text-[#EDEDED]">
            Idea → Design → Code → Test → Deploy
          </h3>
        </div>

        {/* Prev / Next controls */}
        <div className="flex items-center gap-2 self-start md:self-auto">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous step"
            className="w-9 h-9 rounded-[8px] bg-[#F7F7F5] dark:bg-[#161D2B] border border-[#E7E7E3] dark:border-[#232D3F] flex items-center justify-center text-[#151515] dark:text-[#EDEDED] hover:bg-[#EBEBE8] dark:hover:bg-[#202020] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-xs font-mono text-[#8A8A8A] px-2">
            0{activeStepIndex + 1} / 0{EVOLUTION_STEPS.length}
          </span>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next step"
            className="w-9 h-9 rounded-[8px] bg-[#F7F7F5] dark:bg-[#161D2B] border border-[#E7E7E3] dark:border-[#232D3F] flex items-center justify-center text-[#151515] dark:text-[#EDEDED] hover:bg-[#EBEBE8] dark:hover:bg-[#202020] transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* 2. Step Navigation Bar with Continuous Animated Connector Line */}
      <div className="py-6 overflow-x-auto no-scrollbar">
        <div className="relative flex items-center justify-between min-w-[620px] px-2">
          {/* Static Connecting Background Line */}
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

          {EVOLUTION_STEPS.map((step, idx) => {
            const isCurrent = idx === activeStepIndex
            const isCompleted = idx < activeStepIndex

            return (
              <button
                key={step.phase}
                type="button"
                onClick={() => setActiveStepIndex(idx)}
                className="group relative z-10 flex flex-col items-center gap-2 cursor-pointer select-none focus-visible:outline-hidden"
              >
                {/* Node Circle */}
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
                  {isCompleted ? (
                    <Check className="w-4 h-4 text-white" />
                  ) : (
                    <span>0{step.stepNumber}</span>
                  )}
                </div>

                {/* Phase Name Label */}
                <span
                  className={cn(
                    "text-[12px] font-mono tracking-tight transition-colors",
                    isCurrent
                      ? "font-bold text-[#151515] dark:text-[#EDEDED]"
                      : "text-[#8A8A8A] group-hover:text-[#151515] dark:group-hover:text-[#EDEDED]"
                  )}
                >
                  {step.phase}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* 3. Interactive Step Artifact Inspector */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep.phase}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 pt-4 items-stretch"
        >
          {/* Left Column (5 cols): Pedagogical Narrative */}
          <div className="lg:col-span-5 space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded-[5px] bg-[#0073E6]/10 text-[#0073E6] dark:text-[#38BDF8] border border-[#0073E6]/20">
                  {currentStep.artifactType}
                </span>
                <span className="text-[11px] font-mono text-[#8A8A8A]">
                  PHASE 0{currentStep.stepNumber} OF 07
                </span>
              </div>

              <h4 className="font-sans font-bold text-[20px] sm:text-[24px] text-[#151515] dark:text-[#EDEDED] leading-tight tracking-[-0.01em]">
                {currentStep.headline}
              </h4>

              <p className="text-[14px] sm:text-[15px] leading-relaxed text-[#666666] dark:text-[#94A3B8] font-sans">
                {currentStep.subhead}
              </p>

              {/* Execution Details List */}
              <div className="p-4 rounded-[12px] bg-[#F7F7F5] dark:bg-[#161D2B] border border-[#E7E7E3] dark:border-[#232D3F] space-y-2 mt-4">
                <div className="text-xs font-mono uppercase tracking-[0.06em] text-[#8A8A8A] font-semibold">
                  Engineering Deliverables:
                </div>
                <ul className="space-y-1.5 text-[13px] font-sans text-[#151515] dark:text-[#EDEDED]">
                  {currentStep.previewData.details.map((detail, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B] shrink-0 mt-1.5" />
                      <span className="leading-snug">{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Quick advance button */}
            <div className="pt-2">
              <Button
                variant="secondary"
                size="sm"
                onClick={handleNext}
                className="w-full justify-between text-xs border-[#E7E7E3] dark:border-[#232D3F]"
                rightIcon={<ChevronRight className="w-4 h-4" />}
              >
                <span>
                  {activeStepIndex === EVOLUTION_STEPS.length - 1
                    ? "Cycle Back to Idea Phase"
                    : `Next: Step 0${activeStepIndex + 2} (${EVOLUTION_STEPS[activeStepIndex + 1]?.phase})`}
                </span>
              </Button>
            </div>
          </div>

          {/* Right Column (7 cols): Authentic Technical Artifact Console */}
          <div className="lg:col-span-7 rounded-[14px] bg-[#07090E] border border-[#232D3F] overflow-hidden flex flex-col justify-between shadow-inner">
            {/* Terminal Top Window Bar */}
            <div className="flex items-center justify-between px-4 py-2.5 bg-[#0B0E14] border-b border-[#232D3F] text-xs font-mono">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-[#EF4444]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#0073E6]" />
                <span className="text-[#8A8A8A] ml-2 text-[11px]">
                  asci-studio // {currentStep.phase.toLowerCase()}-artifact
                </span>
              </div>

              <span className="text-[10.5px] font-mono text-[#D97706] dark:text-[#F59E0B] bg-[#F59E0B]/10 px-2 py-0.5 rounded-[4px] border border-[#F59E0B]/20">
                {currentStep.previewData.badge}
              </span>
            </div>

            {/* Code / Artifact Body */}
            <div className="p-5 font-mono text-[12px] sm:text-[12.5px] leading-relaxed text-[#EDEDED] overflow-x-auto">
              <div className="text-[11px] text-[#8A8A8A] pb-2 mb-2 border-b border-[#232D3F]">
                # {currentStep.previewData.title}
              </div>
              <pre className="text-[#EDEDED] font-mono">
                <code>{currentStep.previewData.codeOrDiagram}</code>
              </pre>
            </div>

            {/* Terminal Status Footer */}
            <div className="px-4 py-2 bg-[#0B0E14] border-t border-[#232D3F] text-[11px] font-mono text-[#8A8A8A] flex items-center justify-between">
              <span>Interactive Verification Active</span>
              <span className="text-[#0073E6] dark:text-[#38BDF8] flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0073E6] dark:bg-[#38BDF8]" />
                Ready
              </span>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
