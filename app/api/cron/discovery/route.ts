import { timingSafeEqual } from "node:crypto"
import { NextRequest, NextResponse } from "next/server"
import { z } from "zod"
import {
  runDiscoveryCycle,
  triggerDiscoveryAsync,
  getQueueTelemetry,
} from "@/lib/intelligence/discovery"

const CronPostSchema = z
  .object({
    async: z.boolean().optional(),
    forceAll: z.boolean().optional(),
    sourceIds: z.array(z.string().trim().min(1).max(100)).max(50).optional(),
  })
  .optional()

const CronGetSchema = z.object({
  stats: z.enum(["true", "false"]).optional(),
  force: z.enum(["true", "false"]).optional(),
})

function constantTimeEquals(a: string, b: string): boolean {
  const bufA = Buffer.from(a)
  const bufB = Buffer.from(b)
  if (bufA.length !== bufB.length) return false
  return timingSafeEqual(bufA, bufB)
}

function verifyCronSecret(req: NextRequest): NextResponse | null {
  const cronSecret = (process.env.CRON_SECRET || "").trim()
  // Always fail closed if CRON_SECRET is unset (never skip check in any environment)
  if (!cronSecret) {
    return NextResponse.json(
      { error: "CRON_SECRET is not configured on server" },
      { status: 503 }
    )
  }

  const authHeader = req.headers.get("authorization") ?? ""
  const bearerToken = authHeader.startsWith("Bearer ") ? authHeader.slice(7).trim() : ""
  const customSecretHeader = (req.headers.get("x-cron-secret") ?? "").trim()

  const bearerOk = bearerToken.length > 0 && constantTimeEquals(bearerToken, cronSecret)
  const customOk = customSecretHeader.length > 0 && constantTimeEquals(customSecretHeader, cronSecret)

  if (!bearerOk && !customOk) {
    return NextResponse.json(
      { error: "Unauthorized cron request: Invalid secret token" },
      { status: 401 }
    )
  }
  return null
}

/**
 * Opportunity Discovery Engine - Scheduled Sync Endpoint
 */
export async function POST(req: NextRequest) {
  try {
    const authError = verifyCronSecret(req)
    if (authError) return authError

    let parsedBody: { async?: boolean; forceAll?: boolean; sourceIds?: string[] } = {}
    const rawText = await req.text()
    if (rawText.trim()) {
      let jsonBody: unknown
      try {
        jsonBody = JSON.parse(rawText)
      } catch {
        return NextResponse.json({ error: "Invalid JSON request body" }, { status: 400 })
      }
      const parsed = CronPostSchema.safeParse(jsonBody)
      if (!parsed.success) {
        return NextResponse.json(
          { error: parsed.error.issues[0]?.message || "Invalid cron payload" },
          { status: 400 }
        )
      }
      parsedBody = parsed.data ?? {}
    }

    const isAsync = parsedBody.async === true
    const forceAll = parsedBody.forceAll === true
    const sourceIds = parsedBody.sourceIds

    if (isAsync) {
      const handle = triggerDiscoveryAsync({
        forceAll,
        sourceIds,
        triggerType: "cron",
      })

      return NextResponse.json(
        {
          message: "Discovery cycle launched asynchronously in background",
          execution: handle,
        },
        { status: 202 }
      )
    }

    const result = await runDiscoveryCycle({
      forceAll,
      sourceIds,
      triggerType: "cron",
    })

    return NextResponse.json(
      {
        message: "Discovery cycle completed successfully",
        data: result,
      },
      { status: 200 }
    )
  } catch (err: unknown) {
    return NextResponse.json(
      {
        error: "Discovery execution encountered an unexpected error",
        details: err instanceof Error ? err.message : String(err),
      },
      { status: 500 }
    )
  }
}

export async function GET(req: NextRequest) {
  const authError = verifyCronSecret(req)
  if (authError) return authError

  const { searchParams } = new URL(req.url)
  const parsed = CronGetSchema.safeParse({
    stats: searchParams.get("stats") ?? undefined,
    force: searchParams.get("force") ?? undefined,
  })
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid query parameters" }, { status: 400 })
  }

  if (parsed.data.stats === "true") {
    const stats = await getQueueTelemetry()
    return NextResponse.json({
      message: "Discovery queue statistics",
      stats,
    })
  }

  const forceAll = parsed.data.force === "true"
  const result = await runDiscoveryCycle({
    forceAll,
    triggerType: "cron",
  })

  return NextResponse.json({
    message: "Discovery cycle executed",
    data: result,
  })
}
