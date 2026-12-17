import { NextRequest, NextResponse } from "next/server"
import { z } from "zod"
import { requireUser } from "@/lib/auth"
import { sendMail, passwordChangedEmail } from "@/lib/mailer"
import { buildRateLimitKey, checkRateLimit, rateLimitExceededResponse } from "@/lib/rate-limit"

const NotifyPasswordChangedSchema = z.object({
  email: z.string().trim().email("Valid email required").max(160),
})

export async function POST(req: NextRequest) {
  try {
    const auth = await requireUser({ mode: "api" })
    if (!auth.ok) return auth.response

    const rate = checkRateLimit(
      { bucket: "notify-password-changed", maxRequests: 5, windowMs: 15 * 60_000 },
      buildRateLimitKey(req, auth.userId)
    )
    if (!rate.allowed) {
      return rateLimitExceededResponse(rate, "Too many notification requests. Please try again later.")
    }

    let rawBody: unknown
    try {
      rawBody = await req.json()
    } catch {
      return NextResponse.json({ error: "Invalid JSON request body" }, { status: 400 })
    }

    const parsed = NotifyPasswordChangedSchema.safeParse(rawBody)
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Email required" },
        { status: 400 }
      )
    }

    const { email } = parsed.data

    // Only allow notifying the authenticated user's own email
    if (!auth.email || email.toLowerCase() !== auth.email.toLowerCase()) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 })
    }

    const time = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })
    await sendMail(passwordChangedEmail({ email, time: `${time} IST` }))

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error("[notify/password-changed]", err)
    return NextResponse.json({ error: "Failed to send notification" }, { status: 500 })
  }
}
