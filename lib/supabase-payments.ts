import { createClient } from "@/utils/supabase/server"
import { createServiceRoleClient, isServiceRoleConfigured } from "@/lib/supabase/service"
import type { SupabaseClient } from "@supabase/supabase-js"

// ──────────────────────────────────────────────
//  Types
// ──────────────────────────────────────────────
export type PaymentStatus =
  | "pending"
  | "awaiting_verification"
  | "verified"
  | "rejected"

export interface PaymentOrder {
  orderId: string            // Razorpay order_id or UUID
  userId: string             // Supabase user id
  userEmail: string
  plan: "pro" | "mentorship"
  billingCycle: "monthly" | "annual"
  amountINR: number
  status: PaymentStatus
  upiId: string
  utrNumber?: string
  createdAt: string          // ISO-8601
  updatedAt: string
  verifiedBy?: string        // admin email
  verifiedByUserId?: string  // admin UUID
  verifiedAt?: string        // ISO-8601
}

// ──────────────────────────────────────────────
//  Row ↔ Domain mapping
// ──────────────────────────────────────────────
interface PaymentOrderRow {
  id: string
  order_id: string
  user_id: string
  user_email: string
  plan: string
  billing_cycle: string
  amount_inr: number
  status: string
  upi_id: string
  utr_number: string | null
  verified_by: string | null
  verified_by_user_id?: string | null
  verified_at?: string | null
  created_at: string
  updated_at: string
}

function rowToDomain(row: PaymentOrderRow): PaymentOrder {
  return {
    orderId: row.order_id,
    userId: row.user_id,
    userEmail: row.user_email,
    plan: row.plan as PaymentOrder["plan"],
    billingCycle: row.billing_cycle as PaymentOrder["billingCycle"],
    amountINR: row.amount_inr,
    status: row.status as PaymentStatus,
    upiId: row.upi_id,
    utrNumber: row.utr_number ?? undefined,
    verifiedBy: row.verified_by ?? undefined,
    verifiedByUserId: row.verified_by_user_id ?? undefined,
    verifiedAt: row.verified_at ?? undefined,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  }
}

async function getDbClient(preferServiceRole = true): Promise<SupabaseClient> {
  if (preferServiceRole && isServiceRoleConfigured()) {
    return createServiceRoleClient()
  }
  return await createClient()
}

export function normalizeUtrNumber(raw: string): string {
  return raw.trim().toUpperCase()
}

// ──────────────────────────────────────────────
//  CRUD Helpers
// ──────────────────────────────────────────────

export async function createPaymentOrder(
  order: Omit<PaymentOrder, "updatedAt">
): Promise<void> {
  const supabase = await getDbClient(true)

  const { error } = await supabase.from("payment_orders").insert({
    order_id: order.orderId,
    user_id: order.userId,
    user_email: order.userEmail,
    plan: order.plan,
    billing_cycle: order.billingCycle,
    amount_inr: order.amountINR,
    status: order.status,
    upi_id: order.upiId,
    utr_number: order.utrNumber ? normalizeUtrNumber(order.utrNumber) : null,
    created_at: order.createdAt,
  })

  if (error) {
    console.error("[PAYMENT_STORE] createPaymentOrder error:", error)
    throw new Error(`Failed to create payment order: ${error.message}`)
  }
}

export async function getPaymentOrder(
  orderId: string
): Promise<PaymentOrder | null> {
  const supabase = await getDbClient(true)

  const { data, error } = await supabase
    .from("payment_orders")
    .select("*")
    .eq("order_id", orderId)
    .maybeSingle()

  if (error) {
    console.error("[PAYMENT_STORE] getPaymentOrder error:", error)
    throw new Error(`Failed to get payment order: ${error.message}`)
  }

  return data ? rowToDomain(data as PaymentOrderRow) : null
}

export async function findPaymentOrderByUtr(
  utrNumber: string
): Promise<PaymentOrder | null> {
  const supabase = await getDbClient(true)
  const normalized = normalizeUtrNumber(utrNumber)

  const { data, error } = await supabase
    .from("payment_orders")
    .select("*")
    .eq("utr_number", normalized)
    .maybeSingle()

  if (error) {
    console.error("[PAYMENT_STORE] findPaymentOrderByUtr error:", error)
    throw new Error(`Failed to query UTR: ${error.message}`)
  }

  return data ? rowToDomain(data as PaymentOrderRow) : null
}

