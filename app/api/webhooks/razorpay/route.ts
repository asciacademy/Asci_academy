import type { SupabaseClient } from '@supabase/supabase-js';
import {
  adminDb,
  claimPaymentEvent,
  getPaymentEnv,
  grantSubscriptionAccess,
  markPassPaid,
  revokeSubscriptionAccess,
  webhookSignatureOk,
} from '@/lib/payments';
import { computeSubscriptionPeriodEnd, type BillingCycle, type PaymentPlan } from '@/lib/payment-catalog';
import { isServiceRoleConfigured } from '@/lib/supabase/service';
import { reportPaymentAlert } from '@/lib/monitoring';

export const dynamic = 'force-dynamic';

interface WebhookPaymentEntity {
  id?: string;
  order_id?: string | null;
  amount?: number;
  currency?: string;
  notes?: Record<string, string>;
}

interface WebhookSubscriptionEntity {
  id?: string;
  current_end?: number | null;
  notes?: Record<string, string>;
}

interface WebhookRefundEntity {
  id?: string;
  payment_id?: string;
}

interface RazorpayWebhookPayload {
  event?: string;
  payload?: {
    payment?: { entity?: WebhookPaymentEntity };
    subscription?: { entity?: WebhookSubscriptionEntity };
    refund?: { entity?: WebhookRefundEntity };
  };
}

async function resolveUserIdForSubscription(
  db: SupabaseClient,
  subscription: WebhookSubscriptionEntity
): Promise<string | null> {
  const notedUserId = subscription.notes?.userId || subscription.notes?.user_id;
  if (notedUserId) return notedUserId;

  if (!subscription.id) return null;
  const { data } = await db
    .from('profiles')
    .select('id')
    .eq('razorpay_subscription_id', subscription.id)
    .maybeSingle();
  return (data as { id?: string } | null)?.id ?? null;
}

