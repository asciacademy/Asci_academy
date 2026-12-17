import 'server-only';
import { createHmac, timingSafeEqual } from 'node:crypto';
import type { SupabaseClient } from '@supabase/supabase-js';
import { createServiceRoleClient, isServiceRoleConfigured } from '@/lib/supabase/service';
import { computeSubscriptionPeriodEnd, type BillingCycle, type PaymentPlan } from '@/lib/payment-catalog';

export interface RazorpayOrderResponse {
  id: string;
  amount: number;
  currency: string;
  receipt?: string;
  status?: string;
  notes?: Record<string, string>;
}

export interface RazorpayPaymentResponse {
  id: string;
  order_id?: string | null;
  amount: number;
  currency: string;
  status: string;
  notes?: Record<string, string>;
}

export interface RazorpaySubscriptionResponse {
  id: string;
  plan_id?: string;
  status: string;
  current_end?: number | null;
  short_url?: string;
  notes?: Record<string, string>;
}

/** Dynamic Razorpay + service-role env lookup so tests with vi.stubEnv resolve cleanly. */
export function getPaymentEnv() {
  const keyId = (process.env.RAZORPAY_KEY_ID || process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || '').trim();
  const keySecret = (process.env.RAZORPAY_KEY_SECRET || '').trim();
  const webhookSecret = (process.env.RAZORPAY_WEBHOOK_SECRET || '').trim();
  const serviceRole = (process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim();
  return { keyId, keySecret, webhookSecret, serviceRole };
}

export function isPaymentsConfigured(): boolean {
  const { keyId, keySecret } = getPaymentEnv();
  return Boolean(keyId && keySecret && !keyId.includes('your_') && isServiceRoleConfigured());
}

export function isRazorpayGatewayConfigured(): boolean {
  const { keyId, keySecret } = getPaymentEnv();
  return Boolean(keyId && keySecret && !keyId.includes('your_'));
}

export function getRazorpayKeyId(): string {
  return getPaymentEnv().keyId;
}

export const paymentsEnabled = isPaymentsConfigured();
export const razorpayKeyId = getRazorpayKeyId();

/** Service-role client: bypasses RLS for server-verified payment & profile mutations. */
export function adminDb(): SupabaseClient {
  return createServiceRoleClient();
}

function razorpayAuthHeader(): string {
  const { keyId, keySecret } = getPaymentEnv();
  if (!keyId || !keySecret) {
    throw new Error('Razorpay credentials are not configured on the server.');
  }
  return `Basic ${Buffer.from(`${keyId}:${keySecret}`).toString('base64')}`;
}

async function razorpayFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`https://api.razorpay.com/v1${path}`, {
    ...init,
    headers: {
      Authorization: razorpayAuthHeader(),
      'Content-Type': 'application/json',
      ...(init?.headers ?? {}),
    },
    cache: 'no-store',
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    const desc = (body as { error?: { description?: string } })?.error?.description;
    throw new Error(desc || `Razorpay API error ${res.status}`);
  }
  return body as T;
}

export async function createRazorpayOrder(
  amountPaise: number,
  receipt: string,
  notes: Record<string, string>
): Promise<RazorpayOrderResponse> {
  const data = await razorpayFetch<RazorpayOrderResponse>('/orders', {
    method: 'POST',
    body: JSON.stringify({
      amount: Math.round(amountPaise),
      currency: 'INR',
      receipt: receipt.slice(0, 40),
      notes,
    }),
  });
  if (!data?.id) throw new Error('Razorpay did not return an order id.');
  return data;
}

export async function fetchRazorpayOrder(orderId: string): Promise<RazorpayOrderResponse> {
  return razorpayFetch<RazorpayOrderResponse>(`/orders/${encodeURIComponent(orderId)}`);
}

export async function fetchRazorpayPayment(paymentId: string): Promise<RazorpayPaymentResponse> {
  return razorpayFetch<RazorpayPaymentResponse>(`/payments/${encodeURIComponent(paymentId)}`);
}

export async function createRazorpaySubscription(params: {
  planId: string;
  totalCount?: number;
  notes?: Record<string, string>;
}): Promise<RazorpaySubscriptionResponse> {
  return razorpayFetch<RazorpaySubscriptionResponse>('/subscriptions', {
    method: 'POST',
    body: JSON.stringify({
      plan_id: params.planId,
      total_count: params.totalCount ?? 12,
      customer_notify: 1,
      notes: params.notes ?? {},
    }),
  });
}

