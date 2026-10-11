"use client"

import React, { useState } from "react"
import Link from "next/link"
import { ShieldCheck, ArrowRight, Check, CheckCircle2, Lock, X } from "lucide-react"
import { cn } from "@/lib/utils"

/**
 * ============================================================================
 * PHASE 14 — VERIFIED CREDENTIALS
 * ============================================================================
 * Heading: Show what you can do.
 * Premium Credential Preview:
 *   - ASCI Academy
 *   - Engineering Credential
 *   - Student Name: Arjun Verma
 *   - Skills:
 *       • Python
 *       • DSA
 *       • Backend
 *       • System Design
 *   - Credential ID: ASCI-ENG-2026-8914
 *   - Issue Date: September 28, 2026
 *   - Verification: SHA-256 cryptographic proof
 * Visual Style:
 *   - Obsidian Midnight / Surface (#0B0E14, #111722)
 *   - Pearl Canvas (#F8FAFC, #FFFFFF, #E2E8F0)
 *   - Subtle Gold accent (#F59E0B / #D4B872 hairline & seal only)
 *   - Technical metadata, thin borders
 * Interaction:
 *   - "Verify Credential →" triggers instant cryptographic verification drawer/modal or navigation
 * Motion:
 *   - Small hover depth, subtle shine/edge transition
 *   - Strictly NO 3D spinning certificates, medals, fireworks, or gaming badges.
 */
