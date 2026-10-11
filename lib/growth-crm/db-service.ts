// ASCI Growth OS — database-backed operational data only.
import { unstable_rethrow } from "next/navigation";
import { createClient } from "@/utils/supabase/server";
import type {
  GrowthCollege, GrowthAmbassador, GrowthCampaign, GrowthMasterclass,
  GrowthLead, GrowthOrder, GrowthCommissionLedger, GrowthRewardLedger,
  GrowthTask, GrowthCoupon, GrowthCommunicationTemplate, GrowthOverviewMetrics,
} from "./types";

type DatabaseResult<T> = { data: T | null; error: unknown };

async function readGrowthData<T>(query: () => PromiseLike<DatabaseResult<T>>): Promise<T | null> {
  try {
    const { data, error } = await query();
    if (error) throw error;
    return data;
  } catch (error) {
    // cookies()/headers(), redirects and prerender bailouts belong to Next.js.
    // Do this before handling application failures; never turn them into data.
    unstable_rethrow(error);
    throw new Error("Growth CRM data is unavailable. Please retry or check the database connection.", { cause: error });
  }
}

async function readRows<T>(table: string, select = "*", order = "created_at", ascending = false): Promise<T[]> {
  const data = await readGrowthData<T[]>(async () => {
    const supabase = await createClient();
    const result = await supabase.from(table).select(select).order(order, { ascending });
    return { data: result.data as unknown as T[] | null, error: result.error };
  });
  return data ?? [];
}

export async function getGrowthLeads(): Promise<GrowthLead[]> {
  return readRows("growth_leads", "*, college:growth_colleges(*), ambassador:growth_ambassadors(*), campaign:growth_campaigns(*), activities:growth_lead_activities(*), notes:growth_lead_notes(*)");
}

export async function getGrowthColleges(): Promise<GrowthCollege[]> {
  return readRows("growth_colleges", "*", "name", true);
}

export async function getGrowthAmbassadors(): Promise<GrowthAmbassador[]> {
  return readRows("growth_ambassadors", "*, college:growth_colleges(*)");
}

export async function getGrowthCampaigns(): Promise<GrowthCampaign[]> {
  return readRows("growth_campaigns", "*, assets:growth_campaign_assets(*)");
}

export async function getGrowthMasterclasses(): Promise<GrowthMasterclass[]> {
  return readRows("growth_masterclasses", "*", "scheduled_at");
}

export async function getGrowthOrders(): Promise<GrowthOrder[]> {
  return readRows("growth_orders", "*, college:growth_colleges(*), ambassador:growth_ambassadors(*)");
}

export async function getGrowthTasks(): Promise<GrowthTask[]> {
  return readRows("growth_tasks", "*, lead:growth_leads(*), college:growth_colleges(*), ambassador:growth_ambassadors(*)", "due_date", true);
}

export async function getGrowthCoupons(): Promise<GrowthCoupon[]> {
  return readRows("growth_coupons");
}

export async function getGrowthCommissions(): Promise<GrowthCommissionLedger[]> {
  return readRows("growth_commission_ledger", "*, ambassador:growth_ambassadors(*), order:growth_orders(*)");
}

export async function getGrowthRewards(): Promise<GrowthRewardLedger[]> {
  return readRows("growth_rewards_ledger", "*, ambassador:growth_ambassadors(*)");
}

