import { NextResponse } from 'next/server';
import { z } from 'zod';
import { requireRole, requireUser } from '@/lib/auth';
import {
  getPaymentOrder,
  listPaymentOrders,
  updatePaymentOrder,
  type PaymentStatus,
} from '@/lib/supabase-payments';
import {
  computeSubscriptionPeriodEnd,
  PLAN_CATALOG,
  type BillingCycle,
  type PaymentPlan,
} from '@/lib/payment-catalog';
import {
  checkoutSignatureOk,
  claimPaymentEvent,
  fetchRazorpayOrder,
  fetchRazorpaySubscription,
  grantSubscriptionAccess,
  isRazorpayGatewayConfigured,
  subscriptionSignatureOk,
  verifyRazorpayPaymentAtGateway,
} from '@/lib/payments';
import { createServiceRoleClient, isServiceRoleConfigured } from '@/lib/supabase/service';
import { reportPaymentAlert } from '@/lib/monitoring';

export const dynamic = 'force-dynamic';

const ALLOWED_STATUSES = ['pending', 'awaiting_verification', 'verified', 'rejected'] as const;

const AdminVerifySchema = z.object({
  orderId: z.string().trim().min(1, 'Missing orderId').max(120),
  approved: z.boolean(),
  note: z.string().trim().max(300).optional(),
});

const RazorpayOrderVerifySchema = z.object({
  razorpay_order_id: z.string().trim().min(1).max(120),
  razorpay_payment_id: z.string().trim().min(1).max(120),
  razorpay_signature: z.string().trim().min(1).max(256),
});

const RazorpaySubscriptionVerifySchema = z.object({
  razorpay_subscription_id: z.string().trim().min(1).max(120),
  razorpay_payment_id: z.string().trim().min(1).max(120),
  razorpay_signature: z.string().trim().min(1).max(256),
});

const FORBIDDEN_PRICE_FIELDS = ['amount', 'amountINR', 'amountPaise', 'price'];

// GET — list payment orders for manual review (admin only)
export async function GET(req: Request) {
  const auth = await requireRole('admin', { mode: 'api-text' });
  if (!auth.ok) return auth.response;

  try {
    const url = new URL(req.url);
    const statusParam = url.searchParams.get('status');
    let statusFilter: PaymentStatus | undefined;
    if (statusParam) {
      if (!ALLOWED_STATUSES.includes(statusParam as (typeof ALLOWED_STATUSES)[number])) {
        return NextResponse.json({ error: 'Invalid status filter.' }, { status: 400 });
      }
      statusFilter = statusParam as PaymentStatus;
    }

    const orders = await listPaymentOrders(statusFilter);
    orders.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    return NextResponse.json({ orders });
  } catch (error) {
    console.error('[PAYMENTS_VERIFY_LIST_ERROR]', error);
    return new NextResponse('Internal server error', { status: 500 });
  }
}

