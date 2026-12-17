import { NextResponse } from 'next/server';
import { z } from 'zod';
import { requireUser } from '@/lib/auth';
import {
  cancelRazorpaySubscription,
  isRazorpayGatewayConfigured,
  revokeSubscriptionAccess,
} from '@/lib/payments';
import { createServiceRoleClient, isServiceRoleConfigured } from '@/lib/supabase/service';

export const dynamic = 'force-dynamic';

const CancelSubscriptionSchema = z
  .object({
    cancelAtCycleEnd: z.boolean().optional(),
  })
  .optional();

export async function POST(req: Request) {
  const auth = await requireUser({ mode: 'api' });
  if (!auth.ok) return auth.response;

  let cancelAtCycleEnd = false;
  try {
    const rawText = await req.text();
    if (rawText.trim()) {
      const parsed = CancelSubscriptionSchema.safeParse(JSON.parse(rawText));
      if (!parsed.success) {
        return NextResponse.json({ error: 'Invalid cancellation request payload.' }, { status: 400 });
      }
      cancelAtCycleEnd = Boolean(parsed.data?.cancelAtCycleEnd);
    }
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request body.' }, { status: 400 });
  }

  if (!isServiceRoleConfigured()) {
    return NextResponse.json({ error: 'Server storage configuration error.' }, { status: 503 });
  }

  const db = createServiceRoleClient();

  try {
    const { data: profile, error: profileErr } = await db
      .from('profiles')
      .select('razorpay_subscription_id, subscription_status, subscription_tier')
      .eq('id', auth.userId)
      .maybeSingle();

    if (profileErr || !profile) {
      return NextResponse.json({ error: 'Could not load subscription record.' }, { status: 404 });
    }

    const rzpSubId = (profile as { razorpay_subscription_id?: string | null }).razorpay_subscription_id;
    if (rzpSubId && isRazorpayGatewayConfigured()) {
      try {
        await cancelRazorpaySubscription(rzpSubId, cancelAtCycleEnd);
      } catch (err) {
        const msg = err instanceof Error ? err.message.toLowerCase() : '';
        // Ignore if Razorpay reports subscription is already cancelled/completed
        if (!msg.includes('already') && !msg.includes('cancelled') && !msg.includes('completed')) {
          return NextResponse.json(
            { error: 'Could not cancel subscription with payment gateway. Please try again.' },
            { status: 502 }
          );
        }
      }
    }

    await revokeSubscriptionAccess({
      db,
      userId: auth.userId,
      status: 'cancelled',
      tier: 'free',
    });

    return NextResponse.json({ success: true, status: 'cancelled' });
  } catch (error) {
    console.error('[PAYMENTS_CANCEL_ERROR]', error);
    return NextResponse.json({ error: 'Failed to cancel subscription.' }, { status: 500 });
  }
}
