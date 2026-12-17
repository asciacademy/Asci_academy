import { NextResponse } from 'next/server';
import { z } from 'zod';
import { requireUser } from '@/lib/auth';
import { submitOrderUtr } from '@/lib/supabase-payments';

export const dynamic = 'force-dynamic';

const SubmitUtrSchema = z.object({
  orderId: z.string().trim().min(1, 'Missing orderId').max(120),
  utrNumber: z
    .string()
    .trim()
    .regex(/^[A-Za-z0-9]{8,40}$/, 'Enter a valid 8-40 character alphanumeric UTR reference number.')
    .refine((val) => !val.toUpperCase().startsWith('UPI_DIRECT_'), {
      message: 'Synthetic UTR placeholders are not permitted. Please enter your actual UPI UTR reference number.',
    }),
});

export async function POST(req: Request) {
  const auth = await requireUser({ mode: 'api' });
  if (!auth.ok) return auth.response;

  let rawBody: unknown;
  try {
    rawBody = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request body.' }, { status: 400 });
  }

  const parsed = SubmitUtrSchema.safeParse(rawBody);
  if (!parsed.success) {
    const firstErr = parsed.error.issues[0]?.message || 'Invalid UTR submission.';
    return NextResponse.json({ error: firstErr }, { status: 400 });
  }

  try {
    const result = await submitOrderUtr({
      orderId: parsed.data.orderId,
      userId: auth.userId,
      utrNumber: parsed.data.utrNumber,
    });

    if (!result.ok) {
      const statusMap: Record<typeof result.code, number> = {
        NOT_FOUND: 404,
        FORBIDDEN: 403,
        DUPLICATE_UTR: 409,
        ALREADY_SUBMITTED: 409,
      };
      return NextResponse.json({ error: result.message }, { status: statusMap[result.code] });
    }

    // A UTR submission always remains "pending" until an admin explicitly approves or rejects it.
    return NextResponse.json({
      success: true,
      status: 'pending',
      orderId: result.order.orderId,
      utrNumber: result.order.utrNumber,
      message: 'UTR submitted and is pending admin verification.',
    });
  } catch (error) {
    console.error('[PAYMENTS_UTR_ERROR]', error);
    return NextResponse.json({ error: 'Failed to submit UTR reference.' }, { status: 500 });
  }
}
