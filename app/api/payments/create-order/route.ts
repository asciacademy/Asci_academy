import { randomUUID } from 'node:crypto';
import { NextResponse } from 'next/server';
import { z } from 'zod';
import { requireUser } from '@/lib/auth';
import { createPaymentOrder } from '@/lib/supabase-payments';
import { createServiceRoleClient, isServiceRoleConfigured } from '@/lib/supabase/service';
import {
  resolveServerPlanPricing,
  type BillingCycle,
  type PaymentPlan,
} from '@/lib/payment-catalog';
import {
  createRazorpayOrder,
  getRazorpayKeyId,
  isRazorpayGatewayConfigured,
} from '@/lib/payments';

export const dynamic = 'force-dynamic';

const CreateOrderSchema = z.object({
  plan: z.enum(['pro', 'mentorship']).default('pro'),
  billing_cycle: z.enum(['monthly', 'annual']).optional(),
  billingCycle: z.enum(['monthly', 'annual']).optional(),
  couponCode: z.string().trim().min(2).max(40).optional(),
  paymentMethod: z.enum(['razorpay', 'upi_qr']).optional(),
});

const FORBIDDEN_PRICE_FIELDS = [
  'amount',
  'amountINR',
  'amount_inr',
  'amountPaise',
  'amountInPaise',
  'amount_paise',
  'price',
  'discount',
  'discountINR',
];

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

  // Reject any attempt to tamper with price on the client
  const tamperedField = FORBIDDEN_PRICE_FIELDS.find((key) => key in rawBody && rawBody[key] !== undefined);
  if (tamperedField) {
    return NextResponse.json(
      { error: `Client-supplied price field "${tamperedField}" is not accepted. Pricing is computed on the server.` },
      { status: 400 }
    );
  }

  const parsed = CreateOrderSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Invalid plan or billing_cycle.', details: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  const plan: PaymentPlan = parsed.data.plan;
  const billingCycle: BillingCycle = parsed.data.billing_cycle ?? parsed.data.billingCycle ?? 'monthly';
  const db = isServiceRoleConfigured() ? createServiceRoleClient() : undefined;

  const { pricing, error: pricingError } = await resolveServerPlanPricing({
    plan,
    billingCycle,
    couponCode: parsed.data.couponCode ?? null,
    db,
  });

  if (pricingError || !pricing) {
    return NextResponse.json({ error: pricingError || 'Invalid pricing configuration.' }, { status: 400 });
  }

  const { entry, finalAmountINR, finalAmountPaise } = pricing;
  const upiId = (process.env.NEXT_PUBLIC_UPI_ID || 'asci.academy@upi').trim();
  const upiName = (process.env.NEXT_PUBLIC_UPI_NAME || 'ASCI Academy').trim();

  const gatewayReady = isRazorpayGatewayConfigured();
  if (!gatewayReady && parsed.data.paymentMethod !== 'upi_qr') {
    return NextResponse.json(
      { error: 'Payment gateway not configured. Please contact support or use Direct UPI QR.' },
      { status: 503 }
    );
  }

  try {
    let orderId: string;
    let receipt: string | undefined;

    if (gatewayReady) {
      receipt = `rcpt_${randomUUID().slice(0, 10)}`;
      const rzpOrder = await createRazorpayOrder(finalAmountPaise, receipt, {
        userId: auth.userId,
        user_id: auth.userId,
        userEmail: auth.email || '',
        plan,
        billingCycle,
        couponCode: pricing.couponCode || '',
        expectedAmountPaise: String(finalAmountPaise),
      });
      orderId = rzpOrder.id;
    } else {
      orderId = `upi_ord_${randomUUID().replace(/-/g, '').slice(0, 18)}`;
      receipt = orderId;
    }

    const upiDeepLink = `upi://pay?pa=${upiId}&pn=${encodeURIComponent(upiName)}&am=${finalAmountINR}&cu=INR&tn=${encodeURIComponent(
      `ASCI ${entry.planTitle} - ${orderId.slice(0, 10)}`
    )}`;

    await createPaymentOrder({
      orderId,
      userId: auth.userId,
      userEmail: auth.email ?? '',
      plan,
      billingCycle,
      amountINR: finalAmountINR,
      status: 'pending',
      upiId,
      createdAt: new Date().toISOString(),
    });

    const keyId = gatewayReady ? getRazorpayKeyId() : '';

    return NextResponse.json({
      order_id: orderId,
      orderId,
      razorpayOrderId: gatewayReady ? orderId : '',
      razorpayEnabled: gatewayReady,
      amount: finalAmountPaise,
      amountINR: finalAmountINR,
      amountInPaise: finalAmountPaise,
      originalAmountINR: entry.originalAmountINR,
      discountINR: entry.discountINR + pricing.couponDiscountINR,
      currency: 'INR',
      receipt,
      key_id: keyId,
      keyId,
      isDemo: false,
      plan,
      planTitle: entry.planTitle,
      description: entry.description,
      billingCycle,
      couponCode: pricing.couponCode,
      upiDeepLink,
      upiId,
      upiName,
      user: {
        name: auth.profile?.full_name || 'Student',
        email: auth.email || '',
      },
    });
  } catch (err) {
    console.error('[PAYMENTS_CREATE_ORDER_ERROR]', err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to create payment order.' },
      { status: 500 }
    );
  }
}
