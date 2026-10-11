"use client"

import React, { useEffect } from "react"
import Link from "next/link"
import {
  X,
  Building,
  MapPin,
  Clock,
  Coins,
  ShieldCheck,
  Bookmark,
  ExternalLink,
  ArrowRight,
  CheckCircle2,
  Calendar,
  Users,
  GraduationCap,
  Sparkles,
} from "lucide-react"
import type { Opportunity } from "@/types/opportunities"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export interface OpportunityPreviewDrawerProps {
  opportunity: Opportunity | null
  open: boolean
  onClose: () => void
  isSaved?: boolean
  onToggleSave?: (id: string) => void
}

export function OpportunityPreviewDrawer({
  opportunity,
  open,
  onClose,
  isSaved = false,
  onToggleSave,
}: OpportunityPreviewDrawerProps) {
  // Handle ESC key to close
  useEffect(() => {
    if (!open) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [open, onClose])

  if (!open || !opportunity) return null

  const orgName = opportunity.company?.name || opportunity.organizer?.name || "Verified Organization"
  const orgLogo = opportunity.logo_url || opportunity.company?.logo_url || opportunity.organizer?.logo_url
  const isVerified =
    opportunity.verification_status === "verified" ||
    opportunity.company?.is_verified ||
    opportunity.organizer?.is_verified ||
    (opportunity.verification_confidence && opportunity.verification_confidence >= 90)

  const detailUrl = `/opportunities/${opportunity.slug || opportunity.id}`
  const applyUrl = opportunity.registration_url || opportunity.source_url || detailUrl

  // Format compensation
  const formatCompensation = () => {
    if (opportunity.salary_min && opportunity.salary_max) {
      const minLPA = (opportunity.salary_min / 100000).toFixed(0)
      const maxLPA = (opportunity.salary_max / 100000).toFixed(0)
      return `₹${minLPA}–${maxLPA} LPA`
    }
    if (opportunity.stipend_amount) {
      return `₹${opportunity.stipend_amount.toLocaleString("en-IN")}/${opportunity.stipend_period || "month"}`
    }
    if (opportunity.prize_pool) {
      const pool = typeof opportunity.prize_pool === "number"
        ? `₹${opportunity.prize_pool.toLocaleString("en-IN")}`
        : opportunity.prize_pool
      return `${pool} Total Pool`
    }
    return "Competitive / Industry Standard"
  }

  // Format deadline
  const formatDeadline = () => {
    const raw =
      opportunity.registration_deadline ||
      opportunity.expires_at ||
      opportunity.deadlines?.registration_deadline
    if (!raw) return "Rolling Admissions"
    const date = new Date(raw)
    return date.toLocaleDateString("en-IN", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Preview of ${opportunity.title}`}
      className="fixed inset-0 z-50 overflow-hidden"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity duration-200 animate-in fade-in"
        onClick={onClose}
      />

      {/* Drawer Container (Right side slide-over) */}
      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-xl bg-card border-l border-border shadow-2xl flex flex-col justify-between animate-in slide-in-from-right duration-250">
          {/* Header */}
          <div className="p-6 border-b border-border/80 flex items-start justify-between gap-4 bg-secondary/20">
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="size-12 rounded-xl bg-secondary border border-border flex items-center justify-center shrink-0 font-bold text-sm text-foreground overflow-hidden">
                {orgLogo ? (
                  <img
                    src={orgLogo}
                    alt={`${orgName} logo`}
                    className="size-full object-contain p-2"
                    onError={(e) => {
                      e.currentTarget.style.display = "none"
                      e.currentTarget.parentElement!.innerText = orgName.slice(0, 2).toUpperCase()
                    }}
                  />
                ) : (
                  <span>{orgName.slice(0, 2).toUpperCase()}</span>
                )}
              </div>

              <div className="min-w-0 space-y-0.5">
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-semibold text-muted-foreground truncate">{orgName}</span>
                  {isVerified && (
                    <span className="inline-flex items-center gap-0.5 text-[10px] font-mono text-primary font-bold">
                      <ShieldCheck className="size-3.5 fill-primary/10" />
                      <span>Verified</span>
                    </span>
                  )}
                </div>
                <h2 className="text-lg font-bold text-foreground leading-snug line-clamp-2">
                  {opportunity.title}
                </h2>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary cursor-pointer transition-colors shrink-0"
              aria-label="Close preview"
            >
              <X className="size-5" />
            </button>
          </div>

          {/* Scrollable Content Body */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6 text-xs text-foreground">
            {/* Quick Metrics Bar */}
            <div className="grid grid-cols-2 gap-3 p-4 rounded-xl bg-secondary/40 border border-border/70">
              <div className="space-y-1">
                <span className="text-[10px] font-mono uppercase text-muted-foreground">Compensation</span>
                <p className="font-bold text-foreground flex items-center gap-1.5">
                  <Coins className="size-3.5 text-primary shrink-0" />
                  <span>{formatCompensation()}</span>
                </p>
              </div>

              <div className="space-y-1">
                <span className="text-[10px] font-mono uppercase text-muted-foreground">Deadline</span>
                <p className="font-bold text-foreground flex items-center gap-1.5">
                  <Clock className="size-3.5 text-muted-foreground shrink-0" />
                  <span>{formatDeadline()}</span>
                </p>
              </div>

              <div className="space-y-1">
                <span className="text-[10px] font-mono uppercase text-muted-foreground">Location &amp; Mode</span>
                <p className="font-bold text-foreground flex items-center gap-1.5">
                  <MapPin className="size-3.5 text-muted-foreground shrink-0" />
                  <span className="truncate">{opportunity.location || "Remote"} ({opportunity.mode || "Online"})</span>
                </p>
              </div>

              <div className="space-y-1">
                <span className="text-[10px] font-mono uppercase text-muted-foreground">Eligibility</span>
                <p className="font-bold text-foreground flex items-center gap-1.5 truncate">
                  <GraduationCap className="size-3.5 text-muted-foreground shrink-0" />
                  <span className="truncate">{opportunity.eligibility || "All Students"}</span>
                </p>
              </div>
            </div>

            {/* Overview / Problem Statement */}
            <div className="space-y-2">
              <h3 className="font-bold text-sm text-foreground flex items-center gap-1.5">
                <Sparkles className="size-3.5 text-primary" />
                <span>Opportunity Overview</span>
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {opportunity.description || opportunity.short_description}
              </p>
            </div>

            {/* Required Skills */}
            {opportunity.skills && opportunity.skills.length > 0 && (
              <div className="space-y-2">
                <h3 className="font-bold text-sm text-foreground">Required Skills &amp; Stack</h3>
                <div className="flex flex-wrap gap-1.5">
                  {opportunity.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-md bg-secondary text-foreground text-xs font-mono font-medium border border-border/70"
                    >
                      {skill}
                    </span>
                  ))}
                  {opportunity.technologies &&
                    opportunity.technologies
                      .filter((t) => !opportunity.skills?.includes(t))
                      .map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-md bg-secondary/60 text-muted-foreground text-xs font-mono border border-border/50"
                        >
                          {tech}
                        </span>
                      ))}
                </div>
              </div>
            )}

            {/* Key Responsibilities or Timeline */}
            {opportunity.responsibilities && (
              <div className="space-y-2">
                <h3 className="font-bold text-sm text-foreground">Key Responsibilities</h3>
                {Array.isArray(opportunity.responsibilities) ? (
                  <ul className="space-y-1.5 text-muted-foreground">
                    {opportunity.responsibilities.map((item: string, idx: number) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="size-3.5 text-primary shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {opportunity.responsibilities}
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Action Footer */}
          <div className="p-4 sm:p-5 border-t border-border/80 bg-secondary/30 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => onToggleSave && onToggleSave(opportunity.id)}
              className={`p-2.5 rounded-xl border flex items-center gap-1.5 text-xs font-semibold cursor-pointer transition-colors ${
                isSaved
                  ? "bg-primary/10 text-primary border-primary/30"
                  : "bg-card border-border text-muted-foreground hover:text-foreground"
              }`}
            >
              <Bookmark className={`size-4 ${isSaved ? "fill-primary" : ""}`} />
              <span>{isSaved ? "Saved" : "Save"}</span>
            </button>

            <div className="flex items-center gap-2">
              <Button size="sm" variant="outline" asChild className="cursor-pointer">
                <Link href={detailUrl}>
                  <span>Full Details</span>
                  <ExternalLink className="size-3.5 ml-1" />
                </Link>
              </Button>

              <Button size="sm" variant="primary" asChild className="cursor-pointer">
                <Link
                  href={applyUrl}
                  target={applyUrl.startsWith("http") ? "_blank" : undefined}
                  rel={applyUrl.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="flex items-center gap-1"
                >
                  <span>Apply Now</span>
                  <ArrowRight className="size-3.5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
