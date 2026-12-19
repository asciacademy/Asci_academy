"use client"

import React, { useState } from "react"
import Link from "next/link"
import { Award, ShieldCheck, CheckCircle2, ArrowRight, Clock, FileCode } from "lucide-react"

interface CertItem {
  id: string
  title: string
  level: "Basic" | "Intermediate" | "Advanced"
  domain: string
  duration: string
  questions: string
  passRate: string
  skills: string[]
}

const CERTS: CertItem[] = [
  {
    id: "problem-solving",
    title: "Problem Solving (DSA)",
    level: "Intermediate",
    domain: "Algorithms",
    duration: "90 Mins",
    questions: "2 Coding Challenges",
    passRate: "34.2%",
    skills: ["Data Structures", "Dynamic Programming", "Graph Invariants", "Time Complexity"],
  },
  {
    id: "python",
    title: "Python Systems Developer",
    level: "Intermediate",
    domain: "Programming",
    duration: "60 Mins",
    questions: "2 Coding Challenges",
    passRate: "42.8%",
    skills: ["Decorators & Generators", "AsyncIO", "Data Structures", "Memory Profiling"],
  },
  {
    id: "react",
    title: "React & Modern Web Architecture",
    level: "Advanced",
    domain: "Frontend",
    duration: "75 Mins",
    questions: "1 Build Challenge + 1 Bugfix",
    passRate: "38.5%",
    skills: ["Server Components", "State Invariants", "Performance Optimization", "DOM Reconciliation"],
  },
  {
    id: "sql",
    title: "SQL & Database Engineering",
    level: "Intermediate",
    domain: "Databases",
    duration: "60 Mins",
    questions: "3 Complex Queries",
    passRate: "46.1%",
    skills: ["Window Functions", "Index Optimization", "Recursive CTEs", "ACID Isolation"],
  },
]

