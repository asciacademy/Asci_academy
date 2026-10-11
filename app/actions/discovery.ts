"use server"

import { revalidatePath } from "next/cache"
import { createClient } from "@/utils/supabase/server"
import {
  runDiscoveryCycle,
  triggerDiscoveryAsync,
  getQueueTelemetry,
  getFailedQueueItems,
  markQueueItemProcessing,
} from "@/lib/intelligence/discovery"
import { verifyAdminAccess } from "./admin-opportunities"
import type { DiscoveryCycleResult, DiscoveryQueueItem } from "@/types/opportunities"

/**
 * Trigger an on-demand Opportunity Discovery Cycle from the Admin portal or automation script.
 * Never blocks the frontend when runAsync is true.
 */
export async function triggerManualDiscoveryAction(options: {
  forceAll?: boolean
  sourceIds?: string[]
  runAsync?: boolean
} = {}): Promise<{
  success: boolean
  message: string
  result?: DiscoveryCycleResult
  asyncHandle?: { status: string; startedAt: string; mode: string }
}> {
  try {
    const { isAdmin } = await verifyAdminAccess()
    if (!isAdmin) {
      return {
        success: false,
        message: "Unauthorized: Administrator privileges required to trigger discovery cycles.",
      }
    }
    if (options.runAsync) {
      const asyncHandle = triggerDiscoveryAsync({
        forceAll: options.forceAll,
        sourceIds: options.sourceIds,
        triggerType: "manual",
      })

      return {
        success: true,
        message: "Discovery cycle launched asynchronously in background.",
        asyncHandle,
      }
    }

    const result = await runDiscoveryCycle({
      forceAll: options.forceAll,
      sourceIds: options.sourceIds,
      triggerType: "manual",
    })

    revalidatePath("/admin/intelligence")
    revalidatePath("/admin/opportunities")

    return {
      success: true,
      message: `Discovery finished: ${result.itemsDiscovered} discovered, ${result.itemsQueued} queued across ${result.sourcesProcessed} sources.`,
      result,
    }
  } catch (err: any) {
    return {
      success: false,
      message: `Discovery cycle failed: ${err.message}`,
    }
  }
}

/**
 * Fetch current discovery queue telemetry (pending, processing, completed, failed counts).
 */
export async function getDiscoveryQueueTelemetryAction(): Promise<{
  pending: number
  processing: number
  completed: number
  failed: number
  total: number
}> {
  try {
    return await getQueueTelemetry()
  } catch (err: any) {
    console.error("[Action:getDiscoveryQueueTelemetry] Error:", err)
    return { pending: 0, processing: 0, completed: 0, failed: 0, total: 0 }
  }
}

/**
 * Retrieve failed queue items to surface to administrative users for inspection and triage.
 */
export async function getFailedQueueJobsAction(
  limit: number = 20
): Promise<DiscoveryQueueItem[]> {
  try {
    return await getFailedQueueItems(limit)
  } catch (err: any) {
    console.error("[Action:getFailedQueueJobs] Error:", err)
    return []
  }
}

/**
 * Fetch recent synchronization runs with observability metrics.
 */
export async function getRecentSyncRunsAction(limit: number = 10): Promise<any[]> {
  try {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from("opportunity_sync_runs")
      .select("*")
      .order("started_at", { ascending: false })
      .limit(limit)

    if (error) {
      console.warn("[Action:getRecentSyncRuns] Supabase error:", error.message)
      return []
    }

    return data || []
  } catch (err: any) {
    console.warn("[Action:getRecentSyncRuns] Error:", err.message)
    return []
  }
}

/**
 * Manually reset a failed queue item back to 'pending' to retry processing immediately.
 */
export async function retryFailedQueueItemAction(
  queueItemId: string
): Promise<{ success: boolean; message: string }> {
  try {
    const supabase = await createClient()
    const now = new Date().toISOString()

    const { error } = await supabase
      .from("opportunity_discovery_queue")
      .update({
        status: "pending",
        next_attempt_at: now,
        last_error: null,
        updated_at: now,
      })
      .eq("id", queueItemId)

    if (error) {
      return { success: false, message: error.message }
    }

    revalidatePath("/admin/intelligence")
    return { success: true, message: "Queue item scheduled for immediate retry." }
  } catch (err: any) {
    return { success: false, message: err.message }
  }
}

/**
 * Fast unified search and filter query for the ASCI Discovery experience.
 * Indexed database query with strict server-side pagination.
 */
export async function queryOpportunitiesAction(options: import("@/lib/intelligence/types").OpportunityQueryOptions = {}) {
  try {
    const { getPublishedOpportunities } = await import("@/lib/intelligence/db")
    const result = await getPublishedOpportunities(options)
    return {
      success: true,
      opportunities: result.opportunities,
      totalCount: result.totalCount,
      page: result.page,
      limit: result.limit,
      hasMore: result.hasMore,
    }
  } catch (err: any) {
    console.error("[Action:queryOpportunitiesAction] Error:", err)
    return {
      success: false,
      error: err.message || "Failed to query opportunities",
      opportunities: [],
      totalCount: 0,
      page: 1,
      limit: options.limit || 18,
      hasMore: false,
    }
  }
}

