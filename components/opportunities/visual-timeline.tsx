"use client"

import React from "react"
import { CheckCircle2, Clock, Calendar, Sparkles, Award } from "lucide-react"
import type { Opportunity } from "@/types/opportunities"

export interface VisualTimelineProps {
  opportunity: Opportunity
  className?: string
}

export interface TimelineStage {
  step: number
  title: string
  subtitle?: string
  dateLabel: string
  description?: string
  status: "completed" | "active" | "upcoming"
}

export function VisualTimeline({ opportunity, className = "" }: VisualTimelineProps) {
  const {
    type,
    start_date,
    end_date,
    registration_deadline,
    application_process = [],
    timeline = [],
  } = opportunity

  const isCompetitionOrHackathon = type === "hackathon" || type === "competition"

  // Derive stages from provided timeline or build canonical stages
  let stages: TimelineStage[] = []

  if (timeline && timeline.length > 0) {
    stages = timeline.map((item, idx) => ({
      step: idx + 1,
      title: item.label,
      dateLabel: item.date,
      status: idx === 0 ? "active" : "upcoming",
    }))
  } else if (application_process && application_process.length > 0) {
    stages = application_process.map((stage, idx) => ({
      step: stage.step || idx + 1,
      title: stage.title,
      subtitle: stage.duration ? `Duration: ${stage.duration}` : undefined,
      dateLabel: idx === 0 && start_date ? new Date(start_date).toLocaleDateString("en-IN", { month: "short", day: "numeric" }) : `Stage 0${idx + 1}`,
      description: stage.description,
      status: idx === 0 ? "active" : "upcoming",
    }))
  } else if (isCompetitionOrHackathon) {
    // Canonical 5-stage competition / hackathon visual pipeline
    stages = [
      {
        step: 1,
        title: "Registration",
        subtitle: "Profile & Team verification",
        dateLabel: registration_deadline
          ? `Until ${new Date(registration_deadline).toLocaleDateString("en-IN", { month: "short", day: "numeric" })}`
          : "Active Now",
        description: "Register individually or assemble a squad. Complete verification and role interest.",
        status: "active",
      },
      {
        step: 2,
        title: "Round 1: Screening",
        subtitle: "Online Quiz / Idea Submission",
        dateLabel: "Post-Registration",
        description: "Submit conceptual architecture, problem brief, or solve foundational algorithmic challenges.",
        status: "upcoming",
      },
      {
        step: 3,
        title: "Round 2: Prototype",
        subtitle: "48h Hack & Implementation",
        dateLabel: "Cohort Weekend",
        description: "Build working software with mentor office hours, live commits, and sprint checkpoints.",
        status: "upcoming",
      },
      {
        step: 4,
        title: "Final Jury",
        subtitle: "Live Demo & Architecture Pitch",
        dateLabel: "Grand Finale",
        description: "Top finalist teams present to industry leaders, founders, and expert judges.",
        status: "upcoming",
      },
      {
        step: 5,
        title: "Results & Awards",
        subtitle: "Winners & PPI Opportunities",
        dateLabel: "Closing Ceremony",
        description: "Prize distribution, partner interviews, and fast-track interview grants.",
        status: "upcoming",
      },
    ]
  } else {
    // Canonical recruitment pipeline (Jobs & Internships)
    stages = [
      {
        step: 1,
        title: "Application Open",
        subtitle: "Resume & Skill Match",
        dateLabel: registration_deadline
          ? `Closes ${new Date(registration_deadline).toLocaleDateString("en-IN", { month: "short", day: "numeric" })}`
          : "Rolling",
        description: "Direct application via ASCI verified connector with ATS-optimized resume.",
        status: "active",
      },
      {
        step: 2,
        title: "Technical Assessment",
        subtitle: "DSA / Take-Home Project",
        dateLabel: "1-2 Weeks Post-Apply",
        description: "Online coding challenge or practical architecture assignment evaluated for code quality.",
        status: "upcoming",
      },
      {
        step: 3,
        title: "Technical Rounds",
        subtitle: "System Design & Deep-Dive",
        dateLabel: "Within 14 Days",
        description: "Live pair-programming and system discussion with senior engineers.",
        status: "upcoming",
      },
      {
        step: 4,
        title: "Offer & Onboarding",
        subtitle: "Compensation & Start Date",
        dateLabel: "Final Stage",
        description: "Formal offer rollout, team matching, and onboarding package.",
        status: "upcoming",
      },
    ]
  }

  return (
    <div
      data-testid="visual-timeline"
      className={`rounded-2xl border border-border/80 bg-card p-6 sm:p-8 shadow-xs ${className}`}
    >
      <div className="flex items-center justify-between flex-wrap gap-3 mb-6 pb-4 border-b border-border/60">
        <div className="flex items-center gap-2">
          <Calendar className="w-5 h-5 text-primary" />
          <h2 className="text-base sm:text-lg font-bold text-foreground">
            {isCompetitionOrHackathon ? "Timeline" : "Hiring Stages & Timeline"}
          </h2>
        </div>
        <span className="text-xs font-mono font-medium px-2.5 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">
          {stages.length} Connected Stages
        </span>
      </div>

      {/* Desktop Connected Stepper */}
      <div className="hidden md:block">
        <div className="grid grid-cols-5 gap-3 relative">
          {stages.map((stage, idx) => {
            const isFirst = idx === 0
            const isLast = idx === stages.length - 1
            const isCurrent = stage.status === "active"

            return (
              <div key={idx} className="relative flex flex-col items-center text-center group">
                {/* Horizontal Connecting Line */}
                {!isLast && (
                  <div
                    className={`absolute top-5 left-1/2 w-full h-0.5 z-0 ${
                      stage.status === "completed"
                        ? "bg-primary"
                        : "bg-border/80"
                    }`}
                  />
                )}

                {/* Node Beacon */}
                <div
                  className={`relative z-10 flex h-10 w-10 items-center justify-center rounded-full border-2 transition-all ${
                    stage.status === "completed"
                      ? "bg-primary border-primary text-white"
                      : isCurrent
                      ? "bg-primary border-primary text-primary-foreground shadow-md ring-4 ring-primary/20 animate-pulse"
                      : "bg-secondary border-border text-muted-foreground"
                  }`}
                >
                  {stage.status === "completed" ? (
                    <CheckCircle2 className="w-5 h-5" />
                  ) : isCurrent ? (
                    <Sparkles className="w-4 h-4" />
                  ) : (
                    <span className="text-xs font-mono font-bold">{stage.step}</span>
                  )}
                </div>

                {/* Step Metadata */}
                <div className="mt-3.5 space-y-1 w-full px-1">
                  <div className="text-[11px] font-mono font-semibold uppercase tracking-wider text-primary">
                    {stage.dateLabel}
                  </div>
                  <h3 className="text-xs font-bold text-foreground leading-tight">
                    {stage.title}
                  </h3>
                  {stage.subtitle && (
                    <p className="text-[11px] text-muted-foreground line-clamp-1">
                      {stage.subtitle}
                    </p>
                  )}
                  {stage.description && (
                    <p className="text-[11px] text-muted-foreground/80 leading-relaxed mt-1 line-clamp-2">
                      {stage.description}
                    </p>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Mobile Vertical Stepper */}
      <div className="md:hidden relative pl-6 border-l-2 border-primary/30 space-y-6">
        {stages.map((stage, idx) => {
          const isCurrent = stage.status === "active"

          return (
            <div key={idx} className="relative">
              {/* Vertical Stepper Node */}
              <div
                className={`absolute -left-[31px] top-0 flex h-6 w-6 items-center justify-center rounded-full border text-xs font-mono font-bold ${
                  stage.status === "completed"
                    ? "bg-primary border-primary text-white"
                    : isCurrent
                    ? "bg-primary border-primary text-primary-foreground shadow-sm ring-2 ring-primary/20"
                    : "bg-secondary border-border text-muted-foreground"
                }`}
              >
                {stage.step}
              </div>

              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-semibold uppercase text-primary">
                    {stage.dateLabel}
                  </span>
                  {isCurrent && (
                    <span className="text-[9px] font-mono uppercase bg-primary/10 text-primary px-2 py-0.5 rounded-full font-bold">
                      Current
                    </span>
                  )}
                </div>
                <h3 className="text-xs sm:text-sm font-bold text-foreground">{stage.title}</h3>
                {stage.subtitle && (
                  <p className="text-xs text-muted-foreground font-medium">{stage.subtitle}</p>
                )}
                {stage.description && (
                  <p className="text-xs text-muted-foreground/80 leading-relaxed mt-0.5">
                    {stage.description}
                  </p>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
