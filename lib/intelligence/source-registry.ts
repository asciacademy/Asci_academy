import type {
  OpportunitySourceConnector,
  RawOpportunity,
  SyncExecutionLog,
  SourceHealth,
} from "@/types/opportunities"
import { MockTestConnector } from "./connectors/mock-test-connector"
import { UnstopConnector } from "./connectors/unstop-connector"
import { DevpostConnector } from "./connectors/devpost-connector"
import { GreenhouseCareerConnector } from "./connectors/greenhouse-connector"
import { LeverCareerConnector } from "./connectors/lever-connector"
import { createClient } from "@/utils/supabase/server"

export interface RegistrySyncSummary {
  totalSources: number
  successfulSources: number
  failedSources: number
  totalItemsDiscovered: number
  totalItemsFailed: number
  durationMs: number
  logs: SyncExecutionLog[]
  items: RawOpportunity[]
}

/**
 * Opportunity Source Registry.
 *
 * Central registry managing external connectors (APIs, RSS feeds, crawlers, manual feeds).
 * Enforces dynamic connector registration, priority execution, per-source fault isolation,
 * and database-backed telemetry tracking.
 */
export class SourceRegistry {
  private static instance: SourceRegistry
  private connectors = new Map<string, OpportunitySourceConnector>()

  private constructor() {
    this.registerDefaults()
  }

  public static getInstance(): SourceRegistry {
    if (!SourceRegistry.instance) {
      SourceRegistry.instance = new SourceRegistry()
    }
    return SourceRegistry.instance
  }

  /**
   * Register a new or custom connector.
   */
  public register(connector: OpportunitySourceConnector): void {
    if (
      process.env.NODE_ENV === "production" &&
      (connector instanceof MockTestConnector || connector.id === "test-mock-source")
    ) {
      throw new Error(`[SourceRegistry] MockTestConnector (${connector.id}) cannot be registered in production.`)
    }
    this.connectors.set(connector.id, connector)
  }

  /**
   * Unregister a connector by ID.
   */
  public unregister(id: string): boolean {
    return this.connectors.delete(id)
  }

  /**
   * Get connector by ID.
   */
  public get(id: string): OpportunitySourceConnector | undefined {
    return this.connectors.get(id)
  }

  /**
   * List all registered connectors.
   */
  public listAll(): OpportunitySourceConnector[] {
    return Array.from(this.connectors.values())
  }

  /**
   * List only enabled connectors, ordered by priority (highest first).
   */
  public listEnabled(): OpportunitySourceConnector[] {
    return Array.from(this.connectors.values())
      .filter((c) => c.enabled !== false)
      .sort((a, b) => (b.priority ?? 1) - (a.priority ?? 1))
  }

  /**
   * Enable or disable a specific connector.
   */
  public setEnabled(id: string, enabled: boolean): boolean {
    const connector = this.connectors.get(id)
    if (!connector) return false
    connector.enabled = enabled
    return true
  }

  /**
   * Run health check across all registered connectors.
   */
  public async checkAllHealth(): Promise<Record<string, SourceHealth>> {
    const results: Record<string, SourceHealth> = {}
    const connectors = this.listAll()

    const settled = await Promise.allSettled(
      connectors.map(async (c) => {
        const health = await c.healthCheck()
        return { id: c.id, health }
      })
    )

    for (let i = 0; i < settled.length; i++) {
      const res = settled[i]
      const connectorId = connectors[i].id

      if (res.status === "fulfilled") {
        results[connectorId] = res.value.health
      } else {
        results[connectorId] = {
          ok: false,
          status: "DOWN",
          latencyMs: 0,
          lastCheckedAt: new Date().toISOString(),
          message: res.reason?.message || "Health check failed with unhandled error",
        }
      }
    }

    return results
  }

  /**
   * Synchronize an individual source with strict fault isolation and structured telemetry.
   */
  public async syncSource(
    sourceId: string,
    options: { persistTelemetryToDb?: boolean } = {}
  ): Promise<{ items: RawOpportunity[]; log: SyncExecutionLog }> {
    const connector = this.connectors.get(sourceId)
    const started = new Date().toISOString()
    const startTime = Date.now()

    if (!connector) {
      const errorLog: SyncExecutionLog = {
        sourceId,
        started,
        items_discovered: 0,
        items_failed: 1,
        duration: 0,
        error: `Connector with ID "${sourceId}" is not registered in SourceRegistry.`,
        completedAt: new Date().toISOString(),
      }
      return { items: [], log: errorLog }
    }

    let items: RawOpportunity[] = []
    let error: string | null = null
    let failedCount = 0

    try {
      items = await connector.discover()
    } catch (err: any) {
      error = err.message || "Failed discovering items"
      failedCount = 1
    }

    const duration = Date.now() - startTime
    const completedAt = new Date().toISOString()

    const log: SyncExecutionLog = {
      sourceId,
      started,
      items_discovered: items.length,
      items_failed: failedCount,
      duration,
      error,
      completedAt,
    }

    if (options.persistTelemetryToDb) {
      await this.persistTelemetry(log).catch((e) =>
        console.warn(`[SourceRegistry] Failed persisting telemetry for ${sourceId}:`, e.message)
      )
    }

    return { items, log }
  }