/**
 * Records a user's UTR on a pending order without advancing status beyond "pending".
 * Rejects duplicate UTRs across all orders and rejects orders already submitted/resolved.
 */
export async function submitOrderUtr(params: {
  orderId: string
  userId: string
  utrNumber: string
}): Promise<{ ok: true; order: PaymentOrder } | { ok: false; code: "NOT_FOUND" | "FORBIDDEN" | "DUPLICATE_UTR" | "ALREADY_SUBMITTED"; message: string }> {
  const supabase = await getDbClient(true)
  const normalized = normalizeUtrNumber(params.utrNumber)

  const existingOrder = await getPaymentOrder(params.orderId)
  if (!existingOrder) {
    return { ok: false, code: "NOT_FOUND", message: "Order not found." }
  }
  if (existingOrder.userId !== params.userId) {
    return { ok: false, code: "FORBIDDEN", message: "Forbidden." }
  }
  if (existingOrder.status !== "pending") {
    return { ok: false, code: "ALREADY_SUBMITTED", message: "Order has already been resolved." }
  }
  if (existingOrder.utrNumber) {
    return { ok: false, code: "ALREADY_SUBMITTED", message: "A UTR reference has already been submitted for this order." }
  }

  const reused = await findPaymentOrderByUtr(normalized)
  if (reused) {
    return { ok: false, code: "DUPLICATE_UTR", message: "This UTR reference number has already been used." }
  }

  const { data, error } = await supabase
    .from("payment_orders")
    .update({
      utr_number: normalized,
      status: "pending",
    })
    .eq("order_id", params.orderId)
    .eq("user_id", params.userId)
    .eq("status", "pending")
    .is("utr_number", null)
    .select("*")
    .maybeSingle()

  if (error) {
    if (error.code === "23505") {
      return { ok: false, code: "DUPLICATE_UTR", message: "This UTR reference number has already been used." }
    }
    throw new Error(`Failed to submit UTR: ${error.message}`)
  }

  if (!data) {
    return { ok: false, code: "ALREADY_SUBMITTED", message: "UTR was already submitted or order state changed." }
  }

  return { ok: true, order: rowToDomain(data as PaymentOrderRow) }
}

export async function updatePaymentOrder(
  orderId: string,
  updates: Partial<PaymentOrder>
): Promise<void> {
  const supabase = await getDbClient(true)

  const dbUpdates: Record<string, unknown> = {}
  if (updates.status !== undefined) dbUpdates.status = updates.status
  if (updates.utrNumber !== undefined) dbUpdates.utr_number = normalizeUtrNumber(updates.utrNumber)
  if (updates.verifiedBy !== undefined) dbUpdates.verified_by = updates.verifiedBy
  if (updates.verifiedByUserId !== undefined) dbUpdates.verified_by_user_id = updates.verifiedByUserId
  if (updates.verifiedAt !== undefined) dbUpdates.verified_at = updates.verifiedAt
  if (updates.upiId !== undefined) dbUpdates.upi_id = updates.upiId

  const { error } = await supabase
    .from("payment_orders")
    .update(dbUpdates)
    .eq("order_id", orderId)

  if (error) {
    console.error("[PAYMENT_STORE] updatePaymentOrder error:", error)
    throw new Error(`Failed to update payment order: ${error.message}`)
  }
}

export async function listPaymentOrders(
  status?: PaymentStatus
): Promise<PaymentOrder[]> {
  const supabase = await getDbClient(true)

  let query = supabase.from("payment_orders").select("*")

  if (status) {
    query = query.eq("status", status)
  }

  const { data, error } = await query.order("created_at", { ascending: false })

  if (error) {
    console.error("[PAYMENT_STORE] listPaymentOrders error:", error)
    throw new Error(`Failed to list payment orders: ${error.message}`)
  }

  return (data as PaymentOrderRow[]).map(rowToDomain)
}
