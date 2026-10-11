"use client"

import React, { useState } from "react"
import Link from "next/link"
import {
  Send,
  Building,
  Clock,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  ExternalLink,
  Calendar,
  Sparkles,
  Filter,
} from "lucide-react"

export interface WorkspaceCareerApplication {
  id: string
  role: string
  company: string
  logo?: string
  appliedDate: string
  status: "Applied" | "Under Review" | "Interview" | "Offer" | "Rejected"
  nextStep: string
  location: string
  compensation?: string
}

const DEFAULT_APPLICATIONS: WorkspaceCareerApplication[] = [
  {
    id: "app-1",
    role: "AI Systems Engineer",
    company: "Anthropic",
    appliedDate: "September 24, 2026",
    status: "Interview",
    nextStep: "Technical System Architecture Interview with Staff Engineer on Oct 2",
    location: "Bengaluru, Hybrid",
    compensation: "₹28L - ₹42L",
  },
  {
    id: "app-2",
    role: "Machine Learning Platform Engineer",
    company: "Razorpay",
    appliedDate: "September 20, 2026",
    status: "Under Review",
    nextStep: "Hiring Manager reviewing coding sandbox submissions",
    location: "Bengaluru, Onsite",
    compensation: "₹24L - ₹36L",
  },
  {
    id: "app-3",
    role: "Autonomous Agent Research Intern",
    company: "ASCI Frontier Labs",
    appliedDate: "September 15, 2026",
    status: "Offer",
    nextStep: "Offer letter issued. Decision required by October 5",
    location: "Remote, India",
    compensation: "₹65,000 / mo",
  },
  {
    id: "app-4",
    role: "Full Stack Infrastructure Engineer",
    company: "Swiggy",
    appliedDate: "September 12, 2026",
    status: "Applied",
    nextStep: "Application screening in progress",
    location: "Bengaluru, Hybrid",
    compensation: "₹22L - ₹32L",
  },
]

export interface ApplicationsSectionProps {
  className?: string
}

export function ApplicationsSection({ className = "" }: ApplicationsSectionProps) {
  const [filter, setFilter] = useState<string>("All")
  const applications = DEFAULT_APPLICATIONS

  const filtered = applications.filter((app) => {
    if (filter === "All") return true
    return app.status === filter
  })

  return (
    <div
      data-testid="career-applications-section"
      className={`space-y-6 ${className}`}
    >
      {/* ── HEADER & PIPELINE METRICS ── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-border/80">
        <div>
          <div className="flex items-center gap-2">
            <Send className="w-5 h-5 text-primary" />
            <h2 className="text-xl sm:text-2xl font-bold font-sans text-foreground">
              Applications Tracker
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
            Real-time pipeline tracking across your verified career submissions.
          </p>
        </div>

        <Link
          href="/applications"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary hover:bg-secondary/80 text-xs font-semibold text-primary transition-colors border border-border"
        >
          <span>View Detailed ATS Table</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Pipeline Quick Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
        <div className="p-4 rounded-2xl bg-card border border-border shadow-xs space-y-1">
          <div className="text-[11px] font-mono text-muted-foreground uppercase tracking-wider">
            Total Active
          </div>
          <div className="text-2xl font-bold font-mono text-foreground">
            {applications.length}
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-card border border-border shadow-xs space-y-1">
          <div className="text-[11px] font-mono text-muted-foreground uppercase tracking-wider">
            Under Review
          </div>
          <div className="text-2xl font-bold font-mono text-sky-500">
            {applications.filter((a) => a.status === "Under Review").length}
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-card border border-border shadow-xs space-y-1">
          <div className="text-[11px] font-mono text-muted-foreground uppercase tracking-wider">
            Interviews
          </div>
          <div className="text-2xl font-bold font-mono text-purple-500">
            {applications.filter((a) => a.status === "Interview").length}
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-card border border-border shadow-xs space-y-1">
          <div className="text-[11px] font-mono text-muted-foreground uppercase tracking-wider">
            Offers
          </div>
          <div className="text-2xl font-bold font-mono text-primary">
            {applications.filter((a) => a.status === "Offer").length}
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-1.5 p-1 rounded-full bg-card border border-border w-fit overflow-x-auto shadow-2xs">
        {["All", "Interview", "Under Review", "Offer", "Applied"].map((st) => (
          <button
            key={st}
            type="button"
            onClick={() => setFilter(st)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
              filter === st
                ? "bg-primary text-primary-foreground shadow-xs"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {st}
          </button>
        ))}
      </div>

      {/* Applications Cards */}
      <div className="space-y-4">
        {filtered.map((app) => {
          return (
            <div
              key={app.id}
              data-testid={`career-app-item-${app.id}`}
              className="p-5 sm:p-6 rounded-2xl border border-border/80 bg-card hover:border-primary/40 transition-colors shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4"
            >
              <div className="space-y-2 min-w-0">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="text-sm font-bold text-foreground font-mono">
                    {app.company}
                  </span>
                  <span className="text-muted-foreground">·</span>
                  <span className="text-xs text-muted-foreground font-mono">{app.location}</span>

                  {/* Status Pill */}
                  <span
                    className={`text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full border ${
                      app.status === "Offer"
                        ? "bg-primary/10 text-primary dark:text-sky-400 border-primary/20"
                        : app.status === "Interview"
                        ? "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20"
                        : app.status === "Under Review"
                        ? "bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-500/20"
                        : "bg-secondary text-muted-foreground border-border"
                    }`}
                  >
                    {app.status}
                  </span>
                </div>

                <h3 className="text-base sm:text-lg font-bold font-sans text-foreground">
                  {app.role}
                </h3>

                {/* Next step callout */}
                <div className="p-3 rounded-xl bg-secondary/40 border border-border/60 text-xs flex items-center gap-2">
                  <Clock className="w-4 h-4 text-primary shrink-0" />
                  <span className="text-foreground">
                    <strong>Next Action:</strong> {app.nextStep}
                  </span>
                </div>
              </div>

              {/* Right: Meta & CTA */}
              <div className="flex flex-col sm:flex-row lg:flex-col items-start lg:items-end justify-between gap-3 shrink-0 pt-2 lg:pt-0 border-t lg:border-t-0 border-border/60">
                <div className="text-right text-xs font-mono text-muted-foreground">
                  <div>Applied: {app.appliedDate}</div>
                  {app.compensation && (
                    <div className="font-bold text-foreground">{app.compensation}</div>
                  )}
                </div>

                <Link
                  href="/applications"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-secondary hover:bg-secondary/80 text-foreground text-xs font-semibold transition-colors border border-border"
                >
                  <span>View Tracking Log</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
