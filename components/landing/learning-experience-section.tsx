"use client"

import React, { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  BookOpen,
  Eye,
  Terminal,
  Hammer,
  FileCheck2,
  Rocket,
  CheckCircle2,
  ArrowRight,
  Code2,
  RotateCcw,
  Sparkles,
  Bot,
} from "lucide-react"
import { Container } from "@/components/foundation/container"

interface StageItem {
  number: string
  title: string
  shortDesc: string
  icon: React.ElementType
  badge: string
  previewTitle: string
  previewSnippet: string
  previewLang: string
  previewOutput: string
}

const STAGES: StageItem[] = [
  {
    number: "01",
    title: "Learn the concept",
    shortDesc: "Break down the core theory, time complexities, and mental models without fluff.",
    icon: BookOpen,
    badge: "First Principles",
    previewTitle: "Concept: Consistent Hashing Ring",
    previewSnippet: `// 1. Conceptual Invariant:
// Distribute cache keys across N distributed nodes using a hash ring.
// Minimizes key remapping when nodes are added or removed to O(K/N).`,
    previewLang: "pseudocode",
    previewOutput: "Concept mapped: Ring perimeter mapped to [0, 2^32 - 1]. Virtual node replicas initialized.",
  },
  {
    number: "02",
    title: "Understand the example",
    shortDesc: "Trace real inputs, step through call frames, and inspect state transitions.",
    icon: Eye,
    badge: "Step-Through Trace",
    previewTitle: "Trace: Binary Search on Ring Partition",
    previewSnippet: `RingNodes = [node_10, node_50, node_120, node_200]
KeyHash = 74
// Binary search for smallest node >= KeyHash:
// Partition found at index 2 -> node_120`,
    previewLang: "go",
    previewOutput: "Target node resolved: node_120 (latency: 0.12ms). Cache hit ratio: 98.4%",
  },
  {
    number: "03",
    title: "Practice",
    shortDesc: "Solve targeted katas in the browser compiler with automated assertion suites.",
    icon: Terminal,
    badge: "Hands-On Compiler",
    previewTitle: "Kata: Token Bucket Limiter (TypeScript)",
    previewSnippet: `export class TokenBucket {
  tryAcquire(tokens: number = 1): boolean {
    this.refill();
    if (this.currentTokens >= tokens) {
      this.currentTokens -= tokens;
      return true;
    }
    return false;
  }
}`,
    previewLang: "typescript",
    previewOutput: "✓ Test Case 1: Burst capacity passed\n✓ Test Case 2: Refill clock elapsed (0.4ms)\nAll 4 test assertions PASSED.",
  },
  {
    number: "04",
    title: "Build",
    shortDesc: "Integrate the concept into a production capstone with real repos and APIs.",
    icon: Hammer,
    badge: "Production Blueprint",
    previewTitle: "Capstone: Distributed Event Bus (Go)",
    previewSnippet: `// asci-academy/event-bus
func (b *EventBus) Publish(topic string, payload []byte) error {
  partition := b.ring.GetNode(topic)
  return partition.Dispatch(payload)
}`,
    previewLang: "go",
    previewOutput: "Build successful: binary compiled (3.4MB). Docker container healthy on port :8080.",
  },
  {
    number: "05",
    title: "Review",
    shortDesc: "Get Socratic architecture hints from Axel and review test coverage.",
    icon: FileCheck2,
    badge: "Socratic Critique",
    previewTitle: "Axel Code Inspection",
    previewSnippet: `// Axel Architectural Hint:
"Your mutex locks the entire ring traversal.
Consider a sync.RWMutex to allow concurrent reads
without contention on read-heavy workloads."`,
    previewLang: "review",
    previewOutput: "Refactored: sync.RWMutex applied. Throughput increased by 3.2x under benchmark load.",
  },
  {
    number: "06",
    title: "Apply",
    shortDesc: "Deploy to production, submit a verified PR, and showcase proof of work to employers.",
    icon: Rocket,
    badge: "Placement Proof",
    previewTitle: "Proof-of-Work Artifact",
    previewSnippet: `Commit: c4f82a1 verified by instructor
PR #14: Consistent Hashing Router merged
SHA-256: 4f82...98c1 registered on ASCI Credential Ledger`,
    previewLang: "git",
    previewOutput: "Verified badge issued: Level 3 Distributed Systems Capstone. Ready for employer portfolio.",
  },
]

