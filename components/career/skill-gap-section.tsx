"use client"

import React, { useState } from "react"
import Link from "next/link"
import {
  Zap,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  TrendingUp,
  Target,
  Sparkles,
  BookOpen,
  FolderGit2,
  ExternalLink,
} from "lucide-react"

export interface SkillGapItem {
  id: string
  name: string
  currentLevel: number // 0 - 100
  targetLevel: number // 0 - 100
  isMastered?: boolean
  recommendedAction: string
  actionType: "learn" | "project" | "assessment"
  actionUrl: string
  category: string
}

const AI_ENGINEER_SKILLS: SkillGapItem[] = [
  {
    id: "skill-python",
    name: "Python",
    currentLevel: 100,
    targetLevel: 100,
    isMastered: true,
    recommendedAction: "Mastered in Systems & Concurrency Track",
    actionType: "learn",
    actionUrl: "/courses/python",
    category: "Programming",
  },
  {
    id: "skill-sql",
    name: "SQL",
    currentLevel: 100,
    targetLevel: 100,
    isMastered: true,
    recommendedAction: "Mastered in Database Systems & Query Optimization",
    actionType: "learn",
    actionUrl: "/courses/dsa",
    category: "Data",
  },
  {
    id: "skill-ml",
    name: "ML",
    currentLevel: 58,
    targetLevel: 85,
    recommendedAction: "Complete Scikit-Learn Feature Engineering & Model Evaluation module",
    actionType: "learn",
    actionUrl: "/courses/machine-learning",
    category: "Machine Learning",
  },
  {
    id: "skill-dl",
    name: "Deep Learning",
    currentLevel: 32,
    targetLevel: 90,
    recommendedAction: "Enroll in PyTorch & Tensor Architectures Track",
    actionType: "learn",
    actionUrl: "/courses/deep-learning",
    category: "Deep Learning",
  },
  {
    id: "skill-llms",
    name: "LLMs",
    currentLevel: 20,
    targetLevel: 85,
    recommendedAction: "Build RAG Vector Pipeline with Hybrid Search Sandbox",
    actionType: "project",
    actionUrl: "/programs/guided-projects/proj-rag-agent-01",
    category: "Generative AI",
  },
  {
    id: "skill-ai-agents",
    name: "AI Agents",
    currentLevel: 5,
    targetLevel: 80,
    recommendedAction: "Build Autonomous ReAct Agent Loop Capstone Project",
    actionType: "project",
    actionUrl: "/programs/guided-projects/proj-agent-orchestrator",
    category: "Autonomous Systems",
  },
]

export interface SkillGapSectionProps {
  className?: string
  targetRoleName?: string
}

export function SkillGapSection({
  className = "",
  targetRoleName = "AI Engineer",
}: SkillGapSectionProps) {
  const [filter, setFilter] = useState<"all" | "gaps" | "mastered">("all")

  const skills = AI_ENGINEER_SKILLS

  const filteredSkills = skills.filter((s) => {
    if (filter === "gaps") return !s.isMastered
    if (filter === "mastered") return Boolean(s.isMastered)
    return true
  })

  // Summary counts
  const masteredCount = skills.filter((s) => s.isMastered).length
  const gapCount = skills.filter((s) => !s.isMastered).length

  return (
    <div
      data-testid="skill-gap-section"
      className={`rounded-3xl border border-border/80 bg-card p-6 sm:p-8 lg:p-10 space-y-8 shadow-xs ${className}`}
    >
      {/* ── HEADER & TARGET ROLE TITLE ── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-border/60">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-amber-500" />
            <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground font-bold">
              Target Role Skill Gap Breakdown
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-sans font-bold font-normal text-foreground">
            {targetRoleName} Competency Gap
          </h2>
          <p className="text-xs text-muted-foreground">
            Track current capability vs. hiring criteria for verified industry positions.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-secondary/80 border border-border shrink-0">
          <button
            type="button"
            onClick={() => setFilter("all")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              filter === "all"
                ? "bg-card text-foreground shadow-2xs"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            All ({skills.length})
          </button>
          <button
            type="button"
            onClick={() => setFilter("gaps")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              filter === "gaps"
                ? "bg-card text-rose-500 shadow-2xs"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Skill Gaps ({gapCount})
          </button>
          <button
            type="button"
            onClick={() => setFilter("mastered")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              filter === "mastered"
                ? "bg-card text-primary shadow-2xs"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Mastered ({masteredCount})
          </button>
        </div>
      </div>

      {/* ── SKILL GAP LIST / TABLE ── */}
      <div className="space-y-4">
        {filteredSkills.map((skill) => {
          const isMastered = Boolean(skill.isMastered || skill.currentLevel >= 100)
          const gapSize = Math.max(0, skill.targetLevel - skill.currentLevel)

          return (
            <div
              key={skill.id}
              data-testid={`skill-gap-item-${skill.id}`}
              className={`p-5 rounded-2xl border transition-all duration-200 ${
                isMastered
                  ? "border-border/70 bg-secondary/10 hover:border-primary/40"
                  : "border-border/80 bg-card hover:border-primary/40 shadow-2xs"
              }`}
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                {/* Left: Skill Name + Level indicators */}
                <div className="space-y-2 min-w-0 lg:w-1/3">
                  <div className="flex items-center gap-2.5">
                    {isMastered ? (
                      <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                    ) : (
                      <AlertCircle className="w-5 h-5 text-amber-500 shrink-0" />
                    )}
                    <h3 className="text-base font-bold text-foreground truncate">
                      {skill.name} {isMastered ? "✓" : `${skill.currentLevel}%`}
                    </h3>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-secondary text-muted-foreground">
                      {skill.category}
                    </span>
                  </div>

                  {/* Level bar: Current level vs Target level */}
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-muted-foreground">
                        Current: <strong>{skill.currentLevel}%</strong>
                      </span>
                      <span className="text-foreground">
                        Target: <strong>{skill.targetLevel}%</strong>
                      </span>
                    </div>

                    <div className="h-2 w-full rounded-full bg-secondary overflow-hidden relative border border-border/40">
                      {/* Target marker line */}
                      <div
                        className="absolute top-0 bottom-0 w-0.5 bg-foreground/60 z-10"
                        style={{ left: `${skill.targetLevel}%` }}
                        title={`Target: ${skill.targetLevel}%`}
                      />

                      {/* Current progress fill */}
                      <div
                        className={`h-full transition-all duration-500 rounded-full ${
                          isMastered ? "bg-primary" : "bg-primary"
                        }`}
                        style={{ width: `${skill.currentLevel}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Center: Recommended Action */}
                <div className="space-y-1 lg:flex-1 lg:px-4">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
                    Recommended Action
                  </div>
                  <p className="text-xs text-foreground font-medium leading-relaxed">
                    {skill.recommendedAction}
                  </p>
                </div>

                {/* Right: Action CTA */}
                <div className="shrink-0 flex items-center justify-end">
                  <Link
                    href={skill.actionUrl}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-2xs cursor-pointer ${
                      isMastered
                        ? "bg-secondary hover:bg-secondary/80 text-foreground border border-border"
                        : "bg-primary hover:bg-primary/90 text-primary-foreground"
                    }`}
                  >
                    <span>{isMastered ? "Review Track" : "Take Action"}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
