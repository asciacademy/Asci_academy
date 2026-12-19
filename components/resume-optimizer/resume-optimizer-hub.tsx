"use client"

import React, { useState, useEffect, useMemo, useCallback } from "react"
import Link from "next/link"
import {
  FileText,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Download,
  Printer,
  Copy,
  Plus,
  Trash2,
  Edit3,
  Check,
  X,
  Shield,
  Layers,
  Briefcase,
  ChevronDown,
  Info,
  Terminal,
  ExternalLink,
  Target,
  RefreshCw,
} from "lucide-react"
import type { ResumeVersion, TargetJobDefinition, ResumeRewriteSuggestion } from "@/lib/resume-optimizer/types"
import { PREDEFINED_TARGET_JOBS } from "@/lib/resume-optimizer/predefined-jobs"
import {
  getStoredResumeVersions,
  getActiveVersionId,
  setActiveVersionId,
  updateResumeVersion,
  cloneResumeVersion,
  deleteResumeVersion,
  applySuggestionToVersion,
} from "@/lib/resume-optimizer/version-store"
import { analyzeResumeForTargetJob } from "@/lib/resume-optimizer/optimizer-engine"
import { generateAtsDocxBlob, downloadFile } from "@/lib/resume-optimizer/export/docx-exporter"
import { exportResumeToPdfPrint } from "@/lib/resume-optimizer/export/pdf-exporter"

