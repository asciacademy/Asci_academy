"use client"

import React from "react"
import Link from "next/link"
import { FolderGit2, ExternalLink, CheckCircle2, ShieldCheck, Cpu, Terminal, ArrowRight } from "lucide-react"
import { STUDENT_WORK } from "./data"
import { cn } from "@/lib/utils"

/**
 * ============================================================================
 * VERIFIED STUDENT WORK & PROOF-OF-WORK REPOSITORIES (PHASE 7)
 * ============================================================================
 * 
 * Verifiable repositories built, benchmarked, and deployed by ASCI students.
 * Zero fabricated claims or ratings.
 * Strictly adheres to Obsidian, Pearl & Sapphire Blue (Zero green).
 */
export function StudentWorkShowcase() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-[#E7E7E3] dark:border-[#232D3F]">
        <div>
          <h3 className="font-sans font-bold text-[20px] sm:text-[24px] text-[#151515] dark:text-[#EDEDED] tracking-[-0.01em]">
            Verified Student Proof-of-Work
          </h3>
          <p className="text-[13.5px] text-[#666666] dark:text-[#94A3B8] font-sans mt-0.5">
            Production codebases written, chaos-tested, and deployed by ASCI students across engineering cohorts.
          </p>
        </div>

        <span className="text-xs font-mono text-[#0073E6] dark:text-[#38BDF8] px-3 py-1 rounded-[6px] bg-[#0073E6]/10 border border-[#0073E6]/20 self-start sm:self-auto shrink-0 flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-[#F59E0B]" />
          Public GitHub Repositories
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {STUDENT_WORK.map((work) => (
          <div
            key={work.id}
            className="p-6 sm:p-7 rounded-[16px] bg-white dark:bg-[#111722] border border-[#E7E7E3] dark:border-[#232D3F] space-y-5 flex flex-col justify-between transition-all duration-200 hover:border-[#D8D8D3] dark:hover:border-[#334155] shadow-[0_2px_12px_rgba(0,0,0,0.02)]"
          >
            <div className="space-y-4">
              {/* Category & Verification Badge */}
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-mono text-[#8A8A8A] uppercase tracking-wider font-semibold">
                  {work.track}
                </span>

                <span className="inline-flex items-center gap-1 text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-[5px] bg-[#0073E6]/10 text-[#0073E6] dark:text-[#38BDF8] border border-[#0073E6]/25">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#F59E0B]" />
                  {work.verificationType}
                </span>
              </div>

              {/* Title & Author */}
              <div>
                <h4 className="font-sans font-bold text-[18px] text-[#151515] dark:text-[#EDEDED] leading-snug">
                  {work.title}
                </h4>
                <div className="text-[12.5px] font-sans text-[#666666] dark:text-[#94A3B8] mt-0.5">
                  Built by <span className="text-[#151515] dark:text-[#EDEDED] font-medium">{work.studentAuthor}</span>
                </div>
              </div>

              {/* Description */}
              <p className="text-[13.5px] leading-relaxed text-[#666666] dark:text-[#94A3B8] font-sans">
                {work.description}
              </p>

              {/* Telemetry Block (LOC, Tests Passed, Benchmark) */}
              <div className="p-3.5 rounded-[10px] bg-[#F7F7F5] dark:bg-[#161D2B] border border-[#E7E7E3] dark:border-[#232D3F] space-y-2 text-xs font-mono">
                <div className="flex items-center justify-between text-[#151515] dark:text-[#EDEDED]">
                  <span className="text-[#8A8A8A]">Test Suite:</span>
                  <span className="font-semibold text-[#0073E6] dark:text-[#38BDF8]">{work.telemetry.testsPassed}</span>
                </div>
                <div className="flex items-center justify-between text-[#151515] dark:text-[#EDEDED]">
                  <span className="text-[#8A8A8A]">Volume:</span>
                  <span>{work.telemetry.linesOfCode}</span>
                </div>
                <div className="flex items-center justify-between text-[#151515] dark:text-[#EDEDED]">
                  <span className="text-[#8A8A8A]">Benchmark:</span>
                  <span className="text-[#F59E0B]">{work.telemetry.performanceBenchmark}</span>
                </div>
              </div>

              {/* Pass Details */}
              <div className="text-[12px] font-sans text-[#666666] dark:text-[#94A3B8] italic">
                &ldquo;{work.verificationPassDetails}&rdquo;
              </div>

              {/* Technologies */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {work.stack.map((tech) => (
                  <span
                    key={tech}
                    className="text-[11px] font-mono text-[#666666] dark:text-[#94A3B8] px-2 py-0.5 rounded-[4px] bg-[#F7F7F5] dark:bg-[#161D2B] border border-[#E7E7E3] dark:border-[#232D3F]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Links Footer */}
            <div className="pt-3 border-t border-[#E7E7E3] dark:border-[#232D3F] flex items-center justify-between text-xs font-mono">
              <Link
                href={work.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#151515] dark:text-[#EDEDED] hover:text-[#0073E6] dark:hover:text-[#38BDF8] flex items-center gap-1.5 font-medium transition-colors"
              >
                <FolderGit2 className="w-3.5 h-3.5 text-[#0073E6] dark:text-[#38BDF8]" />
                <span>Inspect Repository</span>
              </Link>

              {work.liveDemoUrl && (
                <Link
                  href={work.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0073E6] dark:text-[#38BDF8] hover:underline flex items-center gap-1 font-medium"
                >
                  <span>Live Sandbox</span>
                  <ExternalLink className="w-3 h-3" />
                </Link>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