export function LandingLearningExperienceSection() {
  const [activeStageIndex, setActiveStageIndex] = useState(0)
  const currentStage = STAGES[activeStageIndex]

  return (
    <section
      id="learning-experience"
      aria-label="A better way to learn technology"
      className="py-16 sm:py-20 lg:py-24 bg-[#F7F7F5] dark:bg-[#07090E] border-b border-[#E7E7E3] dark:border-[#232D3F]"
    >
      <Container size="standard">
        {/* 1. Header */}
        <div className="max-w-3xl space-y-3 mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0073E6]/10 text-[#0073E6] dark:text-[#38BDF8] text-xs font-mono font-bold uppercase tracking-wider">
            <span>METHODOLOGY</span>
          </div>

          <h2 className="font-sans font-bold text-2xl sm:text-3xl lg:text-4xl text-[#151515] dark:text-[#EDEDED] tracking-tight">
            A better way to learn technology
          </h2>

          <p className="text-sm sm:text-[16px] text-[#666666] dark:text-[#94A3B8] leading-relaxed">
            Move step by step from first principles to real software engineering capability.
            No passive video watching — every concept leads directly to working code.
          </p>
        </div>

        {/* 2. Connected 6-Stage Timeline + Active Preview Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: 6 Stages Progression List */}
          <div className="lg:col-span-5 space-y-3">
            {STAGES.map((stage, idx) => {
              const Icon = stage.icon
              const isActive = activeStageIndex === idx

              return (
                <button
                  key={stage.number}
                  type="button"
                  onClick={() => setActiveStageIndex(idx)}
                  className={`w-full text-left p-4 rounded-[12px] transition-all cursor-pointer border flex items-start gap-3.5 select-none ${
                    isActive
                      ? "bg-white dark:bg-[#111722] border-[#0073E6] dark:border-[#38BDF8] shadow-[0_2px_12px_rgba(0,115,230,0.08)]"
                      : "bg-[#FFFFFF]/60 dark:bg-[#111722]/60 border-[#E7E7E3] dark:border-[#232D3F] hover:bg-white dark:hover:bg-[#111722] hover:border-[#D8D8D3]"
                  }`}
                >
                  <div
                    className={`w-8 h-8 rounded-[8px] flex items-center justify-center shrink-0 text-xs font-mono font-bold ${
                      isActive
                        ? "bg-[#0073E6] text-white"
                        : "bg-[#F0F0EE] dark:bg-[#1E2638] text-[#666666] dark:text-[#94A3B8]"
                    }`}
                  >
                    {stage.number}
                  </div>

                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-sans font-bold text-[14.5px] text-[#151515] dark:text-[#EDEDED]">
                        {stage.title}
                      </span>
                      {isActive && (
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#0073E6]/10 text-[#0073E6] dark:text-[#38BDF8] font-semibold">
                          Active
                        </span>
                      )}
                    </div>
                    <p className="text-[12.5px] text-[#666666] dark:text-[#94A3B8] leading-relaxed">
                      {stage.shortDesc}
                    </p>
                  </div>
                </button>
              )
            })}
          </div>

          {/* Right Column: Live Interactive Product Preview Panel */}
          <div className="lg:col-span-7 rounded-[16px] bg-white dark:bg-[#111722] border border-[#E7E7E3] dark:border-[#232D3F] shadow-[0_4px_20px_rgba(0,0,0,0.04)] overflow-hidden">
            {/* Window Topbar */}
            <div className="flex items-center justify-between px-5 py-3.5 bg-[#F7F7F5] dark:bg-[#0B0E14] border-b border-[#E7E7E3] dark:border-[#232D3F]">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#E7E7E3] dark:bg-[#262626]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#E7E7E3] dark:bg-[#262626]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#E7E7E3] dark:bg-[#262626]" />
                <span className="ml-2 font-mono text-[11.5px] text-[#666666] dark:text-[#94A3B8]">
                  stage_{currentStage.number}_{currentStage.title.toLowerCase().replace(/\s+/g, "_")}
                </span>
              </div>

              <span className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-[#0073E6]/10 text-[#0073E6] dark:text-[#38BDF8]">
                {currentStage.badge}
              </span>
            </div>

            {/* Window Content */}
            <div className="p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="font-sans font-bold text-[16px] text-[#151515] dark:text-[#EDEDED]">
                  {currentStage.previewTitle}
                </h4>
                <span className="text-[11px] font-mono text-[#8A8A8A] uppercase">
                  {currentStage.previewLang}
                </span>
              </div>

              {/* Code / Visual Box */}
              <div className="p-4 rounded-[10px] bg-[#111111] border border-[#262626] font-mono text-[12px] text-[#EDEDED] leading-relaxed overflow-x-auto">
                <pre>
                  <code>{currentStage.previewSnippet}</code>
                </pre>
              </div>

              {/* Console / Output Result Box */}
              <div className="p-3.5 rounded-[10px] bg-[#F7F7F5] dark:bg-[#0E131D] border border-[#E7E7E3] dark:border-[#1E2638] space-y-1.5">
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#8A8A8A] font-semibold">
                  Verification Output
                </div>
                <div className="font-mono text-[12px] text-[#151515] dark:text-[#EDEDED] whitespace-pre-line leading-relaxed">
                  {currentStage.previewOutput}
                </div>
              </div>

              {/* Step Navigation Footer */}
              <div className="flex items-center justify-between pt-3 border-t border-[#F0F0EE] dark:border-[#1E2638] text-xs font-mono">
                <span className="text-[#8A8A8A]">
                  Step {activeStageIndex + 1} of {STAGES.length}
                </span>

                <button
                  type="button"
                  onClick={() => setActiveStageIndex((prev) => (prev + 1) % STAGES.length)}
                  className="inline-flex items-center gap-1 font-semibold text-[#0073E6] dark:text-[#38BDF8] hover:underline cursor-pointer"
                >
                  <span>Next Step</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
