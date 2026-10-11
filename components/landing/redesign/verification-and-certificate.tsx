"use client"

import React from "react"
import Link from "next/link"
import { ShieldCheck, CheckCircle2, QrCode, ArrowRight } from "lucide-react"
import { LandingContainer, SectionHeader } from "./shared"
import { AsciLogo } from "@/components/asci-logo"

/**
 * 13 — SKILL VERIFICATION (Section 32)
 * Demonstrates the actual multi-stage verification pipeline.
 */
export function SkillVerification() {
  const steps = [
    {
      num: "01",
      title: "Unit Test Validation",
      description: "Code runs against hidden compiler test suites, evaluating edge cases, boundary conditions, and performance constraints.",
      metric: "Test Suite Assertions",
    },
    {
      num: "02",
      title: "Proctored Execution",
      description: "In-browser sandbox execution testing time complexity, memory allocation limits, and algorithmic correctness.",
      metric: "Sandbox Environment",
    },
    {
      num: "03",
      title: "Architectural Capstones",
      description: "End-to-end projects verified via Git commits, documentation specifications, and structural deliverables.",
      metric: "Git Artifacts",
    },
    {
      num: "04",
      title: "Cryptographic Record",
      description: "SHA-256 fingerprint generated upon completion and anchored to the ASCI public registry for 1-click recruiter verification.",
      metric: "Public Registry",
    },
  ]

  return (
    <section className="w-full py-16 sm:py-20 bg-[#F8FAFC] dark:bg-[#0B0E14] border-b border-slate-200/80 dark:border-white/10">
      <LandingContainer>
        <SectionHeader
          title="Verifiable Proof of Engineering Competence"
          description="Move beyond unverifiable resume bullet points. Demonstrate genuine code craftsmanship through our multi-stage verification pipeline."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {steps.map((s) => (
            <div
              key={s.num}
              className="p-5 rounded-2xl bg-white dark:bg-[#0F131B] border border-slate-200/80 dark:border-white/10 flex flex-col justify-between shadow-2xs hover:shadow-xs transition-shadow"
            >
              <div>
                <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-white/5 border border-blue-200/80 dark:border-white/10 text-xs font-mono font-bold text-[#0073E6] dark:text-[#38BDF8] flex items-center justify-center mb-3.5">
                  {s.num}
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">{s.title}</h3>
                <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-normal">
                  {s.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-white/5">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold text-[#0073E6] dark:text-[#38BDF8]">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{s.metric}</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </LandingContainer>
    </section>
  )
}

/**
 * 14 — CERTIFICATES (Section 33)
 * Clearly labeled Certificate Preview with authentic QR link to /verify.
 * No fake student identity claims or fake certificate IDs.
 */
export function CertificationPreview() {
  return (
    <section className="w-full py-16 sm:py-20 bg-white dark:bg-[#0B0E14] border-b border-slate-200/80 dark:border-white/10">
      <LandingContainer>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Explanation Column */}
          <div className="lg:col-span-6 flex flex-col items-start">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold tracking-wider uppercase bg-blue-50 text-[#0073E6] dark:bg-white/5 dark:text-[#38BDF8] border border-blue-200/80 dark:border-white/10 mb-3">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Verifiable Credential</span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-slate-900 dark:text-white leading-[1.15]">
              Backed by Real Code Submissions, Not Multiple-Choice Quizzes.
            </h2>

            <p className="mt-4 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed font-normal max-w-xl">
              Every ASCI certificate represents verified code execution, passing unit tests, and evaluated capstones. Recruiters can verify candidate credentials and review real code artifacts directly on the public registry.
            </p>

            <div className="mt-6 space-y-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 w-full max-w-md">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#0073E6] dark:text-[#38BDF8] shrink-0" />
                <span>SHA-256 cryptographic fingerprint anchored to public registry</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#0073E6] dark:text-[#38BDF8] shrink-0" />
                <span>Direct link to student git commits and reviewed capstone repositories</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#0073E6] dark:text-[#38BDF8] shrink-0" />
                <span>Permanent, public verification link with no expiration</span>
              </div>
            </div>

            <div className="mt-8">
              <Link
                href="/verify"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0073E6] hover:bg-[#1C49C2] text-white text-xs sm:text-sm font-semibold transition-colors shadow-2xs group"
              >
                <span>Look up a certificate in registry</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* Right: Honest Certificate Preview Card (Rule 33) */}
          <div className="lg:col-span-6 w-full">
            <div className="relative rounded-2xl border border-slate-200/90 dark:border-white/10 bg-slate-50 dark:bg-[#0F131B] p-6 sm:p-8 shadow-md">
              {/* Preview Notice Banner (Rule 33) */}
              <div className="mb-4 pb-3 border-b border-slate-200/80 dark:border-white/10 flex items-center justify-between">
                <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 font-bold">
                  Official Certificate Preview
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-100/70 text-[#0073E6] dark:bg-white/5 dark:text-[#38BDF8]">
                  Registry Spec v2
                </span>
              </div>

              {/* Certificate Header */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-200/80 dark:border-white/10">
                <AsciLogo size="sm" showText={true} />

                <div className="flex flex-col items-end text-right">
                  <span className="text-[10px] font-mono text-slate-400 uppercase">Credential ID Format</span>
                  <span className="text-xs font-mono font-bold text-[#0073E6] dark:text-[#38BDF8]">
                    ASCI-CERT-2026-8942-AI
                  </span>
                </div>
              </div>

              {/* Certificate Body Content */}
              <div className="my-6">
                <div className="text-[11px] font-mono uppercase text-slate-400 tracking-wider">
                  This certifies that
                </div>
                <div className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white tracking-tight mt-1 font-sans">
                  [Student Full Name]
                </div>
                <div className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed font-normal">
                  has satisfactorily completed all rigorous compiler benchmarks, algorithmic challenges, and production capstones for the track:
                </div>
                <div className="mt-3 p-3 rounded-xl bg-white dark:bg-[#121821] border border-slate-200/80 dark:border-white/10 text-sm font-bold text-slate-900 dark:text-white">
                  Production AI Systems &amp; Distributed RAG Engineering
                </div>
              </div>

              {/* Verified Competencies and Real QR Verification Link */}
              <div className="pt-4 border-t border-slate-200/80 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-[10px] font-mono uppercase text-slate-400 mb-1.5 font-semibold">
                    Demonstrated Competencies
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {["PyTorch", "RAG Systems", "Vector Indexing", "ReAct Loops"].map((skill) => (
                      <span
                        key={skill}
                        className="text-[11px] font-mono px-2 py-0.5 rounded bg-white dark:bg-white/5 border border-slate-200/60 dark:border-white/10 text-slate-700 dark:text-slate-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Real QR Verification Link (Rule 33) */}
                <Link
                  href="/verify"
                  className="flex items-center gap-2.5 p-2 rounded-xl bg-white dark:bg-white/5 border border-slate-200/80 dark:border-white/10 hover:border-[#0073E6] transition-colors group shrink-0"
                >
                  <div className="w-9 h-9 rounded-lg bg-slate-100 dark:bg-white/5 flex items-center justify-center text-slate-600 dark:text-slate-300">
                    <QrCode className="w-5 h-5" />
                  </div>
                  <div className="flex flex-col text-[10px] font-mono">
                    <span className="text-[#0073E6] dark:text-[#38BDF8] font-bold group-hover:underline">
                      Verify in Registry
                    </span>
                    <span className="text-slate-400">asci.academy/verify</span>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </LandingContainer>
    </section>
  )
}
