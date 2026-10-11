import React from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { beforeEach, describe, expect, it, vi } from "vitest"
const { createClient } = vi.hoisted(() => ({ createClient: vi.fn() }))
vi.mock("@/utils/supabase/server", () => ({ createClient }))
import * as crm from "@/lib/growth-crm/db-service"
import { GrowthDataError } from "@/components/growth-crm/growth-data-error"

const readers = [crm.getGrowthLeads, crm.getGrowthColleges, crm.getGrowthAmbassadors, crm.getGrowthCampaigns, crm.getGrowthMasterclasses, crm.getGrowthOrders, crm.getGrowthTasks, crm.getGrowthCoupons, crm.getGrowthCommissions, crm.getGrowthRewards]
type Result = { data?: any[] | null; count?: number | null; error?: unknown }
function database(results: Record<string, Result> = {}) {
  const from = vi.fn((table: string) => {
    const result = { data: [], count: results[table]?.data?.length ?? 0, error: null, ...results[table] }
    const query: any = { then: (resolve: (value: Result) => unknown) => Promise.resolve(result).then(resolve) }
    for (const method of ["select", "order", "eq", "gte", "in"]) query[method] = vi.fn(() => query)
    return query
  })
  createClient.mockResolvedValue({ from })
  return from
}
const settings = { data: [{ key: "marketing_spend_inr", value: 100 }, { key: "early_bird_capacity", value: 50 }] }

describe("Growth CRM operational data boundaries", () => {
  beforeEach(() => { vi.clearAllMocks() })
  it.each(readers)("returns empty successful queries without adding fixtures: %s", async read => {
    database()
    expect(await read()).toEqual([])
  })
  it.each([...readers, crm.getGrowthOverviewMetrics, crm.getCommunicationTemplates])("propagates Next dynamic-server control flow unchanged: %s", async read => {
    const error = Object.assign(new Error("cookies require dynamic rendering"), { digest: "DYNAMIC_SERVER_USAGE" })
    createClient.mockRejectedValue(error)
    await expect(read()).rejects.toBe(error)
  })
  it.each([...readers, crm.getGrowthOverviewMetrics, crm.getCommunicationTemplates])("does not turn connection errors into records: %s", async read => {
    createClient.mockRejectedValue(new Error("connection refused"))
    await expect(read()).rejects.toThrow("Growth CRM data is unavailable")
  })
  it("rejects Supabase result errors rather than using sample leads", async () => {
    database({ growth_leads: { error: { message: "permission denied" }, data: null } })
    await expect(crm.getGrowthLeads()).rejects.toThrow("Growth CRM data is unavailable")
  })
  it("returns database rows unchanged", async () => {
    const leads = [{ id: "real-lead", name: "Recorded student" }]
    database({ growth_leads: { data: leads } })
    expect(await crm.getGrowthLeads()).toEqual(leads)
  })
  it("does not publish partially failed metrics", async () => {
    database({ growth_settings: settings, growth_orders: { error: { message: "unavailable" } } })
    await expect(crm.getGrowthOverviewMetrics()).rejects.toThrow("Growth CRM data is unavailable")
  })
  it("reports missing reporting inputs instead of inventing spend or seat capacity", async () => {
    database()
    await expect(crm.getGrowthOverviewMetrics()).rejects.toThrow("marketing_spend_inr")
  })
  it("does not publish partial financial totals when PostgREST truncates a ledger", async () => {
    database({ growth_settings: settings, growth_orders: { data: [], count: 1001 } })
    await expect(crm.getGrowthOverviewMetrics()).rejects.toThrow("complete ledger")
  })
  it("accepts genuine zero counts and does not impose seed minimums", async () => {
    database({ growth_settings: settings })
    expect(await crm.getGrowthOverviewMetrics()).toMatchObject({ totalLeads: 0, paidStudents: 0, grossRevenue: 0, activeColleges: 0, activeAmbassadors: 0, earlyBirdSold: 0, funnel: [] })
  })
  it("uses recorded amounts, distinct paying students, refunds and commissions", async () => {
    database({
      growth_settings: settings,
      growth_leads: { count: 10 },
      growth_orders: { data: [
        { student_id: "s1", amount_inr: 200, refund_amount_inr: 0, payment_status: "paid", is_early_bird: true },
        { student_id: "s1", amount_inr: 0, refund_amount_inr: 0, payment_status: "paid", is_early_bird: false },
        { student_id: "s2", amount_inr: 300, refund_amount_inr: 50, payment_status: "partially_refunded", is_early_bird: true },
        { student_id: "s3", amount_inr: 400, refund_amount_inr: 400, payment_status: "refunded", is_early_bird: true },
        { student_id: "s4", amount_inr: 500, refund_amount_inr: 0, payment_status: "pending", is_early_bird: true },
      ] },
      growth_commission_ledger: { data: [{ amount_inr: 20, status: "paid" }, { amount_inr: 10, status: "approved" }, { amount_inr: 900, status: "rejected" }] },
    })
    expect(await crm.getGrowthOverviewMetrics()).toMatchObject({ totalLeads: 10, paidStudents: 2, grossRevenue: 900, refundsAmount: 450, netRevenue: 450, ambassadorCommissions: 30, marketingCosts: 100, cacINR: 50, estimatedProfit: 320, conversionRate: 20, earlyBirdSold: 2, earlyBirdTotal: 50 })
  })
  it("preserves message templates only when the template table is successfully empty", async () => {
    database()
    expect((await crm.getCommunicationTemplates())[0].body).toContain("{{name}}")
  })
  it("shows an actionable retry boundary without displaying raw backend errors", () => {
    const retry = vi.fn()
    const html = renderToStaticMarkup(<GrowthDataError retry={retry} />)
    expect(html).toContain("Growth data is unavailable")
    expect(html).toContain("Try again")
    expect(html).toContain("No sample records")
    const tree = GrowthDataError({ retry })
    const button = tree.props.children.find((child: any) => child.type === "button")
    button.props.onClick()
    expect(retry).toHaveBeenCalledOnce()
  })
})
