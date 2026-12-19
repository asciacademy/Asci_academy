"use client"

import React, { useState, useMemo, useEffect } from "react"
import Link from "next/link"
import {
  Briefcase,
  Building,
  Calendar,
  MapPin,
  ExternalLink,
  Sparkles,
  CheckCircle2,
  Shield,
  ShieldCheck,
  FileText,
  FileCheck,
  Copy,
  Check,
  Edit3,
  RefreshCw,
  Send,
  AlertTriangle,
  ArrowRight,
  ChevronDown,
  Info,
  Clock,
  Download,
  Eye,
  CheckSquare,
  Square,
  Lock,
} from "lucide-react"
import { BrandIcon } from "@/components/ui/brand-icon"
import type { NormalizedApplication } from "@/lib/application-assistant/types"
import {
  createNormalizedApplication,
  APPLICATION_OPPORTUNITIES,
} from "@/lib/application-assistant/assistant-engine"
import { getStoredResumeVersions } from "@/lib/resume-optimizer/version-store"
import { getSourceAdapterPayload } from "@/lib/application-assistant/source-adapters"

interface ApplicationWorkspaceProps {
  initialOpportunityId?: string
}

export function ApplicationWorkspace({
  initialOpportunityId = "opp-google-ai-systems",
}: ApplicationWorkspaceProps) {
  const [mounted, setMounted] = useState(false)
  const [opportunityId, setOpportunityId] = useState(initialOpportunityId)
  const [application, setApplication] = useState<NormalizedApplication | null>(null)
  const [activeTab, setActiveTab] = useState<"overview" | "resume" | "cover_letter" | "questions" | "review">("overview")

  // Copy notification states
  const [copiedSection, setCopiedSection] = useState<string | null>(null)

  // Review modal open state
  const [showReviewModal, setShowReviewModal] = useState(false)

  // Available versions
  const resumeVersions = useMemo(() => {
    if (typeof window === "undefined") return []
    return getStoredResumeVersions()
  }, [mounted])

  // Initialize application
  useEffect(() => {
    let active = true
    queueMicrotask(() => {
      if (!active) return
      setMounted(true)
      const app = createNormalizedApplication(opportunityId)
      setApplication(app)
    })
    return () => { active = false }
  }, [opportunityId])

  const copyToClipboard = (text: string, sectionName: string) => {
    navigator.clipboard.writeText(text)
    setCopiedSection(sectionName)
    setTimeout(() => setCopiedSection(null), 2500)
  }

  // Switch resume version
  const handleSelectResumeVersion = (versionId: string) => {
    if (!application) return
    const app = createNormalizedApplication(opportunityId, versionId)
    setApplication(app)
  }

  // Update cover letter draft
  const handleUpdateCoverLetter = (text: string) => {
    if (!application) return
    setApplication({
      ...application,
      coverLetter: {
        ...application.coverLetter,
        draftText: text,
        isEdited: true,
        wordCount: text.split(/\s+/).length,
      },
    })
  }

  // Update profile question answer
  const handleUpdateProfileAnswer = (id: string, text: string) => {
    if (!application) return
    setApplication({
      ...application,
      profileQuestions: application.profileQuestions.map((q) =>
        q.id === id ? { ...q, userAnswer: text } : q
      ),
    })
  }

  // Update screening question answer
  const handleUpdateScreeningAnswer = (id: string, text: string) => {
    if (!application) return
    setApplication({
      ...application,
      screeningAnswers: application.screeningAnswers.map((q) =>
        q.id === id ? { ...q, userAnswer: text } : q
      ),
    })
  }

  // Confirm review
  const handleConfirmReview = () => {
    if (!application) return
    setApplication({
      ...application,
      reviewedByCandidate: true,
      reviewTimestamp: new Date().toISOString(),
      status: "reviewed_and_ready",
    })
    setShowReviewModal(false)
  }

  if (!mounted || !application) {
    return (
      <div className="min-h-[400px] flex items-center justify-center p-8">
        <div className="flex items-center gap-3 text-muted-foreground text-sm font-mono">
          <RefreshCw className="w-4 h-4 animate-spin text-primary" />
          <span>Configuring Application Workspace...</span>
        </div>
      </div>
    )
  }

  const opp = application.opportunity
  const sourcePayload = getSourceAdapterPayload(application)

  return (
    <div className="space-y-6">
      {/* ==============================================================
          01. OPPORTUNITY BANNER (COMPANY, ROLE, DEADLINE, LOCATION, SOURCE, URL)
      ============================================================== */}
      <div className="p-6 rounded-2xl border border-border bg-card shadow-xs space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="flex items-start gap-4 min-w-0">
            {/* Company Logo */}
            <div className="w-14 h-14 rounded-2xl bg-secondary border border-border flex items-center justify-center shrink-0 p-2 shadow-2xs">
              <BrandIcon name={opp.companyLogo || "google"} size={32} />
            </div>

            <div className="space-y-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-mono font-bold text-primary uppercase">
                  {opp.company}
                </span>
                <span className="text-muted-foreground">•</span>
                <span className="text-xs font-mono text-muted-foreground flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  {opp.location} ({opp.workMode})
                </span>
                <span className="text-muted-foreground">•</span>
                <span className="text-xs font-mono font-bold px-2 py-0.5 rounded-full bg-secondary border border-border text-foreground">
                  Source: {opp.sourceName}
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-sans font-bold font-normal text-foreground tracking-tight">
                {opp.role}
              </h1>

              <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-muted-foreground pt-1">
                <span className="flex items-center gap-1.5 text-amber-600 dark:text-amber-400 font-semibold">
                  <Clock className="w-3.5 h-3.5" />
                  Deadline: {opp.deadline}
                </span>
                {opp.compensation && (
                  <span>Compensation: <strong className="text-foreground">{opp.compensation}</strong></span>
                )}
              </div>
            </div>
          </div>

          {/* Quick Opportunity Switcher & Portal Link */}
          <div className="flex flex-wrap items-center gap-3 shrink-0 self-start lg:self-center">
            <div className="relative inline-block">
              <select
                aria-label="Select Opportunity"
                value={opportunityId}
                onChange={(e) => setOpportunityId(e.target.value)}
                className="appearance-none px-3.5 py-2 pr-8 rounded-xl bg-secondary/80 border border-border text-foreground text-xs font-semibold hover:border-primary/50 cursor-pointer"
              >
                {APPLICATION_OPPORTUNITIES.map((o) => (
                  <option key={o.id} value={o.id}>
                    {o.company}: {o.role}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-4 h-4 text-muted-foreground absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>

            <Link
              href="/career/auto-apply"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 text-xs font-semibold transition-colors cursor-pointer"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Authorized Assistant</span>
            </Link>

            <Link
              href="/career/applications"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-border hover:bg-secondary text-foreground text-xs font-semibold transition-colors cursor-pointer"
            >
              <FileCheck className="w-3.5 h-3.5 text-primary" />
              <span>Tracker</span>
            </Link>

            <a
              href={opp.applicationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-border hover:bg-secondary text-foreground text-xs font-semibold transition-colors cursor-pointer"
            >
              <span>Official Listing</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Required skills chips */}
        <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-border/60 text-xs">
          <span className="text-muted-foreground font-mono text-[11px]">Role Requirements:</span>
          {opp.requiredSkills.map((req) => (
            <span
              key={req}
              className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-secondary text-foreground border border-border"
            >
              {req}
            </span>
          ))}
        </div>
      </div>

      {/* ==============================================================
          02. WORKSPACE TABS & REVIEW READINESS BAR
      ============================================================== */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border pb-2">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
          <button
            type="button"
            onClick={() => setActiveTab("overview")}
            className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
              activeTab === "overview"
                ? "bg-foreground text-background shadow-xs"
                : "text-muted-foreground hover:text-foreground hover:bg-secondary/60"
            }`}
          >
            Workspace Overview
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("resume")}
            className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === "resume"
                ? "bg-foreground text-background shadow-xs"
                : "text-muted-foreground hover:text-foreground hover:bg-secondary/60"
            }`}
          >
            <span>Resume</span>
            <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("cover_letter")}
            className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === "cover_letter"
                ? "bg-foreground text-background shadow-xs"
                : "text-muted-foreground hover:text-foreground hover:bg-secondary/60"
            }`}
          >
            <span>Cover Letter</span>
            <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("questions")}
            className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === "questions"
                ? "bg-foreground text-background shadow-xs"
                : "text-muted-foreground hover:text-foreground hover:bg-secondary/60"
            }`}
          >
            <span>Questions &amp; Screening</span>
            <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("review")}
            className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === "review"
                ? "bg-foreground text-background shadow-xs"
                : "text-muted-foreground hover:text-foreground hover:bg-secondary/60"
            }`}
          >
            <span>Review &amp; Ready</span>
            {application.reviewedByCandidate ? (
              <span className="w-2 h-2 rounded-full bg-primary" />
            ) : (
              <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
            )}
          </button>
        </div>

        {/* Quick Review Action */}
        <button
          type="button"
          onClick={() => setShowReviewModal(true)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary hover:bg-primary-hover text-primary-foreground text-xs font-semibold transition-all shadow-xs cursor-pointer shrink-0"
        >
          <CheckSquare className="w-3.5 h-3.5" />
          <span>Review Application</span>
        </button>
      </div>

      {/* ==============================================================
          03. TAB 1: WORKSPACE OVERVIEW & READINESS CHECKLIST
      ============================================================== */}
      {activeTab === "overview" && (
        <div className="space-y-6">
          {/* Readiness Checklist Card */}
          <div className="p-5 sm:p-6 rounded-2xl border border-primary/25 bg-gradient-to-br from-primary/5 via-card to-secondary/30 space-y-4 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border/60 pb-3">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-primary font-bold">
                  Pre-Submission Safety Pipeline
                </span>
                <h3 className="font-sans font-bold text-lg font-normal text-foreground">
                  Application ready
                </h3>
              </div>
              <div className="text-xs font-mono text-muted-foreground">
                All 4 components prepared
              </div>
            </div>

            {/* The 4-Item Explicit Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <div
                onClick={() => setActiveTab("resume")}
                className="p-3.5 rounded-xl border border-border bg-card hover:border-primary/50 transition-all cursor-pointer space-y-1.5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-foreground">Resume</span>
                  <CheckCircle2 className="w-4 h-4 text-primary" />
                </div>
                <p className="text-[11px] text-muted-foreground truncate">
                  {application.resume.selectedVersionName}
                </p>
                <span className="text-[10px] font-mono text-primary font-bold">
                  {application.resume.matchScore}% Match
                </span>
              </div>

              <div
                onClick={() => setActiveTab("cover_letter")}
                className="p-3.5 rounded-xl border border-border bg-card hover:border-primary/50 transition-all cursor-pointer space-y-1.5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-foreground">Cover letter</span>
                  <CheckCircle2 className="w-4 h-4 text-primary" />
                </div>
                <p className="text-[11px] text-muted-foreground truncate">
                  Tailored draft prepared
                </p>
                <span className="text-[10px] font-mono text-primary font-bold">
                  {application.coverLetter.wordCount} words · Verified
                </span>
              </div>

              <div
                onClick={() => setActiveTab("questions")}
                className="p-3.5 rounded-xl border border-border bg-card hover:border-primary/50 transition-all cursor-pointer space-y-1.5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-foreground">Profile</span>
                  <CheckCircle2 className="w-4 h-4 text-primary" />
                </div>
                <p className="text-[11px] text-muted-foreground truncate">
                  {application.profileQuestions.length} standard questions
                </p>
                <span className="text-[10px] font-mono text-muted-foreground">
                  Draft answers ready
                </span>
              </div>

              <div
                onClick={() => setActiveTab("questions")}
                className="p-3.5 rounded-xl border border-border bg-card hover:border-primary/50 transition-all cursor-pointer space-y-1.5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-foreground">Questions</span>
                  <CheckCircle2 className="w-4 h-4 text-primary" />
                </div>
                <p className="text-[11px] text-muted-foreground truncate">
                  {application.screeningAnswers.length} screening prompts
                </p>
                <span className="text-[10px] font-mono text-muted-foreground">
                  Pre-identified for {opp.company}
                </span>
              </div>
            </div>

            {/* Never Silently Submit Notice */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 text-xs">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Shield className="w-4 h-4 text-primary shrink-0" />
                <span>
                  <strong>Safety Commitment:</strong> ASCI will never silently submit information. You have full review authority before external submission.
                </span>
              </div>

              <button
                type="button"
                onClick={() => setShowReviewModal(true)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-foreground text-background text-xs font-semibold shadow-xs hover:opacity-90 transition-all cursor-pointer shrink-0"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>[Review application]</span>
              </button>
            </div>
          </div>

          {/* Normalized Model vs Source Adapter Summary */}
          <div className="p-5 rounded-2xl border border-border bg-card space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border/60 pb-3">
              <div>
                <span className="text-[10px] font-mono uppercase text-muted-foreground">
                  ATS Architecture
                </span>
                <h3 className="font-semibold text-base text-foreground">
                  Normalized Application Model &amp; Source Mapping
                </h3>
              </div>
              <span className="text-xs font-mono text-primary font-semibold">
                Adapter: {sourcePayload.sourceDisplayName}
              </span>
            </div>

            <p className="text-xs text-muted-foreground leading-relaxed">
              Your credentials exist in a canonical normalized format (candidate information, resume, cover letter, education, experience, skills, screening answers, declarations). Our source adapter maps these fields specifically for {opp.sourceName}.
            </p>

            <div className="p-3 rounded-xl bg-secondary/50 border border-border font-mono text-xs space-y-1">
              <div className="text-[11px] text-muted-foreground uppercase font-bold">
                Mapped Fields Preview for {sourcePayload.sourceDisplayName}:
              </div>
              <div className="text-foreground text-[11px] space-y-0.5">
                <div>• Candidate: {application.candidateInformation.fullName} ({application.candidateInformation.email})</div>
                <div>• Resume: {application.resume.selectedVersionName}</div>
                <div>• Cover Letter: {application.coverLetter.wordCount} words</div>
                <div>• Education: {application.education[0]?.institution}</div>
                <div>• Questions: {application.screeningAnswers.length} responses mapped to {sourcePayload.payloadSchemaVersion}</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==============================================================
          04. TAB 2: RESUME RECOMMENDATION
      ============================================================== */}
      {activeTab === "resume" && (
        <div className="space-y-5">
          {/* Recommendation Header Card */}
          <div className="p-5 sm:p-6 rounded-2xl border border-primary/30 bg-primary/5 space-y-3 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-primary/20 text-primary">
                    <Sparkles className="w-3 h-3" />
                    Recommended Resume Version
                  </span>
                  <span className="text-xs font-mono text-muted-foreground">
                    Match Score: {application.resume.matchScore}%
                  </span>
                </div>
                <h3 className="text-xl font-sans font-medium text-foreground mt-1">
                  {application.resume.recommendedVersionName}
                </h3>
              </div>

              {/* Version Switcher */}
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-muted-foreground">Switch Version:</span>
                <div className="relative inline-block">
                  <select
                    aria-label="Select Resume Version"
                    value={application.resume.selectedVersionId}
                    onChange={(e) => handleSelectResumeVersion(e.target.value)}
                    className="appearance-none px-3 py-1.5 pr-8 rounded-xl bg-card border border-border text-foreground text-xs font-semibold hover:border-primary/50 cursor-pointer"
                  >
                    {resumeVersions.map((v) => (
                      <option key={v.id} value={v.id}>
                        {v.name}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-3.5 h-3.5 text-muted-foreground absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-foreground leading-relaxed">
              {application.resume.recommendationReason}
            </p>

            <div className="flex items-center gap-3 pt-2 text-xs">
              <Link
                href="/resume/optimizer"
                className="text-primary font-semibold hover:underline flex items-center gap-1"
              >
                <span>Edit &amp; Tune in Resume Optimizer</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Matched vs Missing Skills */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="p-4 rounded-xl border border-primary/20 bg-primary/5 space-y-2">
              <span className="font-mono font-bold text-primary uppercase flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Verified Matching Skills ({application.resume.matchedSkills.length})
              </span>
              <div className="flex flex-wrap gap-1.5">
                {application.resume.matchedSkills.map((s) => (
                  <span
                    key={s}
                    className="px-2 py-0.5 rounded-md bg-primary/10 text-primary font-mono text-[11px]"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-xl border border-amber-500/20 bg-amber-500/5 space-y-2">
              <span className="font-mono font-bold text-amber-600 dark:text-amber-400 uppercase flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5" />
                Skills Not Explicitly Highlighted ({application.resume.missingSkills.length})
              </span>
              <div className="flex flex-wrap gap-1.5">
                {application.resume.missingSkills.length === 0 ? (
                  <span className="text-muted-foreground italic">None! All required skills matched.</span>
                ) : (
                  application.resume.missingSkills.map((s) => (
                    <span
                      key={s}
                      className="px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-700 dark:text-amber-300 font-mono text-[11px]"
                    >
                      {s}
                    </span>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==============================================================
          05. TAB 3: TAILORED COVER LETTER
      ============================================================== */}
      {activeTab === "cover_letter" && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl border border-border bg-card">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold text-primary uppercase">
                  Verified Fact Generator
                </span>
                <span className="text-[11px] font-mono text-primary">
                  Zero Hallucinations
                </span>
              </div>
              <h3 className="font-semibold text-base text-foreground mt-0.5">
                Cover Letter for {opp.company}
              </h3>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => copyToClipboard(application.coverLetter.draftText, "cover_letter")}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-border hover:bg-secondary text-xs font-semibold cursor-pointer"
              >
                {copiedSection === "cover_letter" ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-primary" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-muted-foreground" />
                    <span>Copy Text</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Verified facts pill list */}
          <div className="p-3 rounded-xl bg-secondary/50 border border-border text-xs flex flex-wrap items-center gap-2">
            <span className="text-muted-foreground font-mono text-[11px]">Verified Source Facts Used:</span>
            {application.coverLetter.verifiedFactsUsed.map((fact) => (
              <span
                key={fact}
                className="px-2 py-0.5 rounded-md bg-primary/10 text-primary font-mono text-[11px] border border-primary/20"
              >
                ✓ {fact}
              </span>
            ))}
          </div>

          {/* Cover Letter Text Area */}
          <div className="space-y-2">
            <textarea
              rows={16}
              value={application.coverLetter.draftText}
              onChange={(e) => handleUpdateCoverLetter(e.target.value)}
              className="w-full p-4 sm:p-5 rounded-2xl bg-card border border-border text-foreground text-xs sm:text-sm font-sans leading-relaxed focus:outline-none focus:ring-1 focus:ring-primary shadow-xs"
            />
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>{application.coverLetter.wordCount} words</span>
              <span>All facts traceable to your verified career profile and projects.</span>
            </div>
          </div>
        </div>
      )}

      {/* ==============================================================
          06. TAB 4: PROFILE QUESTIONS & SCREENING QUESTIONS
      ============================================================== */}
      {activeTab === "questions" && (
        <div className="space-y-6">
          {/* Profile Questions */}
          <div className="space-y-4">
            <div className="border-b border-border pb-2">
              <h3 className="font-sans font-bold text-xl font-normal text-foreground">
                Profile Questions
              </h3>
              <p className="text-xs text-muted-foreground">
                Tailored suggested answers prepared using verified facts from your resume and projects.
              </p>
            </div>

            <div className="space-y-4">
              {application.profileQuestions.map((pq) => (
                <div
                  key={pq.id}
                  className="p-4 sm:p-5 rounded-2xl border border-border bg-card space-y-3 shadow-xs"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <h4 className="font-semibold text-sm text-foreground">{pq.question}</h4>
                    <span className="text-[10px] font-mono text-muted-foreground uppercase">
                      {pq.category.replace("_", " ")}
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-mono text-muted-foreground">
                      Suggested Answer (Editable):
                    </label>
                    <textarea
                      rows={3}
                      value={pq.userAnswer || pq.suggestedAnswer}
                      onChange={(e) => handleUpdateProfileAnswer(pq.id, e.target.value)}
                      className="w-full p-3 rounded-xl bg-secondary/60 border border-border text-xs text-foreground leading-relaxed focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-muted-foreground pt-1 border-t border-border/50">
                    <span className="font-mono text-primary">
                      {pq.sourceFactTrace}
                    </span>
                    <button
                      type="button"
                      onClick={() => copyToClipboard(pq.userAnswer || pq.suggestedAnswer, pq.id)}
                      className="inline-flex items-center gap-1 font-semibold text-primary hover:underline cursor-pointer"
                    >
                      {copiedSection === pq.id ? <Check className="w-3 h-3 text-primary" /> : <Copy className="w-3 h-3" />}
                      <span>{copiedSection === pq.id ? "Copied" : "Copy"}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Pre-Submission Screening Questions */}
          <div className="space-y-4 pt-4 border-t border-border">
            <div className="border-b border-border pb-2">
              <div className="flex items-center gap-2">
                <h3 className="font-sans font-bold text-xl font-normal text-foreground">
                  Screening Questions for {opp.company}
                </h3>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
                  Pre-Identified
                </span>
              </div>
              <p className="text-xs text-muted-foreground">
                Anticipated questionnaire prompts based on {opp.sourceName} application requirements.
              </p>
            </div>

            <div className="space-y-4">
              {application.screeningAnswers.map((sq) => (
                <div
                  key={sq.id}
                  className="p-4 sm:p-5 rounded-2xl border border-border bg-card space-y-3 shadow-xs"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <h4 className="font-semibold text-sm text-foreground">{sq.question}</h4>
                    {sq.required && (
                      <span className="text-[10px] font-mono text-rose-500 uppercase font-semibold">
                        Required
                      </span>
                    )}
                  </div>

                  {sq.type === "choice" && sq.options ? (
                    <div className="flex flex-wrap gap-2 pt-1">
                      {sq.options.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => handleUpdateScreeningAnswer(sq.id, opt)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                            (sq.userAnswer || sq.suggestedAnswer) === opt
                              ? "bg-primary text-primary-foreground border-primary shadow-xs"
                              : "bg-secondary/60 hover:bg-secondary text-foreground border-border"
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  ) : sq.type === "boolean" ? (
                    <div className="flex items-center gap-3 pt-1">
                      {["Yes", "No"].map((b) => (
                        <button
                          key={b}
                          type="button"
                          onClick={() => handleUpdateScreeningAnswer(sq.id, b)}
                          className={`px-4 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                            (sq.userAnswer || sq.suggestedAnswer) === b
                              ? "bg-primary text-primary-foreground border-primary shadow-xs"
                              : "bg-secondary/60 hover:bg-secondary text-foreground border-border"
                          }`}
                        >
                          {b}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <textarea
                      rows={3}
                      value={sq.userAnswer || sq.suggestedAnswer}
                      onChange={(e) => handleUpdateScreeningAnswer(sq.id, e.target.value)}
                      className="w-full p-3 rounded-xl bg-secondary/60 border border-border text-xs text-foreground leading-relaxed focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  )}

                  <div className="text-[11px] text-muted-foreground font-mono flex items-center justify-between">
                    <span className="text-primary">
                      {sq.sourceFactTrace}
                    </span>
                    <button
                      type="button"
                      onClick={() => copyToClipboard(sq.userAnswer || sq.suggestedAnswer, sq.id)}
                      className="inline-flex items-center gap-1 font-semibold text-primary hover:underline cursor-pointer"
                    >
                      {copiedSection === sq.id ? <Check className="w-3 h-3 text-primary" /> : <Copy className="w-3 h-3" />}
                      <span>{copiedSection === sq.id ? "Copied" : "Copy"}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ==============================================================
          07. TAB 5: REVIEW & READY GATE (EXPLICIT CONSENT)
      ============================================================== */}
      {activeTab === "review" && (
        <div className="space-y-6">
          <div className="p-6 rounded-2xl border border-primary/30 bg-card space-y-4 shadow-sm">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-bold">
                <CheckSquare className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-sans font-bold text-2xl font-normal text-foreground">
                  Application ready for review
                </h3>
                <p className="text-xs text-muted-foreground">
                  Confirm the full submission package before proceeding to {opp.company}&apos;s portal.
                </p>
              </div>
            </div>

            {/* Checklist items */}
            <div className="space-y-2.5 pt-2 text-xs font-mono">
              <div className="flex items-center justify-between p-3 rounded-xl bg-secondary/40 border border-border">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary" />
                  <span className="text-foreground font-semibold">Resume:</span>
                  <span className="text-muted-foreground">{application.resume.selectedVersionName}</span>
                </div>
                <span className="text-primary font-bold">
                  {application.resume.matchScore}% Match
                </span>
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl bg-secondary/40 border border-border">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary" />
                  <span className="text-foreground font-semibold">Cover letter:</span>
                  <span className="text-muted-foreground">
                    Tailored for {opp.company} ({application.coverLetter.wordCount} words)
                  </span>
                </div>
                <span className="text-primary font-bold">Verified</span>
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl bg-secondary/40 border border-border">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary" />
                  <span className="text-foreground font-semibold">Profile questions:</span>
                  <span className="text-muted-foreground">
                    {application.profileQuestions.length} answered with verified facts
                  </span>
                </div>
                <span className="text-primary font-bold">Ready</span>
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl bg-secondary/40 border border-border">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary" />
                  <span className="text-foreground font-semibold">Screening questions:</span>
                  <span className="text-muted-foreground">
                    {application.screeningAnswers.length} questions identified and drafted
                  </span>
                </div>
                <span className="text-primary font-bold">Ready</span>
              </div>
            </div>

            {/* Safety Commitment Banner */}
            <div className="p-4 rounded-xl border border-primary/25 bg-primary/5 text-xs text-muted-foreground space-y-1">
              <div className="flex items-center gap-2 font-semibold text-foreground">
                <Lock className="w-4 h-4 text-primary" />
                <span>Strict Submission Safety Policy</span>
              </div>
              <p className="leading-relaxed">
                ASCI will never silently submit information. Your credentials are only submitted when you explicitly review the package and choose to apply through {opp.company}&apos;s verified pipeline.
              </p>
            </div>

            {/* Review & Launch Button */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-border">
              <button
                type="button"
                onClick={() => setShowReviewModal(true)}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-primary hover:bg-primary-hover text-primary-foreground text-xs sm:text-sm font-semibold transition-all shadow-md cursor-pointer"
              >
                <Eye className="w-4 h-4" />
                <span>[Review application]</span>
              </button>

              <a
                href={opp.applicationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border border-border hover:bg-secondary text-foreground text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>Proceed to {opp.company} Portal</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* ==============================================================
          08. REVIEW APPLICATION MODAL
      ============================================================== */}
      {showReviewModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm animate-in fade-in-50">
          <div className="w-full max-w-2xl max-h-[85vh] overflow-y-auto bg-card border border-border rounded-2xl p-6 shadow-2xl space-y-5">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <div>
                <span className="text-[10px] font-mono text-primary font-bold uppercase tracking-wider">
                  Final Candidate Verification
                </span>
                <h3 className="text-lg font-sans font-bold font-normal text-foreground">
                  Review Application for {opp.company}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowReviewModal(false)}
                className="p-1 rounded-lg text-muted-foreground hover:text-foreground cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Consolidated Review Content */}
            <div className="space-y-4 text-xs">
              <div className="p-3 rounded-xl bg-secondary/50 border border-border space-y-1">
                <span className="font-bold text-foreground">1. Selected Resume:</span>
                <div className="text-muted-foreground">
                  {application.resume.selectedVersionName} ({application.resume.matchScore}% match)
                </div>
              </div>

              <div className="p-3 rounded-xl bg-secondary/50 border border-border space-y-1">
                <span className="font-bold text-foreground">2. Tailored Cover Letter:</span>
                <p className="text-muted-foreground line-clamp-4 leading-relaxed font-sans">
                  {application.coverLetter.draftText}
                </p>
              </div>

              <div className="p-3 rounded-xl bg-secondary/50 border border-border space-y-1">
                <span className="font-bold text-foreground">3. Candidate Information:</span>
                <div className="text-muted-foreground">
                  {application.candidateInformation.fullName} • {application.candidateInformation.email} • {application.candidateInformation.phone}
                </div>
              </div>

              <div className="p-3 rounded-xl bg-secondary/50 border border-border space-y-1">
                <span className="font-bold text-foreground">4. Screening Responses:</span>
                <div className="space-y-1 text-muted-foreground">
                  {application.screeningAnswers.map((sq, i) => (
                    <div key={sq.id}>
                      <strong>Q{i + 1}:</strong> {sq.question} → <em>{sq.userAnswer || sq.suggestedAnswer}</em>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2 p-3 rounded-xl bg-primary/10 border border-primary/20 text-primary">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>
                  Everything is verified. ASCI will never silently submit your application.
                </span>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-border">
              <button
                type="button"
                onClick={() => {
                  const fullText = `APPLICATION PACKAGE FOR ${opp.company} - ${opp.role}\n\nRESUME: ${application.resume.selectedVersionName}\n\nCOVER LETTER:\n${application.coverLetter.draftText}\n\nSCREENING QUESTIONS:\n${application.screeningAnswers.map((sq) => `${sq.question}\nAnswer: ${sq.userAnswer || sq.suggestedAnswer}`).join("\n\n")}`
                  copyToClipboard(fullText, "full_package")
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-border hover:bg-secondary text-xs font-semibold cursor-pointer"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>{copiedSection === "full_package" ? "Package Copied!" : "Copy Full Submission Pack"}</span>
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowReviewModal(false)}
                  className="px-4 py-2 rounded-full border border-border hover:bg-secondary text-xs font-medium cursor-pointer"
                >
                  Back to Workspace
                </button>

                <button
                  type="button"
                  onClick={handleConfirmReview}
                  className="px-5 py-2 rounded-full bg-primary hover:bg-primary-hover text-primary-foreground text-xs font-semibold shadow-xs cursor-pointer"
                >
                  Confirm &amp; Mark Ready
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
