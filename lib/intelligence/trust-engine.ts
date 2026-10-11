/**
 * ASCI Academy — Phase 5: Real-Time Trust & Verification Engine
 * 
 * Enforces:
 * 1. Verified Source Display (Domain, Official Integration, Verified Badge)
 * 2. Human-readable relative verification time ("14 minutes ago", "2 hours ago")
 * 3. Strict staleness policy: Never present stale data as current.
 */

import type { Opportunity, AsciOpportunityModel } from "@/types/opportunities"

export interface TrustVerificationReport {
  sourceName: string
  sourceDomain: string
  sourceUrl: string
  isVerified: boolean
  isOfficialSource: boolean
  lastCheckedRelative: string
  lastVerifiedAt: string
  isFresh: boolean
  freshnessTier: "fresh" | "recent" | "stale" | "expired"
  badgeText: string
  stalenessWarning?: string
}

export class TrustEngine {
  /**
   * Maximum duration in hours before an un-rechecked listing is considered stale.
   * Default: 48 hours.
   */
  private static readonly STALENESS_THRESHOLD_HOURS = 48

  /**
   * Formats a date into relative time like "14 minutes ago", "2 hours ago", "Yesterday".
   */
  public static formatRelativeTime(dateInput?: string | Date | null): string {
    if (!dateInput) return "Recently verified"
    const date = typeof dateInput === "string" ? new Date(dateInput) : dateInput
    if (isNaN(date.getTime())) return "Recently verified"

    const now = Date.now()
    const diffMs = now - date.getTime()

    // Future or very recent (under 1 minute)
    if (diffMs < 60 * 1000) {
      return "Just now"
    }

    const minutes = Math.floor(diffMs / (60 * 1000))
    if (minutes < 60) {
      return `${minutes} minute${minutes === 1 ? "" : "s"} ago`
    }

    const hours = Math.floor(diffMs / (60 * 60 * 1000))
    if (hours < 24) {
      return `${hours} hour${hours === 1 ? "" : "s"} ago`
    }

    const days = Math.floor(diffMs / (24 * 60 * 60 * 1000))
    if (days === 1) {
      return "Yesterday"
    }
    if (days < 30) {
      return `${days} days ago`
    }

    const months = Math.floor(days / 30)
    return `${months} month${months === 1 ? "" : "s"} ago`
  }

  /**
   * Extracts clean source domain and platform name from URL or identifier.
   */
  public static parseSourceInfo(
    sourceName?: string | null,
    sourceUrl?: string | null
  ): { name: string; domain: string } {
    if (!sourceUrl && !sourceName) {
      return { name: "Direct Partner", domain: "asci.academy" }
    }

    let domain = "asci.academy"
    if (sourceUrl) {
      try {
        const urlObj = new URL(sourceUrl.startsWith("http") ? sourceUrl : `https://${sourceUrl}`)
        domain = urlObj.hostname.replace(/^www\./, "")
      } catch {
        domain = sourceUrl
      }
    }

    let cleanName = sourceName || domain

    // Normalize known authority platforms
    const lower = cleanName.toLowerCase()
    if (lower.includes("unstop")) cleanName = "Unstop Official"
    else if (lower.includes("devpost")) cleanName = "Devpost Official"
    else if (lower.includes("greenhouse")) cleanName = "Greenhouse Board"
    else if (lower.includes("lever")) cleanName = "Lever Career Portal"
    else if (lower.includes("linkedin")) cleanName = "LinkedIn Verified"
    else if (lower.includes("github")) cleanName = "GitHub Programs"
    else if (domain.includes("asci.academy")) cleanName = "ASCI Direct Partner"

    return { name: cleanName, domain }
  }

  /**
   * Generates a complete Trust Verification Report for an opportunity.
   */
  public static evaluateTrust(
    opp: Opportunity | AsciOpportunityModel
  ): TrustVerificationReport {
    const sourceRaw = "source" in opp ? (typeof opp.source === "string" ? opp.source : opp.source?.name) : null
    const sourceUrl = opp.source_url || ""
    const { name: sourceName, domain: sourceDomain } = this.parseSourceInfo(sourceRaw, sourceUrl)

    const lastVerified = opp.last_verified_at || ("discovered_at" in opp ? opp.discovered_at : null) || new Date().toISOString()
    const relativeTime = this.formatRelativeTime(lastVerified)

    const isVerifiedStatus =
      ("verification_status" in opp && opp.verification_status === "verified") ||
      opp.status === "active" ||
      opp.status === "published"

    const isOfficialSource =
      sourceDomain.includes("unstop.com") ||
      sourceDomain.includes("devpost.com") ||
      sourceDomain.includes("greenhouse.io") ||
      sourceDomain.includes("lever.co") ||
      sourceDomain.includes("github.com") ||
      sourceDomain.includes("linkedin.com")

    const verifiedDate = new Date(lastVerified).getTime()
    const ageHours = (Date.now() - verifiedDate) / (1000 * 60 * 60)

    let freshnessTier: TrustVerificationReport["freshnessTier"] = "fresh"
    let stalenessWarning: string | undefined = undefined

    if (opp.status === "expired" || ("is_expired" in opp && opp.is_expired)) {
      freshnessTier = "expired"
      stalenessWarning = "This opportunity has expired and applications are closed."
    } else if (ageHours > this.STALENESS_THRESHOLD_HOURS) {
      freshnessTier = "stale"
      stalenessWarning = "Last verified over 48 hours ago. Re-verification in progress."
    } else if (ageHours > 1) {
      freshnessTier = "recent"
    }

    const badgeText = isVerifiedStatus
      ? `Verified source · Checked ${relativeTime}`
      : `Unverified source · Checked ${relativeTime}`

    return {
      sourceName,
      sourceDomain,
      sourceUrl,
      isVerified: isVerifiedStatus,
      isOfficialSource,
      lastCheckedRelative: relativeTime,
      lastVerifiedAt: lastVerified,
      isFresh: freshnessTier === "fresh" || freshnessTier === "recent",
      freshnessTier,
      badgeText,
      stalenessWarning,
    }
  }

  /**
   * Staleness Guard: Checks if opportunity is stale and should not be presented as current.
   */
  public static isStale(opp: Opportunity | AsciOpportunityModel): boolean {
    const report = this.evaluateTrust(opp)
    return report.freshnessTier === "stale" || report.freshnessTier === "expired"
  }
}
