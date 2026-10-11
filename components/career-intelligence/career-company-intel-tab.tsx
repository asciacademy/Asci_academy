"use client"

import React from "react"
import Link from "next/link"
import {
  Building2,
  CheckCircle2,
  AlertTriangle,
  ShieldCheck,
  Calendar,
  ExternalLink,
  Target,
  Sparkles,
  ArrowRight,
  Info,
} from "lucide-react"
import { useCareerIntelligenceStore } from "@/lib/career-intelligence/system-store"

export function CareerCompanyIntelTab() {
  const {
    companies,
    selectedCompanyId,
    setSelectedCompanyId,
    readiness,
    setActiveTab,
  } = useCareerIntelligenceStore()

  const activeCompany =
    companies.find((c) => c.companyId === selectedCompanyId) || companies[0]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border/60 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-semibold tracking-wider uppercase bg-primary/10 text-primary border border-primary/20">
              Verified Public Rubrics
            </span>
            <span className="text-xs text-muted-foreground font-mono">
              Zero Speculative Claims
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground mt-1.5 font-display">
            Company-Specific Placement Intelligence
          </h2>
          <p className="text-sm text-muted-foreground mt-1 max-w-2xl">
            Compare your profile against public engineering competency frameworks and published tech requirements for leading technology organizations.
          </p>
        </div>

        {/* Disclaimer Pill */}
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-muted/40 border border-border text-[11px] text-muted-foreground font-mono">
          <Info className="size-3.5 text-primary shrink-0" />
          <span>Derived from public job descriptions &amp; technical blogs</span>
        </div>
      </div>

      {/* Grid: Company Selector Left / Company Intelligence Report Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Company Cards */}
        <div className="lg:col-span-4 space-y-2.5">
          <div className="text-xs font-mono uppercase tracking-wider text-muted-foreground font-bold pb-1">
            Target Organizations ({companies.length})
          </div>

          {companies.map((comp) => {
            const isSelected = activeCompany.companyId === comp.companyId
            return (
              <div
                key={comp.companyId}
                onClick={() => setSelectedCompanyId(comp.companyId)}
                className={`p-3.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                  isSelected
                    ? "bg-card border-primary ring-1 ring-primary/40"
                    : "bg-card/70 border-border hover:bg-card"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="size-8 rounded-lg bg-muted border border-border flex items-center justify-center font-bold font-mono text-sm text-foreground">
                    {comp.logoText}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-foreground">
                      {comp.name}
                    </h4>
                    <span className="text-[11px] text-muted-foreground">
                      {comp.targetRole}
                    </span>
                  </div>
                </div>

                <div className="text-right">
                  <span className="font-mono text-xs font-bold text-primary">
                    {comp.matchScore}%
                  </span>
                  <div className="text-[10px] text-muted-foreground font-mono">
                    Match
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Right Column: In-Depth Company Rubric Analysis */}
        {activeCompany && (
          <div className="lg:col-span-8 space-y-5">
            <div className="p-6 rounded-2xl bg-card border border-border space-y-6">
              {/* Company Header */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-border/60 pb-5">
                <div className="flex items-center gap-3">
                  <div className="size-12 rounded-xl bg-primary/10 border border-primary/20 text-primary flex items-center justify-center text-xl font-bold font-mono">
                    {activeCompany.logoText}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-xl font-bold text-foreground font-display">
                        {activeCompany.name}
                      </h3>
                      <span className="text-xs px-2 py-0.5 rounded bg-muted text-muted-foreground font-mono">
                        Target Role: {activeCompany.targetRole}
                      </span>
                    </div>
                    <div className="text-xs text-muted-foreground mt-1 flex items-center gap-2 font-mono">
                      <span>Source: <strong className="text-foreground">{activeCompany.dataSource}</strong></span>
                      <span>•</span>
                      <span>{activeCompany.lastUpdated}</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col items-end">
                  <div className="px-3 py-1.5 rounded-xl bg-primary/10 border border-primary/20 text-primary flex items-center gap-2 font-mono">
                    <span className="text-xs text-muted-foreground">Alignment:</span>
                    <span className="text-lg font-bold">{activeCompany.matchScore}%</span>
                  </div>
                </div>
              </div>

              {/* Verified Strong Areas */}
              <div className="space-y-3">
                <h4 className="text-xs font-mono uppercase tracking-wider text-muted-foreground flex items-center gap-1.5 font-bold">
                  <CheckCircle2 className="size-3.5 text-primary" />
                  Your Demonstrated Strengths for {activeCompany.name}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {activeCompany.strongAreas.map((area, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-lg bg-primary/5 border border-primary/15 text-xs text-foreground flex items-center gap-2.5 font-medium"
                    >
                      <CheckCircle2 className="size-4 text-primary shrink-0" />
                      <span>{area}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Needs Improvement Areas */}
              <div className="space-y-3">
                <h4 className="text-xs font-mono uppercase tracking-wider text-muted-foreground flex items-center gap-1.5 font-bold">
                  <AlertTriangle className="size-3.5 text-amber-500" />
                  Gaps Relative to {activeCompany.name}&apos;s Published Standard
                </h4>
                <div className="space-y-2">
                  {activeCompany.needsImprovementAreas.map((gap, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-lg bg-amber-500/5 border border-amber-500/20 text-xs text-foreground flex items-start gap-2.5"
                    >
                      <AlertTriangle className="size-4 text-amber-500 shrink-0 mt-0.5" />
                      <div>
                        <div className="font-semibold">{gap}</div>
                        <p className="text-muted-foreground text-[11px] mt-0.5">
                          Missing verifiable project evidence or bullet metrics in your current resume.
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Trust & Transparency Box */}
              <div className="p-4 rounded-xl bg-muted/30 border border-border/80 space-y-2 text-xs">
                <div className="flex items-center gap-2 text-foreground font-bold font-mono">
                  <ShieldCheck className="size-4 text-primary" />
                  ASCI Trust &amp; Evidence Disclosure
                </div>
                <p className="text-muted-foreground leading-relaxed text-[11px]">
                  This assessment is strictly compiled from your resume evidence, demonstrated projects, and <strong>publicly accessible technical guidelines</strong>. ASCI does not claim proprietary recruiter access or internal insider secrets. We focus on verifiable engineering rigor.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
                <Link
                  href="/career/resume-analyzer"
                  className="w-full sm:w-auto px-4 py-2 rounded-lg border border-border bg-card text-foreground hover:bg-muted text-xs font-semibold text-center transition-all"
                >
                  Tailor Bullets for {activeCompany.name}
                </Link>

                <button
                  onClick={() => setActiveTab("recommendations")}
                  className="w-full sm:w-auto px-4 py-2 rounded-lg bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 transition-all flex items-center justify-center gap-1.5"
                >
                  <span>Close Gaps via Learning Path</span>
                  <ArrowRight className="size-3.5" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
