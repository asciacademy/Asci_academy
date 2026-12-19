"use client"

import React, { useState } from "react"
import Link from "next/link"
import { Check, ArrowRight, ShieldCheck, HelpCircle } from "lucide-react"
import { Container } from "@/components/foundation/container"
import { Button } from "@/components/foundation/button"

/**
 * ============================================================================
 * STUDENT PRICING & SCHOLARSHIP PLANS (SECTION 12)
 * ============================================================================
 *
 * Transparent, student-first pricing:
 * - Free Starter (₹0 forever)
 * - Pro Career Cohort (with monthly/yearly discount)
 * - Zero green tokens, obsidian/pearl palette
 */
export function StudentPricingPlans() {
  const [isYearly, setIsYearly] = useState(false)

  return (
    <section
      id="pricing"
      aria-label="Student Pricing and Plans"
      className="py-16 sm:py-24 bg-[#FFFFFF] dark:bg-[#0B0E14] border-b border-[#E7E7E3] dark:border-[#232D3F]"
    >
      <Container size="standard">
        <div className="space-y-12 sm:space-y-14">
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0D6EFD]/10 text-[#0D6EFD] dark:text-[#38BDF8] text-xs font-mono font-bold uppercase tracking-wider">
              <span>TRANSPARENT PRICING</span>
            </div>

            <h2 className="font-sans font-bold text-2xl sm:text-3xl lg:text-4xl text-[#151515] dark:text-[#EDEDED] tracking-tight">
              Simple, transparent plans for every student
            </h2>

            <p className="text-sm sm:text-[15.5px] text-[#666666] dark:text-[#94A3B8] leading-relaxed">
              Start completely free to master the fundamentals, or join live cohorts and 1-on-1 mentor reviews when you are ready to prepare for hiring loops.
            </p>

            {/* Monthly / Yearly Toggle */}
            <div className="pt-2 inline-flex items-center gap-1.5 p-1 rounded-[10px] bg-[#F7F7F5] dark:bg-[#111722] border border-[#E7E7E3] dark:border-[#232D3F]">
              <button
                type="button"
                onClick={() => setIsYearly(false)}
                className={`px-3.5 py-1.5 rounded-[7px] text-xs font-semibold transition-all cursor-pointer ${
                  !isYearly
                    ? "bg-white dark:bg-[#0D6EFD] text-[#151515] dark:text-white shadow-xs"
                    : "text-[#666666] dark:text-[#94A3B8] hover:text-[#151515]"
                }`}
              >
                Monthly Billing
              </button>
              <button
                type="button"
                onClick={() => setIsYearly(true)}
                className={`px-3.5 py-1.5 rounded-[7px] text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                  isYearly
                    ? "bg-white dark:bg-[#0D6EFD] text-[#151515] dark:text-white shadow-xs"
                    : "text-[#666666] dark:text-[#94A3B8] hover:text-[#151515]"
                }`}
              >
                <span>Annual Billing</span>
                <span className="px-1.5 py-0.5 rounded text-[10px] font-mono font-bold bg-[#F59E0B]/15 text-[#D97706] dark:text-[#F59E0B]">
                  Save 30%
                </span>
              </button>
            </div>
          </div>

          {/* 2-Column Pricing Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto items-stretch">
            {/* 1. Free Starter Plan */}
            <div className="p-7 rounded-[16px] border border-[#E7E7E3] dark:border-[#232D3F] bg-white dark:bg-[#111722] flex flex-col justify-between space-y-6 shadow-[0_1px_3px_rgba(0,0,0,0.02)]">
              <div className="space-y-5">
                <div className="space-y-1">
                  <span className="text-xs font-mono uppercase tracking-wider text-[#8A8A8A] font-semibold">
                    Starter Learner
                  </span>
                  <h3 className="text-xl font-bold font-sans text-[#151515] dark:text-[#EDEDED]">
                    Free Forever
                  </h3>
                  <p className="text-xs text-[#666666] dark:text-[#94A3B8] leading-relaxed">
                    Everything you need to master programming fundamentals, DSA patterns, and core full-stack code.
                  </p>
                </div>

                <div className="text-3xl font-extrabold font-sans text-[#151515] dark:text-[#EDEDED]">
                  ₹0{" "}
                  <span className="text-xs font-normal text-[#8A8A8A]">
                    / free forever
                  </span>
                </div>

                <div className="space-y-2.5 pt-4 border-t border-[#F0F0EE] dark:border-[#1E2638]">
                  {[
                    "Full access to 474+ curated DSA challenges",
                    "In-browser multi-language compiler (TypeScript, Python, Go, Rust)",
                    "Core curriculum tracks & video lessons",
                    "Community discussions and peer study groups",
                    "Axel AI basic Socratic debugging assistance",
                  ].map((feat) => (
                    <div key={feat} className="flex items-start gap-2.5 text-xs text-[#555555] dark:text-[#94A3B8]">
                      <Check className="w-4 h-4 text-[#0D6EFD] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-2">
                <Button
                  variant="secondary"
                  size="lg"
                  href="/signup"
                  className="w-full justify-center"
                >
                  Start Learning Free
                </Button>
              </div>
            </div>

            {/* 2. Pro Career Cohort */}
            <div className="p-7 rounded-[16px] border-2 border-[#0D6EFD] dark:border-[#38BDF8] bg-white dark:bg-[#111722] flex flex-col justify-between space-y-6 shadow-[0_8px_30px_rgba(0,115,230,0.08)] relative">
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono uppercase tracking-wider text-[#0D6EFD] dark:text-[#38BDF8] font-bold">
                    Pro Career Cohort
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#0D6EFD]/10 text-[#0D6EFD] dark:text-[#38BDF8] font-bold">
                    MOST POPULAR
                  </span>
                </div>

                <div className="space-y-1">
                  <h3 className="text-xl font-bold font-sans text-[#151515] dark:text-[#EDEDED]">
                    Placement &amp; Capstone Track
                  </h3>
                  <p className="text-xs text-[#666666] dark:text-[#94A3B8] leading-relaxed">
                    Live instructor cohorts, 1-on-1 weekly code reviews, and direct hiring partner referrals.
                  </p>
                </div>

                <div className="text-3xl font-extrabold font-sans text-[#151515] dark:text-[#EDEDED]">
                  {isYearly ? "₹1,749" : "₹2,499"}{" "}
                  <span className="text-xs font-normal text-[#8A8A8A]">
                    / month {isYearly ? "(billed annually)" : ""}
                  </span>
                </div>

                <div className="space-y-2.5 pt-4 border-t border-[#F0F0EE] dark:border-[#1E2638]">
                  {[
                    "Everything in Free, plus:",
                    "Weekly live cohort studios with staff engineers",
                    "1-on-1 code reviews on production capstones",
                    "Cryptographically verified ISO/IEC credential ledger",
                    "ATS resume optimizer & technical interview simulator",
                    "Top 5% Talent Pass & direct referral to hiring partners",
                  ].map((feat) => (
                    <div key={feat} className="flex items-start gap-2.5 text-xs text-[#555555] dark:text-[#94A3B8]">
                      <Check className="w-4 h-4 text-[#0D6EFD] dark:text-[#38BDF8] shrink-0 mt-0.5" />
                      <span className={feat.startsWith("Everything") ? "font-semibold text-[#151515] dark:text-[#EDEDED]" : ""}>
                        {feat}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-2">
                <Button
                  variant="primary"
                  size="lg"
                  href="/signup?plan=pro"
                  className="w-full justify-center shadow-[0_2px_8px_rgba(0,115,230,0.2)]"
                  rightIcon={<ArrowRight className="w-4 h-4" />}
                >
                  Enroll in Pro Cohort
                </Button>
              </div>
            </div>
          </div>

          {/* Scholarship & Guarantee Notice */}
          <div className="text-center pt-2">
            <p className="text-xs font-mono text-[#8A8A8A]">
              Merit-based scholarships available for collegiate hackathon winners • 14-day refund guarantee if not completely satisfied
            </p>
          </div>
        </div>
      </Container>
    </section>
  )
}
