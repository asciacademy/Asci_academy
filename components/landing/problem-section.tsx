"use client"

import React from "react"
import { XCircle, CheckCircle2, ArrowRight } from "lucide-react"
import { Container } from "@/components/foundation/container"

/**
 * ============================================================================
 * PROBLEM & SOLUTION COMPARISON (SECTION 04)
 * ============================================================================
 *
 * Clearly articulates the learner's pain point and ASCI's hands-on solution:
 * - Left: The Flaw of Traditional Passive Tutorials
 * - Right: The ASCI Active Engineering Operating System
 * - Zero green tokens, obsidian/pearl palette
 */
export function LandingProblemSection() {
  return (
    <section
      id="problem-solution"
      aria-label="The Paradigm Shift: Problem and Solution"
      className="py-16 sm:py-24 bg-[#F7F7F5] dark:bg-[#07090E] border-b border-[#E7E7E3] dark:border-[#232D3F]"
    >
      <Container size="standard">
        {/* Section Header */}
        <div className="max-w-3xl space-y-3 mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0073E6]/10 text-[#0073E6] dark:text-[#38BDF8] text-xs font-mono font-bold uppercase tracking-wider">
            <span>THE PARADIGM SHIFT</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-sans tracking-tight text-[#151515] dark:text-[#EDEDED] leading-tight">
            Learning shouldn&apos;t stop at watching a course.
          </h2>
          <p className="text-sm sm:text-[16px] text-[#666666] dark:text-[#94A3B8] leading-relaxed">
            Passive video tutorials create an illusion of competence. Real engineering capability forms when you write code, hit runtime errors, inspect memory boundaries, and build verifiable production proof.
          </p>
        </div>

        {/* 2-Column Comparison Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* LEFT: Traditional EdTech Pain Points */}
          <div className="rounded-[16px] bg-white dark:bg-[#111722] p-6 sm:p-8 border border-[#E7E7E3] dark:border-[#232D3F] flex flex-col justify-between shadow-[0_1px_3px_rgba(0,0,0,0.02)]">
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-3.5 border-b border-[#F0F0EE] dark:border-[#1E2638]">
                <span className="text-xs font-mono font-bold text-[#8A8A8A] uppercase tracking-wider">
                  Traditional Video Tutorials
                </span>
                <span className="text-xs font-bold text-[#EF4444] flex items-center gap-1.5">
                  <XCircle className="w-4 h-4" />
                  <span>Passive &amp; Fragile</span>
                </span>
              </div>

              {/* Step Flow */}
              <div className="space-y-3">
                {[
                  { step: "01", text: "Watch 40 hours of passive video lectures without touching a code editor" },
                  { step: "02", text: "Copy code typed by the instructor line-by-line without understanding invariants" },
                  { step: "03", text: "Forget 70% within 48 hours because muscle memory was never formed" },
                  { step: "04", text: "Freeze on blank IDE screens during actual technical live coding rounds" },
                  { step: "05", text: "Send hundreds of generic cold resumes that disappear into recruiter black holes" },
                ].map((item) => (
                  <div
                    key={item.step}
                    className="flex items-start gap-3 p-3 rounded-[10px] bg-[#F7F7F5] dark:bg-[#0E131D] border border-[#EBEBE7] dark:border-[#1E2638]"
                  >
                    <span className="font-mono text-xs font-bold text-[#8A8A8A] shrink-0 mt-0.5">
                      {item.step}
                    </span>
                    <span className="text-[13px] text-[#555555] dark:text-[#94A3B8] leading-relaxed">
                      {item.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-5 mt-6 border-t border-[#F0F0EE] dark:border-[#1E2638] text-xs font-mono text-[#8A8A8A]">
              Outcome: Hundreds of hours spent, zero hiring leverage.
            </div>
          </div>

          {/* RIGHT: The ASCI Active Proof-of-Work Model */}
          <div className="rounded-[16px] bg-white dark:bg-[#111722] p-6 sm:p-8 border-2 border-[#0073E6]/30 dark:border-[#0073E6]/40 shadow-[0_4px_24px_rgba(0,115,230,0.06)] flex flex-col justify-between relative overflow-hidden">
            <div className="space-y-6 relative z-10">
              <div className="flex items-center justify-between pb-3.5 border-b border-[#F0F0EE] dark:border-[#1E2638]">
                <span className="text-xs font-mono font-bold text-[#0073E6] dark:text-[#38BDF8] uppercase tracking-wider">
                  The ASCI Engineering Method
                </span>
                <span className="text-xs font-bold text-[#0073E6] dark:text-[#38BDF8] flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Active Proof-of-Work</span>
                </span>
              </div>

              {/* ASCI Active Stages */}
              <div className="space-y-2.5">
                {[
                  { step: "01", action: "LEARN", desc: "Interactive short-form concepts with live executable sandboxes" },
                  { step: "02", action: "PRACTICE", desc: "474+ curated DSA challenges with Big-O & memory profilers" },
                  { step: "03", action: "BUILD", desc: "Production capstones: Raft KV stores, AI agents, event buses" },
                  { step: "04", action: "COMPETE", desc: "Weekend HackSprints with live test arenas and peer code jams" },
                  { step: "05", action: "PROVE", desc: "ISO/IEC compliant credentials & verifiable commit hashes" },
                  { step: "06", action: "OPPORTUNITIES", desc: "Direct candidate matching that forwards to tech interviews" },
                ].map((item) => (
                  <div
                    key={item.step}
                    className="flex items-center gap-3 p-2.5 rounded-[10px] bg-[#F7F7F5] dark:bg-[#0E131D] border border-[#EBEBE7] dark:border-[#1E2638]"
                  >
                    <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-[#0073E6] text-white shrink-0">
                      {item.action}
                    </span>
                    <span className="text-[12.5px] font-medium text-[#151515] dark:text-[#EDEDED]">
                      {item.desc}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-5 mt-6 border-t border-[#F0F0EE] dark:border-[#1E2638] text-xs font-mono font-semibold text-[#0073E6] dark:text-[#38BDF8] flex items-center justify-between">
              <span>Outcome: Verifiable code capability that engineering teams actually hire.</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
