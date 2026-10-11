"use client"

import React, { useState } from "react"
import {
  Target,
  Search,
  CheckCircle2,
  AlertTriangle,
  HelpCircle,
  Plus,
  ArrowRight,
  Sparkles,
  ExternalLink,
  Building2,
  Briefcase,
  Layers,
  ShieldCheck,
  Check,
} from "lucide-react"
import { useResumeIntelligenceStore } from "@/lib/resume-intelligence/store"
import { CURATED_TARGET_JOBS } from "@/lib/job-match/jobs-data"
import type { CategorizedKeyword } from "@/types/job"

export function JobMatchView() {
  const {
    jobMatchReport,
    activeTargetJob,
    setTargetJob,
    setCustomJob,
    addSkillToCategory,
    document,
    setActiveView,
  } = useResumeIntelligenceStore()

  const [activeTab, setActiveTab] = useState<"overview" | "keywords" | "custom-input">("overview")
  const [selectedCategory, setSelectedCategory] = useState<string>("All")

  // Custom Job Input state
  const [customTitle, setCustomTitle] = useState("")
  const [customCompany, setCustomCompany] = useState("")
  const [customDescription, setCustomDescription] = useState("")
  const [customSkills, setCustomSkills] = useState("")
  const [addedSkillsMap, setAddedSkillsMap] = useState<Record<string, boolean>>({})

  const handleApplyCustomJob = (e: React.FormEvent) => {
    e.preventDefault()
    if (!customTitle || !customCompany) return

    const skillsArr = customSkills
      .split(/[,|\n]/)
      .map((s) => s.trim())
      .filter(Boolean)

    setCustomJob(customTitle, customCompany, customDescription, skillsArr)
    setActiveTab("overview")
  }

  const handleAddKeywordToSkills = (keyword: CategorizedKeyword) => {
    // Add to first suitable category, e.g. Core Concepts or Languages
    const targetCategory = document.skills[0]?.id || "skill-concepts"
    addSkillToCategory(targetCategory, keyword.name)
    setAddedSkillsMap((prev) => ({ ...prev, [keyword.id]: true }))
  }

  const allKeywords = [
    ...jobMatchReport.matchedKeywords,
    ...jobMatchReport.weakEvidenceKeywords,
    ...jobMatchReport.missingKeywords,
  ]

  const filteredKeywords =
    selectedCategory === "All"
      ? allKeywords
      : allKeywords.filter((k) => k.category === selectedCategory)

  return (
    <div className="flex-1 overflow-y-auto bg-background p-4 sm:p-8 max-w-6xl mx-auto w-full space-y-8">
      {/* Top Header & Preset Picker */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border/80 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-primary/10 border border-primary/20 text-[11px] font-mono text-primary font-semibold uppercase tracking-wider mb-2">
            <Target className="size-3.5" />
            <span>Target Role Intelligence Engine</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            Target Job Alignment &amp; Keyword Verification
          </h1>
          <p className="text-sm text-muted-foreground max-w-2xl mt-1">
            Analyze your resume against tier-1 job descriptions. Zero keyword stuffing — truthful evidence verification.
          </p>
        </div>

        {/* Action Tabs */}
        <div className="flex items-center gap-2 bg-muted/50 p-1 rounded-xl border border-border/60 text-xs">
          <button
            onClick={() => setActiveTab("overview")}
            className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
              activeTab === "overview"
                ? "bg-background text-foreground shadow-xs font-semibold"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Match Overview
          </button>
          <button
            onClick={() => setActiveTab("keywords")}
            className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
              activeTab === "keywords"
                ? "bg-background text-foreground shadow-xs font-semibold"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Keyword Taxonomy ({allKeywords.length})
          </button>
          <button
            onClick={() => setActiveTab("custom-input")}
            className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
              activeTab === "custom-input"
                ? "bg-background text-foreground shadow-xs font-semibold"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Paste Custom Job
          </button>
        </div>
      </div>

      {/* QUICK PRESET SELECTOR CAROUSEL / ROW */}
      <div className="space-y-2">
        <div className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
          Select Verified Engineering Profile
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          {CURATED_TARGET_JOBS.map((job) => {
            const isSelected = activeTargetJob.id === job.id
            return (
              <button
                key={job.id}
                onClick={() => setTargetJob(job)}
                className={`p-3 rounded-xl border text-left transition-all ${
                  isSelected
                    ? "bg-primary/10 border-primary text-primary ring-1 ring-primary/40 shadow-xs"
                    : "bg-card border-border/70 hover:bg-muted/40 text-foreground"
                }`}
              >
                <div className="font-bold text-xs truncate">{job.company}</div>
                <div className="text-[11px] text-muted-foreground truncate mt-0.5">
                  {job.title}
                </div>
                <div className="text-[10px] font-mono mt-2 text-muted-foreground">
                  {job.tier}
                </div>
              </button>
            )
          })}
        </div>
      </div>

      {/* TAB 1: MATCH OVERVIEW */}
      {activeTab === "overview" && (
        <div className="space-y-6">
          {/* Main Hero Card */}
          <div className="p-6 rounded-2xl border border-border bg-card shadow-sm grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            <div className="md:col-span-2 space-y-2">
              <div className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                Target Role
              </div>
              <h2 className="text-2xl font-bold text-foreground">
                {activeTargetJob.company} — {activeTargetJob.title}
              </h2>
              <p className="text-xs text-muted-foreground leading-relaxed max-w-xl">
                {activeTargetJob.description}
              </p>
              <div className="flex flex-wrap items-center gap-2 pt-2 text-xs">
                <span className="px-2.5 py-1 rounded-md bg-muted font-medium text-foreground">
                  {activeTargetJob.location}
                </span>
                <span className="px-2.5 py-1 rounded-md bg-muted font-medium text-foreground">
                  {activeTargetJob.experienceLevel}
                </span>
              </div>
            </div>

            <div className="p-5 rounded-xl border border-primary/20 bg-primary/5 text-center space-y-1">
              <div className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                Target Match Score
              </div>
              <div className="text-4xl font-mono font-bold text-primary">
                {jobMatchReport.matchScore}%
              </div>
              <div className="text-xs font-semibold text-foreground">
                {jobMatchReport.overallAssessment}
              </div>
              <div className="text-[11px] text-muted-foreground pt-1">
                Required Skills: {jobMatchReport.requiredSkillsMatchPercent}% matched
              </div>
            </div>
          </div>

          {/* 3-COLUMN TRIAGE: MATCHED vs WEAK EVIDENCE vs MISSING */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* 1. MATCHED */}
            <div className="p-4 rounded-xl border border-border bg-card space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-border/70">
                <div className="flex items-center gap-1.5 text-xs font-bold text-foreground">
                  <CheckCircle2 className="size-4 text-primary" />
                  <span>Matched ({jobMatchReport.matchedKeywords.length})</span>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-primary/10 text-primary">
                  Strong Evidence
                </span>
              </div>
              <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
                {jobMatchReport.matchedKeywords.map((k) => (
                  <div key={k.id} className="p-2 rounded-lg bg-muted/40 border border-border/40 text-xs space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-foreground">✓ {k.name}</span>
                      <span className="text-[10px] font-mono text-muted-foreground">{k.category}</span>
                    </div>
                    {k.contextFound && (
                      <p className="text-[10px] text-muted-foreground line-clamp-2 leading-relaxed">
                        {k.contextFound}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* 2. WEAK EVIDENCE */}
            <div className="p-4 rounded-xl border border-border bg-card space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-border/70">
                <div className="flex items-center gap-1.5 text-xs font-bold text-foreground">
                  <HelpCircle className="size-4 text-amber-500" />
                  <span>Weak Evidence ({jobMatchReport.weakEvidenceKeywords.length})</span>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-600 dark:text-amber-400">
                  Needs Proof
                </span>
              </div>
              <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
                {jobMatchReport.weakEvidenceKeywords.length === 0 ? (
                  <p className="text-xs text-muted-foreground p-3 text-center">
                    Zero ambiguous keywords. All matched skills have concrete evidence.
                  </p>
                ) : (
                  jobMatchReport.weakEvidenceKeywords.map((k) => (
                    <div key={k.id} className="p-2 rounded-lg bg-amber-500/5 border border-amber-500/20 text-xs space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-foreground">△ {k.name}</span>
                        <span className="text-[10px] font-mono text-amber-600 dark:text-amber-400">
                          {k.category}
                        </span>
                      </div>
                      <p className="text-[10px] text-muted-foreground line-clamp-2 leading-relaxed">
                        {k.contextFound || k.recommendation}
                      </p>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* 3. MISSING */}
            <div className="p-4 rounded-xl border border-border bg-card space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-border/70">
                <div className="flex items-center gap-1.5 text-xs font-bold text-foreground">
                  <AlertTriangle className="size-4 text-rose-500" />
                  <span>Missing ({jobMatchReport.missingKeywords.length})</span>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-rose-500/10 text-rose-600 dark:text-rose-400">
                  Not Detected
                </span>
              </div>
              <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
                {jobMatchReport.missingKeywords.map((k) => {
                  const isAdded = addedSkillsMap[k.id]
                  return (
                    <div key={k.id} className="p-2.5 rounded-lg bg-muted/30 border border-border/50 text-xs space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-foreground">⚠ {k.name}</span>
                        <span className="text-[10px] font-mono text-muted-foreground">{k.category}</span>
                      </div>
                      <p className="text-[10px] text-muted-foreground leading-relaxed">
                        {k.recommendation}
                      </p>
                      <div className="flex items-center gap-1.5 pt-1">
                        <button
                          onClick={() => handleAddKeywordToSkills(k)}
                          disabled={isAdded}
                          className={`px-2 py-1 rounded text-[10px] font-medium transition-all ${
                            isAdded
                              ? "bg-primary/20 text-primary cursor-default"
                              : "bg-primary text-primary-foreground hover:bg-primary/90"
                          }`}
                        >
                          {isAdded ? "✓ Added to Skills" : "+ Add to Skills"}
                        </button>
                        <button
                          onClick={() => setActiveView("workspace")}
                          className="px-2 py-1 rounded text-[10px] font-medium border border-border hover:bg-muted text-foreground"
                        >
                          Add Evidence in Project
                        </button>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: DETAILED KEYWORD TAXONOMY */}
      {activeTab === "keywords" && (
        <div className="space-y-4">
          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5 pb-2 border-b border-border/70 text-xs">
            {["All", "Required", "Preferred", "Technical Concept", "Domain", "Behavioral"].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1 rounded-lg transition-colors font-medium ${
                  selectedCategory === cat
                    ? "bg-primary text-primary-foreground font-semibold"
                    : "bg-muted text-muted-foreground hover:text-foreground"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {filteredKeywords.map((k) => (
              <div key={k.id} className="p-3.5 rounded-xl border border-border bg-card space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span
                      className={`size-2 rounded-full ${
                        k.evidence === "Matched"
                          ? "bg-primary"
                          : k.evidence === "Weak Evidence"
                          ? "bg-amber-500"
                          : "bg-rose-500"
                      }`}
                    />
                    <span className="font-bold text-foreground text-sm">{k.name}</span>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-muted text-muted-foreground">
                    {k.category} · {k.importance} Priority
                  </span>
                </div>

                <div className="text-[11px] text-muted-foreground leading-relaxed">
                  <span className="font-semibold text-foreground">Recommendation: </span>
                  {k.recommendation}
                </div>

                {k.contextFound && (
                  <div className="text-[10px] p-2 rounded bg-muted/40 font-mono text-muted-foreground">
                    {k.contextFound}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: CUSTOM JOB DESCRIPTION INPUT */}
      {activeTab === "custom-input" && (
        <form onSubmit={handleApplyCustomJob} className="p-6 rounded-2xl border border-border bg-card space-y-4 text-xs">
          <h3 className="text-base font-bold text-foreground">
            Analyze Against Custom Job Description
          </h3>
          <p className="text-muted-foreground">
            Paste the raw text of a job posting or target opportunity to generate real-time match diagnostics.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="space-y-1">
              <label className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                Target Company
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Meta / NVIDIA / Zerodha"
                value={customCompany}
                onChange={(e) => setCustomCompany(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-hidden focus:ring-1 focus:ring-primary"
              />
            </div>
            <div className="space-y-1">
              <label className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                Target Role Title
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Distributed Infrastructure Engineer"
                value={customTitle}
                onChange={(e) => setCustomTitle(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-hidden focus:ring-1 focus:ring-primary"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              Required Skills (Comma-Separated)
            </label>
            <input
              type="text"
              placeholder="e.g. Go, Rust, Distributed Systems, Kafka, Kubernetes, SQL"
              value={customSkills}
              onChange={(e) => setCustomSkills(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-hidden focus:ring-1 focus:ring-primary"
            />
          </div>

          <div className="space-y-1">
            <label className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              Full Job Description / Responsibilities Text
            </label>
            <textarea
              rows={6}
              placeholder="Paste the full job specification here..."
              value={customDescription}
              onChange={(e) => setCustomDescription(e.target.value)}
              className="w-full p-3 rounded-lg border border-border bg-background text-foreground focus:outline-hidden focus:ring-1 focus:ring-primary font-mono text-[11px]"
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setActiveTab("overview")}
              className="px-4 py-2 rounded-xl text-muted-foreground hover:bg-muted"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-all shadow-xs"
            >
              Analyze Job Match
            </button>
          </div>
        </form>
      )}
    </div>
  )
}
