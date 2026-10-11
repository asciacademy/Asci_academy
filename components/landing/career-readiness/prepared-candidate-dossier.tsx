"use client"

import React from "react"
import {
  ShieldCheck,
  CheckCircle2,
  FolderGit2,
  Globe,
  FileText,
  UserCheck,
  AlertTriangle,
  ArrowRight,
  ExternalLink,
} from "lucide-react"
import { PREPARED_CANDIDATE_DATA } from "./data"
import { Badge } from "@/components/foundation/badge"
import { Button } from "@/components/foundation/button"

/**
 * ============================================================================
 * PREPARED CANDIDATE DOSSIER (OPPORTUNITY UI)
 * ============================================================================
 * 
 * Shows what a prepared candidate actually possesses in their profile:
 * - Verified skills
 * - Production projects
 * - Live portfolio
 * - ATS-ready resume
 * - Interview readiness
 * 
 * STRICT POSITIONING:
 * Communicates preparation, technical evidence, and merit rather than
 * false placement guarantees.
 * Zero green tokens (Obsidian, Pearl & Sapphire Blue).
 */
export function PreparedCandidateDossier() {
  const data = PREPARED_CANDIDATE_DATA

  return (
    <div className="rounded-[20px] bg-white dark:bg-[#111722] border border-[#E7E7E3] dark:border-[#232D3F] p-6 sm:p-8 lg:p-10 shadow-[0_8px_30px_rgba(0,0,0,0.04)] space-y-8">
      {/* 1. Header & Ethical Positioning Banner */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E7E7E3] dark:border-[#232D3F]">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.06em] text-[#0073E6] font-semibold mb-1">
              <UserCheck className="w-3.5 h-3.5" />
              <span>The Opportunity Benchmark</span>
            </div>
            <h3 className="font-sans font-bold text-[22px] sm:text-[25px] text-[#151515] dark:text-[#EDEDED]">
              What an ASCI-Prepared Candidate Holds
            </h3>
          </div>

          <div className="flex items-center gap-1.5 px-3 py-1 rounded-[6px] bg-[#0073E6]/10 text-[#0073E6] dark:text-[#38BDF8] border border-[#0073E6]/25 text-xs font-mono font-semibold self-start sm:self-auto">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#F59E0B]" />
            <span>Market-Ready Evidence</span>
          </div>
        </div>

        {/* Clear Anti-Guarantee Positioning Statement */}
        <div className="p-4 rounded-[12px] bg-[#F7F7F5] dark:bg-[#161D2B] border border-[#E7E7E3] dark:border-[#232D3F] flex items-start gap-3">
          <div className="w-5 h-5 rounded-full bg-[#F59E0B]/10 text-[#F59E0B] flex items-center justify-center shrink-0 mt-0.5">
            <ShieldCheck className="w-3.5 h-3.5" />
          </div>
          <div className="space-y-0.5 text-[13px] font-sans">
            <strong className="text-[#151515] dark:text-[#EDEDED]">
              Our Ethical Promise to Students:
            </strong>
            <p className="text-[#666666] dark:text-[#94A3B8] leading-relaxed">
              We never promise &ldquo;100% placement&rdquo; or &ldquo;guaranteed salaries.&rdquo; Software engineering hiring decisions are made on authentic competence. We give you the rigorous skills, verified evidence, and interview confidence needed to win real opportunities on merit.
            </p>
          </div>
        </div>
      </div>

      {/* 2. The 5 Evidence Pillars Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Pillar 1: Verified Skills */}
        <div className="p-5 rounded-[14px] bg-[#FDFDFC] dark:bg-[#0B0E14] border border-[#E7E7E3] dark:border-[#232D3F] space-y-3">
          <div className="flex items-center justify-between text-xs font-mono text-[#8A8A8A]">
            <span className="uppercase tracking-wider font-semibold">01. Skills</span>
            <span className="text-[#0073E6] dark:text-[#38BDF8]">Benchmark Passed</span>
          </div>
          <h4 className="font-sans font-bold text-[16px] text-[#151515] dark:text-[#EDEDED]">
            Objective Technical Competency
          </h4>
          <ul className="space-y-2 pt-1 text-[12.5px] font-sans">
            {data.verifiedSkills.map((skill) => (
              <li key={skill.name} className="flex items-center justify-between gap-2">
                <span className="text-[#151515] dark:text-[#EDEDED] font-medium">{skill.name}</span>
                <span className="text-[11px] font-mono text-[#8A8A8A] px-1.5 py-0.5 rounded-[4px] bg-[#F7F7F5] dark:bg-[#181818] border border-[#E7E7E3] dark:border-[#262626]">
                  {skill.benchmark}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Pillar 2: Production Projects */}
        <div className="p-5 rounded-[14px] bg-[#FDFDFC] dark:bg-[#0B0E14] border border-[#E7E7E3] dark:border-[#232D3F] space-y-3">
          <div className="flex items-center justify-between text-xs font-mono text-[#8A8A8A]">
            <span className="uppercase tracking-wider font-semibold">02. Projects</span>
            <span className="text-[#0073E6] dark:text-[#38BDF8] flex items-center gap-1 font-semibold">
              <CheckCircle2 className="w-3 h-3 text-[#F59E0B]" /> CI Passing
            </span>
          </div>
          <h4 className="font-sans font-bold text-[16px] text-[#151515] dark:text-[#EDEDED]">
            Production GitHub Repositories
          </h4>
          <div className="space-y-2.5 pt-1">
            {data.productionProjects.map((proj) => (
              <div key={proj.title} className="p-2.5 rounded-[8px] bg-white dark:bg-[#161D2B] border border-[#E7E7E3] dark:border-[#262626] space-y-1">
                <div className="font-sans font-medium text-[13px] text-[#151515] dark:text-[#EDEDED]">
                  {proj.title}
                </div>
                <div className="flex items-center gap-1.5 text-[10.5px] font-mono text-[#8A8A8A]">
                  <FolderGit2 className="w-3 h-3 text-[#0073E6] dark:text-[#38BDF8]" />
                  <span>{proj.repoUrl}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pillar 3: Public Portfolio */}
        <div className="p-5 rounded-[14px] bg-[#FDFDFC] dark:bg-[#0B0E14] border border-[#E7E7E3] dark:border-[#232D3F] space-y-3">
          <div className="flex items-center justify-between text-xs font-mono text-[#8A8A8A]">
            <span className="uppercase tracking-wider font-semibold">03. Portfolio</span>
            <span className="text-[#F59E0B]">Live Web Domain</span>
          </div>
          <h4 className="font-sans font-bold text-[16px] text-[#151515] dark:text-[#EDEDED]">
            Public Engineering Showcase
          </h4>
          <div className="space-y-2 pt-1 text-[12.5px] font-sans text-[#666666] dark:text-[#94A3B8]">
            <div className="flex items-center justify-between">
              <span>Domain:</span>
              <span className="font-mono text-[#151515] dark:text-[#EDEDED] font-semibold">
                {data.portfolioDetails.domain}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span>Lighthouse Score:</span>
              <span className="font-mono text-[#0073E6] dark:text-[#38BDF8] font-bold">
                {data.portfolioDetails.lighthouseScore}/100 Performance
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span>Case Studies:</span>
              <span className="font-mono text-[#151515] dark:text-[#EDEDED]">
                {data.portfolioDetails.caseStudiesCount} Architectural Writeups
              </span>
            </div>
          </div>
        </div>

        {/* Pillar 4: ATS-Optimized Resume */}
        <div className="p-5 rounded-[14px] bg-[#FDFDFC] dark:bg-[#0B0E14] border border-[#E7E7E3] dark:border-[#232D3F] space-y-3">
          <div className="flex items-center justify-between text-xs font-mono text-[#8A8A8A]">
            <span className="uppercase tracking-wider font-semibold">04. Resume</span>
            <span className="text-[#0073E6] dark:text-[#38BDF8]">94% ATS Match</span>
          </div>
          <h4 className="font-sans font-bold text-[16px] text-[#151515] dark:text-[#EDEDED]">
            Metric-Backed Impact Resume
          </h4>
          <div className="space-y-2 pt-1 text-[12.5px] font-sans text-[#666666] dark:text-[#94A3B8]">
            <div className="flex items-center justify-between">
              <span>Template:</span>
              <span className="text-[#151515] dark:text-[#EDEDED] font-medium">Single-Page Typst</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Format Formula:</span>
              <span className="text-[#151515] dark:text-[#EDEDED] font-medium">Google XYZ Metrics</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Keyword Scored:</span>
              <span className="font-mono text-[#0073E6] dark:text-[#38BDF8] font-bold">No Parsing Errors</span>
            </div>
          </div>
        </div>

        {/* Pillar 5: Interview Readiness */}
        <div className="p-5 rounded-[14px] bg-[#FDFDFC] dark:bg-[#0B0E14] border border-[#E7E7E3] dark:border-[#232D3F] space-y-3 md:col-span-2 lg:col-span-2">
          <div className="flex items-center justify-between text-xs font-mono text-[#8A8A8A]">
            <span className="uppercase tracking-wider font-semibold">05. Interview Readiness</span>
            <span className="text-[#0073E6] dark:text-[#38BDF8] font-semibold">Screened &amp; Defended</span>
          </div>
          <h4 className="font-sans font-bold text-[16px] text-[#151515] dark:text-[#EDEDED]">
            Bar-Raiser Simulation Pass
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
            <div className="p-3 rounded-[8px] bg-white dark:bg-[#161D2B] border border-[#E7E7E3] dark:border-[#262626]">
              <div className="text-[11px] font-mono text-[#8A8A8A]">DSA Evaluation</div>
              <div className="font-sans font-medium text-[12.5px] text-[#151515] dark:text-[#EDEDED] mt-0.5">
                {data.interviewReadiness.dsaProficiency}
              </div>
            </div>

            <div className="p-3 rounded-[8px] bg-white dark:bg-[#161D2B] border border-[#E7E7E3] dark:border-[#262626]">
              <div className="text-[11px] font-mono text-[#8A8A8A]">System Design</div>
              <div className="font-sans font-medium text-[12.5px] text-[#151515] dark:text-[#EDEDED] mt-0.5">
                {data.interviewReadiness.systemDesignMock}
              </div>
            </div>

            <div className="p-3 rounded-[8px] bg-white dark:bg-[#161D2B] border border-[#E7E7E3] dark:border-[#262626]">
              <div className="text-[11px] font-mono text-[#8A8A8A]">Behavioral Defense</div>
              <div className="font-sans font-medium text-[12.5px] text-[#151515] dark:text-[#EDEDED] mt-0.5">
                {data.interviewReadiness.behavioralScore}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