async function handleAdminManualVerification(body: Record<string, unknown>) {
  const auth = await requireRole('admin', { mode: 'api-text' });
  if (!auth.ok) return auth.response;

  const parsed = AdminVerifySchema.safeParse(body);
  if (!parsed.success) {
    return new NextResponse('Missing orderId or invalid approved parameter', { status: 400 });
  }

  const { orderId, approved, note } = parsed.data;
  const order = await getPaymentOrder(orderId);
  if (!order) {
    return new NextResponse('Order not found', { status: 404 });
  }

  // Idempotency: resolved orders cannot be transitioned or grant access a second time
  if (order.status === 'verified' || order.status === 'rejected') {
    return NextResponse.json({
      success: true,
      status: order.status,
      message: 'Order has already been resolved.',
    });
  }

  if (approved && !order.utrNumber) {
    return NextResponse.json(
      { error: 'Cannot approve order before a UTR reference has been submitted.' },
      { status: 400 }
    );
  }

  const newStatus = approved ? 'verified' : 'rejected';
  const nowIso = new Date().toISOString();
  const db = isServiceRoleConfigured() ? createServiceRoleClient() : auth.supabase;

  const claim = await claimPaymentEvent(db, `admin_utr:${orderId}`, `admin.utr.${newStatus}`, {
    orderId,
    approved,
    adminUserId: auth.userId,
    adminEmail: auth.email,
    utrNumber: order.utrNumber ?? null,
    note: note ?? null,
  });
  if (claim.alreadyProcessed) {
    return NextResponse.json({
      success: true,
      status: order.status,
      message: 'Order has already been resolved.',
    });
  }

  await updatePaymentOrder(orderId, {
    status: newStatus,
    verifiedBy: auth.email ?? auth.userId,
    verifiedByUserId: auth.userId,
    verifiedAt: nowIso,
  });

  if (approved) {
    await grantSubscriptionAccess({
      db,
      userId: order.userId,
      plan: order.plan,
      billingCycle: order.billingCycle,
      paymentId: order.utrNumber ?? null,
      orderId: order.orderId,
    });
  }

  // Best-effort audit log entry (non-fatal if table does not exist in older mocks)
  try {
    await db.from('admin_audit_logs').insert({
      actor_id: auth.userId,
      actor_email: auth.email,
      action: approved ? 'payment_utr_approved' : 'payment_utr_rejected',
      target_type: 'payment_order',
      target_id: order.orderId,
      metadata: {
        user_id: order.userId,
        amount_inr: order.amountINR,
        utr_number: order.utrNumber ?? null,
        note: note ?? null,
      },
    });
  } catch {
    // Non-blocking when table absent in mocks
  }

  return NextResponse.json({
    success: true,
    status: newStatus,
    verifiedBy: auth.email ?? auth.userId,
    verifiedByUserId: auth.userId,
    verifiedAt: nowIso,
  });
}

