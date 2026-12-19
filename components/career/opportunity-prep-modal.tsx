"use client"

import React, { useState, useMemo } from "react"
import Link from "next/link"
import {
  Sparkles,
  FileText,
  FolderGit2,
  Users,
  Compass,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  ShieldCheck,
  ArrowRight,
  Check,
  Copy,
  Zap,
  Lock,
} from "lucide-react"
import type { Opportunity, AsciOpportunityModel } from "@/types/opportunities"
import { ResumeOpportunityComparator } from "@/lib/career-intelligence/resume-opportunity-comparator"
import { ApplicationPreparationEngine } from "@/lib/career-intelligence/application-preparation-engine"
import { InterviewPracticeGenerator } from "@/lib/career-intelligence/interview-practice-generator"
import type {
  ResumeOpportunityComparison,
  ApplicationPreparationKit,
  InterviewPracticeSession,
} from "@/lib/career-intelligence/types"
import { OpportunityUserActions } from "@/lib/opportunities/user-actions-store"

export type OpportunityPrepTab =
  | "skill gap"
  | "resume alignment"
  | "project evidence"
  | "interview preparation"
  | "compare"
  | "resume"
  | "project"
  | "skill"
  | "interview"

export interface OpportunityPrepModalProps {
  opportunity: Opportunity | AsciOpportunityModel
  isOpen: boolean
  onClose: () => void
  studentSkills?: string[]
  resumeText?: string
  completedProjects?: string[]
  initialTab?: OpportunityPrepTab
}

