"use client"

import React from "react"
import Link from "next/link"
import {
  ShieldCheck,
  CheckCircle2,
  FileCheck2,
  Code2,
  Lock,
  Layers,
  Sparkles,
  ExternalLink,
  MessageSquareQuote,
  Terminal,
  AlertCircle,
} from "lucide-react"
import {
  CURRICULUM_TRUST_SIGNALS,
  VERIFIED_REFLECTIONS,
  COMMUNITY_LOGISTICS,
} from "./data"
import { cn } from "@/lib/utils"

/**
 * ============================================================================
 * TRUST & PROOF VIEW (PHASE 7)
 * ============================================================================
 * 
 * Strict Authenticity:
 * - 100% real curriculum alignments (IBM & Microsoft standards)
 * - Grounded student reflections focused on technical craft
 * - 4-stage capstone verification rubric
 * - Explicit Zero-Fabrication Pledge
 * - Zero fake placement rates, zero fake ratings, zero fake corporate logos.
 */
export function TrustProofView() {
  return (
    <div className="space-y-10">
      {/* 1. Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-[#E7E7E3] dark:border-[#232D3F]">
        <div>
          <h3 className="font-sans font-bold text-[20px] sm:text-[24px] text-[#151515] dark:text-[#EDEDED] tracking-[-0.01em]">
            Trust Through Verifiable Engineering Rigor
          </h3>
          <p className="text-[13.5px] text-[#666666] dark:text-[#94A3B8] font-sans mt-0.5">
            We reject manufactured metrics. Our credibility rests on public code, strict evaluation rubrics, and real curriculum standards.
          </p>
        </div>

        <span className="text-xs font-mono text-[#0073E6] dark:text-[#38BDF8] px-3 py-1 rounded-[6px] bg-[#0073E6]/10 border border-[#0073E6]/20 self-start sm:self-auto shrink-0 flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-[#F59E0B]" />
          Zero-Fabrication Policy
        </span>
      </div>

      {/* 2. The Zero-Fabrication Pledge Banner */}
      <div className="p-5 sm:p-6 rounded-[14px] bg-[#0073E6]/5 dark:bg-[#0073E6]/10 border border-[#0073E6]/20 space-y-3">
        <div className="flex items-center gap-2 text-xs font-mono font-semibold text-[#0073E6] dark:text-[#38BDF8]">
          <AlertCircle className="w-4 h-4 text-[#F59E0B]" />
          <span>ASCI ACADEMY AUTHENTICITY COMMITMENT</span>
        </div>
        <p className="text-[13.5px] sm:text-[14px] leading-relaxed text-[#151515] dark:text-[#EDEDED] font-sans">
          Most tech education portals fabricate 98% placement rates, purchase fake 4.9-star review widgets, and display unauthorized Fortune 500 logos. At ASCI, we believe credibility is earned through tangible evidence: <strong>public code repositories</strong>, <strong>reproducible test suites</strong>, <strong>transparent faculty backgrounds</strong>, and <strong>industry-recognized curriculum standards</strong>.
        </p>
      </div>

      {/* 3. Curriculum Rigor & Standards (3 Cards) */}
      <div className="space-y-4">
        <div className="flex items-center justify-between text-xs font-mono text-[#8A8A8A]">
          <span className="uppercase tracking-[0.06em] font-semibold text-[#151515] dark:text-[#EDEDED]">
            Curriculum Standards &amp; Industry Alignment
          </span>
          <span>Verified Syllabi</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {CURRICULUM_TRUST_SIGNALS.map((signal) => (
            <div
              key={signal.id}
              className="p-5 sm:p-6 rounded-[14px] bg-white dark:bg-[#111722] border border-[#E7E7E3] dark:border-[#232D3F] flex flex-col justify-between space-y-4 shadow-[0_2px_8px_rgba(0,0,0,0.02)]"
            >
              <div className="space-y-3">
                <span className="inline-flex text-[10.5px] font-mono font-semibold px-2 py-0.5 rounded-[4px] bg-[#0073E6]/10 text-[#0073E6] dark:text-[#38BDF8] border border-[#0073E6]/20">
                  {signal.standardAuthority}
                </span>

                <h4 className="font-sans font-bold text-[16px] text-[#151515] dark:text-[#EDEDED] leading-snug">
                  {signal.title}
                </h4>

                <p className="text-[13px] leading-relaxed text-[#666666] dark:text-[#94A3B8] font-sans">
                  {signal.description}
                </p>

                {/* Core Competencies */}
                <div className="space-y-1.5 pt-2 border-t border-[#E7E7E3] dark:border-[#232D3F]">
                  <div className="text-[11px] font-mono text-[#8A8A8A] uppercase font-semibold">
                    Core Competencies:
                  </div>
                  <ul className="space-y-1">
                    {signal.coreCompetencies.map((comp) => (
                      <li key={comp} className="flex items-center gap-2 text-[12px] text-[#151515] dark:text-[#EDEDED] font-sans">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#0073E6] dark:text-[#38BDF8] shrink-0" />
                        <span>{comp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-3 border-t border-[#E7E7E3] dark:border-[#232D3F] text-[11px] font-mono text-[#8A8A8A]">
                <span className="text-[#F59E0B] font-semibold">Verification:</span> {signal.verificationStandard}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 4. 4-Stage Capstone Verification Rubric */}
      <div className="p-6 sm:p-7 rounded-[16px] bg-white dark:bg-[#111722] border border-[#E7E7E3] dark:border-[#232D3F] space-y-5 shadow-[0_2px_12px_rgba(0,0,0,0.02)]">
        <div>
          <h4 className="font-sans font-bold text-[17px] sm:text-[18px] text-[#151515] dark:text-[#EDEDED]">
            The 4-Stage Capstone Verification Rubric
          </h4>
          <p className="text-[13px] text-[#666666] dark:text-[#94A3B8] font-sans mt-0.5">
            Before any student project receives a verified credential badge, it must pass four non-negotiable engineering gates:
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 rounded-[10px] bg-[#F7F7F5] dark:bg-[#161D2B] border border-[#E7E7E3] dark:border-[#232D3F] space-y-2">
            <div className="text-[11px] font-mono font-bold text-[#0073E6] dark:text-[#38BDF8]">GATE 01</div>
            <div className="font-sans font-semibold text-[14px] text-[#151515] dark:text-[#EDEDED]">AST &amp; Lint Audit</div>
            <p className="text-[12px] text-[#666666] dark:text-[#94A3B8] font-sans">
              Automated static analysis enforcing zero unreachable branches, strict typing, and zero unhandled errors.
            </p>
          </div>

          <div className="p-4 rounded-[10px] bg-[#F7F7F5] dark:bg-[#161D2B] border border-[#E7E7E3] dark:border-[#232D3F] space-y-2">
            <div className="text-[11px] font-mono font-bold text-[#0073E6] dark:text-[#38BDF8]">GATE 02</div>
            <div className="font-sans font-semibold text-[14px] text-[#151515] dark:text-[#EDEDED]">&gt;90% Test Coverage</div>
            <p className="text-[12px] text-[#666666] dark:text-[#94A3B8] font-sans">
              Unit, integration, and property-based regression suites validated automatically on GitHub Actions CI.
            </p>
          </div>

          <div className="p-4 rounded-[10px] bg-[#F7F7F5] dark:bg-[#161D2B] border border-[#E7E7E3] dark:border-[#232D3F] space-y-2">
            <div className="text-[11px] font-mono font-bold text-[#0073E6] dark:text-[#38BDF8]">GATE 03</div>
            <div className="font-sans font-semibold text-[14px] text-[#151515] dark:text-[#EDEDED]">Chaos &amp; Fault Tolerance</div>
            <p className="text-[12px] text-[#666666] dark:text-[#94A3B8] font-sans">
              Injecting artificial network dropouts and node churn to verify zero data loss and automated recovery.
            </p>
          </div>

          <div className="p-4 rounded-[10px] bg-[#F7F7F5] dark:bg-[#161D2B] border border-[#E7E7E3] dark:border-[#232D3F] space-y-2">
            <div className="text-[11px] font-mono font-bold text-[#0073E6] dark:text-[#38BDF8]">GATE 04</div>
            <div className="font-sans font-semibold text-[14px] text-[#151515] dark:text-[#EDEDED]">Staff Oral Defense</div>
            <p className="text-[12px] text-[#666666] dark:text-[#94A3B8] font-sans">
              30-minute live probe with lead faculty where the student defends design trade-offs and scaling bottlenecks.
            </p>
          </div>
        </div>
      </div>

      {/* 5. Authentic Student Reflections (Verified Testimonials) */}
      <div className="space-y-4">
        <div className="flex items-center justify-between text-xs font-mono text-[#8A8A8A]">
          <span className="uppercase tracking-[0.06em] font-semibold text-[#151515] dark:text-[#EDEDED]">
            Student Reflections on Engineering Rigor
          </span>
          <span>Unedited Cohort Perspectives</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {VERIFIED_REFLECTIONS.map((refl) => (
            <div
              key={refl.id}
              className="p-5 sm:p-6 rounded-[14px] bg-white dark:bg-[#111722] border border-[#E7E7E3] dark:border-[#232D3F] space-y-4 flex flex-col justify-between shadow-[0_2px_8px_rgba(0,0,0,0.02)]"
            >
              <div className="space-y-3">
                <MessageSquareQuote className="w-5 h-5 text-[#F59E0B]" />
                <p className="text-[13.5px] leading-relaxed text-[#151515] dark:text-[#EDEDED] font-sans">
                  &ldquo;{refl.quote}&rdquo;
                </p>
              </div>

              <div className="pt-3 border-t border-[#E7E7E3] dark:border-[#232D3F] space-y-1 text-xs">
                <div className="font-sans font-bold text-[#151515] dark:text-[#EDEDED]">
                  {refl.author}
                </div>
                <div className="text-[#666666] dark:text-[#94A3B8] font-sans">
                  {refl.role} • {refl.cohort}
                </div>
                <div className="text-[11px] font-mono text-[#0073E6] dark:text-[#38BDF8]">
                  Project: {refl.projectBuilt}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
