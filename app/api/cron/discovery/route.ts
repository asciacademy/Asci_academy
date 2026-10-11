import { NextRequest, NextResponse } from "next/server"
import {
  runDiscoveryCycle,
  triggerDiscoveryAsync,
  getQueueTelemetry,
} from "@/lib/intelligence/discovery"

/**
 * Opportunity Discovery Engine - Scheduled Sync Endpoint
 *
 * Can be triggered via external schedulers (e.g. Vercel Cron, Supabase pg_cron, GitHub Actions).
 * Supports both asynchronous (non-blocking) and synchronous execution modes.
 */
export async function POST(req: NextRequest) {
  try {
    const authHeader = req.headers.get("authorization")
    const cronSecret = process.env.CRON_SECRET

    // Optional secret verification if CRON_SECRET is configured
    if (cronSecret && authHeader !== `Bearer ${cronSecret}`) {
      const customSecretHeader = req.headers.get("x-cron-secret")
      if (customSecretHeader !== cronSecret) {
        return NextResponse.json(
          { error: "Unauthorized cron request: Invalid secret token" },
          { status: 401 }
        )
      }
    }

    let body: any = {}
    try {
      body = await req.json()
    } catch {
      // Body is optional
    }

    const isAsync = body.async === true
    const forceAll = body.forceAll === true
    const sourceIds = Array.isArray(body.sourceIds) ? body.sourceIds : undefined

    if (isAsync) {
      // Asynchronous non-blocking mode: return immediately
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

    // Synchronous execution mode (for monitoring / immediate reporting)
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
  } catch (err: any) {
    return NextResponse.json(
      {
        error: "Discovery execution encountered an unexpected error",
        details: err.message,
      },
      { status: 500 }
    )
  }
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const statsOnly = searchParams.get("stats") === "true"

  if (statsOnly) {
    const stats = await getQueueTelemetry()
    return NextResponse.json({
      message: "Discovery queue statistics",
      stats,
    })
  }

  // Fast trigger or status query - require CRON_SECRET if configured
  const authHeader = req.headers.get("authorization")
  const cronSecret = process.env.CRON_SECRET

  if (cronSecret && authHeader !== `Bearer ${cronSecret}`) {
    const customSecretHeader = req.headers.get("x-cron-secret")
    if (customSecretHeader !== cronSecret) {
      return NextResponse.json(
        { error: "Unauthorized cron request: Invalid secret token" },
        { status: 401 }
      )
    }
  }

  const forceAll = searchParams.get("force") === "true"
  const result = await runDiscoveryCycle({
    forceAll,
    triggerType: "cron",
  })

  return NextResponse.json({
    message: "Discovery cycle executed",
    data: result,
  })
}
