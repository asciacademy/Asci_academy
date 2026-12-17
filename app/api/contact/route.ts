import { NextResponse } from 'next/server';
import { z } from 'zod';
import { sendMail } from '@/lib/mailer';
import { buildRateLimitKey, checkRateLimit, rateLimitExceededResponse } from '@/lib/rate-limit';

const ContactSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name').max(120),
  email: z.string().trim().email('Please enter a valid email address').max(160),
  subject: z.string().trim().min(2, 'Please enter a subject').max(180),
  message: z.string().trim().min(10, 'Message must be at least 10 characters').max(4000),
});

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function POST(request: Request) {
  try {
    const rate = checkRateLimit(
      { bucket: 'contact-form', maxRequests: 5, windowMs: 10 * 60_000 },
      buildRateLimitKey(request)
    );
    if (!rate.allowed) {
      return rateLimitExceededResponse(rate, 'Too many contact requests submitted. Please wait before trying again.');
    }

    const raw = await request.json().catch(() => null);
    const parsed = ContactSchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid contact details.' },
        { status: 400 },
      );
    }

    const { name, email, subject, message } = parsed.data;
    const supportEmail = process.env.SUPPORT_EMAIL || 'support@asci.academy';

    await sendMail({
      to: supportEmail,
      subject: `[ASCI Contact] ${subject}`,
      html: `
        <div style="font-family:Inter,system-ui,sans-serif;color:#0F172A;line-height:1.6;">
          <h2 style="margin:0 0 12px;">New ASCI Academy Inquiry</h2>
          <p style="margin:0 0 6px;"><strong>From:</strong> ${escapeHtml(name)} (${escapeHtml(email)})</p>
          <p style="margin:0 0 16px;"><strong>Subject:</strong> ${escapeHtml(subject)}</p>
          <div style="padding:14px;border:1px solid #E2E8F0;border-radius:8px;background:#F8FAFC;white-space:pre-wrap;">${escapeHtml(message)}</div>
        </div>
      `,
    });

    return NextResponse.json({
      success: true,
      delivered: Boolean(process.env.SMTP_USER && process.env.SMTP_PASS),
    });
  } catch (err) {
    console.error('[API:contact] error:', err);
    return NextResponse.json(
      { error: 'Unable to send your message right now. Please email support@asci.academy.' },
      { status: 500 },
    );
  }
}
