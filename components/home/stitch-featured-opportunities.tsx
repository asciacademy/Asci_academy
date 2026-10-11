"use client"

import React from "react"
import Link from "next/link"

export function StitchFeaturedOpportunities() {
  return (
    <section className="space-y-4" id="hackathons">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-on-surface">
            Featured Opportunities & Flagship Tracks
          </h2>
          <p className="text-xs sm:text-sm text-on-surface-variant">
            Live competitive arena events, certifications, and high-impact tracks
          </p>
        </div>
        <Link
          href="/competitions"
          className="text-xs sm:text-sm text-primary font-semibold flex items-center gap-1 hover:underline"
        >
          <span>View all opportunities</span>
          <span className="material-symbols-outlined text-[18px]">chevron_right</span>
        </Link>
      </div>

      {/* 4 Unstop-Style Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Flagship Hackathon */}
        <div className="rounded-2xl bg-surface-container-lowest dark:bg-card p-5 shadow-xs border border-outline-variant/30 flex flex-col justify-between hover:shadow-md transition-all hover:-translate-y-1">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-0.5 rounded-full bg-error-container text-on-error-container text-xs font-semibold flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-error animate-pulse" />
                <span>8 Days Left</span>
              </span>
              <span className="text-xs text-on-surface-variant font-medium">Competitive</span>
            </div>

            <div className="w-12 h-12 rounded-xl bg-primary-fixed flex items-center justify-center text-primary">
              <span className="material-symbols-outlined text-[26px]">terminal</span>
            </div>

            <div>
              <h3 className="text-base font-bold text-on-surface line-clamp-1">
                ASCI GenAI HackSprint 2026
              </h3>
              <p className="text-xs text-on-surface-variant line-clamp-2 mt-1 leading-relaxed">
                Build autonomous multimodality agents with real-world industry problem statements.
              </p>
            </div>

            <div className="p-3 rounded-xl bg-surface-container-low dark:bg-muted/40 flex items-center justify-between">
              <span className="text-xs text-on-surface-variant font-medium">Prize Pool:</span>
              <span className="text-base font-bold text-tertiary">₹5,00,000</span>
            </div>

            <div className="text-xs text-on-surface-variant flex items-center gap-1">
              <span className="material-symbols-outlined text-[16px] text-primary">verified</span>
              <span>Partners: Gravit & Tech Leaders</span>
            </div>
          </div>

          <Link
            href="/competitions/hackathon-2026"
            className="mt-4 w-full py-2.5 rounded-full bg-primary-container hover:bg-primary text-white text-xs font-semibold transition-colors flex items-center justify-center"
          >
            Register Free
          </Link>
        </div>

        {/* Card 2: Interactive DSA Arena Spotlight */}
        <div className="rounded-2xl bg-surface-container-lowest dark:bg-card p-5 shadow-xs border border-outline-variant/30 flex flex-col justify-between hover:shadow-md transition-all hover:-translate-y-1">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed text-xs font-bold">
                Free Interactive
              </span>
              <span className="text-xs text-tertiary font-bold">+150 XP</span>
            </div>

            <div className="w-12 h-12 rounded-xl bg-secondary-container flex items-center justify-center text-on-secondary-container">
              <span className="material-symbols-outlined text-[26px]">developer_board</span>
            </div>

            <div>
              <h3 className="text-base font-bold text-on-surface line-clamp-1">
                CallStackDive & BigORacer
              </h3>
              <p className="text-xs text-on-surface-variant line-clamp-2 mt-1 leading-relaxed">
                Live RAM inspector and time complexity simulator for recursion, heaps, and graphs.
              </p>
            </div>

            <div className="p-3 rounded-xl bg-surface-container-low dark:bg-muted/40 flex items-center justify-between">
              <span className="text-xs text-on-surface-variant font-medium">Sandbox Level:</span>
              <span className="text-xs font-bold text-on-surface">Intermediate to Pro</span>
            </div>

            <div className="text-xs text-on-surface-variant flex items-center gap-1">
              <span className="material-symbols-outlined text-[16px] text-tertiary">check_circle</span>
              <span>Visualizer Included</span>
            </div>
          </div>

          <Link
            href="/dsa"
            className="mt-4 w-full py-2.5 rounded-full bg-surface-container-low hover:bg-surface-container-high text-on-surface text-xs font-semibold transition-colors flex items-center justify-center border border-outline-variant/20"
          >
            Launch Arena
          </Link>
        </div>

        {/* Card 3: Deep Track */}
        <div className="rounded-2xl bg-surface-container-lowest dark:bg-card p-5 shadow-xs border border-outline-variant/30 flex flex-col justify-between hover:shadow-md transition-all hover:-translate-y-1">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed text-xs font-semibold">
                Deep Specialization
              </span>
              <span className="text-xs text-on-surface-variant">12 Modules</span>
            </div>

            <div className="w-12 h-12 rounded-xl bg-primary-fixed-dim/40 flex items-center justify-center text-primary">
              <span className="material-symbols-outlined text-[26px]">network_node</span>
            </div>

            <div>
              <h3 className="text-base font-bold text-on-surface line-clamp-1">
                Autonomous Research Agents & MCP
              </h3>
              <p className="text-xs text-on-surface-variant line-clamp-2 mt-1 leading-relaxed">
                Master Anthropic MCP, LangGraph orchestration, memory stores, and vector search.
              </p>
            </div>

            <div className="p-3 rounded-xl bg-surface-container-low dark:bg-muted/40 flex items-center justify-between">
              <span className="text-xs text-on-surface-variant font-medium">Active Cohort:</span>
              <span className="text-xs font-bold text-on-surface">4,210 Enrolled</span>
            </div>

            <div className="text-xs text-on-surface-variant flex items-center gap-1">
              <span className="material-symbols-outlined text-[16px] text-primary">code_blocks</span>
              <span>48 Hands-On Code Labs</span>
            </div>
          </div>

          <Link
            href="/courses/ai-agents-specialization"
            className="mt-4 w-full py-2.5 rounded-full bg-primary-container hover:bg-primary text-white text-xs font-semibold transition-colors flex items-center justify-center"
          >
            Start Learning
          </Link>
        </div>

        {/* Card 4: Industry Certification */}
        <div className="rounded-2xl bg-surface-container-lowest dark:bg-card p-5 shadow-xs border border-outline-variant/30 flex flex-col justify-between hover:shadow-md transition-all hover:-translate-y-1">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed text-xs font-bold">
                Gravit Verified
              </span>
              <span className="text-xs text-on-surface-variant font-medium">Executive Signed</span>
            </div>

            <div className="w-12 h-12 rounded-xl bg-surface-container-high flex items-center justify-center text-on-surface">
              <span className="material-symbols-outlined text-[26px]">history_edu</span>
            </div>

            <div>
              <h3 className="text-base font-bold text-on-surface line-clamp-1">
                Distributed Systems Architect
              </h3>
              <p className="text-xs text-on-surface-variant line-clamp-2 mt-1 leading-relaxed">
                Dual-issued diploma credential with public tamper-proof QR blockchain registry.
              </p>
            </div>

            <div className="p-3 rounded-xl bg-surface-container-low dark:bg-muted/40 flex items-center justify-between">
              <span className="text-xs text-on-surface-variant font-medium">Evaluation:</span>
              <span className="text-xs font-bold text-on-surface">Live Defense & Review</span>
            </div>

            <div className="text-xs text-on-surface-variant flex items-center gap-1">
              <span className="material-symbols-outlined text-[16px] text-tertiary">qr_code_2</span>
              <span>Public URL & QR Verification</span>
            </div>
          </div>

          <Link
            href="/certificates"
            className="mt-4 w-full py-2.5 rounded-full bg-surface-container-low hover:bg-surface-container-high text-on-surface text-xs font-semibold transition-colors flex items-center justify-center border border-outline-variant/20"
          >
            View Credential
          </Link>
        </div>
      </div>
    </section>
  )
}
