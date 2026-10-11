"use client"

import React, { useState } from "react"
import Link from "next/link"
import {
  CheckCircle2,
  ArrowRight,
  Code2,
  Terminal,
  Cpu,
  Layers,
  Sparkles,
  Users,
  Award,
  ChevronRight,
} from "lucide-react"

const STEPS = [
  {
    stepNumber: "01",
    phase: "Weeks 1–3",
    title: "Modern Foundations & AI Pair Programming",
    tagline: "Learn the core languages & 10x your dev velocity",
    description:
      "Master modern Python 3.12 and TypeScript. Learn the Linux terminal, Git workflows, and configure modern AI-native tools (Cursor, Claude Code, GitHub Copilot) to write idiomatic code without getting stuck on boilerplate.",
    milestones: [
      "Python 3.12 data structures & asynchronous programming",
      "TypeScript interfaces, generics & type-safe API contracts",
      "Git branches, pull requests & CI/CD deployment pipelines",
      "Mastering Cursor & Claude Code for test-driven development",
    ],
    outcomeBadge: "Junior Builder Ready",
    deliverable: "Terminal CLI Tool + Portfolio Website",
  },
  {
    stepNumber: "02",
    phase: "Weeks 4–7",
    title: "AI-Powered Full-Stack Web & Mobile Apps",
    tagline: "Ship complete production SaaS products",
    description:
      "Build dynamic full-stack web applications using Next.js 15 App Router, React 19 Server Components, Supabase PostgreSQL, and Tailwind CSS. Integrate Stripe payments, authentication, and vector databases.",
    milestones: [
      "Next.js 15 Server Components, Server Actions & Streaming",
      "Supabase database design, Row Level Security (RLS) & Auth",
      "Real-time event subscriptions & responsive mobile-first UI",
      "Integrating OpenAI / Anthropic SDKs with streaming UI responses",
    ],
    outcomeBadge: "Full-Stack Builder",
    deliverable: "Live Production AI SaaS Web Application",
  },
  {
    stepNumber: "03",
    phase: "Weeks 8–11",
    title: "Autonomous Agents & Workflow Automations",
    tagline: "Build self-directed AI systems & enterprise workflows",
    description:
      "Move beyond simple prompt wrappers. Architect stateful multi-agent workflows with LangGraph and CrewAI. Build self-healing code loops, dynamic tool calling via Model Context Protocol (MCP), and enterprise automations using n8n and webhooks.",
    milestones: [
      "LangGraph state machine graphs with checkpoint persistence",
      "Model Context Protocol (MCP) server development & client wiring",
      "Building multi-agent research and code verification teams",
      "n8n webhook automations for lead ops, CRM & notifications",
    ],
    outcomeBadge: "AI Agent Specialist",
    deliverable: "Autonomous Multi-Agent Enterprise Workflow",
  },
  {
    stepNumber: "04",
    phase: "Weeks 12–14",
    title: "1-on-1 Mentorship, Capstone & Career Placement",
    tagline: "Personal developer guidance, portfolio audits & interviews",
    description:
      "Pair 1-on-1 with senior engineers from top tech companies. Refactor your capstone projects with enterprise code standards, polish your GitHub and LinkedIn, practice live mock interviews, and access our hiring referral network.",
    milestones: [
      "1-on-1 code reviews with staff engineering mentors",
      "System design & live algorithmic interview simulations",
      "ATS-optimized resume & LinkedIn portfolio overhaul",
      "Direct introductions to partner startups & tech companies",
    ],
    outcomeBadge: "Placement & Job Ready",
    deliverable: "Verified Engineering Credential + Portfolio Proof",
  },
]