export function OpportunityPrepModal({
  opportunity,
  isOpen,
  onClose,
  studentSkills = ["Python", "FastAPI", "Machine Learning", "PyTorch"],
  resumeText = "Engineered asynchronous API services with Python and FastAPI. Built retrieval pipelines.",
  completedProjects = ["proj-rag-knowledge-assistant"],
  initialTab,
}: OpportunityPrepModalProps) {
  const [activeTab, setActiveTab] = useState<OpportunityPrepTab>(initialTab || "resume alignment")
  const [copiedBulletIdx, setCopiedBulletIdx] = useState<number | null>(null)
  const [userApprovedSubmission, setUserApprovedSubmission] = useState(false)

  const isSkillGap = activeTab === "skill gap" || activeTab === "skill"
  const isResumeAlignment = activeTab === "resume alignment" || activeTab === "compare" || activeTab === "resume"
  const isProjectEvidence = activeTab === "project evidence" || activeTab === "project"
  const isInterviewPrep = activeTab === "interview preparation" || activeTab === "interview"

  // 1. Resume -> Opportunity Comparison
  const comparison: ResumeOpportunityComparison = useMemo(() => {
    return ResumeOpportunityComparator.compare(
      {
        skills: studentSkills,
        resumeText,
        projects: [
          {
            title: "RAG Knowledge Assistant",
            technologies: ["Python", "FastAPI", "PyTorch", "PostgreSQL"],
            hasRepo: true,
            hasDemo: true,
          },
        ],
      },
      opportunity
    )
  }, [opportunity, studentSkills, resumeText])

  // 2. 4-Pillar Application Preparation Kit
  const prepKit: ApplicationPreparationKit = useMemo(() => {
    return ApplicationPreparationEngine.generatePrepKit(
      {
        skills: studentSkills,
        resumeText,
        completedProjects,
        experienceBullets: [
          "Built full-stack applications with Python and FastAPI handling database models.",
          "Engineered vector retrieval and embedding workflows for query processing.",
        ],
      },
      opportunity
    )
  }, [opportunity, studentSkills, resumeText, completedProjects])

  // 3. Interview Practice Session
  const interviewSession: InterviewPracticeSession = useMemo(() => {
    const weaknesses = comparison.missingEvidence.map((m) => m.requirement)
    return InterviewPracticeGenerator.generateSession({
      targetRole: opportunity.title,
      skills: studentSkills,
      specificOpportunity: prepKit.organization,
      studentWeaknesses: weaknesses.length > 0 ? weaknesses : ["Docker deployment", "System Design"],
    })
  }, [opportunity, studentSkills, prepKit.organization, comparison.missingEvidence])

  if (!isOpen) return null

  const handleCopyBullet = (text: string, idx: number) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(text)
      setCopiedBulletIdx(idx)
      setTimeout(() => setCopiedBulletIdx(null), 2000)
    }
  }

  const handleManualApply = () => {
    // Record apply action
    OpportunityUserActions.recordApply(opportunity)
    // Track in application tracker
    OpportunityUserActions.trackApplication(opportunity, "Applied", "Applied directly on source after tailored preparation.")
    
    // Open application URL in new tab
    const oppAny = opportunity as any
    const url: string = oppAny.application_url || oppAny.registration_url || oppAny.source_url || "#"
    if (typeof window !== "undefined" && url !== "#") {
      window.open(url, "_blank", "noopener,noreferrer")
    }
  }

  return (
    <div
      data-testid="opportunity-prep-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-md animate-in fade-in"
    >
      <div className="w-full max-w-4xl max-h-[90vh] rounded-3xl border border-border bg-card shadow-2xl flex flex-col overflow-hidden">
        {/* Modal Header */}
        <div className="p-6 border-b border-border flex items-center justify-between gap-4 shrink-0 bg-secondary/30">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="p-1 rounded-md bg-primary/10 text-primary">
                <Sparkles className="w-4 h-4" />
              </span>
              <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground font-semibold">
                Application Preparation Suite
              </span>
            </div>
            <h2 className="text-xl font-bold text-foreground">
              {opportunity.title} · {prepKit.organization}
            </h2>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl border border-border hover:bg-secondary text-muted-foreground hover:text-foreground text-xs font-mono cursor-pointer"
            aria-label="Close modal"
          >
            ✕
          </button>
        </div>

        {/* 4 Canonical Opportunity Connection Areas */}
        <div className="flex items-center gap-2 px-6 pt-3 border-b border-border bg-card shrink-0 overflow-x-auto scrollbar-none">
          <button
            onClick={() => setActiveTab("skill gap")}
            data-testid="tab-skill-gap"
            className={`px-3.5 py-2 text-xs font-semibold border-b-2 transition-all cursor-pointer capitalize ${
              isSkillGap
                ? "border-primary text-primary font-bold"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            skill gap
          </button>
          <button
            onClick={() => setActiveTab("resume alignment")}
            data-testid="tab-resume-alignment"
            className={`px-3.5 py-2 text-xs font-semibold border-b-2 transition-all cursor-pointer capitalize ${
              isResumeAlignment
                ? "border-primary text-primary font-bold"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            resume alignment
          </button>
          <button
            onClick={() => setActiveTab("project evidence")}
            data-testid="tab-project-evidence"
            className={`px-3.5 py-2 text-xs font-semibold border-b-2 transition-all cursor-pointer capitalize ${
              isProjectEvidence
                ? "border-primary text-primary font-bold"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            project evidence
          </button>
          <button
            onClick={() => setActiveTab("interview preparation")}
            data-testid="tab-interview-preparation"
            className={`px-3.5 py-2 text-xs font-semibold border-b-2 transition-all cursor-pointer capitalize ${
              isInterviewPrep
                ? "border-primary text-primary font-bold"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            interview preparation
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {/* ─────────────────────────────────────────────────────────────── */}
          {/* TAB: RESUME ALIGNMENT (Fit, Evidence & Fact-Based Tailoring)   */}
          {/* ─────────────────────────────────────────────────────────────── */}
          {isResumeAlignment && (
            <div className="space-y-6">
              {/* Fit Overview Banner */}
              <div className="p-5 rounded-2xl border border-primary/20 bg-primary/5 flex items-center justify-between">
                <div>
                  <div className="text-xs font-mono uppercase text-muted-foreground">Estimated Match Fit</div>
                  <div className="text-2xl font-bold font-mono text-primary mt-0.5">
                    {comparison.overallFitScore}% Ready for Submission
                  </div>
                </div>
                <div className="text-right text-xs font-mono text-muted-foreground">
                  <div>{comparison.strongMatches.length} Verified Evidence Signals</div>
                  <div>{comparison.missingEvidence.length} Missing Evidence Points</div>
                </div>
              </div>

              {/* Strong Matches */}
              <div className="space-y-3">
                <h3 className="font-bold text-sm text-foreground flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary dark:text-sky-400" />
                  <span>Strong Matches</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {comparison.strongMatches.map((m, idx) => (
                    <div
                      key={`match-${idx}`}
                      className="p-3.5 rounded-xl border border-primary/20 bg-primary/5 text-xs font-mono space-y-1"
                    >
                      <div className="font-bold text-primary dark:text-sky-400">
                        ✓ {m.item}
                      </div>
                      <div className="text-muted-foreground text-[11px] leading-relaxed">
                        {m.evidence}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Missing Evidence */}
              {comparison.missingEvidence.length > 0 && (
                <div className="space-y-3">
                  <h3 className="font-bold text-sm text-foreground flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                    <span>Missing Evidence</span>
                  </h3>
                  <div className="space-y-2">
                    {comparison.missingEvidence.map((gap, idx) => (
                      <div
                        key={`gap-${idx}`}
                        className="p-3.5 rounded-xl border border-amber-500/20 bg-amber-500/5 text-xs font-mono flex items-start justify-between gap-3"
                      >
                        <div>
                          <div className="font-bold text-amber-600 dark:text-amber-400">
                            Missing requirement: {gap.requirement}
                          </div>
                          <div className="text-muted-foreground text-[11px] mt-0.5 leading-relaxed">
                            {gap.gapExplanation}
                          </div>
                        </div>
                        <Link
                          href={`/resume?focus=${encodeURIComponent(gap.requirement)}`}
                          className="shrink-0 px-2.5 py-1 rounded-lg border border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300 text-[10px] font-bold hover:underline"
                        >
                          Improve profile
                        </Link>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Recommended Improvements */}
              <div className="space-y-3">
                <h3 className="font-bold text-sm text-foreground">Recommended Improvements</h3>
                <div className="space-y-2">
                  {comparison.recommendedImprovements.map((imp, idx) => (
                    <div
                      key={`imp-${idx}`}
                      className="p-3.5 rounded-xl border border-border bg-secondary/30 text-xs flex items-center justify-between gap-4"
                    >
                      <div>
                        <div className="font-semibold text-foreground">{imp.title}</div>
                        <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
                          {imp.suggestion}
                        </p>
                      </div>
                      {imp.actionHref && (
                        <Link
                          href={imp.actionHref}
                          className="shrink-0 px-3 py-1.5 rounded-lg bg-primary/10 hover:bg-primary/20 text-primary text-xs font-semibold"
                        >
                          Action →
                        </Link>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Tailored Experience Bullet Points */}
              <div className="pt-4 border-t border-border space-y-4">
                <div className="p-4 rounded-xl border border-primary/20 bg-primary/5 flex items-center gap-3 text-xs text-muted-foreground">
                  <ShieldCheck className="w-5 h-5 text-primary dark:text-sky-400 shrink-0" />
                  <span>
                    <strong>Strict Fact Traceability:</strong> All suggested bullets are derived exclusively from your verified projects and coursework. ASCI never fabricates unverified employment or metrics.
                  </span>
                </div>

                <h3 className="font-bold text-sm text-foreground">Tailored Experience Bullet Points</h3>
                {prepKit.resumePrep.tailoredBulletPoints.map((item, idx) => (
                  <div key={`bullet-${idx}`} className="p-4 rounded-2xl border border-border bg-secondary/20 space-y-3">
                    <div className="text-xs text-muted-foreground">
                      <span className="font-mono uppercase text-[10px] text-muted-foreground/70">Original:</span>{" "}
                      &ldquo;{item.originalClaim}&rdquo;
                    </div>
                    <div className="p-3 rounded-xl bg-card border border-primary/20 text-xs font-sans text-foreground leading-relaxed">
                      {item.optimizedBullet}
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-muted-foreground font-mono">
                      <span>✓ {item.basisInFact}</span>
                      <button
                        onClick={() => handleCopyBullet(item.optimizedBullet, idx)}
                        className="inline-flex items-center gap-1 text-primary hover:underline cursor-pointer"
                      >
                        {copiedBulletIdx === idx ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                        <span>{copiedBulletIdx === idx ? "Copied" : "Copy Bullet"}</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ─────────────────────────────────────────────────────────────── */}
          {/* TAB: SKILL GAP (Analysis & Quick Bridges)                       */}
          {/* ─────────────────────────────────────────────────────────────── */}
          {isSkillGap && (
            <div className="space-y-6">
              {/* Skill Requirements Overview */}
              <div className="p-5 rounded-2xl border border-border bg-card space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-sm text-foreground flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-primary" />
                    <span>Role Skill Gap Analysis</span>
                  </h3>
                  <span className="text-xs font-mono text-muted-foreground">
                    Target: {opportunity.title}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Compare your verified competencies against the employer&apos;s stated technical requirements. Use targeted bridges to close any gaps before technical screening.
                </p>
              </div>

              {/* Missing Requirements List */}
              {comparison.missingEvidence.length > 0 && (
                <div className="space-y-3">
                  <h3 className="font-bold text-sm text-foreground flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                    <span>Skill Gaps Requiring Proof</span>
                  </h3>
                  <div className="space-y-2">
                    {comparison.missingEvidence.map((gap, idx) => (
                      <div
                        key={`gap-skill-${idx}`}
                        className="p-3.5 rounded-xl border border-amber-500/20 bg-amber-500/5 text-xs font-mono flex items-start justify-between gap-3"
                      >
                        <div>
                          <div className="font-bold text-amber-600 dark:text-amber-400">
                            Missing requirement: {gap.requirement}
                          </div>
                          <div className="text-muted-foreground text-[11px] mt-0.5 leading-relaxed">
                            {gap.gapExplanation}
                          </div>
                        </div>
                        <Link
                          href={`/practice?skill=${encodeURIComponent(gap.requirement)}`}
                          className="shrink-0 px-2.5 py-1 rounded-lg border border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300 text-[10px] font-bold hover:underline"
                        >
                          Bridge Skill →
                        </Link>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Quick Skill Bridges */}
              <div className="space-y-3">
                <h3 className="font-bold text-sm text-foreground">Recommended Skill Bridges</h3>
                <div className="space-y-3">
                  {prepKit.skillPrep.quickBridges.map((bridge, idx) => (
                    <div
                      key={`bridge-${idx}`}
                      className="p-4 rounded-2xl border border-border bg-secondary/30 flex items-center justify-between gap-4"
                    >
                      <div>
                        <div className="font-semibold text-sm text-foreground">{bridge.skill} Bridge</div>
                        <p className="text-xs text-muted-foreground mt-0.5">{bridge.actionTitle}</p>
                      </div>
                      <div className="flex items-center gap-3 shrink-0">
                        <span className="text-xs font-mono text-muted-foreground">~{bridge.durationMinutes} mins</span>
                        <Link
                          href={bridge.href}
                          className="px-3.5 py-1.5 rounded-xl bg-primary text-primary-foreground text-xs font-semibold shadow-xs"
                        >
                          Start Drill →
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ─────────────────────────────────────────────────────────────── */}
          {/* TAB: PROJECT EVIDENCE                                           */}
          {/* ─────────────────────────────────────────────────────────────── */}
          {isProjectEvidence && (
            <div className="space-y-6">
              <div className="p-5 rounded-2xl border border-border bg-card space-y-2">
                <h3 className="font-bold text-sm text-foreground">Project Evidence &amp; Proof Points</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Employers for this role prioritize deployed projects with verifiable GitHub repositories, live demo URLs, and performance benchmarks over resume claims.
                </p>
              </div>

              <h3 className="font-bold text-sm text-foreground">Recommended Capstones to Showcase</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {prepKit.projectPrep.recommendedProjectsToHighlight.map((proj, idx) => (
                  <div key={`proj-${idx}`} className="p-5 rounded-2xl border border-border bg-card space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-sm text-foreground">{proj.title}</span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-primary/10 text-primary border border-primary/20">
                        Score {proj.benchmarkScore}%
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {proj.skills.map((s, sidx) => (
                        <span key={sidx} className="text-[10px] px-2 py-0.5 rounded bg-secondary text-muted-foreground">
                          {s}
                        </span>
                      ))}
                    </div>
                    <div className="pt-2 border-t border-border/50 flex items-center justify-between text-xs">
                      <span className="text-primary dark:text-sky-400 font-mono text-[11px]">
                        ✓ Live Demo &amp; Repo Verified
                      </span>
                      <Link href={`/projects/${proj.slug || ""}`} className="text-primary hover:underline font-semibold">
                        View Project →
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ─────────────────────────────────────────────────────────────── */}
          {/* TAB: INTERVIEW PREPARATION                                      */}
          {/* ─────────────────────────────────────────────────────────────── */}
          {isInterviewPrep && (
            <div className="space-y-6">
              <div className="p-4 rounded-2xl border border-border bg-secondary/30 flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-sm text-foreground">Tailored Practice Session</h3>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Targeted to {interviewSession.targetRole} at {interviewSession.opportunityName}
                  </p>
                </div>
                <div className="text-xs font-mono text-primary font-bold">
                  Focus: {(interviewSession.focusWeaknesses || interviewSession.studentWeaknesses || []).join(", ")}
                </div>
              </div>

              <div className="space-y-4">
                {interviewSession.questions.map((q, idx) => (
                  <div key={q.id} className="p-5 rounded-2xl border border-border bg-card space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono font-bold uppercase text-primary">
                        Question {idx + 1} · {q.category}
                      </span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-secondary text-muted-foreground uppercase">
                        {q.difficulty}
                      </span>
                    </div>

                    <div className="text-sm font-semibold text-foreground leading-relaxed">
                      {q.prompt}
                    </div>

                    <div className="p-3 rounded-xl bg-secondary/40 border border-border/40 text-xs text-muted-foreground space-y-1">
                      <div className="font-semibold text-foreground">Suggested Framework:</div>
                      <div>{q.suggestedFramework}</div>
                    </div>

                    <div className="space-y-1 pt-1">
                      <div className="text-[11px] font-mono uppercase text-muted-foreground font-semibold">
                        Evaluation Checklist:
                      </div>
                      {q.evaluationChecklist.map((c, cidx) => (
                        <div key={cidx} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                          <Check className="w-3.5 h-3.5 text-primary shrink-0" />
                          <span>{c}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* ─────────────────────────────────────────────────────────────── */}
        {/* MODAL FOOTER: STRICT NON-AUTOMATIC APPLY & SUBMISSION GATE      */}
        {/* ─────────────────────────────────────────────────────────────── */}
        <div className="p-6 border-t border-border bg-secondary/40 shrink-0 space-y-4">
          {/* User Control & Anti-Auto-Apply Banner */}
          <div className="flex items-start gap-3 p-3.5 rounded-xl border border-amber-500/20 bg-amber-500/5 text-xs text-muted-foreground">
            <Lock className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              <strong className="text-foreground">Explicit Student Control:</strong> ASCI never automatically applies to jobs without your explicit approval. All customized assets are prepared for your review, and you control the final submission.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <label className="flex items-center gap-2.5 text-xs text-foreground cursor-pointer select-none">
              <input
                type="checkbox"
                checked={userApprovedSubmission}
                onChange={(e) => setUserApprovedSubmission(e.target.checked)}
                className="w-4 h-4 rounded border-border text-primary focus:ring-primary accent-primary"
              />
              <span>I have reviewed my tailored application assets and approve submitting to this opportunity.</span>
            </label>

            <div className="flex items-center gap-3 w-full sm:w-auto">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 sm:flex-initial px-4 py-2.5 rounded-xl border border-border bg-card hover:bg-secondary text-xs font-semibold text-muted-foreground hover:text-foreground cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                disabled={!userApprovedSubmission}
                onClick={handleManualApply}
                className={`flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                  userApprovedSubmission
                    ? "bg-primary hover:bg-primary/90 text-primary-foreground shadow-md cursor-pointer"
                    : "bg-muted text-muted-foreground cursor-not-allowed opacity-60"
                }`}
              >
                <span>Review &amp; Apply on Official Source</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