export async function POST(request: Request) {
  const { webhookSecret } = getPaymentEnv();
  if (!webhookSecret || !isServiceRoleConfigured()) {
    return new Response('payments disabled', { status: 503 });
  }

  const rawBody = await request.text();
  const signature = request.headers.get('x-razorpay-signature') ?? '';
  if (!webhookSignatureOk(rawBody, signature)) {
    await reportPaymentAlert(
      'WEBHOOK_BAD_SIGNATURE',
      'Rejected Razorpay webhook with invalid HMAC signature',
      { path: '/api/webhooks/razorpay' },
      'warning'
    );
    return new Response('bad signature', { status: 400 });
  }

  let body: RazorpayWebhookPayload;
  try {
    body = JSON.parse(rawBody) as RazorpayWebhookPayload;
  } catch {
    return new Response('invalid payload', { status: 400 });
  }

  const event = body?.event ?? '';
  if (!event) {
    return new Response('missing event', { status: 400 });
  }

  const payment = body?.payload?.payment?.entity;
  const subscription = body?.payload?.subscription?.entity;
  const refund = body?.payload?.refund?.entity;

  const db = adminDb();
  const headerEventId = request.headers.get('x-razorpay-event-id')?.trim();
  const entityId = refund?.id ?? payment?.id ?? subscription?.id ?? 'unknown';
  const eventKey = headerEventId ? `rzp_evt:${headerEventId}` : `rzp:${event}:${entityId}`;

  const claim = await claimPaymentEvent(db, eventKey, event, {
    orderId: payment?.order_id ?? null,
    paymentId: payment?.id ?? null,
    subscriptionId: subscription?.id ?? null,
  });
  if (claim.alreadyProcessed) {
    return new Response('ok (already processed)', { status: 200 });
  }

  switch (event) {
    case 'payment.captured':
    case 'order.paid': {
      if (!payment?.id) break;
      if ((payment.currency || '').toUpperCase() !== 'INR') {
        await reportPaymentAlert(
          'WEBHOOK_INVALID_CURRENCY',
          'Rejected Razorpay payment webhook with non-INR currency',
          { event, orderId: payment.order_id ?? null, currency: payment.currency ?? null },
          'warning'
        );
        return new Response('invalid currency', { status: 400 });
      }
      const paidPaise = Math.round(Number(payment.amount ?? 0));

      if (payment.order_id) {
        // 1. Check Course Pass purchase
        const { data: pass } = await db
          .from('course_passes')
          .select('id, user_id, amount_paise, status')
          .eq('razorpay_order_id', payment.order_id)
          .maybeSingle();

        if (pass) {
          if (Math.round(Number(pass.amount_paise)) !== paidPaise) {
            await reportPaymentAlert(
              'WEBHOOK_PASS_AMOUNT_MISMATCH',
              'Razorpay course pass payment amount did not match server record',
              { event, orderId: payment.order_id, expectedPaise: Math.round(Number(pass.amount_paise)), paidPaise }
            );
            return new Response('amount mismatch', { status: 400 });
          }
          if (pass.status !== 'paid') {
            await markPassPaid(payment.order_id, payment.id, pass.user_id, paidPaise);
          }
          break;
        }

        // 2. Check Subscription / Membership payment_orders row
        const { data: order } = await db
          .from('payment_orders')
          .select('order_id, user_id, plan, billing_cycle, amount_inr, status')
          .eq('order_id', payment.order_id)
          .maybeSingle();

        if (order) {
          const expectedPaise = Math.round(Number(order.amount_inr) * 100);
          if (expectedPaise !== paidPaise) {
            await reportPaymentAlert(
              'WEBHOOK_ORDER_AMOUNT_MISMATCH',
              'Razorpay order payment amount did not match server record',
              { event, orderId: payment.order_id, expectedPaise, paidPaise }
            );
            return new Response('amount mismatch', { status: 400 });
          }
          if (order.status !== 'verified') {
            const { data: updatedOrder } = await db
              .from('payment_orders')
              .update({
                status: 'verified',
                utr_number: payment.id,
                verified_by: 'RAZORPAY_WEBHOOK',
                verified_at: new Date().toISOString(),
              })
              .eq('order_id', payment.order_id)
              .in('status', ['pending', 'awaiting_verification'])
              .select('order_id')
              .maybeSingle();

            if (updatedOrder) {
              const billingCycle: BillingCycle = order.billing_cycle === 'annual' ? 'annual' : 'monthly';
              const plan: PaymentPlan = order.plan === 'mentorship' ? 'mentorship' : 'pro';
              await grantSubscriptionAccess({
                db,
                userId: order.user_id,
                plan,
                billingCycle,
                paymentId: payment.id,
                orderId: payment.order_id,
              });
            }
          }
        }
      }
      break;
    }

    case 'payment.failed': {
      if (payment?.order_id) {
        await db
          .from('course_passes')
          .update({ status: 'failed' })
          .eq('razorpay_order_id', payment.order_id)
          .eq('status', 'created');
      }
      break;
    }

    case 'subscription.authenticated':
    case 'subscription.activated':
    case 'subscription.charged': {
      if (!subscription?.id) break;
      if (payment && (payment.currency || '').toUpperCase() !== 'INR') {
        return new Response('invalid currency', { status: 400 });
      }
      const userId = await resolveUserIdForSubscription(db, subscription);
      if (!userId) break;

      const billingCycle: BillingCycle = subscription.notes?.billingCycle === 'annual' ? 'annual' : 'monthly';
      const plan: PaymentPlan = subscription.notes?.plan === 'mentorship' ? 'mentorship' : 'pro';
      const periodEndIso =
        typeof subscription.current_end === 'number' && subscription.current_end > 0
          ? new Date(subscription.current_end * 1000).toISOString()
          : computeSubscriptionPeriodEnd(billingCycle);

      await grantSubscriptionAccess({
        db,
        userId,
        plan,
        billingCycle,
        subscriptionId: subscription.id,
        paymentId: payment?.id ?? null,
        periodEndIso,
      });
      break;
    }

    case 'subscription.halted':
    case 'subscription.pending': {
      if (!subscription?.id) break;
      const userId = await resolveUserIdForSubscription(db, subscription);
      if (!userId) break;
      await db
        .from('profiles')
        .update({ subscription_status: 'halted' })
        .eq('id', userId);
      break;
    }

    case 'subscription.cancelled':
    case 'subscription.completed':
    case 'subscription.expired': {
      if (!subscription?.id) break;
      const userId = await resolveUserIdForSubscription(db, subscription);
      if (!userId) break;
      await revokeSubscriptionAccess({
        db,
        userId,
        status: event === 'subscription.expired' ? 'expired' : 'cancelled',
        tier: 'free',
      });
      break;
    }

    case 'refund.processed':
    case 'payment.refunded': {
      const paymentId = refund?.payment_id ?? payment?.id;
      if (!paymentId) break;

      await db
        .from('course_passes')
        .update({ status: 'refunded' })
        .eq('razorpay_payment_id', paymentId)
        .eq('status', 'paid');

      const { data: refundedOrder } = await db
        .from('payment_orders')
        .update({
          status: 'rejected',
          verified_by: 'RAZORPAY_REFUND_WEBHOOK',
          verified_at: new Date().toISOString(),
        })
        .eq('utr_number', paymentId)
        .eq('status', 'verified')
        .select('user_id')
        .maybeSingle();

      if (refundedOrder?.user_id) {
        await revokeSubscriptionAccess({
          db,
          userId: refundedOrder.user_id,
          status: 'cancelled',
          tier: 'free',
        });
      }
      break;
    }
  }

  return new Response('ok', { status: 200 });
}
