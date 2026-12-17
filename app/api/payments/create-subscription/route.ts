import { NextResponse } from 'next/server';
import { z } from 'zod';
import { requireUser } from '@/lib/auth';
import {
  getRazorpaySubscriptionPlanId,
  resolveServerPlanPricing,
  type BillingCycle,
  type PaymentPlan,
} from '@/lib/payment-catalog';
import {
  createRazorpaySubscription,
  getRazorpayKeyId,
  isRazorpayGatewayConfigured,
} from '@/lib/payments';
import { isServiceRoleConfigured } from '@/lib/supabase/service';

export const dynamic = 'force-dynamic';

const CreateSubscriptionSchema = z.object({
  plan: z.enum(['pro', 'mentorship']).default('pro'),
  billing_cycle: z.enum(['monthly', 'annual']).optional(),
  billingCycle: z.enum(['monthly', 'annual']).optional(),
  total_count: z.number().int().min(1).max(60).optional(),
});

const FORBIDDEN_PRICE_FIELDS = ['amount', 'amountINR', 'amountPaise', 'price', 'planId', 'plan_id'];

export async function POST(req: Request) {
  const auth = await requireUser({ mode: 'api' });
  if (!auth.ok) return auth.response;

  let rawBody: Record<string, unknown>;
  try {
    rawBody = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request body.' }, { status: 400 });
  }

  if (!rawBody || typeof rawBody !== 'object' || Array.isArray(rawBody)) {
    return NextResponse.json({ error: 'Invalid request payload.' }, { status: 400 });
  }

  const tamperedField = FORBIDDEN_PRICE_FIELDS.find((key) => key in rawBody && rawBody[key] !== undefined);
  if (tamperedField) {
    return NextResponse.json(
      { error: `Client-supplied field "${tamperedField}" is not allowed; subscription plans are resolved on the server.` },
      { status: 400 }
    );
  }

  const parsed = CreateSubscriptionSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Invalid subscription request.', details: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  if (!isRazorpayGatewayConfigured() || !isServiceRoleConfigured()) {
    return NextResponse.json(
      { error: 'Razorpay subscriptions are not configured on the server.' },
      { status: 503 }
    );
  }

  const plan: PaymentPlan = parsed.data.plan;
  const billingCycle: BillingCycle = parsed.data.billing_cycle ?? parsed.data.billingCycle ?? 'monthly';
  const razorpayPlanId = getRazorpaySubscriptionPlanId(plan, billingCycle);
  if (!razorpayPlanId) {
    return NextResponse.json(
      { error: 'Razorpay subscription plan ID is not configured for this tier.' },
      { status: 503 }
    );
  }

  const { pricing, error: pricingError } = await resolveServerPlanPricing({ plan, billingCycle });
  if (pricingError || !pricing) {
    return NextResponse.json({ error: pricingError || 'Invalid plan pricing.' }, { status: 400 });
  }

  try {
    const subscription = await createRazorpaySubscription({
      planId: razorpayPlanId,
      totalCount: parsed.data.total_count ?? (billingCycle === 'annual' ? 5 : 12),
      notes: {
        userId: auth.userId,
        user_id: auth.userId,
        userEmail: auth.email || '',
        plan,
        billingCycle,
        expectedAmountPaise: String(pricing.finalAmountPaise),
      },
    });

    return NextResponse.json({
      subscription_id: subscription.id,
      subscriptionId: subscription.id,
      plan,
      billingCycle,
      amount: pricing.finalAmountPaise,
      amountINR: pricing.finalAmountINR,
      currency: 'INR',
      key_id: getRazorpayKeyId(),
      keyId: getRazorpayKeyId(),
      shortUrl: subscription.short_url ?? null,
    });
  } catch (err) {
    console.error('[PAYMENTS_CREATE_SUBSCRIPTION_ERROR]', err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to create Razorpay subscription.' },
      { status: 502 }
    );
  }
}