export async function getGrowthOverviewMetrics(): Promise<GrowthOverviewMetrics> {
  const result = await readGrowthData(async () => {
    const supabase = await createClient();
    const monthStart = new Date();
    monthStart.setUTCDate(1);
    monthStart.setUTCHours(0, 0, 0, 0);
    const [colleges, ambassadors, leads, newLeads, registrations, orders, commissions, settings] = await Promise.all([
      supabase.from("growth_colleges").select("id", { count: "exact", head: true }).eq("status", "active"),
      supabase.from("growth_ambassadors").select("id", { count: "exact", head: true }).eq("status", "active"),
      supabase.from("growth_leads").select("id", { count: "exact", head: true }),
      supabase.from("growth_leads").select("id", { count: "exact", head: true }).gte("created_at", monthStart.toISOString()),
      supabase.from("growth_masterclass_registrations").select("id", { count: "exact", head: true }),
      supabase.from("growth_orders").select("id, student_id, student_email, amount_inr, payment_status, refund_amount_inr, is_early_bird", { count: "exact" }),
      supabase.from("growth_commission_ledger").select("amount_inr, status", { count: "exact" }),
      supabase.from("growth_settings").select("key, value").in("key", ["marketing_spend_inr", "early_bird_capacity"]),
    ]);
    const error = [colleges, ambassadors, leads, newLeads, registrations, orders, commissions, settings].find(item => item.error)?.error;
    return { data: { colleges, ambassadors, leads, newLeads, registrations, orders, commissions, settings }, error };
  });
  if (!result) throw new Error("Growth metrics are unavailable.");
  // PostgREST may cap returned rows. Never present a truncated ledger sum as a
  // complete financial total; larger ledgers need server-side aggregation.
  for (const ledger of [result.orders, result.commissions]) {
    if (ledger.count === null || ledger.count !== (ledger.data?.length ?? 0)) {
      throw new Error("Growth financial reporting requires a complete ledger. Configure server-side aggregation for larger datasets.");
    }
  }

  // The schema records campaign budgets, not actual spend, and does not define
  // founding-batch capacity. Require explicit recorded reporting inputs rather
  // than inventing spend, profit, CAC or remaining seats from demo constants.
  const settingNumber = (key: string) => {
    const value = result.settings.data?.find(row => row.key === key)?.value;
    if (typeof value !== "number" || !Number.isFinite(value) || value < 0) {
      throw new Error(`Growth reporting is not configured: record ${key} in growth_settings.`);
    }
    return value;
  };
  const marketingCosts = settingNumber("marketing_spend_inr");
  const earlyBirdTotal = settingNumber("early_bird_capacity");
  if (!Number.isInteger(earlyBirdTotal) || earlyBirdTotal <= 0) {
    throw new Error("Growth reporting requires a positive whole-number early_bird_capacity.");
  }
  const count = (value: number | null) => {
    if (value === null) throw new Error("Growth reporting counts are unavailable.");
    return value;
  };
  const amount = (value: unknown) => {
    if (typeof value !== "number" || !Number.isFinite(value) || value < 0) {
      throw new Error("Growth reporting contains an invalid monetary amount.");
    }
    return value;
  };
  const allOrders = result.orders.data ?? [];
  const settledOrders = allOrders.filter(order => ["paid", "partially_refunded", "refunded"].includes(order.payment_status));
  const retainedOrders = settledOrders.filter(order => order.payment_status !== "refunded");
  const students = new Set(retainedOrders.map(order => order.student_id || order.student_email?.trim().toLowerCase()).filter(Boolean));
  const paidStudents = students.size;
  const grossRevenue = settledOrders.reduce((sum, order) => sum + amount(order.amount_inr), 0);
  const refundsAmount = settledOrders.reduce((sum, order) => sum + amount(order.refund_amount_inr ?? 0), 0);
  const ambassadorCommissions = (result.commissions.data ?? [])
    .filter(commission => ["approved", "processing", "paid"].includes(commission.status))
    .reduce((sum, commission) => sum + amount(commission.amount_inr), 0);
  const totalLeads = count(result.leads.count);
  const netRevenue = grossRevenue - refundsAmount;
  return {
    totalLeads,
    newLeads: count(result.newLeads.count),
    registeredStudents: count(result.registrations.count),
    paidStudents,
    grossRevenue,
    netRevenue,
    refundsAmount,
    ambassadorCommissions,
    marketingCosts,
    cacINR: paidStudents ? Math.round(marketingCosts / paidStudents) : 0,
    estimatedProfit: netRevenue - ambassadorCommissions - marketingCosts,
    conversionRate: totalLeads ? Number((paidStudents / totalLeads * 100).toFixed(2)) : 0,
    activeAmbassadors: count(result.ambassadors.count),
    activeColleges: count(result.colleges.count),
    earlyBirdSold: retainedOrders.filter(order => order.is_early_bird).length,
    earlyBirdTotal,
    // No historical funnel/event telemetry is persisted by this service.
    funnel: [],
  };
}

// These are editable message content defaults, not operational records or proof
// that a message, payment, registration or enrollment has occurred.
const DEFAULT_COMMUNICATION_TEMPLATES: GrowthCommunicationTemplate[] = [
  { id: "t1", channel: "whatsapp", category: "registration", name: "Masterclass Registration Confirmed", body: "Hi {{name}}! 👋 Your seat for the ASCI {{masterclass_title}} is confirmed for {{date_time}}. Meeting link: {{meeting_link}}", variables: ["name", "masterclass_title", "date_time", "meeting_link"], is_active: true, created_at: "" },
  { id: "t2", channel: "whatsapp", category: "reminder", name: "2-Hour Event Countdown", body: "Starting in 2 hours! ⚡ ASCI Live Masterclass with {{instructor}}. Meeting link: {{meeting_link}}", variables: ["instructor", "meeting_link"], is_active: true, created_at: "" },
  { id: "t3", channel: "whatsapp", category: "offer", name: "Founding Batch ₹499 Early-Bird Unlock", body: "Hi {{name}}, thanks for attending the masterclass! 🚀 The ₹499 Early-Bird Founding Batch is live. Only {{seats_left}} seats left with code {{coupon_code}}: {{checkout_url}}", variables: ["name", "seats_left", "coupon_code", "checkout_url"], is_active: true, created_at: "" },
  { id: "t4", channel: "email", category: "payment", name: "Payment Received & Welcome to ASCI", subject: "Welcome to ASCI Academy — Enrollment Confirmed (#{{order_id}})", body: "Dear {{name}},\n\nYour payment of ₹{{amount}} for {{course_title}} was successful.\n\nAccess dashboard: https://asciacademy.com/learn", variables: ["name", "order_id", "amount", "course_title"], is_active: true, created_at: "" },
];

export async function getCommunicationTemplates(): Promise<GrowthCommunicationTemplate[]> {
  const templates = await readRows<GrowthCommunicationTemplate>("growth_communication_templates");
  return templates.length ? templates : DEFAULT_COMMUNICATION_TEMPLATES;
}
