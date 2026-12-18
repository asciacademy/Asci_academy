import { NextResponse } from "next/server"
import { z } from "zod"
import { executeJavaOnServer } from "@/lib/execution/java-adapter"
import { buildRateLimitKey, checkRateLimit, rateLimitExceededResponse } from "@/lib/rate-limit"
import { createClient } from "@/utils/supabase/server"

const JavaExecutionSchema = z.object({
  code: z.string().min(1, "Java source code is required").max(32_000, "Java source code is too large"),
  stdin: z.string().max(4000).optional(),
  expectedOutput: z.string().max(4000).optional(),
  timeoutMs: z.number().int().min(500).max(5000).optional(),
})

export async function POST(req: Request) {
  let rawBody: unknown
  try {
    rawBody = await req.json()
  } catch {
    return NextResponse.json({ error: "Invalid JSON request body" }, { status: 400 })
  }

  const parsed = JavaExecutionSchema.safeParse(rawBody)
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid Java execution payload" },
      { status: 400 }
    )
  }

  let userId: string | undefined
  try {
    const supabase = await createClient()
    const { data } = await supabase.auth.getUser()
    userId = data?.user?.id
  } catch {
    // Allow unauthenticated rate-limited request to receive the honest unavailable/configured response
  }

  const rate = checkRateLimit(
    { bucket: "java-execution", maxRequests: 15, windowMs: 60_000 },
    buildRateLimitKey(req, userId)
  )
  if (!rate.allowed) {
    return rateLimitExceededResponse(rate, "Java execution rate limit reached. Please wait before retrying.")
  }

  const result = await executeJavaOnServer(parsed.data)
  return NextResponse.json(result, { status: result.status === "unavailable" ? 503 : 200 })
}
