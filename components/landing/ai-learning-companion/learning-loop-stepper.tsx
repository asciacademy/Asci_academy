"use client"

import React, { useState } from "react"
import { motion, AnimatePresence, useReducedMotion } from "framer-motion"
import {
  HelpCircle,
  Sparkles,
  Code2,
  FileCheck2,
  TrendingUp,
  ChevronLeft,
  ChevronRight,
  Zap,
  Check,
} from "lucide-react"
import { Button } from "@/components/foundation/button"
import { cn } from "@/lib/utils"

export interface AIStepItem {
  stepNumber: number
  stage: "Question" | "AI Explanation" | "Practice" | "Feedback" | "Improvement"
  actorLabel: string
  actorType: "student" | "ai" | "system"
  headline: string
  description: string
  artifact: {
    type: "chat" | "explanation" | "code" | "review" | "telemetry"
    label: string
    title: string
    content: string
    badge: string
  }
}

export const AI_REVEAL_SEQUENCE: AIStepItem[] = [
  {
    stepNumber: 1,
    stage: "Question",
    actorLabel: "Student Question",
    actorType: "student",
    headline: "Formulate the Architecture Problem",
    description: "The student identifies an edge-case concurrency issue in their distributed socket server and articulates the bottleneck to Axel.",
    artifact: {
      type: "chat",
      label: "Prompt Studio (Axel Chat)",
      title: "Query: WebSocket Thundering Herd on Node Reconnect",
      content: `Student:
"We had 2,000 WebSocket clients disconnect during a gateway reboot.
When they all reconnected simultaneously, memory spiked by 800MB and
crashed our Node event loop. How do I architect backpressure to prevent this?"`,
      badge: "Architecture Query",
    },
  },
  {
    stepNumber: 2,
    stage: "AI Explanation",
    actorLabel: "Socratic AI Explanation",
    actorType: "ai",
    headline: "First-Principles Conceptual Deconstruction",
    description: "Axel breaks down the memory mechanics without spoon-feeding answers: explaining token buckets, jittered backoff, and event-loop queuing.",
    artifact: {
      type: "explanation",
      label: "Axel Socratic Canvas",
      title: "Mental Model: Token Bucket & Exponential Jitter",
      content: `Axel Socratic Guidance:
1. The Problem: All 2,000 sockets flush on the exact same microtask tick (O(N) memory allocation).
2. The Solution: Implement a token bucket queue.
   - Limit connection processing to BATCH_SIZE = 50 per tick.
   - Introduce exponential backoff with full jitter: delay = rand(0, min(max_delay, base * 2^attempt)).
3. Mental Check: Why does random jitter spread CPU load better than fixed intervals?`,
      badge: "Socratic Guidance",
    },
  },
  {
    stepNumber: 3,
    stage: "Practice",
    actorLabel: "Hands-on Practice",
    actorType: "student",
    headline: "Implement the Solution in Sandboxed IDE",
    description: "The student writes the actual rate-controlled backoff mechanism inside the integrated sandboxed code editor.",
    artifact: {
      type: "code",
      label: "Workspace Editor (server.ts)",
      title: "Student Implementation Draft",
      content: `// Student Implementation in Progress
const reconnectQueue: Socket[] = []

server.on('connection', (socket) => {
  reconnectQueue.push(socket)
  // Flush batch with delay
  if (reconnectQueue.length >= 50) {
    reconnectQueue.splice(0, 50).forEach(s => s.resume())
  }
})`,
      badge: "Draft Code",
    },
  },
  {
    stepNumber: 4,
    stage: "Feedback",
    actorLabel: "Automated AST Feedback",
    actorType: "ai",
    headline: "Actionable AST & Security Code Review",
    description: "Axel conducts an AST review, catching an edge case: if queue length stays under 50, trailing sockets will stall indefinitely.",
    artifact: {
      type: "review",
      label: "AST Review & Diff",
      title: "Critical Invariant Feedback",
      content: `Critical Review:
- if (reconnectQueue.length >= 50) { ... }
+ If only 49 connections arrive, they will starve in the queue forever!
+ Replace with a periodic tick timer: drain whatever is available up to 50 every 100ms.
+ Add max queue capacity to prevent unbounded memory growth if downstream is slow.`,
      badge: "Actionable Review",
    },
  },
  {
    stepNumber: 5,
    stage: "Improvement",
    actorLabel: "Verified Improvement",
    actorType: "system",
    headline: "Automated Benchmark & Verified Mastery",
    description: "The student patches the code. The test harness fires 2,500 synthetic reconnecting clients with zero dropped connections and sub-5ms latency.",
    artifact: {
      type: "telemetry",
      label: "K6 Load Test Terminal",
      title: "Benchmark Validation & Skill Verified",
      content: `✓ [k6] Reconnect Benchmark: 2,500 Virtual Users
  ├── Peak Concurrent Connections: 2,500 / 2,500
  ├── Socket Drop Rate: 0.00% (0 dropped)
  ├── Max Event Loop Latency: 4.8ms (Target: < 20ms)
  └── Resident Memory: 42.4 MB (No Leak Detected)
RESULT: 100% INVARIANT PASS — Skill Verified on Public Profile`,
      badge: "100% Verified Pass",
    },
  },
]