export function SkillCertifications() {
  const [selectedCert, setSelectedCert] = useState<CertItem>(CERTS[0])

  return (
    <section aria-labelledby="certifications-heading" className="w-full space-y-6">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 border-b border-[#E2E8F0] dark:border-[#1E293B] pb-4">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-[#0D6EFD] uppercase tracking-wider mb-1">
            <Award className="w-3.5 h-3.5" />
            <span>OBJECTIVE SKILL ASSESSMENTS</span>
          </div>
          <h2
            id="certifications-heading"
            className="text-2xl sm:text-[32px] font-bold font-sans text-[#112C4D] dark:text-white tracking-tight"
          >
            Skills speak louder than credentials. Prove yours.
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-[#555555] dark:text-[#94A3B8] max-w-md font-sans">
          Take standard proctored skill tests. Earn cryptographically verifiable badges recognized by tech recruiters worldwide.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        
        {/* ==============================================================
            LEFT 7 COLS: Certification Track Selection (Unstop Style)
        ============================================================== */}
        <div className="lg:col-span-7 space-y-3.5">
          {CERTS.map((cert) => {
            const isSelected = selectedCert.id === cert.id
            return (
              <div
                key={cert.id}
                onClick={() => setSelectedCert(cert)}
                className={`p-4 sm:p-5 rounded-[12px] border transition-all cursor-pointer shadow-card hover:shadow-card-hover ${
                  isSelected
                    ? "border-[#0D6EFD] bg-[#F2F8FE]/60 dark:bg-[#0D6EFD]/10"
                    : "border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#111722] hover:border-[#0D6EFD]/40"
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono font-semibold text-[#0D6EFD]">
                        {cert.domain}
                      </span>
                      <span className="text-[#94A3B8]">•</span>
                      <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-[#F6F8FA] dark:bg-[#0B131F] border border-[#E2E8F0] dark:border-[#1E293B] text-[#64748B] dark:text-[#94A3B8]">
                        {cert.level}
                      </span>
                    </div>
                    <h3 className="font-bold text-base text-[#1C1C1C] dark:text-white font-sans">
                      {cert.title}
                    </h3>
                  </div>

                  <div className="flex items-center gap-4 text-xs font-mono text-[#64748B] dark:text-[#94A3B8]">
                    <div className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{cert.duration}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <FileCode className="w-3.5 h-3.5" />
                      <span>{cert.questions}</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-1.5 pt-3 mt-3 border-t border-[#E2E8F0]/80 dark:border-[#1E293B] text-[11px] font-mono">
                  <span className="text-[#64748B] dark:text-[#94A3B8] mr-1">Skills Assessed:</span>
                  {cert.skills.map((s, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 rounded-[4px] bg-[#F6F8FA] dark:bg-[#0B131F] border border-[#E2E8F0] dark:border-[#1E293B] text-[#64748B] dark:text-[#94A3B8]"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>

        {/* ==============================================================
            RIGHT 5 COLS: Cryptographic Verifiable Certificate Preview
        ============================================================== */}
        <div className="lg:col-span-5">
          <div className="rounded-[14px] border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#0F172A] p-6 shadow-card hover:shadow-card-hover space-y-5 relative overflow-hidden transition-all">
            {/* Top Seal */}
            <div className="flex items-center justify-between border-b border-[#E2E8F0] dark:border-[#1E293B] pb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-[8px] bg-[#F2F8FE] dark:bg-[#0D6EFD]/15 border border-[#DEEDFC] dark:border-[#0D6EFD]/30 text-[#0D6EFD] flex items-center justify-center font-bold">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
                    ACADEMY OF SOFTWARE CRAFT &amp; INTELLIGENCE
                  </div>
                  <div className="text-xs font-semibold text-[#1C1C1C] dark:text-white">
                    Official Skill Certificate
                  </div>
                </div>
              </div>
              <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-[#F3FBF6] border border-[#DEF7EB] text-[#05C165] font-bold">
                VERIFIED
              </span>
            </div>

            {/* Certificate Body */}
            <div className="space-y-3 py-2 text-center">
              <div className="text-xs text-[#64748B] dark:text-[#94A3B8] font-mono">This document certifies that</div>
              <div className="text-xl sm:text-2xl font-bold font-sans text-[#112C4D] dark:text-white">
                Devansh R. Sharma
              </div>
              <div className="text-xs text-[#555555] dark:text-[#94A3B8] max-w-xs mx-auto">
                has successfully passed the proctored assessment for{" "}
                <strong className="text-[#1C1C1C] dark:text-white font-semibold">{selectedCert.title}</strong> with an algorithmic accuracy exceeding 94%.
              </div>
            </div>

            {/* Cryptographic Verification Box */}
            <div className="p-3 rounded-[8px] bg-[#F6F8FA] dark:bg-[#0A0F1D] border border-[#E2E8F0] dark:border-[#1E293B] space-y-1.5 font-mono text-[10px]">
              <div className="flex items-center justify-between text-[#64748B] dark:text-[#94A3B8]">
                <span>CREDENTIAL ID</span>
                <span className="text-[#1C1C1C] dark:text-white font-bold">ASCI-CERT-89241</span>
              </div>
              <div className="flex items-center justify-between text-[#64748B] dark:text-[#94A3B8]">
                <span>VERIFICATION HASH</span>
                <span className="text-[#0D6EFD] font-bold truncate max-w-[170px]">
                  0x7f9a...3c2e81b
                </span>
              </div>
              <div className="flex items-center justify-between text-[#64748B] dark:text-[#94A3B8]">
                <span>PROCTOR STATUS</span>
                <span className="text-[#05C165] font-semibold">Zero-Anomaly Verified ✓</span>
              </div>
            </div>

            {/* Action CTA */}
            <div className="pt-2">
              <Link
                href="/career"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-[9px] bg-[#0D6EFD] hover:bg-[#0B5ED7] text-white font-semibold text-xs sm:text-sm transition-all shadow-card active:scale-[0.98] cursor-pointer"
              >
                <span>Take {selectedCert.title} Assessment</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