async function handleRazorpayOrderVerification(reqUser: { userId: string }, body: Record<string, unknown>) {
  const tamperedField = FORBIDDEN_PRICE_FIELDS.find((k) => k in body && body[k] !== undefined);
  if (tamperedField) {
    return NextResponse.json(
      { error: `Client-supplied price field "${tamperedField}" is not trusted.` },
      { status: 400 }
    );
  }

  const parsed = RazorpayOrderVerifySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Missing required fields: razorpay_order_id, razorpay_payment_id, and razorpay_signature are required.' },
      { status: 400 }
    );
  }

  if (!isRazorpayGatewayConfigured() || !isServiceRoleConfigured()) {
    return NextResponse.json({ error: 'Server payment configuration error' }, { status: 503 });
  }

  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = parsed.data;
  if (!checkoutSignatureOk(razorpay_order_id, razorpay_payment_id, razorpay_signature)) {
    await reportPaymentAlert(
      'PAYMENT_VERIFY_BAD_SIGNATURE',
      'Rejected checkout payment verification with invalid signature',
      { orderId: razorpay_order_id, userId: reqUser.userId },
      'warning'
    );
    return NextResponse.json(
      { success: false, error: 'Payment verification failed: signature mismatch' },
      { status: 400 }
    );
  }

  const db = createServiceRoleClient();
  const order = await getPaymentOrder(razorpay_order_id);

  // Determine authoritative amount, plan, billingCycle & owner from DB or Razorpay order
  let expectedAmountPaise: number | null = null;
  let plan: PaymentPlan = 'pro';
  let billingCycle: BillingCycle = 'monthly';

  if (order) {
    if (order.userId !== reqUser.userId) {
      return NextResponse.json({ error: 'Forbidden: order belongs to a different user.' }, { status: 403 });
    }
    if (order.status === 'verified') {
      return NextResponse.json({
        success: true,
        alreadyProcessed: true,
        message: 'Payment already verified.',
        payment_id: razorpay_payment_id,
        order_id: razorpay_order_id,
        subscription_tier: 'architect',
      });
    }
    if (order.status === 'rejected') {
      return NextResponse.json({ error: 'This payment order was rejected.' }, { status: 409 });
    }
    plan = order.plan;
    billingCycle = order.billingCycle;
    expectedAmountPaise = Math.round(order.amountINR * 100);
  } else {
    const rzpOrder = await fetchRazorpayOrder(razorpay_order_id).catch(() => null);
    if (!rzpOrder) {
      return NextResponse.json({ error: 'Order not found.' }, { status: 404 });
    }
    const orderOwner = rzpOrder.notes?.userId || rzpOrder.notes?.user_id;
    if (orderOwner && orderOwner !== reqUser.userId) {
      return NextResponse.json({ error: 'Forbidden: order ownership mismatch.' }, { status: 403 });
    }
    if ((rzpOrder.currency || '').toUpperCase() !== 'INR') {
      return NextResponse.json({ error: 'Invalid order currency.' }, { status: 400 });
    }
    const notedPlan = rzpOrder.notes?.plan === 'mentorship' ? 'mentorship' : 'pro';
    const notedCycle = rzpOrder.notes?.billingCycle === 'annual' ? 'annual' : 'monthly';
    plan = notedPlan;
    billingCycle = notedCycle;
    expectedAmountPaise = Number(rzpOrder.amount);
  }

  const gatewayCheck = await verifyRazorpayPaymentAtGateway({
    orderId: razorpay_order_id,
    paymentId: razorpay_payment_id,
    expectedAmountPaise,
    expectedUserId: reqUser.userId,
  });

  if (!gatewayCheck.ok) {
    await reportPaymentAlert(
      'PAYMENT_GATEWAY_CHECK_FAILED',
      'Razorpay gateway verification rejected payment',
      { orderId: razorpay_order_id, userId: reqUser.userId, reason: gatewayCheck.error }
    );
    return NextResponse.json({ success: false, error: gatewayCheck.error }, { status: 400 });
  }

  const claim = await claimPaymentEvent(db, `razorpay:payment:${razorpay_payment_id}`, 'payment.verify', {
    orderId: razorpay_order_id,
    userId: reqUser.userId,
    amountPaise: expectedAmountPaise,
  });
  if (claim.alreadyProcessed) {
    return NextResponse.json({
      success: true,
      alreadyProcessed: true,
      message: 'Payment already verified.',
      payment_id: razorpay_payment_id,
      order_id: razorpay_order_id,
      subscription_tier: 'architect',
    });
  }

  if (order) {
    await db
      .from('payment_orders')
      .update({
        status: 'verified',
        utr_number: razorpay_payment_id,
        verified_by: 'RAZORPAY_STANDARD_CHECKOUT',
        verified_at: new Date().toISOString(),
      })
      .eq('order_id', razorpay_order_id)
      .in('status', ['pending', 'awaiting_verification']);
  }

  const { periodEnd } = await grantSubscriptionAccess({
    db,
    userId: reqUser.userId,
    plan,
    billingCycle,
    paymentId: razorpay_payment_id,
    orderId: razorpay_order_id,
  });

  return NextResponse.json({
    success: true,
    message: 'Payment verified successfully. Premium access activated!',
    payment_id: razorpay_payment_id,
    order_id: razorpay_order_id,
    subscription_tier: 'architect',
    period_end: periodEnd,
  });
}

