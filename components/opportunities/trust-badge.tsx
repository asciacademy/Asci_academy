"use client"

import React from "react"
import { ShieldCheck, ShieldAlert, Clock, AlertTriangle, ExternalLink } from "lucide-react"
import type { VerificationStatus } from "@/types/opportunities"

export interface OpportunityTrustBadgeProps {
  verificationStatus?: VerificationStatus | string | null
  sourceName?: string | null
  sourceUrl?: string | null
  lastVerifiedAt?: string | Date | null
  confidenceScore?: number | null
  className?: string
  variant?: "badge" | "compact" | "card" | "banner"
}

/**
 * Format timestamp into human-readable date.
 */
function formatVerifiedDate(dateInput?: string | Date | null): string {
  if (!dateInput) return "Recently"
  try {
    const d = new Date(dateInput)
    if (isNaN(d.getTime())) return "Recently"
    return d.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
  } catch {
    return "Recently"
  }
}

/**
 * Trust UI Component for ASCI Opportunities.
 * STRICT ENFORCEMENT: Never claims ASCI verified something when verification_status !== 'verified'.
 */
export function OpportunityTrustBadge({
  verificationStatus = "unverified",
  sourceName = "Direct Source",
  sourceUrl,
  lastVerifiedAt,
  confidenceScore,
  className = "",
  variant = "badge",
}: OpportunityTrustBadgeProps) {
  const isVerified = verificationStatus === "verified"
  const isPending = verificationStatus === "pending_review"
  const isRejected = verificationStatus === "rejected"
  const formattedDate = formatVerifiedDate(lastVerifiedAt)

  // 1. Minimal inline pill badge
  if (variant === "badge") {
    if (isVerified) {
      return (
        <span
          data-testid="asci-verified-badge"
          className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20 backdrop-blur-md shadow-xs ${className}`}
        >
          <ShieldCheck className="w-3.5 h-3.5 text-primary" />
          <span>Verified by ASCI</span>
        </span>
      )
    }

    if (isPending) {
      return (
        <span
          data-testid="asci-pending-badge"
          className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-500/10 text-amber-300 border border-amber-500/20 backdrop-blur-md ${className}`}
        >
          <Clock className="w-3.5 h-3.5 text-amber-400" />
          <span>Pending ASCI Review</span>
        </span>
      )
    }

    if (isRejected) {
      return (
        <span
          data-testid="asci-rejected-badge"
          className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-rose-500/10 text-rose-400 border border-rose-500/20 backdrop-blur-md ${className}`}
        >
          <ShieldAlert className="w-3.5 h-3.5 text-rose-400" />
          <span>Verification Flagged</span>
        </span>
      )
    }

    // Default: Unverified
    return (
      <span
        data-testid="asci-unverified-badge"
        className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-white/5 text-white/50 border border-white/10 backdrop-blur-md ${className}`}
      >
        <AlertTriangle className="w-3.5 h-3.5 text-white/40" />
        <span>Unverified Source</span>
      </span>
    )
  }

  // 2. Compact single-line strip
  if (variant === "compact") {
    if (isVerified) {
      return (
        <div
          data-testid="asci-trust-compact-verified"
          className={`flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-white/70 ${className}`}
        >
          <span className="inline-flex items-center gap-1 text-primary font-medium">
            <ShieldCheck className="w-3.5 h-3.5 text-primary" />
            Verified by ASCI
          </span>
          <span className="text-white/30">•</span>
          <span>Source: <strong className="text-white/90 font-medium">{sourceName}</strong></span>
          <span className="text-white/30">•</span>
          <span>Last verified {formattedDate}</span>
        </div>
      )
    }

    return (
      <div
        data-testid="asci-trust-compact-unverified"
        className={`flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-white/50 ${className}`}
      >
        <span className="inline-flex items-center gap-1 text-amber-400 font-medium">
          <Clock className="w-3.5 h-3.5 text-amber-400" />
          {isPending ? "Pending ASCI Verification" : "Community Listing"}
        </span>
        <span className="text-white/30">•</span>
        <span>Source: {sourceName}</span>
      </div>
    )
  }

  // 3. Card/Banner full trust container (for Opportunity Details page)
  return (
    <div
      data-testid="asci-trust-banner"
      className={`rounded-xl border p-4 backdrop-blur-xl transition-all ${
        isVerified
          ? "bg-secondary/60 border-border text-foreground"
          : isPending
          ? "bg-amber-950/20 border-amber-500/30 text-amber-100"
          : "bg-white/[0.03] border-white/10 text-white/70"
      } ${className}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <div
            className={`p-2 rounded-lg ${
              isVerified
                ? "bg-primary/10 text-primary"
                : isPending
                ? "bg-amber-500/20 text-amber-400"
                : "bg-white/10 text-white/40"
            }`}
          >
            {isVerified ? (
              <ShieldCheck className="w-5 h-5" />
            ) : isPending ? (
              <Clock className="w-5 h-5" />
            ) : (
              <AlertTriangle className="w-5 h-5" />
            )}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h4 className="text-sm font-semibold text-white">
                {isVerified
                  ? "Verified by ASCI"
                  : isPending
                  ? "Pending ASCI Verification"
                  : "Community Aggregated Opportunity"}
              </h4>
              {confidenceScore != null && (
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-white/10 text-white/60 font-mono">
                  {`${Math.round(confidenceScore * 100)}% Confidence`}
                </span>
              )}
            </div>
            <p className="text-xs text-white/60 mt-1 leading-relaxed">
              {isVerified
                ? "This opportunity was verified for active registration, URL authenticity, deadline validity, and official organizer legitimacy."
                : isPending
                ? "Discovered by ASCI automated crawler. Editorial staff verification is currently in progress."
                : "This opportunity was sourced from public feeds and has not yet completed full ASCI authenticity verification."}
            </p>
          </div>
        </div>

        {sourceUrl && (
          <a
            href={sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs text-white/60 hover:text-white transition-colors shrink-0"
          >
            <span>Visit Source</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        )}
      </div>

      <div className="mt-3 pt-3 border-t border-white/10 flex flex-wrap items-center justify-between text-xs text-white/50">
        <div>
          <span>Source: </span>
          <span className="text-white/80 font-medium">{sourceName}</span>
        </div>
        <div>
          <span>Last verified: </span>
          <span className="text-white/80 font-medium">{formattedDate}</span>
        </div>
      </div>
    </div>
  )
}
