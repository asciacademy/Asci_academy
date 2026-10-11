"use client"

import React from "react"
import Link from "next/link"

export function StitchLandingBento() {
  return (
    <section className="py-20 sm:py-28 bg-surface dark:bg-background">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-fixed text-primary text-xs font-bold">
            <span className="material-symbols-outlined text-[16px]">layers</span>
            <span>The 6 Pillars of Engineering Mastery</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-on-surface tracking-tight">
            An End-to-End Operating System Built for High-Performance Software Engineers.
          </h2>
          <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
            From algorithmic problem-solving to distributed consensus, production hackathons, and cryptographic diplomas — everything you need in one unified ecosystem.
          </p>
        </div>

        {/* Bento Grid: Asymmetrical Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
          {/* Card 1: Practice & DSA Arena (7 cols) */}
          <div className="lg:col-span-7 bg-surface-container-lowest dark:bg-card rounded-3xl p-7 sm:p-9 shadow-xs border border-outline-variant/30 flex flex-col justify-between relative overflow-hidden group hover:shadow-md transition-all">
            <div className="absolute top-0 right-0 w-80 h-80 bg-primary/10 rounded-full blur-3xl pointer-events-none"></div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-primary-fixed text-primary font-mono text-xs font-bold">
                  01 • COMPILER WORKBENCH
                </span>
                <span className="text-xs text-tertiary font-bold flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-tertiary animate-pulse"></span>
                  Zero-Latency Sandbox
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-on-surface group-hover:text-primary transition-colors">
                Practice &amp; DSA Arena with Real-time Visualizers
              </h3>

              <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed max-w-xl">
                Tackle 474+ curated problems categorized from Striver&apos;s A2Z and Blind 75. Inspect recursive frame allocations in <strong className="text-on-surface">CallStackDive</strong> and detect memory leaks with <strong className="text-on-surface">RamInspector</strong>.
              </p>

              {/* Mini visualizer pill row */}
              <div className="flex flex-wrap gap-2 pt-2">
                <span className="px-3 py-1 rounded-full bg-surface-container-low dark:bg-muted text-on-surface text-xs font-semibold">
                  CallStackDive
                </span>
                <span className="px-3 py-1 rounded-full bg-surface-container-low dark:bg-muted text-on-surface text-xs font-semibold">
                  RAMInspector
                </span>
                <span className="px-3 py-1 rounded-full bg-surface-container-low dark:bg-muted text-on-surface text-xs font-semibold">
                  BigORacer
                </span>
                <span className="px-3 py-1 rounded-full bg-surface-container-low dark:bg-muted text-on-surface text-xs font-semibold">
                  Multi-Language Compiler
                </span>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-outline-variant/20 flex items-center justify-between">
              <span className="text-xs text-on-surface-variant font-medium">
                Includes Python, Java 21, and TypeScript
              </span>
              <Link
                href="/dsa"
                className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline"
              >
                <span>Launch DSA Arena</span>
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </Link>
            </div>
          </div>

          {/* Card 2: Axel AI Studio (5 cols) */}
          <div className="lg:col-span-5 bg-surface-container-lowest dark:bg-card rounded-3xl p-7 sm:p-9 shadow-xs border border-outline-variant/30 flex flex-col justify-between relative overflow-hidden group hover:shadow-md transition-all">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container text-xs font-bold">
                  02 • 24/7 SOCRATIC MENTOR
                </span>
                <span className="text-lg">⚡</span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-on-surface group-hover:text-primary transition-colors">
                Axel R4X Embodied 3D AI
              </h3>

              <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                Axel doesn&apos;t just spit answers — he prompts you with Socratic questions to discover optimal O(log N) boundaries on your own. Featuring 4 emotional states that celebrate when you pass 100% testcases.
              </p>

              {/* Status preview */}
              <div className="p-3.5 rounded-2xl bg-surface-container-low dark:bg-muted text-xs space-y-1.5 border border-outline-variant/20">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-on-surface">Kinematics: 60fps Synced</span>
                  <span className="text-tertiary font-bold">14ms Latency</span>
                </div>
                <p className="text-on-surface-variant italic">
                  &ldquo;I noticed your recursive tree creates O(H) stack depth. Want to inspect heap vs stack allocation?&rdquo;
                </p>
              </div>
            </div>

            <div className="pt-6 mt-4 border-t border-outline-variant/20 flex items-center justify-between">
              <span className="text-xs text-on-surface-variant font-medium">
                Live Robotics Core
              </span>
              <Link
                href="/axel"
                className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline"
              >
                <span>Talk with Axel</span>
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </Link>
            </div>
          </div>

          {/* Card 3: Dual Verifiable Credentials (5 cols) */}
          <div className="lg:col-span-5 bg-surface-container-lowest dark:bg-card rounded-3xl p-7 sm:p-9 shadow-xs border border-outline-variant/30 flex flex-col justify-between relative overflow-hidden group hover:shadow-md transition-all">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed text-xs font-bold">
                  03 • ON-CHAIN PROOF
                </span>
                <span className="material-symbols-outlined text-[20px] text-tertiary">verified_user</span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-on-surface group-hover:text-primary transition-colors">
                Dual Verifiable Cryptographic Credentials
              </h3>

              <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                Official honors certification co-issued with Gravit Systems. ISO/IEC 17024 compliant with immutable SHA-256 block ledger hashes and QR instant verification.
              </p>

              <div className="p-3 rounded-xl bg-surface-container-low dark:bg-muted font-mono text-[11px] text-on-surface font-semibold flex items-center justify-between">
                <span>GRV-ASCI-2026-X89F2A1B</span>
                <span className="text-tertiary">Block #18,924,102</span>
              </div>
            </div>

            <div className="pt-6 mt-4 border-t border-outline-variant/20 flex items-center justify-between">
              <span className="text-xs text-on-surface-variant font-medium">
                LinkedIn 1-Click Sync
              </span>
              <Link
                href="/certificates"
                className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline"
              >
                <span>Inspect Ledger</span>
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </Link>
            </div>
          </div>

          {/* Card 4: Career & Placement Intelligence (7 cols) */}
          <div className="lg:col-span-7 bg-surface-container-lowest dark:bg-card rounded-3xl p-7 sm:p-9 shadow-xs border border-outline-variant/30 flex flex-col justify-between relative overflow-hidden group hover:shadow-md transition-all">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-primary-fixed text-primary text-xs font-bold">
                  04 • DIRECT HIRING
                </span>
                <span className="text-xs font-bold text-tertiary">₹45.0 LPA Highest Grant</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-on-surface group-hover:text-primary transition-colors">
                Career &amp; Placement Intelligence with Top 5% Pass
              </h3>

              <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed max-w-xl">
                Earn the ASCI Verified Talent Badge by clearing the 30-min DSA Diagnostic to completely skip HR screening. Includes a FAANG ATS resume parser and direct recruiter callbacks within 72 hours.
              </p>

              {/* Micro Metrics Grid */}
              <div className="grid grid-cols-3 gap-3 pt-2">
                <div className="p-3 rounded-xl bg-surface-container-low dark:bg-muted text-center">
                  <span className="text-base sm:text-lg font-bold text-primary block">14,280+</span>
                  <span className="text-[10px] text-on-surface-variant">Placed</span>
                </div>
                <div className="p-3 rounded-xl bg-surface-container-low dark:bg-muted text-center">
                  <span className="text-base sm:text-lg font-bold text-on-surface block">₹14.8 LPA</span>
                  <span className="text-[10px] text-on-surface-variant">Average CTC</span>
                </div>
                <div className="p-3 rounded-xl bg-surface-container-low dark:bg-muted text-center">
                  <span className="text-base sm:text-lg font-bold text-tertiary block">4,800+</span>
                  <span className="text-[10px] text-on-surface-variant">Open Roles</span>
                </div>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-outline-variant/20 flex items-center justify-between">
              <span className="text-xs text-on-surface-variant font-medium">
                Google, Microsoft, Razorpay, CRED Direct Pipelines
              </span>
              <Link
                href="/career"
                className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline"
              >
                <span>Browse Tech Roles</span>
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </Link>
            </div>
          </div>

          {/* Card 5: Compete & Hackathons (6 cols) */}
          <div className="lg:col-span-6 bg-surface-container-lowest dark:bg-card rounded-3xl p-7 sm:p-9 shadow-xs border border-outline-variant/30 flex flex-col justify-between relative overflow-hidden group hover:shadow-md transition-all">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container text-xs font-bold">
                  05 • NATIONAL HACKSPRINTS
                </span>
                <span className="text-xs text-error font-bold flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-error animate-ping"></span>
                  ₹15L Pool
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-on-surface group-hover:text-primary transition-colors">
                National Engineering Hackathons &amp; Live Sprints
              </h3>

              <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                Form teams of 1 to 4 members with automated collegiate matchmaking across IITs, BITS, and NITs. Compete in proctored challenges with live digital countdown matrices.
              </p>
            </div>

            <div className="pt-6 mt-4 border-t border-outline-variant/20 flex items-center justify-between">
              <span className="text-xs text-on-surface-variant font-medium">
                28,450+ Registered Coders
              </span>
              <Link
                href="/competitions"
                className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline"
              >
                <span>View Hackathons</span>
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </Link>
            </div>
          </div>

          {/* Card 6: Learn & Masterclass Catalog (6 cols) */}
          <div className="lg:col-span-6 bg-surface-container-lowest dark:bg-card rounded-3xl p-7 sm:p-9 shadow-xs border border-outline-variant/30 flex flex-col justify-between relative overflow-hidden group hover:shadow-md transition-all">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-primary-fixed text-primary text-xs font-bold">
                  06 • 47+ MASTER TRACKS
                </span>
                <span className="text-xs text-on-surface-variant font-medium">100% Free Core Access</span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-on-surface group-hover:text-primary transition-colors">
                Industry-Grade Curricula &amp; Systems Roadmaps
              </h3>

              <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                Step-by-step masterclasses spanning Java 21 LTS concurrency, distributed key-value storage, Agentic RAG, and Next.js 16 full-stack engineering.
              </p>
            </div>

            <div className="pt-6 mt-4 border-t border-outline-variant/20 flex items-center justify-between">
              <span className="text-xs text-on-surface-variant font-medium">
                Hands-on Labs in Every Module
              </span>
              <Link
                href="/courses"
                className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline"
              >
                <span>Explore Catalog</span>
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
