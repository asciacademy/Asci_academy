import { describe, it, expect, vi, beforeEach } from "vitest"
import { evaluateReferralFraud } from "@/lib/growth-crm/anti-fraud"
import {
  persistReferralAttribution,
  getActiveReferralAttribution,
  clearAttribution,
  REFERRAL_STORAGE_KEY,
} from "@/lib/growth-crm/attribution"
import { COMMISSION_TIERS } from "@/lib/growth-crm/types"

// Offline operational data must be unavailable, never replaced by fixtures.
vi.mock("@/utils/supabase/server", () => ({
  createClient: vi.fn().mockImplementation(async () => {
    throw new Error("Offline test mode")
  }),
}))

import {
  getGrowthLeads,
  getGrowthColleges,
  getGrowthAmbassadors,
  getGrowthCampaigns,
  getGrowthMasterclasses,
  getGrowthOrders,
  getGrowthRewards,
  getGrowthOverviewMetrics,
} from "@/lib/growth-crm/db-service"

describe("ASCI Growth OS - Anti-Fraud & Attribution Engines", () => {
  describe("Anti-Fraud Detection (evaluateReferralFraud)", () => {
    it("flags self-referral when lead phone matches ambassador phone", () => {
      const result = evaluateReferralFraud({
        studentPhone: "+91 98765 43210",
        studentEmail: "student@klu.edu.in",
        ambassadorPhone: "+919876543210",
        ambassadorEmail: "ambassador@klu.edu.in",
      })

      expect(result.isFlagged).toBe(true)
      expect(result.recommendation).toBe("flag_for_review")
      expect(result.reasons.some((r) => r.includes("matches ambassador phone"))).toBe(true)
    })

    it("flags self-referral when lead email matches ambassador email", () => {
      const result = evaluateReferralFraud({
        studentPhone: "+91 91111 22222",
        studentEmail: "ambassador@klu.edu.in",
        ambassadorPhone: "+91 98765 43210",
        ambassadorEmail: "ambassador@klu.edu.in",
      })

      expect(result.isFlagged).toBe(true)
      expect(result.recommendation).toBe("flag_for_review")
      expect(result.reasons.some((r) => r.includes("matches ambassador email"))).toBe(true)
    })

    it("flags duplicate orders associated with same phone number", () => {
      const result = evaluateReferralFraud({
        studentPhone: "+91 92222 33333",
        studentEmail: "student2@klu.edu.in",
        ambassadorPhone: "+91 99999 88888",
        ambassadorEmail: "amb@klu.edu.in",
        existingOrdersByPhoneCount: 3,
      })

      expect(result.isFlagged).toBe(true)
      expect(result.reasons.some((r) => r.includes("Duplicate phone pattern"))).toBe(true)
    })

    it("flags coupon exhaustion when coupon max uses reached", () => {
      const result = evaluateReferralFraud({
        studentPhone: "+91 93333 44444",
        studentEmail: "student3@klu.edu.in",
        couponUsesCount: 100,
        couponMaxUses: 100,
      })

      expect(result.isFlagged).toBe(true)
      expect(result.reasons.some((r) => r.includes("Coupon exhaustion"))).toBe(true)
    })

    it("passes clean, legitimate referrals without flagging", () => {
      const result = evaluateReferralFraud({
        studentPhone: "+91 94444 55555",
        studentEmail: "genuine_student@klu.edu.in",
        ambassadorPhone: "+91 98765 43210",
        ambassadorEmail: "rahul@klu.edu.in",
      })

      expect(result.isFlagged).toBe(false)
      expect(result.reasons).toHaveLength(0)
      expect(result.recommendation).toBe("approve")
    })
  })

  describe("Attribution Tracking System (persistReferralAttribution)", () => {
    let mockStorage: Record<string, string> = {}

    beforeEach(() => {
      mockStorage = {}
      vi.stubGlobal("window", {})
      vi.stubGlobal("localStorage", {
        getItem: (key: string) => mockStorage[key] || null,
        setItem: (key: string, val: string) => {
          mockStorage[key] = val
        },
        removeItem: (key: string) => {
          delete mockStorage[key]
        },
        clear: () => {
          mockStorage = {}
        },
      })
      vi.stubGlobal("document", {
        cookie: "",
      })
    })

    it("persists ambassador referral code in localStorage and cookie", () => {
      persistReferralAttribution("ASCI-KLU-01", "amb-klu-1")

      const active = getActiveReferralAttribution()
      expect(active).not.toBeNull()
      expect(active?.referralCode).toBe("ASCI-KLU-01")
      expect(active?.ambassadorId).toBe("amb-klu-1")
    })

    it("expires attribution if older than the configured window", () => {
      const expiredTimestamp = Date.now() - 35 * 24 * 60 * 60 * 1000 // 35 days ago
      mockStorage[REFERRAL_STORAGE_KEY] = JSON.stringify({
        referralCode: "ASCI-KLU-01",
        ambassadorId: "amb-klu-1",
        timestamp: expiredTimestamp,
      })

      const active = getActiveReferralAttribution(30)
      expect(active).toBeNull()
    })

    it("clears attribution on request", () => {
      persistReferralAttribution("ASCI-KLU-01", "amb-klu-1")
      clearAttribution()

      const active = getActiveReferralAttribution()
      expect(active).toBeNull()
    })
  })
})

describe("ASCI Growth OS - Business Logic & Funnel Math", () => {
  it("calculates tiered ambassador commissions accurately according to ASCI policy", () => {
    // 1-10: ₹100 / sale
    // 11-25: ₹125 / sale
    // 26-50: ₹150 / sale
    // 50+: ₹175 / sale
    expect(COMMISSION_TIERS[0].ratePerSale).toBe(100)
    expect(COMMISSION_TIERS[1].ratePerSale).toBe(125)
    expect(COMMISSION_TIERS[2].ratePerSale).toBe(150)
    expect(COMMISSION_TIERS[3].ratePerSale).toBe(175)

    // Calculate commission for 32 paid students (Tier 3: ₹150)
    const paidCount = 32
    const tier = COMMISSION_TIERS.find((t) => paidCount >= t.minSales && paidCount <= t.maxSales)
    expect(tier?.ratePerSale).toBe(150)
  })

  it.each([
    getGrowthLeads, getGrowthColleges, getGrowthAmbassadors, getGrowthCampaigns,
    getGrowthMasterclasses, getGrowthOrders, getGrowthRewards, getGrowthOverviewMetrics,
  ])("does not fabricate offline records for %s", async read => {
    await expect(read()).rejects.toThrow("Growth CRM data is unavailable")
  })
})