export function CredentialVerificationSection() {
  const [isVerifying, setIsVerifying] = useState<boolean>(false)

  // Accessible keyboard Escape to dismiss modal (WCAG 2.1)
  React.useEffect(() => {
    if (!isVerifying) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault()
        setIsVerifying(false)
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [isVerifying])

  return (
    <section
      id="credentials"
      className="relative w-full py-20 sm:py-24 lg:py-28 2xl:py-32 bg-[#F8FAFC] dark:bg-[#0B0E14] border-b border-[#E2E8F0] dark:border-[#232D3F] transition-colors"
    >
      <div className="max-w-[1240px] 2xl:max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* ================================================================ */}
        {/* SECTION HEADER                                                   */}
        {/* ================================================================ */}
        <div className="max-w-[760px] 2xl:max-w-[840px] mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0073E6]" />
            <span className="font-mono text-[11px] uppercase tracking-[0.08em] font-semibold text-[#0073E6]">
              VERIFIED CREDENTIALS
            </span>
          </div>

          <h2 className="font-ui text-[28px] xs:text-[32px] sm:text-[38px] lg:text-[44px] 2xl:text-[50px] font-bold tracking-[-0.025em] text-[#0B0E14] dark:text-[#F8FAFC] leading-[1.12]">
            Show what you can do.
          </h2>

          <p className="mt-3.5 sm:mt-4 font-ui text-[15px] sm:text-[17px] 2xl:text-[18px] leading-[1.65] text-[#475569] dark:text-[#94A3B8]">
            ASCI credentials cannot be obtained through passive attendance. Each certificate is
            backed by deterministic test suite passes, code review audits, and an immutable public
            cryptographic verification hash.
          </p>
        </div>

        {/* ================================================================ */}
        {/* PREMIUM CREDENTIAL CARD PREVIEW                                  */}
        {/* ================================================================ */}
        <div className="max-w-[860px] 2xl:max-w-[960px] mx-auto">
          <div
            className={cn(
              "group relative rounded-[10px] border border-[#E2E8F0] dark:border-[#232D3F]",
              "bg-white dark:bg-[#111722] p-6 xs:p-7 sm:p-10 md:p-12",
              "shadow-[0_1px_3px_0_rgba(11,14,20,0.04)] dark:shadow-none",
              "transition-all duration-300 ease-out",
              "hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)] dark:hover:shadow-[0_8px_30px_rgba(0,0,0,0.25)]",
              "hover:-translate-y-0.5 hover:border-[#0073E6]/40 dark:hover:border-[#0073E6]/40",
              "overflow-hidden select-none"
            )}
          >
            {/* Subtle Imperial Gold Accent Hairline (Top Edge Only) */}
            <div
              className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#F59E0B] to-transparent opacity-85"
              aria-hidden="true"
            />

            {/* Credential Header: ASCI Academy + Engineering Credential */}
            <div className="flex flex-col sm:flex-row sm:items-start justify-between pb-6 sm:pb-7 mb-6 sm:mb-8 border-b border-[#E2E8F0] dark:border-[#232D3F] gap-4">
              <div>
                <div className="font-mono text-[11px] sm:text-[11.5px] uppercase tracking-[0.14em] font-bold text-[#0073E6] mb-1">
                  ASCI ACADEMY
                </div>
                <div className="font-display text-[22px] sm:text-[25px] md:text-[28px] text-[#0B0E14] dark:text-[#F8FAFC] tracking-[-0.01em]">
                  Engineering Credential
                </div>
              </div>

              {/* Cryptographic Seal & Verification Pip (Subtle Gold Accent) */}
              <div className="flex items-center gap-2.5 font-mono text-[11px] text-[#475569] dark:text-[#94A3B8] bg-[#F8FAFC] dark:bg-[#0B0E14] px-3 py-1.5 rounded-[6px] border border-[#E2E8F0] dark:border-[#232D3F] self-start sm:self-auto">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B]" aria-hidden="true" />
                <ShieldCheck className="w-3.5 h-3.5 text-[#0073E6]" aria-hidden="true" />
                <span className="font-semibold text-[#0B0E14] dark:text-[#F8FAFC] [font-feature-settings:'tnum'_1]">
                  SHA-256 Audited
                </span>
              </div>
            </div>

            {/* Credential Recipient */}
            <div className="mb-6 sm:mb-8">
              <span className="text-[11px] font-mono text-[#64748B] dark:text-[#94A3B8] uppercase tracking-wider block mb-1">
                Candidate Recipient
              </span>
              <div className="font-ui text-[24px] xs:text-[27px] sm:text-[32px] font-bold text-[#0B0E14] dark:text-[#F8FAFC] tracking-[-0.02em]">
                Arjun Verma
              </div>
              <p className="mt-1 text-[13px] font-ui text-[#475569] dark:text-[#94A3B8]">
                Has satisfied all production code requirements, algorithmic invariant benchmarks,
                and peer review audits across core disciplines.
              </p>
            </div>

            {/* Exact Four Required Skills: Python · DSA · Backend · System Design */}
            <div className="pt-6 border-t border-[#E2E8F0] dark:border-[#232D3F] mb-8">
              <span className="text-[10.5px] font-mono uppercase tracking-wider font-semibold text-[#64748B] dark:text-[#94A3B8] block mb-3">
                VERIFIED SKILLS:
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {/* Skill 1: Python */}
                <div className="flex items-center justify-between p-2.5 sm:p-3 rounded-[6px] bg-[#F8FAFC] dark:bg-[#0B0E14] border border-[#E2E8F0] dark:border-[#232D3F]">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={15} className="text-[#0073E6] shrink-0" aria-hidden="true" />
                    <span className="font-ui text-[13.5px] font-semibold text-[#0B0E14] dark:text-[#F8FAFC]">
                      Python
                    </span>
                  </div>
                  <span className="font-mono text-[10.5px] text-[#64748B] dark:text-[#94A3B8]">
                    Async &amp; Core Memory
                  </span>
                </div>

                {/* Skill 2: DSA */}
                <div className="flex items-center justify-between p-2.5 sm:p-3 rounded-[6px] bg-[#F8FAFC] dark:bg-[#0B0E14] border border-[#E2E8F0] dark:border-[#232D3F]">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={15} className="text-[#0073E6] shrink-0" aria-hidden="true" />
                    <span className="font-ui text-[13.5px] font-semibold text-[#0B0E14] dark:text-[#F8FAFC]">
                      DSA
                    </span>
                  </div>
                  <span className="font-mono text-[10.5px] text-[#64748B] dark:text-[#94A3B8]">
                    474 Katas Verified
                  </span>
                </div>

                {/* Skill 3: Backend */}
                <div className="flex items-center justify-between p-2.5 sm:p-3 rounded-[6px] bg-[#F8FAFC] dark:bg-[#0B0E14] border border-[#E2E8F0] dark:border-[#232D3F]">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={15} className="text-[#0073E6] shrink-0" aria-hidden="true" />
                    <span className="font-ui text-[13.5px] font-semibold text-[#0B0E14] dark:text-[#F8FAFC]">
                      Backend
                    </span>
                  </div>
                  <span className="font-mono text-[10.5px] text-[#64748B] dark:text-[#94A3B8]">
                    APIs &amp; Distributed Caching
                  </span>
                </div>

                {/* Skill 4: System Design */}
                <div className="flex items-center justify-between p-2.5 sm:p-3 rounded-[6px] bg-[#F8FAFC] dark:bg-[#0B0E14] border border-[#E2E8F0] dark:border-[#232D3F]">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={15} className="text-[#0073E6] shrink-0" aria-hidden="true" />
                    <span className="font-ui text-[13.5px] font-semibold text-[#0B0E14] dark:text-[#F8FAFC]">
                      System Design
                    </span>
                  </div>
                  <span className="font-mono text-[10.5px] text-[#64748B] dark:text-[#94A3B8]">
                    Consensus &amp; Fault Tolerance
                  </span>
                </div>
              </div>
            </div>

            {/* Metadata Bar: Credential ID · Issue Date · Verification */}
            <div className="pt-6 border-t border-[#E2E8F0] dark:border-[#232D3F] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[11.5px] font-mono text-[#64748B] dark:text-[#94A3B8]">
              <div className="space-y-1.5">
                <div>
                  <span className="text-[#475569] dark:text-[#94A3B8]">Credential ID: </span>
                  <span className="text-[#0B0E14] dark:text-[#F8FAFC] font-semibold [font-feature-settings:'tnum'_1]">
                    ASCI-ENG-2026-8914
                  </span>
                </div>
                <div>
                  <span className="text-[#475569] dark:text-[#94A3B8]">Issue Date: </span>
                  <span className="text-[#0B0E14] dark:text-[#F8FAFC] font-medium [font-feature-settings:'tnum'_1]">
                    September 28, 2026
                  </span>
                </div>
              </div>

              {/* Verification & Interactive Action */}
              <div className="space-y-1.5 sm:text-right">
                <div className="truncate">
                  <span className="text-[#475569] dark:text-[#94A3B8]">Verification: </span>
                  <span className="text-[#0073E6] font-semibold [font-feature-settings:'tnum'_1]">
                    0x7e3fa4...91a4b8
                  </span>
                </div>

                <div>
                  <button
                    type="button"
                    aria-haspopup="dialog"
                    aria-expanded={isVerifying}
                    onClick={() => setIsVerifying(true)}
                    className="inline-flex items-center gap-1 font-ui text-[12.5px] font-semibold text-[#0073E6] hover:text-[#1C49C2] dark:hover:text-[#38BDF8] select-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0073E6] rounded py-2 min-h-[44px]"
                    aria-label="Verify credential on cryptographic registry"
                  >
                    <span>Verify Credential</span>
                    <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ================================================================ */}
        {/* INTERACTIVE VERIFICATION MODAL / DRAWER                          */}
        {/* ================================================================ */}
        {isVerifying && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="verify-dialog-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B0E14]/60 backdrop-blur-sm animate-in fade-in duration-200"
          >
            <div
              className="w-full max-w-[500px] rounded-[10px] bg-white dark:bg-[#111722] border border-[#E2E8F0] dark:border-[#232D3F] p-6 shadow-xl relative text-left"
            >
              <button
                type="button"
                onClick={() => setIsVerifying(false)}
                className="absolute top-3 right-3 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-[6px] text-[#64748B] hover:text-[#0B0E14] dark:hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0073E6] transition-colors"
                aria-label="Close verification modal"
              >
                <X size={18} aria-hidden="true" />
              </button>

              <div className="flex items-center gap-2 mb-3">
                <div className="p-1 rounded bg-[#0073E6]/10 text-[#0073E6]" aria-hidden="true">
                  <Lock size={14} />
                </div>
                <span className="font-mono text-[11px] font-semibold text-[#0073E6] uppercase tracking-wider">
                  CRYPTOGRAPHIC REGISTRY
                </span>
              </div>

              <h3 id="verify-dialog-title" className="font-ui text-[18px] font-bold text-[#0B0E14] dark:text-[#F8FAFC]">
                Credential Verification Report
              </h3>

              <p className="mt-1 font-ui text-[13px] text-[#475569] dark:text-[#94A3B8]">
                This certificate has been cryptographically confirmed against ASCI Academy&apos;s immutable registry.
              </p>

              <div className="mt-4 p-3 rounded-[6px] bg-[#F8FAFC] dark:bg-[#0B0E14] border border-[#E2E8F0] dark:border-[#232D3F] space-y-2 font-mono text-[11px]">
                <div className="flex justify-between">
                  <span className="text-[#64748B]">Status:</span>
                  <span className="font-bold text-[#0073E6] flex items-center gap-1">
                    <Check size={12} aria-hidden="true" /> VALID &amp; ACTIVE
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#64748B]">Recipient:</span>
                  <span className="text-[#0B0E14] dark:text-[#F8FAFC] font-semibold">Arjun Verma</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#64748B]">Credential ID:</span>
                  <span className="text-[#0B0E14] dark:text-[#F8FAFC]">ASCI-ENG-2026-8914</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#64748B]">Signature:</span>
                  <span className="text-[#0073E6] truncate max-w-[220px]">0x7e3fa48c2d140e9...</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#64748B]">Verified Date:</span>
                  <span className="text-[#0B0E14] dark:text-[#F8FAFC]">Sep 28, 2026</span>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsVerifying(false)}
                  className="min-h-[44px] px-4 py-2 rounded-[6px] border border-[#E2E8F0] dark:border-[#232D3F] text-[12px] font-mono text-[#64748B] hover:text-[#0B0E14] dark:hover:text-[#F8FAFC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0073E6] transition-colors"
                >
                  Close
                </button>
                <Link
                  href="/verify"
                  onClick={() => setIsVerifying(false)}
                  className="min-h-[44px] inline-flex items-center justify-center px-4 py-2 rounded-[6px] bg-[#0073E6] hover:bg-[#1C49C2] text-white text-[12px] font-ui font-semibold shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0073E6] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#111722] transition-colors"
                >
                  Full Public Registry →
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