async function handleRazorpaySubscriptionVerification(reqUser: { userId: string }, body: Record<string, unknown>) {
  const parsed = RazorpaySubscriptionVerifySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid subscription verification details.' }, { status: 400 });
  }

  if (!isRazorpayGatewayConfigured() || !isServiceRoleConfigured()) {
    return NextResponse.json({ error: 'Server payment configuration error' }, { status: 503 });
  }

  const { razorpay_subscription_id, razorpay_payment_id, razorpay_signature } = parsed.data;
  if (!subscriptionSignatureOk(razorpay_payment_id, razorpay_subscription_id, razorpay_signature)) {
    await reportPaymentAlert(
      'SUBSCRIPTION_VERIFY_BAD_SIGNATURE',
      'Rejected subscription verification with invalid signature',
      { subscriptionId: razorpay_subscription_id, userId: reqUser.userId },
      'warning'
    );
    return NextResponse.json({ success: false, error: 'Subscription signature mismatch.' }, { status: 400 });
  }

  const sub = await fetchRazorpaySubscription(razorpay_subscription_id).catch(() => null);
  if (!sub) {
    return NextResponse.json({ error: 'Subscription not found.' }, { status: 404 });
  }

  const subOwner = sub.notes?.userId || sub.notes?.user_id;
  if (subOwner && subOwner !== reqUser.userId) {
    return NextResponse.json({ error: 'Forbidden: subscription belongs to another user.' }, { status: 403 });
  }

  const plan: PaymentPlan = sub.notes?.plan === 'mentorship' ? 'mentorship' : 'pro';
  const billingCycle: BillingCycle = sub.notes?.billingCycle === 'annual' ? 'annual' : 'monthly';
  const expectedAmountPaise = Number(sub.notes?.expectedAmountPaise || PLAN_CATALOG[plan][billingCycle].amountPaise);

  const gatewayCheck = await verifyRazorpayPaymentAtGateway({
    paymentId: razorpay_payment_id,
    expectedAmountPaise,
    expectedUserId: reqUser.userId,
  });

  if (!gatewayCheck.ok) {
    await reportPaymentAlert(
      'SUBSCRIPTION_GATEWAY_CHECK_FAILED',
      'Razorpay gateway verification rejected subscription payment',
      { subscriptionId: razorpay_subscription_id, userId: reqUser.userId, reason: gatewayCheck.error }
    );
    return NextResponse.json({ success: false, error: gatewayCheck.error }, { status: 400 });
  }

  const db = createServiceRoleClient();
  const claim = await claimPaymentEvent(
    db,
    `razorpay:subscription_verify:${razorpay_payment_id}`,
    'subscription.verify',
    {
      subscriptionId: razorpay_subscription_id,
      userId: reqUser.userId,
    }
  );
  if (claim.alreadyProcessed) {
    return NextResponse.json({
      success: true,
      alreadyProcessed: true,
      message: 'Subscription already verified.',
      subscription_id: razorpay_subscription_id,
      subscription_tier: 'architect',
    });
  }

  const periodEndIso =
    typeof sub.current_end === 'number' && sub.current_end > 0
      ? new Date(sub.current_end * 1000).toISOString()
      : computeSubscriptionPeriodEnd(billingCycle);

  const { periodEnd } = await grantSubscriptionAccess({
    db,
    userId: reqUser.userId,
    plan,
    billingCycle,
    subscriptionId: razorpay_subscription_id,
    paymentId: razorpay_payment_id,
    periodEndIso,
  });

  return NextResponse.json({
    success: true,
    message: 'Subscription verified and activated.',
    subscription_id: razorpay_subscription_id,
    payment_id: razorpay_payment_id,
    subscription_tier: 'architect',
    period_end: periodEnd,
  });
}

export async function POST(req: Request) {
  try {
    let body: Record<string, unknown>;
    try {
      body = (await req.json()) as Record<string, unknown>;
    } catch {
      return new NextResponse('Invalid JSON payload', { status: 400 });
    }

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return new NextResponse('Invalid JSON payload', { status: 400 });
    }

    // Route between Admin UTR review and Customer Razorpay Checkout verification
    if ('approved' in body || ('orderId' in body && !('razorpay_order_id' in body))) {
      return await handleAdminManualVerification(body);
    }

    const auth = await requireUser({ mode: 'api' });
    if (!auth.ok) return auth.response;

    if ('razorpay_subscription_id' in body) {
      return await handleRazorpaySubscriptionVerification({ userId: auth.userId }, body);
    }

    return await handleRazorpayOrderVerification({ userId: auth.userId }, body);
  } catch (error) {
    console.error('[PAYMENTS_VERIFY_ERROR]', error);
    await reportPaymentAlert(
      'PAYMENTS_VERIFY_EXCEPTION',
      'Unexpected exception in /api/payments/verify',
      { error: error instanceof Error ? error.message : String(error) }
    );
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