export function ResumeOptimizerHub() {
  const [mounted, setMounted] = useState(false)
  const [versions, setVersions] = useState<ResumeVersion[]>([])
  const [activeVersionId, setActiveIdState] = useState<string>("version-master")
  const [targetJobs, setTargetJobs] = useState<TargetJobDefinition[]>(PREDEFINED_TARGET_JOBS)
  const [selectedJobId, setSelectedJobId] = useState<string>(PREDEFINED_TARGET_JOBS[0].id)
  const [activeTab, setActiveTab] = useState<"suggestions" | "preview" | "gaps">("suggestions")

  // Editing state for manual edits
  const [editingSuggestionId, setEditingSuggestionId] = useState<string | null>(null)
  const [editInputValue, setEditInputValue] = useState<string>("")

  // New version modal state
  const [showNewVersionModal, setShowNewVersionModal] = useState(false)
  const [newVersionName, setNewVersionName] = useState("")
  const [newVersionRole, setNewVersionRole] = useState("")

  // Export loading state
  const [isExportingDocx, setIsExportingDocx] = useState(false)

  // Load versions from store
  const refreshVersions = useCallback(() => {
    const list = getStoredResumeVersions()
    const activeId = getActiveVersionId()
    setVersions(list)
    setActiveIdState(activeId)
  }, [])

  useEffect(() => {
    queueMicrotask(() => {
      setMounted(true)
      refreshVersions()
    })

    const handleVersionChange = () => refreshVersions()
    window.addEventListener("asci-resume-versions-updated", handleVersionChange)
    window.addEventListener("asci-resume-active-version-changed", handleVersionChange)

    return () => {
      window.removeEventListener("asci-resume-versions-updated", handleVersionChange)
      window.removeEventListener("asci-resume-active-version-changed", handleVersionChange)
    }
  }, [refreshVersions])

  // Active Version
  const activeVersion = useMemo(() => {
    return versions.find((v) => v.id === activeVersionId) || versions[0]
  }, [versions, activeVersionId])

  // Selected Target Job
  const selectedJob = useMemo(() => {
    return targetJobs.find((j) => j.id === selectedJobId) || targetJobs[0]
  }, [targetJobs, selectedJobId])

  // Run Optimization Analysis
  const analysis = useMemo(() => {
    if (!activeVersion) return null
    return analyzeResumeForTargetJob(activeVersion.data, selectedJob)
  }, [activeVersion, selectedJob])

  // Switch Active Version
  const handleSelectVersion = (id: string) => {
    setActiveIdState(id)
    setActiveVersionId(id)

    // Automatically align target job with version if matched
    const ver = versions.find((v) => v.id === id)
    if (ver) {
      const matchingJob = targetJobs.find(
        (j) =>
          j.title.toLowerCase().includes(ver.targetRole.toLowerCase().split(" ")[0]) ||
          (ver.targetCompany && j.company.toLowerCase() === ver.targetCompany.toLowerCase())
      )
      if (matchingJob) {
        setSelectedJobId(matchingJob.id)
      }
    }
  }

  // Handle Accept Suggestion
  const handleAcceptSuggestion = (sugg: ResumeRewriteSuggestion) => {
    if (!activeVersion) return
    const textToApply = sugg.userModifiedText || sugg.suggestedRewrite
    const updated = applySuggestionToVersion(
      activeVersion,
      sugg.id,
      textToApply,
      sugg.section as "experience" | "projects",
      sugg.itemIndex,
      sugg.bulletIndex
    )

    // Update local state
    setVersions((prev) => prev.map((v) => (v.id === updated.id ? updated : v)))
  }

  // Handle Accept All Traceable Suggestions
  const handleAcceptAll = () => {
    if (!activeVersion || !analysis) return
    let currentVersion = activeVersion

    analysis.suggestions.forEach((sugg) => {
      if (sugg.status === "pending") {
        currentVersion = applySuggestionToVersion(
          currentVersion,
          sugg.id,
          sugg.suggestedRewrite,
          sugg.section as "experience" | "projects",
          sugg.itemIndex,
          sugg.bulletIndex
        )
      }
    })

    setVersions((prev) => prev.map((v) => (v.id === currentVersion.id ? currentVersion : v)))
  }

  // Handle Create New Version
  const handleCreateVersion = () => {
    if (!newVersionName.trim()) return
    const created = cloneResumeVersion(
      activeVersionId,
      newVersionName.trim(),
      newVersionRole.trim() || selectedJob.title
    )
    refreshVersions()
    setShowNewVersionModal(false)
    setNewVersionName("")
    setNewVersionRole("")
  }

  // Handle Duplicate Version
  const handleDuplicate = () => {
    if (!activeVersion) return
    cloneResumeVersion(activeVersion.id, `${activeVersion.name} (Copy)`, activeVersion.targetRole)
    refreshVersions()
  }

  // Handle Delete Version
  const handleDeleteVersion = () => {
    if (!activeVersion || activeVersion.isMaster) return
    if (confirm(`Delete '${activeVersion.name}'?`)) {
      deleteResumeVersion(activeVersion.id)
      refreshVersions()
    }
  }

  // Handle Export DOCX
  const handleExportDocx = async () => {
    if (!activeVersion) return
    try {
      setIsExportingDocx(true)
      const blob = await generateAtsDocxBlob(activeVersion.data, selectedJob.title)
      const cleanName = activeVersion.name.toLowerCase().replace(/[^a-z0-9]/g, "_")
      downloadFile(blob, `${cleanName}_ats_optimized.docx`)
    } catch (err) {
      console.error("DOCX generation error:", err)
      alert("Could not generate Word document. Please try again.")
    } finally {
      setIsExportingDocx(false)
    }
  }

  // Handle Export PDF Print
  const handleExportPdf = () => {
    if (!activeVersion) return
    exportResumeToPdfPrint(activeVersion.data, selectedJob.title)
  }

  if (!mounted || !activeVersion || !analysis) {
    return (
      <div className="min-h-[400px] flex items-center justify-center p-8">
        <div className="flex items-center gap-3 text-muted-foreground text-sm font-mono">
          <RefreshCw className="w-4 h-4 animate-spin text-primary" />
          <span>Initializing Resume Intelligence Engine...</span>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* ==============================================================
          01. TOP CONTROLS: VERSION SELECTOR & EXPORT ACTIONS
      ============================================================== */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 p-4 sm:p-5 rounded-2xl border border-border bg-card shadow-xs">
        {/* Left: Version Selector Dropdown */}
        <div className="flex flex-wrap items-center gap-3 min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono uppercase text-muted-foreground font-semibold">
              Active Version:
            </span>
            <div className="relative inline-block">
              <select
                aria-label="Select Resume Version"
                value={activeVersionId}
                onChange={(e) => handleSelectVersion(e.target.value)}
                className="appearance-none px-3.5 py-2 pr-9 rounded-xl bg-secondary/80 border border-border text-foreground text-xs sm:text-sm font-semibold hover:border-primary/50 transition-colors cursor-pointer"
              >
                {versions.map((ver) => (
                  <option key={ver.id} value={ver.id}>
                    {ver.name} {ver.isMaster ? "(Master)" : `· ${ver.targetRole}`}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-4 h-4 text-muted-foreground absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowNewVersionModal(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-border hover:bg-secondary text-xs font-medium text-foreground transition-colors cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5 text-primary" />
            <span>New Version</span>
          </button>

          <button
            type="button"
            onClick={handleDuplicate}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-border hover:bg-secondary text-xs font-medium text-foreground transition-colors cursor-pointer"
          >
            <Copy className="w-3.5 h-3.5 text-muted-foreground" />
            <span>Duplicate</span>
          </button>

          {!activeVersion.isMaster && (
            <button
              type="button"
              onClick={handleDeleteVersion}
              title="Delete this tailored version"
              className="p-1.5 rounded-xl border border-border hover:bg-rose-500/10 hover:text-rose-500 text-muted-foreground transition-colors cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Right: ATS Export Buttons */}
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handleExportPdf}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-border bg-secondary/50 hover:bg-secondary text-foreground text-xs font-semibold transition-all shadow-2xs cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5 text-primary" />
            <span>Export PDF (ATS)</span>
          </button>

          <button
            type="button"
            onClick={handleExportDocx}
            disabled={isExportingDocx}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary hover:bg-primary-hover text-primary-foreground text-xs font-semibold transition-all shadow-xs disabled:opacity-50 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{isExportingDocx ? "Generating DOCX..." : "Export DOCX"}</span>
          </button>
        </div>
      </div>

      {/* ==============================================================
          02. TARGET ROLE / OPPORTUNITY CALIBRATION BAR
      ============================================================== */}
      <div className="p-4 sm:p-5 rounded-2xl border border-primary/25 bg-gradient-to-r from-primary/5 via-secondary/20 to-primary/5 space-y-3 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-primary text-primary-foreground uppercase tracking-wider">
                <Target className="w-3 h-3" />
                Target Opportunity Calibration
              </span>
              <span className="text-xs text-muted-foreground font-mono">
                Optimizing against job rubric
              </span>
            </div>
            <h3 className="font-sans font-bold text-lg font-normal text-foreground">
              {selectedJob.title} —{" "}
              <span className="text-primary font-medium">{selectedJob.company}</span>
            </h3>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-muted-foreground">Select Role:</span>
            <div className="relative inline-block">
              <select
                aria-label="Select Target Job"
                value={selectedJobId}
                onChange={(e) => setSelectedJobId(e.target.value)}
                className="appearance-none px-3 py-1.5 pr-8 rounded-xl bg-card border border-border text-foreground text-xs font-medium hover:border-primary/50 cursor-pointer"
              >
                {targetJobs.map((j) => (
                  <option key={j.id} value={j.id}>
                    {j.company}: {j.title}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-muted-foreground absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Required skills tags */}
        <div className="flex flex-wrap items-center gap-1.5 pt-1 text-xs">
          <span className="text-muted-foreground font-mono text-[11px]">Required Skills:</span>
          {selectedJob.requiredSkills.map((req) => {
            const isMatched = analysis.skillsMatch.matched.includes(req)
            return (
              <span
                key={req}
                className={`text-[11px] font-mono font-semibold px-2 py-0.5 rounded-md border ${
                  isMatched
                    ? "bg-primary/10 text-primary border-primary/20"
                    : "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20"
                }`}
              >
                {isMatched ? "✓" : "!"} {req}
              </span>
            )
          })}
        </div>
      </div>

      {/* ==============================================================
          03. ANALYSIS SCOREBOARD & ZERO-FABRICATION GUARANTEE
      ============================================================== */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {/* Match Score */}
        <div className="p-4 rounded-xl border border-border bg-card space-y-1 shadow-2xs">
          <div className="text-[11px] font-mono text-muted-foreground uppercase">
            Overall Role Alignment
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-bold font-mono text-foreground">
              {analysis.overallMatchScore}
              <span className="text-xs text-muted-foreground font-normal"> / 100</span>
            </span>
            <span
              className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full ${
                analysis.overallMatchScore >= 75
                  ? "bg-primary/10 text-primary"
                  : "bg-amber-500/10 text-amber-600 dark:text-amber-400"
              }`}
            >
              {analysis.overallMatchScore >= 75 ? "Strong match" : "Good match"}
            </span>
          </div>
          <p className="text-[11px] text-muted-foreground mt-1">
            Calculated across skills, metrics, and role relevance.
          </p>
        </div>

        {/* Skills Match */}
        <div className="p-4 rounded-xl border border-border bg-card space-y-1 shadow-2xs">
          <div className="text-[11px] font-mono text-muted-foreground uppercase">
            Core Skills Matched
          </div>
          <div className="text-2xl sm:text-3xl font-bold font-mono text-foreground">
            {analysis.skillsMatch.matched.length}
            <span className="text-xs text-muted-foreground font-normal">
              {" "}
              / {selectedJob.requiredSkills.length}
            </span>
          </div>
          <p className="text-[11px] text-muted-foreground mt-1">
            {analysis.skillsMatch.missing.length > 0
              ? `Missing explicit proof: ${analysis.skillsMatch.missing.join(", ")}`
              : "100% of required skills demonstrated in resume."}
          </p>
        </div>

        {/* Measurable Achievements */}
        <div className="p-4 rounded-xl border border-border bg-card space-y-1 shadow-2xs">
          <div className="text-[11px] font-mono text-muted-foreground uppercase">
            Measurable Achievements
          </div>
          <div className="text-2xl sm:text-3xl font-bold font-mono text-foreground">
            {analysis.metricsAnalysis.bulletPointsWithMetrics}
            <span className="text-xs text-muted-foreground font-normal">
              {" "}
              / {analysis.metricsAnalysis.totalBulletPoints} bullets
            </span>
          </div>
          <p className="text-[11px] text-muted-foreground mt-1">
            {analysis.metricsAnalysis.measurablePercentage}% bullets feature verified quantifiable
            metrics.
          </p>
        </div>

        {/* Traceability Guarantee */}
        <div className="p-4 rounded-xl border border-primary/30 bg-primary/5 space-y-1 shadow-2xs">
          <div className="text-[11px] font-mono text-primary dark:text-primary uppercase font-semibold flex items-center gap-1.5">
            <Shield className="w-3.5 h-3.5" />
            <span>Strict Rewrite Rules</span>
          </div>
          <div className="text-base font-bold text-foreground flex items-center gap-1.5 mt-1">
            <CheckCircle2 className="w-4 h-4 text-primary" />
            <span>Zero Fabrication</span>
          </div>
          <p className="text-[11px] text-muted-foreground leading-snug mt-1">
            Every suggested claim, metric, and skill is strictly traceable to information you
            provided.
          </p>
        </div>
      </div>

      {/* ==============================================================
          04. NAVIGATION TABS (SUGGESTIONS | LIVE ATS PREVIEW | GAPS)
      ============================================================== */}
      <div className="flex items-center justify-between border-b border-border pb-1">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveTab("suggestions")}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
              activeTab === "suggestions"
                ? "bg-foreground text-background shadow-xs"
                : "text-muted-foreground hover:text-foreground hover:bg-secondary/60"
            }`}
          >
            Review Suggestions ({analysis.suggestions.length})
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("preview")}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
              activeTab === "preview"
                ? "bg-foreground text-background shadow-xs"
                : "text-muted-foreground hover:text-foreground hover:bg-secondary/60"
            }`}
          >
            Live ATS Resume Preview
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("gaps")}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
              activeTab === "gaps"
                ? "bg-foreground text-background shadow-xs"
                : "text-muted-foreground hover:text-foreground hover:bg-secondary/60"
            }`}
          >
            Gap Analysis
          </button>
        </div>

        {activeTab === "suggestions" && analysis.suggestions.length > 0 && (
          <button
            type="button"
            onClick={handleAcceptAll}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary hover:bg-primary-hover text-primary-foreground text-xs font-semibold transition-all shadow-xs cursor-pointer"
          >
            <Check className="w-3.5 h-3.5" />
            <span>Accept All Traceable Rewrites</span>
          </button>
        )}
      </div>

      {/* ==============================================================
          05. TAB CONTENT
      ============================================================== */}
      {/* TAB A: REVIEW SUGGESTIONS */}
      {activeTab === "suggestions" && (
        <div className="space-y-4">
          {analysis.suggestions.length === 0 ? (
            <div className="p-8 rounded-2xl border border-border bg-card text-center space-y-2">
              <CheckCircle2 className="w-10 h-10 text-primary mx-auto" />
              <h3 className="font-semibold text-base text-foreground">
                Resume is Highly Optimized for {selectedJob.title}
              </h3>
              <p className="text-xs text-muted-foreground max-w-md mx-auto">
                No passive phrasing, colloquial terminology, or untraceable claims were detected. Your resume bullet points strongly demonstrate verified technical ownership.
              </p>
            </div>
          ) : (
            analysis.suggestions.map((sugg) => (
              <div
                key={sugg.id}
                className="p-5 rounded-2xl border border-border bg-card space-y-4 shadow-xs"
              >
                {/* Header: Category & Traceability Badge */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border/60 pb-3">
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${
                        sugg.category === "metric_quantification"
                          ? "bg-primary/10 text-primary border-primary/20"
                          : sugg.category === "terminology"
                          ? "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20"
                          : "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20"
                      }`}
                    >
                      {sugg.category.replace("_", " ")}
                    </span>
                    <span className="text-xs text-muted-foreground font-mono">
                      In {sugg.section} (Item #{sugg.itemIndex + 1})
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 text-[11px] font-mono text-primary bg-primary/10 border border-primary/20 px-2.5 py-0.5 rounded-full">
                    <Shield className="w-3 h-3" />
                    <span>{sugg.sourceTrace}</span>
                  </div>
                </div>

                {/* Before / After Comparison */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  {/* Current Original */}
                  <div className="p-3.5 rounded-xl border border-rose-500/20 bg-rose-500/5 space-y-1.5">
                    <span className="text-[10px] font-mono font-bold text-rose-600 dark:text-rose-400 uppercase">
                      Current Phrasing (Source)
                    </span>
                    <p className="text-foreground leading-relaxed font-sans">{sugg.originalText}</p>
                  </div>

                  {/* Suggested Rewrite */}
                  <div className="p-3.5 rounded-xl border border-primary/20 bg-primary/5 space-y-1.5">
                    <span className="text-[10px] font-mono font-bold text-primary uppercase">
                      Suggested ATS-Optimized Rewrite
                    </span>
                    {editingSuggestionId === sugg.id ? (
                      <div className="space-y-2">
                        <textarea
                          rows={3}
                          value={editInputValue}
                          onChange={(e) => setEditInputValue(e.target.value)}
                          className="w-full p-2 rounded-lg bg-card border border-border text-foreground text-xs font-sans leading-relaxed"
                        />
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              sugg.userModifiedText = editInputValue
                              setEditingSuggestionId(null)
                              handleAcceptSuggestion(sugg)
                            }}
                            className="px-2.5 py-1 rounded-md bg-primary text-primary-foreground text-[11px] font-semibold cursor-pointer"
                          >
                            Save &amp; Accept
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditingSuggestionId(null)}
                            className="px-2.5 py-1 rounded-md bg-secondary text-foreground text-[11px] cursor-pointer"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <p className="text-foreground leading-relaxed font-sans font-medium">
                        {sugg.userModifiedText || sugg.suggestedRewrite}
                      </p>
                    )}
                  </div>
                </div>

                {/* Rationale & Target Role Impact */}
                <div className="p-3 rounded-xl bg-secondary/40 border border-border/60 text-xs text-muted-foreground space-y-1 leading-relaxed">
                  <div>
                    <strong className="text-foreground font-semibold">Why this works: </strong>
                    <span>{sugg.rationale}</span>
                  </div>
                  <div>
                    <strong className="text-foreground font-semibold">Impact on {selectedJob.title}: </strong>
                    <span>{sugg.targetRoleImpact}</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center justify-between pt-1">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleAcceptSuggestion(sugg)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary hover:bg-primary-hover text-primary-foreground text-xs font-semibold transition-all shadow-xs cursor-pointer"
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>Accept Rewrite</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setEditingSuggestionId(sugg.id)
                        setEditInputValue(sugg.userModifiedText || sugg.suggestedRewrite)
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-border hover:bg-secondary text-foreground text-xs font-medium transition-colors cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5 text-muted-foreground" />
                      <span>Edit Before Applying</span>
                    </button>
                  </div>

                  <span className="text-[11px] text-muted-foreground font-mono">
                    Applying updates {activeVersion.name}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* TAB B: LIVE ATS RESUME PREVIEW */}
      {activeTab === "preview" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between p-3 rounded-xl border border-border bg-secondary/30 text-xs">
            <span className="font-mono text-muted-foreground">
              ATS-Friendly Clean Single-Column Layout · Live Updated
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleExportPdf}
                className="text-primary font-semibold hover:underline flex items-center gap-1"
              >
                <span>Print / Save PDF</span>
                <ExternalLink className="w-3 h-3" />
              </button>
            </div>
          </div>

          {/* Printable / ATS View Container */}
          <div className="max-w-[850px] mx-auto p-8 sm:p-12 rounded-2xl border border-border bg-white text-black shadow-lg font-sans space-y-6">
            {/* Header */}
            <div className="text-center space-y-1 border-b border-black/20 pb-4">
              <h1 className="text-2xl font-bold tracking-tight uppercase">
                {activeVersion.data.personal.name || "Alex Varma"}
              </h1>
              <div className="text-xs italic text-gray-700 font-medium">
                {activeVersion.data.personal.headline || selectedJob.title}
              </div>
              <div className="text-[11px] text-gray-600 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 pt-1">
                <span>{activeVersion.data.personal.email}</span>
                <span>•</span>
                <span>{activeVersion.data.personal.phone}</span>
                <span>•</span>
                <span>{activeVersion.data.personal.location}</span>
                <span>•</span>
                <span>{activeVersion.data.personal.linkedin}</span>
                <span>•</span>
                <span>{activeVersion.data.personal.github}</span>
              </div>
            </div>

            {/* Technical Skills */}
            {activeVersion.data.skills && (
              <div className="space-y-2">
                <h2 className="text-xs font-bold uppercase tracking-wider border-b border-black pb-1">
                  Technical Skills
                </h2>
                <div className="text-[11px] space-y-1 leading-normal">
                  <div>
                    <strong>Languages:</strong> {activeVersion.data.skills.languages?.join(", ")}
                  </div>
                  <div>
                    <strong>Frameworks:</strong> {activeVersion.data.skills.frameworks?.join(", ")}
                  </div>
                  <div>
                    <strong>Databases:</strong> {activeVersion.data.skills.databases?.join(", ")}
                  </div>
                  <div>
                    <strong>Cloud &amp; DevOps:</strong>{" "}
                    {[
                      ...(activeVersion.data.skills.cloud || []),
                      ...(activeVersion.data.skills.devops || []),
                    ].join(", ")}
                  </div>
                  <div>
                    <strong>AI &amp; ML:</strong> {activeVersion.data.skills.ai_ml?.join(", ")}
                  </div>
                  <div>
                    <strong>Tools:</strong> {activeVersion.data.skills.tools?.join(", ")}
                  </div>
                </div>
              </div>
            )}

            {/* Professional Experience */}
            {Array.isArray(activeVersion.data.experience) && (
              <div className="space-y-3">
                <h2 className="text-xs font-bold uppercase tracking-wider border-b border-black pb-1">
                  Professional Experience
                </h2>
                {activeVersion.data.experience.map((exp, i) => (
                  <div key={i} className="space-y-1">
                    <div className="flex justify-between items-baseline text-xs font-bold">
                      <span>
                        {exp.role} — {exp.company}
                      </span>
                      <span className="font-normal italic text-gray-700">{exp.dates}</span>
                    </div>
                    <ul className="list-disc pl-5 text-[11px] space-y-1 leading-relaxed text-gray-800">
                      {[...(exp.responsibilities || []), ...(exp.achievements || [])].map((b, idx) => (
                        <li key={idx}>{b}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}

            {/* Technical Projects */}
            {Array.isArray(activeVersion.data.projects) && (
              <div className="space-y-3">
                <h2 className="text-xs font-bold uppercase tracking-wider border-b border-black pb-1">
                  Technical Projects &amp; Capstones
                </h2>
                {activeVersion.data.projects.map((proj, i) => (
                  <div key={i} className="space-y-1">
                    <div className="flex justify-between items-baseline text-xs">
                      <span className="font-bold">
                        {proj.name}{" "}
                        {proj.technologies?.length && (
                          <span className="font-normal italic text-gray-700">
                            | {proj.technologies.join(", ")}
                          </span>
                        )}
                      </span>
                      <span className="text-[11px] font-mono text-gray-600">
                        {proj.links?.[0]}
                      </span>
                    </div>
                    <ul className="list-disc pl-5 text-[11px] space-y-1 leading-relaxed text-gray-800">
                      {proj.description && <li>{proj.description}</li>}
                      {proj.impact && (
                        <li>
                          <strong>Impact:</strong> {proj.impact}
                        </li>
                      )}
                    </ul>
                  </div>
                ))}
              </div>
            )}

            {/* Education */}
            {Array.isArray(activeVersion.data.education) && (
              <div className="space-y-2">
                <h2 className="text-xs font-bold uppercase tracking-wider border-b border-black pb-1">
                  Education
                </h2>
                {activeVersion.data.education.map((edu, i) => (
                  <div key={i} className="space-y-0.5">
                    <div className="flex justify-between items-baseline text-xs font-bold">
                      <span>{edu.institution}</span>
                      <span className="font-normal italic text-gray-700">
                        {edu.graduationYear ? `Graduation: ${edu.graduationYear}` : ""}
                      </span>
                    </div>
                    <div className="text-[11px] text-gray-700 italic">
                      {[edu.degree, edu.field, edu.gpa ? `GPA: ${edu.gpa}` : null]
                        .filter(Boolean)
                        .join(" — ")}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Certifications */}
            {Array.isArray(activeVersion.data.certifications) && (
              <div className="space-y-1.5">
                <h2 className="text-xs font-bold uppercase tracking-wider border-b border-black pb-1">
                  Certifications &amp; Verified Proof
                </h2>
                <ul className="list-disc pl-5 text-[11px] space-y-0.5 text-gray-800">
                  {activeVersion.data.certifications.map((c, i) => (
                    <li key={i}>
                      <strong>{c.certification}</strong>
                      {c.issuer ? ` — ${c.issuer}` : ""}
                      {c.date ? ` (${c.date})` : ""}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB C: GAP ANALYSIS */}
      {activeTab === "gaps" && (
        <div className="space-y-4">
          <div className="p-5 rounded-2xl border border-border bg-card space-y-3">
            <h3 className="font-semibold text-base text-foreground">
              Skills &amp; Technology Gap Analysis against {selectedJob.title}
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Based on the technical screening expectations of {selectedJob.company}, here is what is present vs what is not yet demonstrated in this tailored resume version.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              {/* Matched */}
              <div className="p-4 rounded-xl border border-primary/20 bg-primary/5 space-y-2">
                <span className="text-xs font-mono font-bold text-primary uppercase flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  Demonstrated in Resume ({analysis.skillsMatch.matched.length})
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {analysis.skillsMatch.matched.map((s) => (
                    <span
                      key={s}
                      className="px-2.5 py-1 rounded-lg bg-primary/10 text-primary font-mono text-xs font-medium"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              {/* Missing */}
              <div className="p-4 rounded-xl border border-amber-500/20 bg-amber-500/5 space-y-2">
                <span className="text-xs font-mono font-bold text-amber-600 dark:text-amber-400 uppercase flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4" />
                  Not Yet Demonstrated ({analysis.skillsMatch.missing.length})
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {analysis.skillsMatch.missing.length === 0 ? (
                    <span className="text-xs text-muted-foreground italic">
                      None! All required skills are present.
                    </span>
                  ) : (
                    analysis.skillsMatch.missing.map((s) => (
                      <span
                        key={s}
                        className="px-2.5 py-1 rounded-lg bg-amber-500/10 text-amber-700 dark:text-amber-300 font-mono text-xs font-medium"
                      >
                        {s}
                      </span>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Terminology Gaps */}
          {analysis.terminologyGaps.length > 0 && (
            <div className="p-5 rounded-2xl border border-border bg-card space-y-3">
              <h3 className="font-semibold text-base text-foreground">
                Colloquial Phrasing Detected
              </h3>
              <p className="text-xs text-muted-foreground">
                These phrases should be replaced with canonical industry terminology to pass ATS parsers and technical interview screeners:
              </p>
              <div className="space-y-2">
                {analysis.terminologyGaps.map((gap, i) => (
                  <div
                    key={i}
                    className="p-3 rounded-xl bg-secondary/50 border border-border text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <div>
                      <span className="line-through text-rose-500 font-mono">
                        &quot;{gap.colloquialTerm}&quot;
                      </span>{" "}
                      →{" "}
                      <span className="text-primary font-mono font-bold">
                        &quot;{gap.recommendedCanonicalTerm}&quot;
                      </span>
                      <p className="text-[11px] text-muted-foreground mt-0.5">{gap.reason}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveTab("suggestions")}
                      className="text-primary font-semibold hover:underline shrink-0 text-xs"
                    >
                      View Rewrite Suggestion
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ==============================================================
          06. NEW TAILORED VERSION MODAL
      ============================================================== */}
      {showNewVersionModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm animate-in fade-in-50">
          <div className="w-full max-w-md bg-card border border-border rounded-2xl p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <div>
                <span className="text-[10px] font-mono text-primary font-bold uppercase">
                  Multi-Version Management
                </span>
                <h3 className="text-base font-semibold text-foreground">
                  Create Tailored Resume Version
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowNewVersionModal(false)}
                className="p-1 rounded-lg text-muted-foreground hover:text-foreground cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="space-y-1">
                <label className="font-semibold text-foreground">Version Name</label>
                <input
                  type="text"
                  placeholder="e.g. Google AI Systems Resume"
                  value={newVersionName}
                  onChange={(e) => setNewVersionName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-secondary/80 border border-border text-foreground text-xs"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-foreground">Target Role / Track</label>
                <input
                  type="text"
                  placeholder="e.g. AI Systems Engineer"
                  value={newVersionRole}
                  onChange={(e) => setNewVersionRole(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-secondary/80 border border-border text-foreground text-xs"
                />
              </div>

              <p className="text-[11px] text-muted-foreground">
                This will clone your current resume data so you can tailor bullet points, keywords, and highlights specifically for this role without altering your Master Resume.
              </p>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-border">
              <button
                type="button"
                onClick={() => setShowNewVersionModal(false)}
                className="px-4 py-2 rounded-xl border border-border hover:bg-secondary text-xs font-medium cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleCreateVersion}
                disabled={!newVersionName.trim()}
                className="px-4 py-2 rounded-full bg-primary hover:bg-primary-hover text-primary-foreground text-xs font-semibold shadow-xs disabled:opacity-50 cursor-pointer"
              >
                Create Version
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