const ACTOR_STYLES = {
  student: {
    bg: "bg-[#0D6EFD]/10",
    text: "text-[#0D6EFD] dark:text-[#38BDF8]",
    border: "border-[#0D6EFD]/25",
  },
  ai: {
    bg: "bg-[#F59E0B]/10",
    text: "text-[#D97706] dark:text-[#F59E0B]",
    border: "border-[#F59E0B]/25",
  },
  system: {
    bg: "bg-[#0D6EFD]/10",
    text: "text-[#0D6EFD] dark:text-[#38BDF8]",
    border: "border-[#0D6EFD]/25",
  },
}

const STAGE_ICONS = [
  <HelpCircle key="1" className="w-4 h-4" />,
  <Sparkles key="2" className="w-4 h-4 text-[#F59E0B]" />,
  <Code2 key="3" className="w-4 h-4" />,
  <FileCheck2 key="4" className="w-4 h-4 text-[#0D6EFD] dark:text-[#38BDF8]" />,
  <TrendingUp key="5" className="w-4 h-4 text-[#F59E0B]" />,
]

/**
 * ============================================================================
 * AI REVEAL SEQUENCE (LEVEL 3 SCROLL STORYTELLING)
 * ============================================================================
 * 
 * Exact Reveal:
 * Question → AI Explanation → Practice → Feedback → Improvement
 * 
 * - Progressive connecting path animation
 * - Active stage illumination
 * - Zero green tokens (Obsidian, Pearl, Sapphire & Gold)
 * - Accessible: Respects prefers-reduced-motion
 */
