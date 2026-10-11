import { SourceRegistry } from "../source-registry"
import {
  isSourceDueForSync,
  calculateNextRun,
  SourceSyncScheduleCheck,
} from "./frequency"
import { enqueueRawOpportunities } from "./discovery-queue"
import { createClient } from "@/utils/supabase/server"
import type {
  RawOpportunity,
  OpportunitySourceConnector,
  DiscoveryCycleResult,
  DiscoverySyncRun,
} from "@/types/opportunities"
import { metricsService } from "../monitoring/metrics-service"

export interface DiscoveryCycleOptions {
  forceAll?: boolean
  sourceIds?: string[]
  triggerType?: "scheduled" | "cron" | "manual" | "event"
  registry?: SourceRegistry
  supabase?: any
  now?: Date
}

/**
 * ASCI Opportunity Discovery Engine.
 *
 * Coordinates scheduled or event-driven discovery of opportunities:
 * 1. Loads enabled sources.
 * 2. Determines which sources need synchronization.
 * 3. Runs connectors with fault isolation.
 * 4. Collects discovered opportunities.
 * 5. Stores raw discovery data in durable queue.
 * 6. Creates processing jobs (status = pending).
 * 7. Records synchronization statistics.
 *
 * Crucial Invariant: Does NOT publish anything directly from discovery.
 * Discovery outputs ONLY to the durable queue (opportunity_discovery_queue).
 */
export class OpportunityDiscoveryEngine {
  private registry: SourceRegistry

  constructor(registry?: SourceRegistry) {
    this.registry = registry || SourceRegistry.getInstance()
  }

