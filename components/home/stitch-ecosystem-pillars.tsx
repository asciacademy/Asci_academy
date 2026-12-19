"use client"

import React, { useState } from "react"
import Link from "next/link"

export function StitchEcosystemPillars() {
  const [activeTab, setActiveTab] = useState<"all" | "learn" | "practice" | "build" | "compete" | "career">("all")

  const tabs = [
    { id: "all", label: "All Tracks" },
    { id: "learn", label: "Pillar 1: Learn" },
    { id: "practice", label: "Pillar 2: Practice" },
    { id: "build", label: "Pillar 3: Build" },
    { id: "compete", label: "Pillar 4: Compete" },
    { id: "career", label: "Pillar 5: Career" },
  ] as const

  return (
    <section className="space-y-5" id="pillars-grid">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
        <div>
          <span className="text-xs uppercase tracking-wider text-primary font-bold">
            Systematic Curriculum
          </span>
          <h2 className="text-xl sm:text-2xl font-bold text-on-surface">
            Explore Ecosystem Pillars
          </h2>
        </div>

        {/* Pillar Filter Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full no-scrollbar">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                  isActive
                    ? "bg-primary-container text-white shadow-xs"
                    : "bg-surface-container-lowest dark:bg-card hover:bg-surface-container-high text-on-surface-variant font-medium border border-outline-variant/30"
                }`}
              >
                {tab.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Tabbed Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
        {/* Card A: Course Track (Learn) - 6 cols */}
        {(activeTab === "all" || activeTab === "learn") && (
          <div className="md:col-span-6 rounded-2xl bg-surface-container-lowest dark:bg-card p-6 shadow-xs border border-outline-variant/30 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-surface-container-high dark:bg-muted text-on-surface-variant text-xs font-semibold">
                  Pillar 1: Learn
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed text-xs font-bold">
                  +500 XP Award
                </span>
              </div>

              <div>
                <h3 className="text-lg font-bold text-on-surface">
                  Modern C++ & Rust Systems Programming
                </h3>
                <p className="text-xs sm:text-sm text-on-surface-variant mt-1.5 leading-relaxed">
                  Zero-cost abstractions, memory lifecycles, Tokio async runtime, and Linux eBPF telemetry with real benchmarks.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2 py-2">
                <div className="p-2.5 rounded-xl bg-surface-container-low dark:bg-muted/40 text-center">
                  <span className="block text-[11px] text-on-surface-variant font-medium">Modules</span>
                  <span className="text-sm font-bold text-on-surface">14</span>
                </div>
                <div className="p-2.5 rounded-xl bg-surface-container-low dark:bg-muted/40 text-center">
                  <span className="block text-[11px] text-on-surface-variant font-medium">Difficulty</span>
                  <span className="text-sm font-bold text-primary">Advanced</span>
                </div>
                <div className="p-2.5 rounded-xl bg-surface-container-low dark:bg-muted/40 text-center">
                  <span className="block text-[11px] text-on-surface-variant font-medium">Projects</span>
                  <span className="text-sm font-bold text-on-surface">3 Kernels</span>
                </div>
              </div>
            </div>

            <div className="pt-4 flex items-center justify-between border-t border-outline-variant/30 mt-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-primary-fixed flex items-center justify-center text-primary font-bold text-xs">
                  LF
                </div>
                <span className="text-xs text-on-surface font-medium">
                  Instructor: ex-Linux Foundation
                </span>
              </div>
              <Link
                href="/courses/systems-cpp-rust"
                className="px-5 py-2 rounded-full bg-primary-container hover:bg-primary text-white text-xs font-semibold transition-colors"
              >
                Enroll Track
              </Link>
            </div>
          </div>
        )}

        {/* Card B: Practice POTD (Practice) - 6 cols */}
        {(activeTab === "all" || activeTab === "practice") && (
          <div className="md:col-span-6 rounded-2xl bg-surface-container-lowest dark:bg-card p-6 shadow-xs border border-outline-variant/30 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-primary-fixed/50 text-primary text-xs font-semibold">
                  Pillar 2: Practice (POTD)
                </span>
                <div className="flex items-center gap-1 text-xs text-secondary font-bold">
                  <span>🔥</span>
                  <span>150 XP Today</span>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-bold text-on-surface">
                  Problem of the Day: Invert Binary Tree & Optimize Call Stack
                </h3>
                <p className="text-xs sm:text-sm text-on-surface-variant mt-1.5 leading-relaxed">
                  Revisit tree inversion with O(1) auxiliary space constraint using Morris traversal and live frame stack inspection.
                </p>
              </div>

              {/* Code Run Matrix snippet preview */}
              <div className="p-3 rounded-xl bg-surface-container-low dark:bg-muted/40 font-mono text-xs text-on-surface space-y-1 border border-outline-variant/20">
                <div className="flex items-center justify-between text-on-surface-variant text-[11px]">
                  <span>{`// Morris Inorder Traversal Preview`}</span>
                  <span className="text-tertiary font-bold flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-tertiary" /> 73% Success Rate
                  </span>
                </div>
                <p className="text-primary truncate">TreeNode* curr = root, *pre = nullptr;</p>
                <p className="text-on-surface-variant truncate">while (curr != nullptr) &#123; /* thread node */ &#125;</p>
              </div>
            </div>

            <div className="pt-4 flex items-center justify-between border-t border-outline-variant/30 mt-4">
              <span className="text-xs text-on-surface-variant">
                <strong className="text-on-surface">4,120</strong> students solved today
              </span>
              <Link
                href="/dsa/invert-binary-tree"
                className="px-5 py-2 rounded-full bg-secondary-container hover:bg-secondary-fixed text-on-secondary-container text-xs font-bold transition-colors"
              >
                Solve Challenge
              </Link>
            </div>
          </div>
        )}

        {/* Card C: Career & Mock Interviews - 6 cols */}
        {(activeTab === "all" || activeTab === "career") && (
          <div className="md:col-span-6 rounded-2xl bg-surface-container-lowest dark:bg-card p-6 shadow-xs border border-outline-variant/30 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-surface-container-high dark:bg-muted text-on-surface-variant text-xs font-semibold">
                  Pillar 5: Career & Jobs
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed text-xs font-bold">
                  Free ATS Scan
                </span>
              </div>

              <div>
                <h3 className="text-lg font-bold text-on-surface">
                  ATS Resume Optimizer & Tech Mock Interviews
                </h3>
                <p className="text-xs sm:text-sm text-on-surface-variant mt-1.5 leading-relaxed">
                  Benchmark your GitHub commit graph, portfolio capstones, and resume against FAANG and tier-1 unicorn hiring rubrics.
                </p>
              </div>

              <div className="flex items-center gap-3 p-3 rounded-xl bg-surface-container-low dark:bg-muted/40 border border-outline-variant/20">
                <div className="w-12 h-12 rounded-xl bg-surface-container-lowest dark:bg-card flex items-center justify-center text-primary shadow-xs">
                  <span className="material-symbols-outlined text-[24px]">contact_page</span>
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-on-surface font-semibold">AI Match Score: 92/100</span>
                    <span className="text-tertiary font-bold">FAANG Ready</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-surface-container-highest mt-1 overflow-hidden">
                    <div className="h-full bg-tertiary rounded-full" style={{ width: "92%" }} />
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 flex items-center justify-between border-t border-outline-variant/30 mt-4">
              <span className="text-xs text-on-surface-variant">
                Mentors from Google, Uber & Gravit
              </span>
              <Link
                href="/career"
                className="px-5 py-2 rounded-full bg-surface-container-low hover:bg-surface-container-high text-on-surface text-xs font-semibold transition-colors border border-outline-variant/20"
              >
                Book 1-on-1 Mock
              </Link>
            </div>
          </div>
        )}

        {/* Card D: Verifiable Gravit Credential Card - 6 cols */}
        {(activeTab === "all" || activeTab === "build" || activeTab === "compete") && (
          <div className="md:col-span-6 rounded-2xl bg-surface-container-lowest dark:bg-card p-6 shadow-xs border border-outline-variant/30 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed text-xs font-semibold">
                  Verified Credential
                </span>
                <span className="font-mono text-xs text-on-surface-variant">
                  ID: ASCI-2026-GRAVIT-994
                </span>
              </div>

              <div>
                <h3 className="text-lg font-bold text-on-surface">
                  Gravit Dual-Issuance Verifiable Credential
                </h3>
                <p className="text-xs sm:text-sm text-on-surface-variant mt-1.5 leading-relaxed">
                  Earn an on-chain, verifiable talent transcript endorsed by industry leadership. Automatically attached to recruiter discovery pipelines.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-surface-container-low dark:bg-muted/40 flex items-center justify-between border border-outline-variant/20">
                <div className="space-y-0.5">
                  <span className="text-[11px] text-on-surface-variant block">Executive Sign-off</span>
                  <div className="text-sm font-bold text-on-surface">C. Mokshagna Theja</div>
                  <span className="text-xs text-primary font-medium">CEO & Chief Architect, Gravit</span>
                </div>
                <div className="w-14 h-14 bg-surface-container-lowest dark:bg-card p-1.5 rounded-xl shadow-xs flex flex-col items-center justify-center border border-outline-variant/20">
                  <span className="material-symbols-outlined text-on-surface text-[32px]">qr_code_2</span>
                </div>
              </div>
            </div>

            <div className="pt-4 flex items-center justify-between border-t border-outline-variant/30 mt-4">
              <div className="flex items-center gap-1.5 text-tertiary text-xs font-semibold">
                <span className="material-symbols-outlined text-[16px]">verified_user</span>
                <span>Cryptographically Secured</span>
              </div>
              <Link
                href="/certificates"
                className="px-5 py-2 rounded-full bg-primary-container hover:bg-primary text-white text-xs font-semibold transition-colors"
              >
                Verify Badge Sample
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
