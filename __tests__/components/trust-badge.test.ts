import { describe, it, expect } from "vitest"
import { OpportunityTrustBadge } from "@/components/opportunities/trust-badge"
import React from "react"

describe("OpportunityTrustBadge Component - Trust & Verification UI", () => {
  it("exports OpportunityTrustBadge as a valid React component function", () => {
    expect(typeof OpportunityTrustBadge).toBe("function")
  })

  it("visibly displays 'Verified by ASCI', source, and last verified date for verified opportunities", () => {
    // 1. Badge variant
    const badgeEl = OpportunityTrustBadge({
      verificationStatus: "verified",
      sourceName: "Devpost",
      lastVerifiedAt: "2026-09-25T12:00:00.000Z",
      variant: "badge",
    })

    expect(badgeEl.props["data-testid"]).toBe("asci-verified-badge")
    const badgeChildren = JSON.stringify(badgeEl)
    expect(badgeChildren).toContain("Verified by ASCI")

    // 2. Compact variant (displays Verified by ASCI, Source, Last verified)
    const compactEl = OpportunityTrustBadge({
      verificationStatus: "verified",
      sourceName: "Devpost",
      lastVerifiedAt: "2026-09-25T12:00:00.000Z",
      variant: "compact",
    })

    expect(compactEl.props["data-testid"]).toBe("asci-trust-compact-verified")
    const compactJson = JSON.stringify(compactEl)
    expect(compactJson).toContain("Verified by ASCI")
    expect(compactJson).toContain("Devpost")
    expect(compactJson).toContain("Last verified")

    // 3. Card/Banner variant
    const bannerEl = OpportunityTrustBadge({
      verificationStatus: "verified",
      sourceName: "Unstop",
      sourceUrl: "https://unstop.com/hackathons/test",
      lastVerifiedAt: "2026-09-25T12:00:00.000Z",
      confidenceScore: 0.94,
      variant: "banner",
    })

    expect(bannerEl.props["data-testid"]).toBe("asci-trust-banner")
    const bannerJson = JSON.stringify(bannerEl)
    expect(bannerJson).toContain("Verified by ASCI")
    expect(bannerJson).toContain("Unstop")
    expect(bannerJson).toContain("94% Confidence")
  })

  it("CRITICAL RULE: NEVER displays 'Verified by ASCI' when opportunity is unverified or pending", () => {
    // Test Unverified
    const unverifiedBadge = OpportunityTrustBadge({
      verificationStatus: "unverified",
      sourceName: "Scraped Blog",
      variant: "badge",
    })
    const unverifiedJson = JSON.stringify(unverifiedBadge)
    expect(unverifiedJson).not.toContain("Verified by ASCI")
    expect(unverifiedJson).toContain("Unverified Source")

    // Test Pending Review
    const pendingCompact = OpportunityTrustBadge({
      verificationStatus: "pending_review",
      sourceName: "Community Submission",
      variant: "compact",
    })
    const pendingJson = JSON.stringify(pendingCompact)
    expect(pendingJson).not.toContain("Verified by ASCI")
    expect(pendingJson).toContain("Pending ASCI Verification")

    // Test Rejected
    const rejectedBadge = OpportunityTrustBadge({
      verificationStatus: "rejected",
      sourceName: "Flagged Host",
      variant: "badge",
    })
    const rejectedJson = JSON.stringify(rejectedBadge)
    expect(rejectedJson).not.toContain("Verified by ASCI")
    expect(rejectedJson).toContain("Verification Flagged")
  })
})
