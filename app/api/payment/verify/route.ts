import { NextResponse } from "next/server"
import { createClient } from "@/utils/supabase/server"
import { getPaymentOrder, updatePaymentOrder, listPaymentOrders } from "@/lib/supabase-payments"

export const dynamic = "force-dynamic"

// Map plan names to subscription_tier values in Supabase
const PLAN_TO_TIER: Record<string, string> = {
  pro: "architect",
  mentorship: "architect",
}

// GET — list all payment orders (admin only)
export async function GET(req: Request) {
  try {
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return new NextResponse("Unauthorized", { status: 401 })
    }

    // Check admin role in Supabase
    const { data: profile } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", user.id)
      .single()

    if (profile?.role !== "admin" && profile?.role !== "super_admin") {
      return new NextResponse("Forbidden", { status: 403 })
    }

    const url = new URL(req.url)
    const statusFilter = url.searchParams.get("status") as any
    const orders = await listPaymentOrders(statusFilter || undefined)

    // Sort by createdAt descending
    orders.sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )

    return NextResponse.json({ orders })
  } catch (error: any) {
    console.error("[PAYMENT_VERIFY_LIST_ERROR]", error)
    return new NextResponse("Internal server error", { status: 500 })
  }
}

// POST — approve or reject a payment (admin only)
export async function POST(req: Request) {
  try {
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return new NextResponse("Unauthorized", { status: 401 })
    }

    // Check admin role
    const { data: profile } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", user.id)
      .single()

    if (profile?.role !== "admin" && profile?.role !== "super_admin") {
      return new NextResponse("Forbidden", { status: 403 })
    }

    let body: any
    try {
      body = await req.json()
    } catch {
      return new NextResponse("Invalid JSON payload", { status: 400 })
    }

    const { orderId, approved } = body || {}

    if (!orderId || typeof orderId !== "string" || typeof approved !== "boolean") {
      return new NextResponse("Missing orderId or invalid approved parameter", { status: 400 })
    }

    const order = await getPaymentOrder(orderId)
    if (!order) {
      return new NextResponse("Order not found", { status: 404 })
    }

    // Idempotency: prevent double-resolution and duplicate duration extension
    if (order.status === "verified" || order.status === "rejected") {
      return NextResponse.json({
        success: true,
        status: order.status,
        message: "Order has already been resolved.",
      })
    }

    const newStatus = approved ? "verified" : "rejected"

    await updatePaymentOrder(orderId, {
      status: newStatus,
      verifiedBy: user.email ?? user.id,
    })

    // If approved, upgrade the user's subscription in Supabase
    if (approved) {
      const tier = PLAN_TO_TIER[order.plan] ?? "architect"

      // Calculate period end based on billing cycle
      const now = new Date()
      const periodEnd = new Date(now)
      if (order.billingCycle === "annual") {
        periodEnd.setFullYear(periodEnd.getFullYear() + 1)
      } else {
        periodEnd.setMonth(periodEnd.getMonth() + 1)
      }

      const { error: updateErr } = await supabase
        .from("profiles")
        .update({
          subscription_tier: tier,
          subscription_status: "active",
          current_period_end: periodEnd.toISOString(),
        })
        .eq("id", order.userId)

      if (updateErr) {
        console.warn("[PAYMENT_VERIFY] Profile update failed, retrying without period_end:", updateErr.message)
        const retryResult = await supabase
          .from("profiles")
          .update({
            subscription_tier: tier,
            subscription_status: "active",
          })
          .eq("id", order.userId)

        if (retryResult.error) {
          await supabase
            .from("profiles")
            .update({ subscription_tier: tier })
            .eq("id", order.userId)
        }
      }
    }

    return NextResponse.json({ success: true, status: newStatus })
  } catch (error: any) {
    console.error("[PAYMENT_VERIFY_ERROR]", error)
    return new NextResponse("Internal server error", { status: 500 })
  }
}