export function StudentLearningPath() {
  const [activeStepIdx, setActiveStepIdx] = useState(0)
  const currentStep = STEPS[activeStepIdx]

  return (
    <section className="py-12 sm:py-16">
      <div className="space-y-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border dark:border-white/10 bg-secondary dark:bg-[#161D2B] text-xs font-mono font-semibold text-muted-foreground uppercase tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0073E6]" />
            <span>Zero-to-Hired Curriculum</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-extrabold text-foreground tracking-tight">
            The Clear 4-Step Path from Beginner to AI Engineer
          </h2>

          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            No guessing what tutorial to watch next. Follow a battle-tested, step-by-step roadmap with live mentor checkpoints at every milestone.
          </p>
        </div>

        {/* 4-Step Interactive Timeline Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Step Selector Rail (4 Columns on Desktop) */}
          <div className="lg:col-span-5 space-y-2.5">
            {STEPS.map((step, idx) => {
              const isSelected = activeStepIdx === idx
              return (
                <button
                  key={step.stepNumber}
                  onClick={() => setActiveStepIdx(idx)}
                  className={`w-full text-left p-4 rounded-[12px] border transition-all duration-200 cursor-pointer flex items-start gap-3.5 ${
                    isSelected
                      ? "bg-card dark:bg-[#141A26] border-[#0073E6] shadow-sm ring-1 ring-[#0073E6]/30"
                      : "bg-secondary/40 dark:bg-[#101520]/70 border-border/80 dark:border-white/5 hover:border-border hover:bg-secondary/70"
                  }`}
                >
                  <div
                    className={`w-8 h-8 rounded-[8px] flex items-center justify-center font-mono font-bold text-xs shrink-0 ${
                      isSelected
                        ? "bg-[#0073E6] text-white"
                        : "bg-secondary dark:bg-[#161D2B] text-muted-foreground"
                    }`}
                  >
                    {step.stepNumber}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-1 mb-0.5">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-[#0073E6] font-semibold">
                        {step.phase}
                      </span>
                      {isSelected && (
                        <span className="w-2 h-2 rounded-full bg-[#0073E6] animate-pulse shrink-0" />
                      )}
                    </div>

                    <h3 className="text-xs sm:text-sm font-bold text-foreground truncate">
                      {step.title}
                    </h3>

                    <p className="text-[11px] text-muted-foreground truncate mt-0.5">
                      {step.tagline}
                    </p>
                  </div>
                </button>
              )
            })}
          </div>

          {/* Right: Active Step Detailed View (7 Columns on Desktop) */}
          <div className="lg:col-span-7 rounded-[14px] border border-border/80 dark:border-white/10 bg-card dark:bg-[#101520] p-6 sm:p-8 shadow-md space-y-6">
            {/* Step Header */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-border/60 dark:border-white/10">
              <div className="space-y-0.5">
                <span className="text-xs font-mono uppercase tracking-wider text-[#0073E6] font-bold">
                  Step {currentStep.stepNumber} • {currentStep.phase}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight">
                  {currentStep.title}
                </h3>
              </div>

              <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                {currentStep.outcomeBadge}
              </span>
            </div>

            {/* Description */}
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              {currentStep.description}
            </p>

            {/* Key Milestones List */}
            <div className="space-y-2.5">
              <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground font-semibold block">
                What You Will Build &amp; Master:
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {currentStep.milestones.map((milestone) => (
                  <div
                    key={milestone}
                    className="p-3 rounded-[10px] bg-secondary/50 dark:bg-[#161D2B]/80 border border-border/60 dark:border-white/5 flex items-start gap-2"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span className="text-xs text-foreground font-medium leading-snug">
                      {milestone}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Deliverable & Action Bar */}
            <div className="pt-4 border-t border-border/60 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-0.5">
                <span className="text-[10px] font-mono uppercase text-muted-foreground">
                  Verified Portfolio Deliverable:
                </span>
                <div className="text-xs font-bold text-foreground flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-amber-500" />
                  <span>{currentStep.deliverable}</span>
                </div>
              </div>

              <Link
                href="/courses"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-[9px] bg-[#0073E6] hover:bg-[#005CB8] text-white text-xs font-semibold shadow-xs transition-all active:scale-[0.98]"
              >
                <span>Enroll in this Phase</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