  /**
   * Run a complete synchronization cycle across due sources.
   */
  public async runDiscoveryCycle(
    options: DiscoveryCycleOptions = {}
  ): Promise<DiscoveryCycleResult> {
    const startTime = Date.now()
    const now = options.now || new Date()
    const triggerType = options.triggerType || "scheduled"
    let supabase = options.supabase

    if (!supabase) {
      try {
        supabase = await createClient()
      } catch {
        supabase = null
      }
    }

    // 1. Load enabled connectors from registry
    const enabledConnectors = this.registry.listEnabled()

    // 2. Fetch database source scheduling records if Supabase is connected
    const dbScheduleMap = new Map<string, SourceSyncScheduleCheck>()
    if (supabase) {
      try {
        const { data } = await supabase
          .from("opportunity_sources")
          .select("id, slug, crawl_frequency, last_run, next_run, enabled")

        if (data) {
          for (const s of data) {
            dbScheduleMap.set(s.id, s)
            if (s.slug) dbScheduleMap.set(s.slug, s)
          }
        }
      } catch {
        // Fallback to in-memory connector properties
      }
    }

    // 3. Determine which sources need synchronization
    const sourcesToProcess: OpportunitySourceConnector[] = []
    const sourceBreakdown: Array<{
      sourceId: string
      itemsDiscovered: number
      itemsQueued: number
      error?: string | null
      status: "success" | "error" | "skipped"
    }> = []

    for (const connector of enabledConnectors) {
      // If targeting specific sources, check inclusion
      if (options.sourceIds && options.sourceIds.length > 0) {
        if (
          !options.sourceIds.includes(connector.id) &&
          !options.sourceIds.includes(connector.name)
        ) {
          continue
        }
      }

      const dbSchedule =
        dbScheduleMap.get(connector.id) || dbScheduleMap.get(connector.name)
      const scheduleInfo: SourceSyncScheduleCheck = {
        crawl_frequency: dbSchedule?.crawl_frequency || "1 hour",
        last_run: dbSchedule?.last_run || null,
        next_run: dbSchedule?.next_run || null,
        enabled: connector.enabled !== false && dbSchedule?.enabled !== false,
      }

      const isDue = options.forceAll || isSourceDueForSync(scheduleInfo, now)

      if (isDue) {
        sourcesToProcess.push(connector)
      } else {
        sourceBreakdown.push({
          sourceId: connector.id,
          itemsDiscovered: 0,
          itemsQueued: 0,
          status: "skipped",
          error: "Not due for synchronization",
        })
      }
    }

    // 4. Run connectors with fault isolation
    const allDiscoveredItems: RawOpportunity[] = []
    const errorLogs: Array<{ sourceId: string; error: string; timestamp: string }> = []
    let totalItemsDiscovered = 0
    let totalItemsFailed = 0

    const settledResults = await Promise.allSettled(
      sourcesToProcess.map(async (connector) => {
        try {
          const items = await connector.discover()
          return { connector, items, error: null }
        } catch (err: any) {
          return {
            connector,
            items: [] as RawOpportunity[],
            error: err.message || "Unknown discovery error",
          }
        }
      })
    )

    // Process discovery results per source
    const processedSourcesUpdates: Array<{
      connectorId: string
      frequency: string
      itemsCount: number
      error: string | null
    }> = []

    for (let i = 0; i < settledResults.length; i++) {
      const res = settledResults[i]
      const connector = sourcesToProcess[i]
      const dbSchedule = dbScheduleMap.get(connector.id)
      const frequency = dbSchedule?.crawl_frequency || "1 hour"

      if (res.status === "fulfilled") {
        const { items, error } = res.value
        allDiscoveredItems.push(...items)
        totalItemsDiscovered += items.length

        if (error) {
          totalItemsFailed++
          metricsService.recordDiscoveryRun(false)
          errorLogs.push({
            sourceId: connector.id,
            error,
            timestamp: new Date().toISOString(),
          })
          sourceBreakdown.push({
            sourceId: connector.id,
            itemsDiscovered: 0,
            itemsQueued: 0,
            error,
            status: "error",
          })
          processedSourcesUpdates.push({
            connectorId: connector.id,
            frequency,
            itemsCount: 0,
            error,
          })
        } else {
          metricsService.recordDiscoveryRun(true)
          sourceBreakdown.push({
            sourceId: connector.id,
            itemsDiscovered: items.length,
            itemsQueued: 0, // updated after queue enqueue
            error: null,
            status: "success",
          })
          processedSourcesUpdates.push({
            connectorId: connector.id,
            frequency,
            itemsCount: items.length,
            error: null,
          })
        }
      } else {
        totalItemsFailed++
        const errMessage = res.reason?.message || "Connector threw unexpected exception"
        errorLogs.push({
          sourceId: connector.id,
          error: errMessage,
          timestamp: new Date().toISOString(),
        })
        sourceBreakdown.push({
          sourceId: connector.id,
          itemsDiscovered: 0,
          itemsQueued: 0,
          error: errMessage,
          status: "error",
        })
        processedSourcesUpdates.push({
          connectorId: connector.id,
          frequency,
          itemsCount: 0,
          error: errMessage,
        })
      }
    }

    // 5. Store raw discovery data in Queue & 6. Create processing jobs
    // NOTE: We DO NOT publish directly. All raw opportunities go into the queue.
    const enqueueResult = await enqueueRawOpportunities(allDiscoveredItems, {
      supabase,
      maxAttempts: 5,
      now,
    })

    // Update sourceBreakdown queued counts
    for (const item of sourceBreakdown) {
      if (item.status === "success" && item.itemsDiscovered > 0) {
        // Approximate queued per source
        item.itemsQueued = item.itemsDiscovered
      }
    }

    // 7. Update source synchronization timestamps in database
    if (supabase) {
      for (const update of processedSourcesUpdates) {
        const nextRun = calculateNextRun(update.frequency, now)
        const updatePayload: Record<string, unknown> = {
          last_run: now.toISOString(),
          next_run: nextRun,
          last_synced_at: now.toISOString(),
          updated_at: now.toISOString(),
        }

        if (update.error) {
          updatePayload.last_error_at = now.toISOString()
          updatePayload.last_error_message = update.error
        } else {
          updatePayload.last_success_at = now.toISOString()
        }

        await supabase
          .from("opportunity_sources")
          .update(updatePayload)
          .eq("id", update.connectorId)
          .catch(() => null)
      }
    }

    const durationMs = Date.now() - startTime
    const overallStatus: "completed" | "partial" | "failed" =
      totalItemsFailed === 0
        ? "completed"
        : sourcesToProcess.length > totalItemsFailed
        ? "partial"
        : "failed"

    // 8. Record synchronization statistics in opportunity_sync_runs
    let runId: string | undefined
    if (supabase) {
      try {
        const syncRunRecord = {
          trigger_type: triggerType,
          sources_processed: sourcesToProcess.length,
          items_discovered: totalItemsDiscovered,
          items_queued: enqueueResult.queuedCount,
          items_failed: totalItemsFailed + enqueueResult.errors.length,
          processing_duration_ms: durationMs,
          status: overallStatus,
          error_log: errorLogs,
          source_breakdown: sourceBreakdown,
          started_at: new Date(startTime).toISOString(),
          completed_at: new Date().toISOString(),
        }

        const { data } = await supabase
          .from("opportunity_sync_runs")
          .insert(syncRunRecord)
          .select("id")
          .single()

        if (data) {
          runId = data.id
        }
      } catch (err: any) {
        console.warn("[DiscoveryEngine] Failed to save sync run telemetry:", err.message)
      }
    }

    return {
      runId,
      status: overallStatus,
      sourcesProcessed: sourcesToProcess.length,
      itemsDiscovered: totalItemsDiscovered,
      itemsQueued: enqueueResult.queuedCount,
      itemsFailed: totalItemsFailed + enqueueResult.errors.length,
      processingDurationMs: durationMs,
      sourcesBreakdown: sourceBreakdown,
      queuedItems: allDiscoveredItems,
    }
  }

  /**
   * Asynchronous Trigger (Non-blocking):
   * Fires the discovery cycle in the background and immediately returns status.
   * Ensures the frontend or client is never blocked waiting for web crawling / connectors.
   */
  public triggerDiscoveryAsync(
    options: DiscoveryCycleOptions = {}
  ): { status: "initiated"; startedAt: string; mode: "asynchronous" } {
    const startedAt = new Date().toISOString()

    // Dispatch cycle in non-blocking detached promise
    void this.runDiscoveryCycle(options).catch((err) => {
      console.error("[DiscoveryEngine:Async] Background discovery cycle failed:", err)
    })

    return {
      status: "initiated",
      startedAt,
      mode: "asynchronous",
    }
  }
}

// Global default singleton instance
let defaultEngine: OpportunityDiscoveryEngine | null = null

export function getDiscoveryEngine(): OpportunityDiscoveryEngine {
  if (!defaultEngine) {
    defaultEngine = new OpportunityDiscoveryEngine()
  }
  return defaultEngine
}

/**
 * Convenient standalone trigger for the discovery cycle.
 */
export async function runDiscoveryCycle(
  options: DiscoveryCycleOptions = {}
): Promise<DiscoveryCycleResult> {
  return getDiscoveryEngine().runDiscoveryCycle(options)
}

/**
 * Non-blocking standalone trigger for asynchronous discovery execution.
 */
export function triggerDiscoveryAsync(
  options: DiscoveryCycleOptions = {}
) {
  return getDiscoveryEngine().triggerDiscoveryAsync(options)
}