export function LearningLoopStepper({ initialStepIndex = 0 }: { initialStepIndex?: number }) {
  const [activeStepIndex, setActiveStepIndex] = useState<number>(initialStepIndex)
  const prefersReduced = useReducedMotion()

  const currentStep = AI_REVEAL_SEQUENCE[activeStepIndex] || AI_REVEAL_SEQUENCE[0]
  const actorStyle = ACTOR_STYLES[currentStep.actorType]

  const handleNext = () => {
    setActiveStepIndex((prev) => (prev < AI_REVEAL_SEQUENCE.length - 1 ? prev + 1 : 0))
  }

  const handlePrev = () => {
    setActiveStepIndex((prev) => (prev > 0 ? prev - 1 : AI_REVEAL_SEQUENCE.length - 1))
  }

  const progressFraction =
    AI_REVEAL_SEQUENCE.length > 1
      ? activeStepIndex / (AI_REVEAL_SEQUENCE.length - 1)
      : 1

  return (
    <div className="rounded-[20px] bg-white dark:bg-[#111722] border border-[#E7E7E3] dark:border-[#232D3F] p-6 sm:p-8 lg:p-10 shadow-[0_4px_24px_rgba(0,0,0,0.03)] overflow-hidden">
      {/* 1. Header & Step Progression Summary */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#E7E7E3] dark:border-[#232D3F]">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.06em] text-[#0D6EFD] font-semibold mb-1">
            <Zap className="w-3.5 h-3.5" />
            <span>Embedded Socratic Workflow</span>
          </div>
          <h3 className="font-sans font-bold text-[20px] sm:text-[22px] text-[#151515] dark:text-[#EDEDED]">
            Question → AI Explanation → Practice → Feedback → Improvement
          </h3>
        </div>

        {/* Stepper Navigation Controls */}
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
            0{activeStepIndex + 1} / 0{AI_REVEAL_SEQUENCE.length}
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

      {/* 2. Connected Nodes Stepper Bar */}
      <div className="py-6 overflow-x-auto no-scrollbar">
        <div className="relative flex items-center justify-between min-w-[640px] px-3">
          {/* Static Connecting Background Line */}
          <div
            className="absolute top-1/2 -translate-y-1/2 left-8 right-8 h-[2px] bg-[#E7E7E3] dark:bg-[#232D3F] z-0"
            aria-hidden="true"
          />

          {/* Animated Connecting Path Line */}
          <motion.div
            className="absolute top-1/2 -translate-y-1/2 left-8 right-8 h-[2px] bg-gradient-to-r from-[#0D6EFD] via-[#1C49C2] to-[#F59E0B] z-0 origin-left"
            initial={false}
            animate={{ scaleX: prefersReduced ? 1 : progressFraction }}
            transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
            aria-hidden="true"
          />

          {AI_REVEAL_SEQUENCE.map((step, idx) => {
            const isCurrent = idx === activeStepIndex
            const isCompleted = idx < activeStepIndex

            return (
              <button
                key={step.stage}
                type="button"
                onClick={() => setActiveStepIndex(idx)}
                className="group relative z-10 flex flex-col items-center gap-2 cursor-pointer select-none focus-visible:outline-hidden"
              >
                {/* Node Pill */}
                <div
                  className={cn(
                    "w-9 h-9 rounded-full flex items-center justify-center text-xs font-mono font-semibold transition-all duration-200",
                    isCurrent
                      ? "bg-[#151515] text-[#FFFFFF] dark:bg-[#EDEDED] dark:text-[#111111] ring-4 ring-[#0D6EFD]/25 dark:ring-[#0D6EFD]/40 scale-110 shadow-sm"
                      : isCompleted
                      ? "bg-[#0D6EFD] text-white border border-[#0D6EFD]"
                      : "bg-[#F7F7F5] dark:bg-[#161D2B] text-[#8A8A8A] border border-[#E7E7E3] dark:border-[#232D3F] group-hover:border-[#151515] dark:group-hover:border-[#EDEDED]"
                  )}
                >
                  {isCompleted ? <Check className="w-4 h-4 text-white" /> : STAGE_ICONS[idx]}
                </div>

                {/* Step Title Label */}
                <span
                  className={cn(
                    "text-[12px] font-mono tracking-tight transition-colors whitespace-nowrap",
                    isCurrent
                      ? "font-bold text-[#151515] dark:text-[#EDEDED]"
                      : "text-[#8A8A8A] group-hover:text-[#151515] dark:group-hover:text-[#EDEDED]"
                  )}
                >
                  {step.stage}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* 3. Interactive Workflow Artifact Inspector */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep.stage}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 pt-4 items-stretch"
        >
          {/* Left Column (5 cols): Pedagogical Role & Intent */}
          <div className="lg:col-span-5 space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <span
                  className={cn(
                    "text-[11px] font-mono font-bold px-2 py-0.5 rounded-[5px] border uppercase",
                    actorStyle.bg,
                    actorStyle.text,
                    actorStyle.border
                  )}
                >
                  {currentStep.actorLabel}
                </span>
                <span className="text-[11px] font-mono text-[#8A8A8A]">
                  STEP 0{currentStep.stepNumber} OF 05
                </span>
              </div>

              <h4 className="font-sans font-bold text-[20px] sm:text-[23px] text-[#151515] dark:text-[#EDEDED] leading-tight tracking-[-0.01em]">
                {currentStep.headline}
              </h4>

              <p className="text-[14px] sm:text-[15px] leading-relaxed text-[#666666] dark:text-[#94A3B8] font-sans">
                {currentStep.description}
              </p>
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
                  {activeStepIndex === AI_REVEAL_SEQUENCE.length - 1
                    ? "Restart Loop: 01 (Question)"
                    : `Next: Step 0${activeStepIndex + 2} (${AI_REVEAL_SEQUENCE[activeStepIndex + 1]?.stage})`}
                </span>
              </Button>
            </div>
          </div>

          {/* Right Column (7 cols): Authentic Terminal / Code Console */}
          <div className="lg:col-span-7 rounded-[14px] bg-[#07090E] border border-[#232D3F] overflow-hidden flex flex-col justify-between shadow-inner">
            {/* Terminal Window Top Bar */}
            <div className="flex items-center justify-between px-4 py-2.5 bg-[#0B0E14] border-b border-[#232D3F] text-xs font-mono">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-[#EF4444]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#0D6EFD]" />
                <span className="text-[#8A8A8A] ml-2 text-[11px]">
                  {currentStep.artifact.label}
                </span>
              </div>

              <span className="text-[10.5px] font-mono text-[#0D6EFD] dark:text-[#38BDF8] bg-[#0D6EFD]/10 px-2 py-0.5 rounded-[4px] border border-[#0D6EFD]/20">
                {currentStep.artifact.badge}
              </span>
            </div>

            {/* Terminal Body */}
            <div className="p-5 font-mono text-[12px] sm:text-[12.5px] leading-relaxed text-[#EDEDED] overflow-x-auto">
              <div className="text-[11px] text-[#8A8A8A] pb-2 mb-2 border-b border-[#232D3F]">
                # {currentStep.artifact.title}
              </div>
              <pre className="text-[#EDEDED] font-mono">
                <code>{currentStep.artifact.content}</code>
              </pre>
            </div>

            {/* Terminal Status Footer */}
            <div className="px-4 py-2 bg-[#0B0E14] border-t border-[#232D3F] text-[11px] font-mono text-[#8A8A8A] flex items-center justify-between">
              <span>Socratic Loop: Active</span>
              <span className="text-[#0D6EFD] dark:text-[#38BDF8] flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0D6EFD] dark:bg-[#38BDF8]" />
                Synchronized
              </span>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
