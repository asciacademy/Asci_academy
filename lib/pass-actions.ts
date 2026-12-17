'use server';

import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { requireProfile } from '@/lib/auth';
import {
  adminDb,
  checkoutSignatureOk,
  claimPaymentEvent,
  createRazorpayOrder,
  getRazorpayKeyId,
  isPaymentsConfigured,
  markPassPaid,
  verifyRazorpayPaymentAtGateway,
} from '@/lib/payments';

const StartCoursePassSchema = z.object({
  courseId: z.string().uuid('Invalid course id.'),
});

const ConfirmCoursePassSchema = z.object({
  orderId: z.string().min(1).max(120),
  paymentId: z.string().min(1).max(120),
  signature: z.string().min(1).max(256),
});

export type PassOrder = {
  orderId: string;
  amount: number;
  keyId: string;
  courseTitle: string;
  name: string;
  email: string;
};

/** Step 1: create a Razorpay order for the course's price (read from the DB, never from the browser). */
export async function startCoursePass(courseId: string): Promise<{ order?: PassOrder; error?: string }> {
  const parsed = StartCoursePassSchema.safeParse({ courseId });
  if (!parsed.success) return { error: 'Invalid course.' };

  if (!isPaymentsConfigured()) return { error: 'Payments are not set up yet.' };
  const { supabase, profile } = await requireProfile();

  const { data: course } = await supabase
    .from('courses')
    .select('id, title, status, price_paise')
    .eq('id', parsed.data.courseId)
    .maybeSingle();
  if (!course || course.status !== 'published') return { error: 'This course is not available.' };
  if (!course.price_paise || Number(course.price_paise) <= 0) {
    return { error: 'This course has no Course Pass price yet.' };
  }

  const { data: existing } = await supabase
    .from('course_passes')
    .select('id')
    .eq('course_id', parsed.data.courseId)
    .eq('user_id', profile.id)
    .eq('status', 'paid')
    .maybeSingle();
  if (existing) return { error: 'You already have the Course Pass for this course.' };

  try {
    const order = await createRazorpayOrder(course.price_paise, `pass_${Date.now()}`, {
      course_id: parsed.data.courseId,
      user_id: profile.id,
      userId: profile.id,
    });
    const { error } = await adminDb().from('course_passes').insert({
      user_id: profile.id,
      course_id: parsed.data.courseId,
      status: 'created',
      source: 'payment',
      amount_paise: course.price_paise,
      razorpay_order_id: order.id,
    });
    if (error) return { error: 'Could not start the payment. Please try again.' };
    return {
      order: {
        orderId: order.id,
        amount: order.amount,
        keyId: getRazorpayKeyId(),
        courseTitle: course.title,
        name: profile.full_name ?? '',
        email: profile.email ?? '',
      },
    };
  } catch {
    return { error: 'Could not reach the payment provider. Please try again.' };
  }
}

/** Step 2: Checkout's success handler. Verifies HMAC signature, Razorpay amount/currency/owner, and idempotency. */
export async function confirmCoursePass(
  orderId: string,
  paymentId: string,
  signature: string
): Promise<{ ok?: boolean; error?: string }> {
  const parsed = ConfirmCoursePassSchema.safeParse({ orderId, paymentId, signature });
  if (!parsed.success) return { error: 'Invalid payment verification details.' };

  if (!isPaymentsConfigured()) return { error: 'Payments are not set up yet.' };
  const { profile } = await requireProfile();

  if (!checkoutSignatureOk(parsed.data.orderId, parsed.data.paymentId, parsed.data.signature)) {
    return { error: 'We could not verify this payment. If you were charged, it will be confirmed shortly.' };
  }

  try {
    const db = adminDb();
    const { data: pass } = await db
      .from('course_passes')
      .select('id, user_id, amount_paise, status')
      .eq('razorpay_order_id', parsed.data.orderId)
      .maybeSingle();

    if (!pass || pass.user_id !== profile.id) {
      return { error: 'Order ownership verification failed.' };
    }

    if (pass.status === 'paid') {
      return { ok: true };
    }

    const gatewayCheck = await verifyRazorpayPaymentAtGateway({
      orderId: parsed.data.orderId,
      paymentId: parsed.data.paymentId,
      expectedAmountPaise: Number(pass.amount_paise),
      expectedUserId: profile.id,
    });
    if (!gatewayCheck.ok) {
      return { error: gatewayCheck.error };
    }

    const claim = await claimPaymentEvent(db, `course_pass:${parsed.data.paymentId}`, 'course_pass.verify', {
      orderId: parsed.data.orderId,
      userId: profile.id,
    });
    if (claim.alreadyProcessed) {
      return { ok: true };
    }

    await markPassPaid(parsed.data.orderId, parsed.data.paymentId, profile.id, Number(pass.amount_paise));
  } catch {
    return { error: 'Payment received but not saved yet. It will be confirmed shortly.' };
  }
  revalidatePath('/', 'layout');
  return { ok: true };
}