export async function fetchRazorpaySubscription(subscriptionId: string): Promise<RazorpaySubscriptionResponse> {
  return razorpayFetch<RazorpaySubscriptionResponse>(`/subscriptions/${encodeURIComponent(subscriptionId)}`);
}

export async function cancelRazorpaySubscription(
  subscriptionId: string,
  cancelAtCycleEnd = false
): Promise<RazorpaySubscriptionResponse> {
  return razorpayFetch<RazorpaySubscriptionResponse>(
    `/subscriptions/${encodeURIComponent(subscriptionId)}/cancel`,
    {
      method: 'POST',
      body: JSON.stringify({ cancel_at_cycle_end: cancelAtCycleEnd ? 1 : 0 }),
    }
  );
}

function sameHmac(payload: string, secret: string, signature: string): boolean {
  if (!secret || !signature) return false;
  const expected = createHmac('sha256', secret).update(payload).digest('hex');
  return expected.length === signature.length && timingSafeEqual(Buffer.from(expected), Buffer.from(signature));
}

/** Checkout handler signature: HMAC(order_id|payment_id, key secret). */
export function checkoutSignatureOk(orderId: string, paymentId: string, signature: string): boolean {
  return sameHmac(`${orderId}|${paymentId}`, getPaymentEnv().keySecret, signature);
}

/** Subscription Checkout signature: HMAC(payment_id|subscription_id, key secret). */
export function subscriptionSignatureOk(paymentId: string, subscriptionId: string, signature: string): boolean {
  return sameHmac(`${paymentId}|${subscriptionId}`, getPaymentEnv().keySecret, signature);
}

/** Webhook signature: HMAC(raw body, webhook secret). */
export function webhookSignatureOk(rawBody: string, signature: string): boolean {
  return sameHmac(rawBody, getPaymentEnv().webhookSecret, signature);
}

/**
 * Verifies payment amount, currency (INR), status, and user ownership directly
 * against Razorpay's server API.
 */
export async function verifyRazorpayPaymentAtGateway(params: {
  orderId?: string | null;
  paymentId: string;
  expectedAmountPaise: number;
  expectedUserId?: string;
}): Promise<{ ok: true; payment: RazorpayPaymentResponse } | { ok: false; error: string }> {
  let payment: RazorpayPaymentResponse;
  try {
    payment = await fetchRazorpayPayment(params.paymentId);
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'Could not fetch payment from Razorpay.' };
  }

  if (params.orderId && payment.order_id && payment.order_id !== params.orderId) {
    return { ok: false, error: 'Payment does not match order.' };
  }

  if ((payment.currency || '').toUpperCase() !== 'INR') {
    return { ok: false, error: 'Invalid payment currency; expected INR.' };
  }

  if (Math.round(Number(payment.amount)) !== Math.round(params.expectedAmountPaise)) {
    return { ok: false, error: 'Payment amount does not match server order amount.' };
  }

  const allowedStatuses = new Set(['captured', 'authorized', 'paid']);
  if (!allowedStatuses.has((payment.status || '').toLowerCase())) {
    return { ok: false, error: `Payment is not completed (status: ${payment.status || 'unknown'}).` };
  }

  const notedUserId = payment.notes?.userId || payment.notes?.user_id;
  if (params.expectedUserId && notedUserId && notedUserId !== params.expectedUserId) {
    return { ok: false, error: 'Payment ownership mismatch.' };
  }

  return { ok: true, payment };
}

/**
 * Claims an idempotent payment event key in processed_payment_events.
 * If the key was already claimed, returns alreadyProcessed: true.
 */