  /**
   * Synchronizes ALL enabled connectors with Promise.allSettled error isolation.
   * If one source fails, it will NOT interrupt or fail the other connectors.
   */
  public async syncAllEnabled(options: { persistTelemetryToDb?: boolean } = {}): Promise<RegistrySyncSummary> {
    const startTime = Date.now()
    const enabledConnectors = this.listEnabled()
    const allItems: RawOpportunity[] = []
    const allLogs: SyncExecutionLog[] = []
    let successfulSources = 0
    let failedSources = 0
    let totalItemsDiscovered = 0
    let totalItemsFailed = 0

    // Execute concurrently across all enabled connectors
    const settled = await Promise.allSettled(
      enabledConnectors.map((c) => this.syncSource(c.id, options))
    )

    for (let i = 0; i < settled.length; i++) {
      const res = settled[i]
      const connector = enabledConnectors[i]

      if (res.status === "fulfilled") {
        const { items, log } = res.value
        allLogs.push(log)
        allItems.push(...items)
        totalItemsDiscovered += items.length
        totalItemsFailed += log.items_failed

        if (log.error) {
          failedSources++
        } else {
          successfulSources++
        }
      } else {
        failedSources++
        totalItemsFailed++
        const errorMsg = res.reason?.message || "Unhandled connector rejection"
        allLogs.push({
          sourceId: connector.id,
          started: new Date(startTime).toISOString(),
          items_discovered: 0,
          items_failed: 1,
          duration: Date.now() - startTime,
          error: errorMsg,
          completedAt: new Date().toISOString(),
        })
      }
    }

    return {
      totalSources: enabledConnectors.length,
      successfulSources,
      failedSources,
      totalItemsDiscovered,
      totalItemsFailed,
      durationMs: Date.now() - startTime,
      logs: allLogs,
      items: allItems,
    }
  }

  /**
   * Synchronize registered connector configurations with Supabase `public.opportunity_sources`.
   */
  public async hydrateFromDatabase(): Promise<void> {
    try {
      const supabase = await createClient()
      const { data: dbSources, error } = await supabase
        .from("opportunity_sources")
        .select("slug, enabled, priority, rate_limit_per_minute")

      if (error || !dbSources) return

      for (const src of dbSources) {
        const connector = this.connectors.get(src.slug)
        if (connector) {
          connector.enabled = src.enabled
          if (src.priority !== undefined) connector.priority = src.priority
          if (src.rate_limit_per_minute !== undefined)
            connector.rateLimitPerMinute = src.rate_limit_per_minute
        }
      }
    } catch (err: any) {
      console.warn("[SourceRegistry] Could not hydrate connectors from database:", err.message)
    }
  }

  /**
   * Persist telemetry to `opportunity_sources` table.
   */
  private async persistTelemetry(log: SyncExecutionLog): Promise<void> {
    const supabase = await createClient()
    const now = new Date().toISOString()

    const payload: Record<string, unknown> = {
      last_run: log.started,
      last_synced_at: now,
      updated_at: now,
    }

    if (log.error) {
      payload.last_error_at = now
      payload.last_error_message = log.error
    } else {
      payload.last_success_at = now
      payload.last_error_message = null
    }

    await supabase
      .from("opportunity_sources")
      .update(payload)
      .eq("slug", log.sourceId)
  }

  /**
   * Register default built-in connectors.
   */
  private registerDefaults(): void {
    if (process.env.NODE_ENV !== "production") {
      this.register(new MockTestConnector())
    }
    this.register(new UnstopConnector())
    this.register(new DevpostConnector())
    this.register(new GreenhouseCareerConnector({ boardToken: "figma", companyName: "Figma" }))
    this.register(new LeverCareerConnector({ siteToken: "atlassian", companyName: "Atlassian" }))
  }
}

export const sourceRegistry = SourceRegistry.getInstance()
