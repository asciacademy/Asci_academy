"use client"

import React, { useState, useEffect } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import {
  Code2,
  CheckCircle2,
  ArrowRight,
  RotateCcw,
  Sparkles,
  Lightbulb,
  Terminal,
  Play,
  Check,
  ChevronRight,
} from "lucide-react"
import { Container } from "@/components/foundation/container"
import { SectionHeader } from "@/components/foundation/section-header"

/**
 * Lightweight SVG Axel Mascot Visor
 * Clean, lightweight vector representation with quiet, subtle expression.
 * Strictly avoids giant 3D models or glowing humanoid canvases.
 */
export function AxelVisorIcon({ className = "w-6 h-6", isThinking = false }: { className?: string; isThinking?: boolean }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Axel AI Learning Companion Mascot"
    >
      {/* Head chassis */}
      <rect x="3" y="5" width="26" height="22" rx="7" fill="#0B0E14" stroke="#0D6EFD" strokeWidth="2" />
      {/* Antenna */}
      <line x1="16" y1="2" x2="16" y2="5" stroke="#0D6EFD" strokeWidth="2" strokeLinecap="round" />
      <circle x="16" y="2" r="1.5" fill="#0D6EFD" />
      {/* Visor Screen */}
      <rect x="6" y="9" width="20" height="11" rx="4" fill="#07090E" stroke="#1E2638" strokeWidth="1" />
      {/* Eyes */}
      {isThinking ? (
        <>
          <circle cx="11.5" cy="14.5" r="2" fill="#0D6EFD" className="animate-pulse" />
          <circle cx="20.5" cy="14.5" r="2" fill="#0D6EFD" className="animate-pulse" />
        </>
      ) : (
        <>
          <rect x="10" y="13.5" width="3.5" height="2" rx="1" fill="#38BDF8" />
          <rect x="18.5" y="13.5" width="3.5" height="2" rx="1" fill="#38BDF8" />
        </>
      )}
      {/* Subtle mouth / status tick */}
      <line x1="13" y1="23.5" x2="19" y2="23.5" stroke="#1E2638" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

export function AxelWorkspaceSection() {
  const [currentStep, setCurrentStep] = useState<number>(5) // Default settled state for full readability
  const [isPlaying, setIsPlaying] = useState<boolean>(false)

  // Step sequence:
  // 1: Student Question
  // 2: Axel Thinking indicator
  // 3: Axel Socratic Explanation
  // 4: Code & Context Highlight
  // 5: Actionable Hint & Resolution (Settled)

  const handleReplay = () => {
    setIsPlaying(true)
    setCurrentStep(1)
  }

  useEffect(() => {
    if (!isPlaying) return

    if (currentStep === 1) {
      const t = setTimeout(() => setCurrentStep(2), 1200)
      return () => clearTimeout(t)
    }
    if (currentStep === 2) {
      const t = setTimeout(() => setCurrentStep(3), 1000)
      return () => clearTimeout(t)
    }
    if (currentStep === 3) {
      const t = setTimeout(() => setCurrentStep(4), 1400)
      return () => clearTimeout(t)
    }
    if (currentStep === 4) {
      const t = setTimeout(() => {
        setCurrentStep(5)
        setIsPlaying(false)
      }, 1400)
      return () => clearTimeout(t)
    }
  }, [currentStep, isPlaying])

  return (
    <section
      id="axel"
      aria-label="Axel AI Learning Companion"
      className="relative w-full py-20 sm:py-24 lg:py-28 bg-[#F7F7F5] dark:bg-[#07090E] border-b border-[#E7E7E3] dark:border-[#232D3F] transition-colors"
    >
      <Container size="standard">
        <div className="space-y-10 sm:space-y-14">
          {/* Section Header */}
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0D6EFD]/10 text-[#0D6EFD] border border-[#0D6EFD]/20 text-xs font-mono font-semibold uppercase tracking-wider">
              <AxelVisorIcon className="w-3.5 h-3.5" />
              <span>Socratic Engineering Companion</span>
            </div>
            <h2 className="font-sans font-extrabold text-3xl sm:text-4xl lg:text-[42px] text-[#151515] dark:text-[#EDEDED] tracking-tight leading-tight">
              You don&apos;t learn alone.
            </h2>
            <p className="text-base sm:text-lg text-[#555555] dark:text-[#94A3B8] leading-relaxed">
              Axel helps you understand concepts, debug your work, and decide what to learn next.
            </p>
          </div>

          {/* Compact AI-Learning Workspace Card */}
          <div className="max-w-4xl mx-auto rounded-3xl border border-[#E7E7E3] dark:border-[#232D3F] bg-white dark:bg-[#0B0E14] shadow-sm overflow-hidden">
            {/* Top Workspace Header Bar */}
            <div className="flex items-center justify-between px-5 py-3.5 bg-[#FFFFFF] dark:bg-[#111722] border-b border-[#E7E7E3] dark:border-[#1E2638]">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#E2E8F0] dark:bg-[#232D3F]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#E2E8F0] dark:bg-[#232D3F]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#E2E8F0] dark:bg-[#232D3F]" />
                </div>
                <span className="h-4 w-[1px] bg-[#E7E7E3] dark:bg-[#232D3F]" />
                <div className="flex items-center gap-2 text-xs font-mono text-[#666666] dark:text-[#94A3B8]">
                  <Terminal className="w-3.5 h-3.5 text-[#0D6EFD]" />
                  <span>practice-compiler / binary-search.py</span>
                </div>
              </div>

              {/* Step indicator & Replay action */}
              <div className="flex items-center gap-3">
                <span className="text-[11px] font-mono text-[#8A8A8A] hidden sm:inline">
                  Step {Math.min(currentStep, 5)} of 5
                </span>
                <button
                  type="button"
                  onClick={handleReplay}
                  disabled={isPlaying}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-mono text-[#0D6EFD] bg-[#0D6EFD]/10 hover:bg-[#0D6EFD]/20 transition-colors disabled:opacity-50 cursor-pointer"
                >
                  <RotateCcw className={`w-3 h-3 ${isPlaying ? "animate-spin" : ""}`} />
                  <span>{isPlaying ? "Playing..." : "Replay Sequence"}</span>
                </button>
              </div>
            </div>

            {/* Conversational Sequence Body */}
            <div className="p-6 sm:p-8 space-y-6">
              {/* 1. Student Prompt */}
              <div className="flex items-start gap-3.5 max-w-2xl">
                <div className="w-8 h-8 rounded-xl bg-[#F0F2F5] dark:bg-[#1E2638] text-[#555555] dark:text-[#CBD5E1] flex items-center justify-center font-mono text-xs font-bold shrink-0 border border-[#E7E7E3] dark:border-[#2E3B55]">
                  ST
                </div>
                <div className="space-y-1">
                  <span className="text-[11px] font-mono text-[#8A8A8A] block">Student Question</span>
                  <div className="p-3.5 rounded-2xl bg-[#F7F7F5] dark:bg-[#111722] border border-[#E7E7E3] dark:border-[#1E2638] text-xs sm:text-sm text-[#151515] dark:text-[#EDEDED] leading-relaxed">
                    &ldquo;My binary search gets stuck in an infinite loop whenever the target number isn&apos;t in the array. Why does it never terminate?&rdquo;
                  </div>
                </div>
              </div>

              {/* 2. Axel Thinking State (brief indicator) */}
              {currentStep === 2 && (
                <div className="flex items-center gap-3 pl-11 text-xs font-mono text-[#0D6EFD] animate-pulse">
                  <AxelVisorIcon className="w-4 h-4" isThinking={true} />
                  <span>Axel is inspecting pointer invariants and loop bounds...</span>
                </div>
              )}

              {/* 3. Axel Explanation */}
              {currentStep >= 3 && (
                <div className="flex items-start gap-3.5 max-w-2xl">
                  <div className="w-8 h-8 rounded-xl bg-[#0D6EFD]/10 text-[#0D6EFD] flex items-center justify-center shrink-0 border border-[#0D6EFD]/25">
                    <AxelVisorIcon className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <span className="text-[11px] font-mono text-[#0D6EFD] font-semibold block">Axel Mentor</span>
                    <div className="p-4 rounded-2xl bg-white dark:bg-[#111722] border border-[#0D6EFD]/30 text-xs sm:text-sm text-[#151515] dark:text-[#EDEDED] leading-relaxed shadow-xs space-y-2">
                      <p>
                        Inspect lines 7–8: when <code className="font-mono text-[#0D6EFD] bg-[#0D6EFD]/10 px-1 py-0.5 rounded">arr[mid] &lt; target</code>, you assign <code className="font-mono text-[#0D6EFD] bg-[#0D6EFD]/10 px-1 py-0.5 rounded">left = mid</code> instead of <code className="font-mono text-[#0D6EFD] bg-[#0D6EFD]/10 px-1 py-0.5 rounded">left = mid + 1</code>.
                      </p>
                      <p className="text-[#666666] dark:text-[#94A3B8]">
                        When <code className="font-mono">right - left == 1</code>, integer division truncates <code className="font-mono">(left + right) // 2</code> back to <code className="font-mono">left</code>. Because the range never shrinks, the loop continues indefinitely.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* 4. Code & Context Highlight */}
              {currentStep >= 4 && (
                <div className="pl-11 max-w-2xl">
                  <div className="rounded-xl border border-[#E7E7E3] dark:border-[#1E2638] bg-[#07090E] p-4 text-xs font-mono text-[#E2E8F0] overflow-x-auto shadow-inner">
                    <div className="text-[11px] text-[#64748B] mb-2 flex items-center justify-between">
                      <span># Targeted Fix: Strict Search Space Reduction</span>
                      <span className="text-amber-400">Lines 6–8 highlighted</span>
                    </div>
                    <pre className="leading-relaxed">
{`1  def binary_search(arr, target):
2      left, right = 0, len(arr) - 1
3      while left <= right:
4          mid = (left + right) // 2
5          if arr[mid] == target:
6              return mid
7          elif arr[mid] < target:
8              left = mid + 1    # Invariant: strictly eliminates mid
9          else:
10             right = mid - 1
11     return -1`}
                    </pre>
                  </div>
                </div>
              )}

              {/* 5. Hint & Student Resolution */}
              {currentStep >= 5 && (
                <div className="pl-11 space-y-3 max-w-2xl">
                  <div className="flex items-start gap-2.5 p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-[#151515] dark:text-[#EDEDED]">
                    <Lightbulb className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                    <p className="leading-relaxed">
                      <strong className="text-amber-500 font-semibold">Core Invariant:</strong> Every comparison must shrink the remaining candidate window by at least one element.
                    </p>
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-xl bg-[#FFFFFF] dark:bg-[#111722] border border-[#E7E7E3] dark:border-[#1E2638] text-xs">
                    <div className="flex items-center gap-2 text-[#222222] dark:text-[#D1D5DB] font-medium">
                      <CheckCircle2 className="w-4 h-4 text-[#0D6EFD]" />
                      <span>Student updated pointers • All 14 assertions passed in 3.8ms</span>
                    </div>
                    <Link
                      href="/practice"
                      className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[#0D6EFD] hover:underline"
                    >
                      <span>Try POTD</span>
                      <ChevronRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