export async function claimPaymentEvent(
  db: SupabaseClient,
  eventKey: string,
  eventType: string,
  metadata: Record<string, unknown> = {}
): Promise<{ alreadyProcessed: boolean }> {
  try {
    const { error } = await db.from('processed_payment_events').insert({
      event_key: eventKey,
      event_type: eventType,
      metadata,
    });
    if (!error) return { alreadyProcessed: false };
    if (error.code === '23505') return { alreadyProcessed: true };
    // PGRST205 / 42P01 when migration hasn't been applied in a unit test environment:
    // fall through so row-level conditional updates still protect idempotency.
    if (error.code === '42P01' || error.code === 'PGRST205') {
      return { alreadyProcessed: false };
    }
    throw new Error(error.message);
  } catch (err) {
    if (err instanceof Error && err.message.includes('processed_payment_events')) {
      return { alreadyProcessed: false };
    }
    throw err;
  }
}

/** Marks a pass paid. Idempotent: verify and webhook may both arrive. `userId` and `expectedAmountPaise` guard integrity. */
export async function markPassPaid(
  orderId: string,
  paymentId: string,
  userId?: string,
  expectedAmountPaise?: number
) {
  const db = adminDb();
  const { data: existingPass, error: fetchErr } = await db
    .from('course_passes')
    .select('id, user_id, status, amount_paise')
    .eq('razorpay_order_id', orderId)
    .maybeSingle();

  if (fetchErr) throw new Error(fetchErr.message);
  if (!existingPass) throw new Error('Course pass order not found.');
  if (userId && existingPass.user_id !== userId) throw new Error('Forbidden: pass belongs to another user.');
  if (
    expectedAmountPaise !== undefined &&
    Math.round(Number(existingPass.amount_paise)) !== Math.round(expectedAmountPaise)
  ) {
    throw new Error('Course pass payment amount mismatch.');
  }
  if (existingPass.status === 'paid') return;

  let q = db
    .from('course_passes')
    .update({ status: 'paid', razorpay_payment_id: paymentId, paid_at: new Date().toISOString() })
    .eq('razorpay_order_id', orderId)
    .in('status', ['created', 'failed']);
  if (userId) q = q.eq('user_id', userId);
  const { error } = await q;
  if (error) throw new Error(error.message);
}

/** Grants subscription access idempotently via service role DB client. */
export async function grantSubscriptionAccess(params: {
  db: SupabaseClient;
  userId: string;
  plan?: PaymentPlan | string;
  billingCycle: BillingCycle;
  subscriptionId?: string | null;
  paymentId?: string | null;
  orderId?: string | null;
  periodEndIso?: string;
}): Promise<{ periodEnd: string }> {
  const periodEnd = params.periodEndIso || computeSubscriptionPeriodEnd(params.billingCycle);
  const updatePayload: Record<string, string> = {
    subscription_tier: 'architect',
    subscription_status: 'active',
    current_period_end: periodEnd,
  };
  if (params.subscriptionId) {
    updatePayload.razorpay_subscription_id = params.subscriptionId;
  }

  const { error } = await params.db.from('profiles').update(updatePayload).eq('id', params.userId);
  if (error) {
    throw new Error(`Failed to activate subscription: ${error.message}`);
  }

  // Best-effort auth user_metadata sync when running against live Supabase service client
  try {
    const authAdmin = (params.db as unknown as {
      auth?: { admin?: { updateUserById?: (uid: string, opts: Record<string, unknown>) => Promise<unknown> } };
    }).auth?.admin;
    if (typeof authAdmin?.updateUserById === 'function') {
      await authAdmin.updateUserById(params.userId, {
        user_metadata: {
          subscription_tier: 'architect',
          subscription_status: 'active',
          current_period_end: periodEnd,
          ...(params.paymentId ? { last_payment_id: params.paymentId } : {}),
          ...(params.orderId ? { last_order_id: params.orderId } : {}),
        },
      });
    }
  } catch {
    // Non-blocking sync
  }

  return { periodEnd };
}

/** Revokes or cancels subscription access via service role DB client. */
export async function revokeSubscriptionAccess(params: {
  db: SupabaseClient;
  userId: string;
  status?: 'cancelled' | 'expired' | 'halted';
  tier?: 'free';
}): Promise<void> {
  const status = params.status ?? 'cancelled';
  const tier = params.tier ?? 'free';
  const { error } = await params.db
    .from('profiles')
    .update({
      subscription_status: status,
      subscription_tier: tier,
      current_period_end: new Date().toISOString(),
    })
    .eq('id', params.userId);
  if (error) {
    throw new Error(`Failed to revoke subscription: ${error.message}`);
  }
}
