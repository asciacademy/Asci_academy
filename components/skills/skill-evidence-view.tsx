"use client"

import React, { useState, useMemo } from "react"
import Link from "next/link"
import {
  ShieldCheck,
  CheckCircle2,
  Code2,
  FolderGit2,
  Award,
  ArrowRight,
  ExternalLink,
  ChevronRight,
  BookOpen,
  Sparkles,
  Terminal,
  FileCode,
  Globe,
  Github,
  AlertCircle,
  Copy,
  Check,
} from "lucide-react"
import { ProgressionLoopEngine, type SkillEvidenceReport } from "@/lib/student-intelligence/progression-loop"
import { BrandIcon } from "@/components/ui/brand-icon"
import { detectTechIcon } from "@/components/cards/course-card"

interface SkillEvidenceViewProps {
  skillSlug: string
  skillName?: string
}

export function SkillEvidenceView({ skillSlug, skillName }: SkillEvidenceViewProps) {
  // Normalize display name from slug if not provided
  const formattedName = useMemo(() => {
    if (skillName) return skillName
    return skillSlug
      .split("-")
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" ")
      .replace(/Rag/i, "RAG")
      .replace(/Ai/i, "AI")
      .replace(/Ml/i, "ML")
      .replace(/Dsa/i, "DSA")
  }, [skillSlug, skillName])

  // Get evidence report from ProgressionLoopEngine
  const report: SkillEvidenceReport = useMemo(() => {
    return ProgressionLoopEngine.getSkillEvidenceOverview(formattedName, {
      lessonsCount: 4,
      quizzesPassed: 2,
      codingProblemsSolved: 3,
      projectsCompleted: [
        {
          title: formattedName.includes("RAG") ? "RAG Knowledge Assistant" : `${formattedName} Production System`,
          tech: [formattedName, "Python", "FastAPI"],
        },
      ],
      assessmentsPassed: 1,
    })
  }, [formattedName])

  const [copiedHash, setCopiedHash] = useState(false)

  const handleCopyProof = (hash: string) => {
    navigator.clipboard.writeText(hash)
    setCopiedHash(true)
    setTimeout(() => setCopiedHash(false), 2000)
  }

  return (
    <div className="w-full max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-12 space-y-8">
      {/* 1. Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-muted-foreground font-mono">
        <Link href="/" className="hover:text-foreground transition-colors">
          Home
        </Link>
        <ChevronRight className="h-3 w-3" />
        <Link href="/career" className="hover:text-foreground transition-colors">
          Skills
        </Link>
        <ChevronRight className="h-3 w-3" />
        <span className="text-foreground font-semibold truncate">{report.skillName}</span>
      </nav>

      {/* 2. Editorial Skill Header */}
      <header className="space-y-4 pb-8 border-b border-border/40">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center p-2 text-primary">
                <BrandIcon name={detectTechIcon(report.skillName)} size={22} />
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-primary font-semibold">
                  Verified Skill Evidence
                </span>
                <h1 className="text-3xl sm:text-4xl font-sans font-bold font-normal text-foreground tracking-tight">
                  {report.skillName}
                </h1>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-muted-foreground font-mono leading-relaxed">
              Multi-modal evidence portfolio synthesized from curriculum completion, interactive coding challenges, production capstones, and standardized assessments.
            </p>
          </div>

          {/* Overall Mastery Pill */}
          <div className="p-4 rounded-2xl border border-border/80 bg-card sm:text-right shrink-0 space-y-1 shadow-2xs">
            <span className="text-[10px] font-mono uppercase text-muted-foreground block">
              Confidence Mastery
            </span>
            <div className="text-3xl font-sans font-medium text-foreground">
              {report.overallMastery}%
            </div>
            <span className="text-[11px] font-mono text-primary dark:text-sky-400 font-semibold flex items-center gap-1 sm:justify-end">
              <ShieldCheck className="w-3.5 h-3.5" />
              Verified Multi-Modal
            </span>
          </div>
        </div>

        {/* Multi-Modal Evidence Rule Callout */}
        <div className="p-3.5 rounded-xl border border-primary/20 bg-primary/5 flex items-start gap-2.5 text-xs font-mono text-muted-foreground">
          <Sparkles className="w-4 h-4 text-primary shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <strong className="text-foreground font-semibold">Core Principle:</strong> ASCI never awards meaningful skill mastery simply for watching a video. Course theory contributes max 20%; hands-on practice (30%), production capstones (35%), and benchmark assessments (15%) are required for full recruiter verification.
          </p>
        </div>

        {/* 4-Pillar Evidence Breakdown */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
          <div className="p-3.5 rounded-xl border border-border/70 bg-card space-y-1.5">
            <div className="flex justify-between items-center text-xs font-mono">
              <span className="text-muted-foreground">01. Learn (20%)</span>
              <span className="text-foreground font-bold">{report.breakdown.courseEvidence}%</span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-secondary overflow-hidden">
              <div
                className="h-full bg-blue-500 rounded-full"
                style={{ width: `${report.breakdown.courseEvidence}%` }}
              />
            </div>
          </div>

          <div className="p-3.5 rounded-xl border border-border/70 bg-card space-y-1.5">
            <div className="flex justify-between items-center text-xs font-mono">
              <span className="text-muted-foreground">02. Practice (30%)</span>
              <span className="text-foreground font-bold">{report.breakdown.practiceEvidence}%</span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-secondary overflow-hidden">
              <div
                className="h-full bg-amber-500 rounded-full"
                style={{ width: `${report.breakdown.practiceEvidence}%` }}
              />
            </div>
          </div>

          <div className="p-3.5 rounded-xl border border-border/70 bg-card space-y-1.5">
            <div className="flex justify-between items-center text-xs font-mono">
              <span className="text-muted-foreground">03. Build (35%)</span>
              <span className="text-foreground font-bold">{report.breakdown.projectEvidence}%</span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-secondary overflow-hidden">
              <div
                className="h-full bg-primary rounded-full"
                style={{ width: `${report.breakdown.projectEvidence}%` }}
              />
            </div>
          </div>

          <div className="p-3.5 rounded-xl border border-border/70 bg-card space-y-1.5">
            <div className="flex justify-between items-center text-xs font-mono">
              <span className="text-muted-foreground">04. Prove (15%)</span>
              <span className="text-foreground font-bold">{report.breakdown.assessmentEvidence}%</span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-secondary overflow-hidden">
              <div
                className="h-full bg-primary rounded-full"
                style={{ width: `${report.breakdown.assessmentEvidence}%` }}
              />
            </div>
          </div>
        </div>
      </header>

      {/* 3. FOUR EVIDENCE PILLARS */}
      <div className="space-y-8">
        {/* PILLAR 1: WHAT YOU LEARNED */}
        <section aria-labelledby="learned-heading" className="space-y-3">
          <div className="flex items-baseline justify-between border-b border-border/40 pb-2">
            <div className="flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-blue-500" />
              <h2 id="learned-heading" className="text-xs font-mono uppercase font-semibold tracking-widest text-muted-foreground">
                WHAT YOU LEARNED
              </h2>
            </div>
            <span className="text-xs font-mono text-muted-foreground">
              {report.whatYouLearned.length} Curriculum Units
            </span>
          </div>

          <ul role="list" className="divide-y divide-border/40 border-y border-border/40">
            {report.whatYouLearned.map((item, idx) => (
              <li key={idx} role="listitem" className="py-3 flex items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-blue-500 shrink-0" />
                  <div>
                    <span className="font-semibold text-foreground">{item.title}</span>
                    <span className="text-[11px] font-mono text-muted-foreground block">
                      {item.course} · Completed {item.completedAt}
                    </span>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono uppercase bg-secondary text-muted-foreground border border-border/60">
                  {item.type}
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* PILLAR 2: WHAT YOU PRACTICED */}
        <section aria-labelledby="practiced-heading" className="space-y-3">
          <div className="flex items-baseline justify-between border-b border-border/40 pb-2">
            <div className="flex items-center gap-2">
              <Code2 className="w-4 h-4 text-amber-500" />
              <h2 id="practiced-heading" className="text-xs font-mono uppercase font-semibold tracking-widest text-muted-foreground">
                WHAT YOU PRACTICED
              </h2>
            </div>
            <span className="text-xs font-mono text-muted-foreground">
              {report.whatYouPracticed.length} Interactive Challenges
            </span>
          </div>

          <ul role="list" className="divide-y divide-border/40 border-y border-border/40">
            {report.whatYouPracticed.map((item, idx) => (
              <li key={idx} role="listitem" className="py-3 flex items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0" />
                  <div>
                    <span className="font-semibold text-foreground">{item.title}</span>
                    <span className="text-[11px] font-mono text-muted-foreground block">
                      Passed {item.testCasesPassed} test assertions · Solved {item.solvedAt}
                    </span>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono uppercase bg-amber-500/10 text-amber-600 dark:text-amber-400 font-semibold border border-amber-500/20">
                  {item.difficulty}
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* PILLAR 3: WHAT YOU BUILT */}
        <section aria-labelledby="built-heading" className="space-y-3">
          <div className="flex items-baseline justify-between border-b border-border/40 pb-2">
            <div className="flex items-center gap-2">
              <FolderGit2 className="w-4 h-4 text-primary" />
              <h2 id="built-heading" className="text-xs font-mono uppercase font-semibold tracking-widest text-muted-foreground">
                WHAT YOU BUILT
              </h2>
            </div>
            <span className="text-xs font-mono text-muted-foreground">
              {report.whatYouBuilt.length} Verified Production Systems
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {report.whatYouBuilt.map((item, idx) => (
              <article
                key={idx}
                className="p-5 rounded-2xl border border-border/80 bg-card hover:border-foreground/20 transition-colors space-y-3 shadow-2xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono uppercase font-semibold bg-primary/10 text-primary border border-primary/20">
                    Production Capstone
                  </span>
                  <span className="text-[10px] font-mono text-primary dark:text-sky-400 flex items-center gap-1 font-semibold">
                    <ShieldCheck className="w-3 h-3" />
                    {item.status.toUpperCase()}
                  </span>
                </div>

                <h3 className="text-base font-sans font-medium text-foreground">
                  {item.title}
                </h3>

                <div className="flex items-center gap-1.5 flex-wrap">
                  {item.technologies.map((t) => (
                    <span
                      key={t}
                      className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-secondary border border-border text-foreground"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="pt-2 border-t border-border/40 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3 text-xs font-mono">
                    {item.githubUrl && (
                      <a
                        href={item.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1"
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>Code</span>
                      </a>
                    )}
                    {item.demoUrl && (
                      <a
                        href={item.demoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1"
                      >
                        <Globe className="w-3.5 h-3.5" />
                        <span>Demo</span>
                      </a>
                    )}
                  </div>
                  <Link
                    href={`/projects/${item.projectSlug}`}
                    className="inline-flex items-center gap-1 text-xs font-mono font-medium text-primary hover:underline"
                  >
                    <span>View Spec</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* PILLAR 4: WHAT YOU PROVED */}
        <section aria-labelledby="proved-heading" className="space-y-3">
          <div className="flex items-baseline justify-between border-b border-border/40 pb-2">
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-primary" />
              <h2 id="proved-heading" className="text-xs font-mono uppercase font-semibold tracking-widest text-muted-foreground">
                WHAT YOU PROVED
              </h2>
            </div>
            <span className="text-xs font-mono text-muted-foreground">
              Cryptographic Assessment Evidence
            </span>
          </div>

          <div className="space-y-3">
            {report.whatYouProved.map((item, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl border border-primary/20 bg-primary/5 space-y-3 shadow-2xs"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-5 h-5 text-primary shrink-0" />
                    <span className="font-sans font-medium text-base text-foreground">
                      {item.title}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-primary/10 text-primary dark:text-sky-400 font-bold border border-primary/30">
                      Score: {item.score}% (Benchmark Passed)
                    </span>
                  </div>
                </div>

                <p className="text-xs text-muted-foreground font-mono leading-relaxed">
                  <strong className="text-foreground">Recruiter Takeaway: </strong>
                  {item.recruiterTakeaway}
                </p>

                <div className="pt-2 border-t border-primary/20 flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <span>Proof Hash:</span>
                    <code className="text-foreground bg-background px-2 py-0.5 rounded border border-border/60">
                      {item.proofHash}
                    </code>
                    <button
                      type="button"
                      onClick={() => handleCopyProof(item.proofHash)}
                      className="p-1 text-muted-foreground hover:text-foreground cursor-pointer focus-visible:ring-2 focus-visible:ring-primary outline-none rounded"
                      aria-label="Copy proof hash"
                    >
                      {copiedHash ? <Check className="w-3 h-3 text-primary" /> : <Copy className="w-3 h-3" />}
                    </button>
                  </div>
                  <span className="text-muted-foreground">Verified {item.verifiedAt}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* 4. NEXT ACTION BRIDGE */}
      <section
        aria-labelledby="next-bridge-heading"
        className="p-6 rounded-2xl border border-border/80 bg-card flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-2xs"
      >
        <div className="space-y-1">
          <span className="text-[10px] font-mono uppercase tracking-widest text-primary font-semibold">
            Next Action to Strengthen Evidence
          </span>
          <h3 id="next-bridge-heading" className="text-base font-sans font-medium text-foreground">
            {report.nextRecommendedStep.title}
          </h3>
          <p className="text-xs text-muted-foreground font-mono">
            {report.nextRecommendedStep.reason}
          </p>
        </div>
        <Link
          href={report.nextRecommendedStep.actionHref}
          className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-primary text-primary-foreground hover:bg-primary-hover text-xs font-semibold shadow-xs shrink-0 cursor-pointer focus-visible:ring-2 focus-visible:ring-primary outline-none"
        >
          <span>Continue Progression</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </section>
    </div>
  )
}
