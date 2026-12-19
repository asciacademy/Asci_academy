"use client"

import React from "react"
import Link from "next/link"
import { EcosystemNav } from "./ecosystem-nav"
import { EcosystemHero } from "./ecosystem-hero"
import { TrendingTicker } from "./trending-ticker"
import { LearningPathPipeline } from "./learning-path-pipeline"
import { OpportunityFeedView } from "./opportunity-feed-view"
import { SkillGraph } from "./skill-graph"
import { EcosystemDashboardView } from "./ecosystem-dashboard-view"
import { CareerProfileIdentity } from "./career-profile-identity"
import { EcosystemTransformation } from "./ecosystem-transformation"

export function EcosystemHomePage() {
  return (
    <div className="min-h-screen bg-white dark:bg-[#0B0E14] text-gray-950 dark:text-gray-100 font-sans antialiased selection:bg-[#0D6EFD]/20 selection:text-[#0D6EFD]">
      {/* 01. NAVIGATION matching Section 3 */}
      <EcosystemNav />

      <main id="main-content">
        {/* 02. HERO SECTION matching Section 2 */}
        <EcosystemHero />

        {/* 03. TRENDING RIGHT NOW TICKER matching Section 2 */}
        <TrendingTicker />

        {/* 04. LEARN PILLAR: Role Discovery & Learning Path Pipeline matching Section 6 & 7 */}
        <LearningPathPipeline />

        {/* 05. COMPETE & DISCOVERY PILLARS: Unified Opportunity Feed & Dense Cards matching Section 4 & 5 */}
        <OpportunityFeedView />

        {/* 06. SIGNATURE SKILL GRAPH matching Section 9 */}
        <SkillGraph />

        {/* 07. 5-QUESTION TELEMETRY DASHBOARD & PERSONALIZATION matching Section 10 & 11 */}
        <EcosystemDashboardView />

        {/* 08. VERIFIED CAREER IDENTITY PROFILE matching Section 8 */}
        <CareerProfileIdentity />

        {/* 09. ARCHITECTURAL TRANSFORMATION DIAGRAM matching Section 1 & 13 */}
        <EcosystemTransformation />
      </main>

      {/* 10. COMPACT ECOSYSTEM FOOTER */}
      <footer className="border-t border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-[#080B10] py-12">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-5 gap-8 text-xs">
          <div className="col-span-2 space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-gradient-to-tr from-[#1C49C2] to-[#0D6EFD] flex items-center justify-center text-white font-bold text-xs">
                ▲
              </span>
              <span className="font-black text-sm tracking-tight text-gray-900 dark:text-white">
                ASCI ACADEMY
              </span>
            </div>
            <p className="text-gray-500 max-w-sm leading-relaxed">
              The connected engineering career ecosystem where hands-on coding directly converts into verified internships, global hackathon recognition, and tier-1 job offers.
            </p>
            <div className="font-mono text-[10px] text-gray-400">
              © 2026 ASCI ACADEMY • ARCHITECTURE V3.0
            </div>
          </div>

          <div>
            <h4 className="font-mono font-bold text-gray-900 dark:text-white uppercase tracking-wider mb-3">
              LEARN
            </h4>
            <ul className="space-y-2 text-gray-600 dark:text-gray-400">
              <li><Link href="/courses" className="hover:text-[#1C49C2] dark:hover:text-[#0D6EFD]">Courses</Link></li>
              <li><Link href="/paths" className="hover:text-[#1C49C2] dark:hover:text-[#0D6EFD]">Learning Paths</Link></li>
              <li><Link href="/paths/ai-engineer" className="hover:text-[#1C49C2] dark:hover:text-[#0D6EFD]">AI &amp; ML</Link></li>
              <li><Link href="/dsa" className="hover:text-[#1C49C2] dark:hover:text-[#0D6EFD]">A2Z DSA Sheet</Link></li>
              <li><Link href="/programs/system-design" className="hover:text-[#1C49C2] dark:hover:text-[#0D6EFD]">System Design</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono font-bold text-gray-900 dark:text-white uppercase tracking-wider mb-3">
              COMPETE &amp; BUILD
            </h4>
            <ul className="space-y-2 text-gray-600 dark:text-gray-400">
              <li><Link href="/competitions" className="hover:text-[#1C49C2] dark:hover:text-[#0D6EFD]">Hackathons</Link></li>
              <li><Link href="/challenges" className="hover:text-[#1C49C2] dark:hover:text-[#0D6EFD]">Challenges</Link></li>
              <li><Link href="/projects" className="hover:text-[#1C49C2] dark:hover:text-[#0D6EFD]">Projects</Link></li>
              <li><Link href="/practice" className="hover:text-[#1C49C2] dark:hover:text-[#0D6EFD]">Compiler Arena</Link></li>
              <li><Link href="/portfolio" className="hover:text-[#1C49C2] dark:hover:text-[#0D6EFD]">Portfolio</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono font-bold text-gray-900 dark:text-white uppercase tracking-wider mb-3">
              CAREER
            </h4>
            <ul className="space-y-2 text-gray-600 dark:text-gray-400">
              <li><Link href="/jobs" className="hover:text-[#1C49C2] dark:hover:text-[#0D6EFD]">Engineering Jobs</Link></li>
              <li><Link href="/internships" className="hover:text-[#1C49C2] dark:hover:text-[#0D6EFD]">Internships</Link></li>
              <li><Link href="/career" className="hover:text-[#1C49C2] dark:hover:text-[#0D6EFD]">Career Tracks</Link></li>
              <li><Link href="/resume" className="hover:text-[#1C49C2] dark:hover:text-[#0D6EFD]">ATS Optimizer</Link></li>
              <li><Link href="/profile" className="hover:text-[#1C49C2] dark:hover:text-[#0D6EFD]">Career Identity</Link></li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  )
}
