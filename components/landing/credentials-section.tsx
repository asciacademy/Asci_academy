"use client"

import React, { useState } from "react"
import Link from "next/link"
import {
  ShieldCheck,
  CheckCircle2,
  ExternalLink,
  Award,
  Sparkles,
  QrCode,
  ArrowRight,
  Copy,
  Check,
  FileCheck,
  Lock,
} from "lucide-react"

export function LandingCredentialsSection() {
  const [copied, setCopied] = useState(false)
  const [isVerifying, setIsVerifying] = useState(false)
  const [verifiedState, setVerifiedState] = useState(true)

  const handleCopyHash = () => {
    navigator.clipboard.writeText("ASCI-AI-2026-8842X")
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleVerify = () => {
    setIsVerifying(true)
    setTimeout(() => {
      setIsVerifying(false)
      setVerifiedState(true)
    }, 700)
  }

  // Small skill badges (Exact specification)
  const SKILL_BADGES = [
    {
      id: "ast-parsing",
      title: "AST Code Parsing",
      level: "Level 3 Verified",
      color: "bg-[#1C49C2]",
      desc: "Static analysis and syntactic tree manipulation",
    },
    {
      id: "raft-consensus",
      title: "Raft Consensus",
      level: "Capstone Verified",
      color: "bg-[#0D6EFD]",
      desc: "Distributed leader election & WAL replication",
    },
    {
      id: "big-o-telemetry",
      title: "Big-O Invariants",
      level: "Top 5% Talent Pass",
      color: "bg-[#0D6EFD]",
      desc: "Sub-25ms algorithmic invariant verification",
    },
    {
      id: "rag-systems",
      title: "RAG & Vector Embeddings",
      level: "Benchmark Verified",
      color: "bg-[#7C3AED]",
      desc: "Dense semantic search & hybrid cross-encoding",
    },
    {
      id: "socket-gateway",
      title: "High-Concurrency Sockets",
      level: "Systems Verified",
      color: "bg-[#1C49C2]",
      desc: "Go WebSocket multiplexing with Redis pub/sub",
    },
    {
      id: "rls-security",
      title: "Multi-Tenant RLS",
      level: "Full-Stack Verified",
      color: "bg-[#1C49C2]",
      desc: "Postgres row-level security & transactional safety",
    },
  ]

  return (
    <section id="credentials" className="py-20 sm:py-24 lg:py-28 bg-white border-b border-[#E2E8F0]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-12 space-y-12 sm:space-y-16">
        
        {/* ==================================================
            1. SECTION HEADER (Exact Specification)
            ================================================== */}
        <div className="max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#DEEDFC] dark:bg-[#161D2B] text-[#1C49C2] dark:text-[#38BDF8] text-xs font-mono font-bold uppercase tracking-wider">
            CREDENTIALS &amp; PROOF OF WORK
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0F172A] dark:text-[#EDEDED] leading-[1.15]">
            Complete courses. Build projects. Earn verified credentials.
          </h2>
          <p className="text-base sm:text-lg text-[#475569] dark:text-[#94A3B8] leading-relaxed font-normal">
            Paper certificates can be exaggerated. Every credential issued by ASCI Academy is cryptographically signed, linked to real code telemetry, and instantly verifiable by engineering hiring managers.
          </p>
        </div>

        {/* ==================================================
            2. PREMIUM CERTIFICATE PREVIEW (Exact Specification)
            ASCI Academy | Student Name | AI Engineering Foundations
            Credential ID | Issue Date | Skills | Verification QR | CTA
            ================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left 8 Cols: Premium Certificate Canvas */}
          <div className="lg:col-span-8 bg-[#FAF7F2] rounded-3xl border-2 border-[#0D6EFD]/40 p-6 sm:p-10 lg:p-12 shadow-[0_16px_50px_rgba(0,0,0,0.06)] relative overflow-hidden select-none">
            
            {/* Subtle Security Guilloche Pattern & Watermark Background */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#1C49C2_1px,transparent_1px)] [background-size:16px_16px]" />
            <div className="absolute -right-16 -bottom-16 w-64 h-64 rounded-full bg-[#0D6EFD]/10 blur-2xl pointer-events-none" />

            <div className="relative z-10 space-y-8">
              
              {/* Certificate Top Header */}
              <div className="flex items-center justify-between pb-6 border-b border-[#0D6EFD]/30">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#1C49C2] text-white flex items-center justify-center font-mono font-extrabold text-lg shadow-xs">
                    A
                  </div>
                  <div>
                    <h3 className="font-bold text-base sm:text-lg text-[#0F172A] tracking-wider uppercase font-sans">
                      ASCI Academy
                    </h3>
                    <p className="text-[11px] text-[#64748B] font-mono">
                      Academy of Software Craft &amp; Intelligence
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0D6EFD]/20 border border-[#0D6EFD]/40 text-[#854D0E] font-mono text-[11px] font-bold">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Verified Credential</span>
                </div>
              </div>

              {/* Certificate Body: Student Name & Course */}
              <div className="space-y-4 py-2 text-center sm:text-left">
                <span className="text-xs font-mono uppercase tracking-widest text-[#64748B]">
                  This is to certify that
                </span>

                {/* Student Name */}
                <h4 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0F172A] tracking-tight font-sans font-bold">
                  Aarav Sharma
                </h4>

                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed max-w-xl">
                  has successfully demonstrated mastery and submitted production-grade capstone implementations in
                </p>

                {/* Course Title */}
                <div className="inline-block">
                  <h5 className="text-lg sm:text-xl font-bold text-[#1C49C2] tracking-tight bg-[#DEEDFC]/50 px-3 py-1 rounded-lg border border-[#DEEDFC]">
                    AI Engineering Foundations
                  </h5>
                </div>
              </div>

              {/* Skills Verified List */}
              <div className="space-y-2 pt-2">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#64748B] block">
                  Demonstrated Competencies &amp; Telemetry:
                </span>
                <div className="flex flex-wrap gap-2">
                  {["Python", "Machine Learning", "LLMs", "AI Agents", "PyTorch"].map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-md bg-white border border-[#E2E8F0] text-xs font-mono font-semibold text-[#0F172A] shadow-2xs"
                    >
                      ✓ {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Certificate Bottom Strip: ID, Date, Verification QR */}
              <div className="pt-6 border-t border-[#0D6EFD]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                
                {/* Meta details */}
                <div className="space-y-1 text-xs font-mono">
                  <div className="flex items-center gap-2">
                    <span className="text-[#64748B]">Credential ID:</span>
                    <strong className="text-[#0F172A] font-bold">ASCI-AI-2026-8842X</strong>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[#64748B]">Issue Date:</span>
                    <strong className="text-[#0F172A]">OCTOBER 24, 2026</strong>
                  </div>
                  <div className="flex items-center gap-2 text-[11px] text-[#0D6EFD]">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Cryptographic Signature Valid</span>
                  </div>
                </div>

                {/* Verification QR Representation */}
                <div className="flex items-center gap-3 shrink-0">
                  <div className="p-2 rounded-xl bg-white border border-[#0D6EFD]/40 shadow-2xs flex flex-col items-center justify-center">
                    {/* Stylized QR Box */}
                    <div className="w-16 h-16 bg-[#0F172A] rounded-lg p-1.5 flex flex-col justify-between">
                      <div className="flex justify-between">
                        <div className="w-4 h-4 bg-white rounded-xs p-0.5"><div className="w-full h-full bg-[#0F172A]" /></div>
                        <div className="w-4 h-4 bg-white rounded-xs p-0.5"><div className="w-full h-full bg-[#0F172A]" /></div>
                      </div>
                      <div className="w-full h-1 bg-white/40 rounded-full" />
                      <div className="flex justify-between">
                        <div className="w-4 h-4 bg-white rounded-xs p-0.5"><div className="w-full h-full bg-[#0F172A]" /></div>
                        <div className="w-2.5 h-2.5 bg-white rounded-xs" />
                      </div>
                    </div>
                  </div>
                  <div className="text-[11px] font-mono text-[#64748B]">
                    <span className="font-bold text-[#0F172A] block">Instant Verification</span>
                    <span>Scan with mobile</span>
                  </div>
                </div>

              </div>

            </div>
          </div>

          {/* Right 4 Cols: Verification Action & Authenticity Panel */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Verification CTA Card */}
            <div className="bg-white rounded-2xl border border-[#E2E8F0] p-6 shadow-xs space-y-5">
              <div className="space-y-1">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#1C49C2]">
                  PUBLIC AUDIT TRAIL
                </span>
                <h3 className="text-base font-bold text-[#0F172A]">
                  Zero Fraud. Pure Code Proof.
                </h3>
                <p className="text-xs text-[#475569] leading-relaxed">
                  Companies don&apos;t have to take a candidate&apos;s word for it. Every ASCI credential resolves to an immutable evaluation record showing all passed test suites.
                </p>
              </div>

              <div className="p-3 rounded-xl bg-[#FAF8FF] border border-[#DEEDFC] text-xs font-mono space-y-1.5">
                <div className="flex items-center justify-between text-[#64748B]">
                  <span>Credential Hash:</span>
                  <button
                    onClick={handleCopyHash}
                    className="text-[#1C49C2] hover:underline flex items-center gap-1 cursor-pointer font-bold"
                  >
                    {copied ? <Check className="w-3 h-3 text-[#0D6EFD]" /> : <Copy className="w-3 h-3" />}
                    <span>{copied ? "Copied" : "Copy"}</span>
                  </button>
                </div>
                <div className="text-[11px] text-[#0F172A] truncate font-bold">
                  sha256:9b2d...471e8842x
                </div>
              </div>

              {/* CTA Button: Verify Credential */}
              <button
                onClick={handleVerify}
                disabled={isVerifying}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#1C49C2] hover:bg-[#0D6EFD] text-white text-xs font-bold transition-all shadow-[0_2px_12px_rgba(28,73,194,0.22)] active:scale-95 cursor-pointer disabled:opacity-50"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>{isVerifying ? "Verifying Telemetry..." : "Verify Credential"}</span>
              </button>

              {verifiedState && (
                <div className="p-3 rounded-xl bg-[#DEEDFC] border border-[#C5D9F2] flex items-start gap-2 text-xs text-[#005BB5]">
                  <CheckCircle2 className="w-4 h-4 text-[#0D6EFD] shrink-0 mt-0.5" />
                  <span>
                    Cryptographically valid • Verified on ASCI Public Registry with 42/42 test invariants confirmed.
                  </span>
                </div>
              )}
            </div>

            {/* Quick Share integrations */}
            <div className="p-4 rounded-2xl bg-white border border-[#E2E8F0] shadow-2xs flex items-center justify-between text-xs">
              <span className="text-[#64748B] font-mono">1-Click Add to LinkedIn</span>
              <span className="text-[#1C49C2] font-bold font-mono">Official Partner</span>
            </div>

          </div>

        </div>

        {/* ==================================================
            3. SMALL SKILL BADGES (Exact Specification)
            ================================================== */}
        <div className="space-y-4 pt-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-[#64748B]">
              Verifiable Micro-Credentials &amp; Skill Badges
            </h3>
            <span className="text-xs font-mono text-[#1C49C2]">
              Earned through code evaluation
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {SKILL_BADGES.map((badge) => (
              <div
                key={badge.id}
                className="bg-white rounded-xl border border-[#E2E8F0] p-4 shadow-2xs hover:shadow-xs transition-all flex items-start gap-3.5"
              >
                <div
                  className={`w-9 h-9 rounded-lg ${badge.color} text-white flex items-center justify-center shrink-0 shadow-2xs`}
                >
                  <Award className="w-4 h-4" />
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h4 className="text-xs font-bold text-[#0F172A]">
                      {badge.title}
                    </h4>
                    <span className="text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded-sm bg-[#DEEDFC] text-[#1C49C2]">
                      {badge.level}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#64748B] leading-tight">
                    {badge.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
