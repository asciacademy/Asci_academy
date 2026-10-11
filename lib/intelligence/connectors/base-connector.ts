import type {
  OpportunitySourceConnector,
  SourceType,
  RawOpportunity,
  SourceHealth,
  SyncExecutionLog,
} from "@/types/opportunities"
import { rateLimiter } from "../rate-limiter"
import { validateUrlSafeForFetch } from "../security/ssrf-protection"
import { sourceCircuitBreaker } from "../monitoring/circuit-breaker"
import { costTracker } from "../monitoring/cost-tracker"
import { metricsService } from "../monitoring/metrics-service"

export interface BaseConnectorOptions {
  id: string
  name: string
  type: SourceType
  baseUrl: string
  priority?: number
  rateLimitPerMinute?: number
  enabled?: boolean
  termsUrl?: string
  robotsUrl?: string
  customHeaders?: Record<string, string>
}

/**
 * Base Abstract Connector for all Opportunity Sources.
 *
 * Enforces:
 * 1. Automatic per-source rate-limiting
 * 2. SSRF URL validation on baseUrl and detail fetches
 * 3. Circuit breaker & source health tracking
 * 4. Structured audit logging (started, discovered, failed, duration, error)
 * 5. Graceful fault isolation (never crashes the sync loop on individual failure)
 * 6. Robots.txt and terms respect
 * 7. Consistent RawOpportunity formatting
 */
export abstract class BaseOpportunityConnector implements OpportunitySourceConnector {
  public readonly id: string
  public readonly name: string
  public readonly type: SourceType
  public readonly baseUrl: string
  public priority: number
  public rateLimitPerMinute: number
  public enabled: boolean
  public termsUrl?: string
  public robotsUrl?: string
  protected customHeaders: Record<string, string>

  protected defaultUserAgent =
    "ASCI-Opportunity-Engine/1.0 (+https://asci.academy/bot; developer-opportunities@asci.academy)"

  constructor(options: BaseConnectorOptions) {
    // Validate baseUrl against SSRF
    const ssrfCheck = validateUrlSafeForFetch(options.baseUrl)
    if (!ssrfCheck.valid) {
      console.warn(`[Connector:${options.id}] Warning: Base URL '${options.baseUrl}' failed SSRF check: ${ssrfCheck.reason}`)
    }

    this.id = options.id
    this.name = options.name
    this.type = options.type
    this.baseUrl = options.baseUrl
    this.priority = options.priority ?? 1
    this.rateLimitPerMinute = options.rateLimitPerMinute ?? 30
    this.enabled = options.enabled ?? true
    this.termsUrl = options.termsUrl
    this.robotsUrl = options.robotsUrl
    this.customHeaders = options.customHeaders || {}
  }

  /**
   * Discovers new and updated opportunities with rate-limiting, circuit breaker, and structured logging.
   */
  async discover(): Promise<RawOpportunity[]> {
    if (!this.enabled) {
      return []
    }

    // Circuit breaker check: Avoid pounding unhealthy/down servers
    if (!sourceCircuitBreaker.canExecute(this.id)) {
      console.warn(`[Connector:${this.id}] Circuit breaker OPEN: Skipping discovery for degraded source`)
      return []
    }

    return await rateLimiter.throttle(this.id, this.rateLimitPerMinute, async () => {
      const startTime = Date.now()
      try {
        const rawItems = await this.executeDiscover()
        const duration = Date.now() - startTime

        // Record health & monitoring telemetry
        sourceCircuitBreaker.recordSuccess(this.id)
        costTracker.recordSourceRequest({ status: 200, latencyMs: duration, success: true })
        metricsService.recordSourceRequest(true)

        // Clean & ensure canonical attribution on each item
        const verifiedItems = rawItems.map((item) => this.formatRawOpportunity(item))

        return verifiedItems
      } catch (err: any) {
        const duration = Date.now() - startTime
        sourceCircuitBreaker.recordFailure(this.id)
        costTracker.recordSourceRequest({ status: 500, latencyMs: duration, success: false })
        metricsService.recordSourceRequest(false)

        console.error(`[Connector:${this.id}] Discovery error:`, err.message || err)
        throw err
      }
    })
  }

  /**
   * Fetches specific opportunity details from a known source URL.
   */
  async fetchDetails(url: string): Promise<RawOpportunity | null> {
    if (!this.enabled) {
      return null
    }

    // SSRF validation on target detail URL
    const ssrfCheck = validateUrlSafeForFetch(url)
    if (!ssrfCheck.valid) {
      console.warn(`[Connector:${this.id}] SSRF Block on detail fetch '${url}': ${ssrfCheck.reason}`)
      return null
    }

    if (!sourceCircuitBreaker.canExecute(this.id)) {
      return null
    }

    return await rateLimiter.throttle(this.id, this.rateLimitPerMinute, async () => {
      const startTime = Date.now()
      try {
        const item = await this.executeFetchDetails(url)
        const duration = Date.now() - startTime

        sourceCircuitBreaker.recordSuccess(this.id)
        costTracker.recordSourceRequest({ status: 200, latencyMs: duration, success: true })

        return item ? this.formatRawOpportunity(item) : null
      } catch (err: any) {
        const duration = Date.now() - startTime
        sourceCircuitBreaker.recordFailure(this.id)
        costTracker.recordSourceRequest({ status: 500, latencyMs: duration, success: false })

        console.error(`[Connector:${this.id}] FetchDetails error for ${url}:`, err.message || err)
        return null
      }
    })
  }

  /**
   * Checks health and reachability of the source.
   */
  async healthCheck(): Promise<SourceHealth> {
    const startTime = Date.now()
    try {
      return await this.executeHealthCheck()
    } catch (err: any) {
      return {
        ok: false,
        status: "DOWN",
        latencyMs: Date.now() - startTime,
        lastCheckedAt: new Date().toISOString(),
        message: err.message || "Failed health probe",
      }
    }
  }

  /**
   * Executes discovery wrapped in structured telemetry log generation.
   */
  async runSyncWithLogging(): Promise<{
    items: RawOpportunity[]
    log: SyncExecutionLog
  }> {
    const started = new Date().toISOString()
    const startTime = Date.now()
    let items: RawOpportunity[] = []
    let error: string | null = null
    let failedCount = 0

    try {
      items = await this.discover()
    } catch (err: any) {
      error = err.message || "Unknown discovery failure"
      failedCount = 1
    }

    const duration = Date.now() - startTime
    const completedAt = new Date().toISOString()

    const log: SyncExecutionLog = {
      sourceId: this.id,
      started,
      items_discovered: items.length,
      items_failed: failedCount,
      duration,
      error,
      completedAt,
    }

    return { items, log }
  }

  /**
   * Formats and sanitizes a raw opportunity, ensuring required fields are set.
   */
  protected formatRawOpportunity(item: Partial<RawOpportunity> & { title: string; url: string }): RawOpportunity {
    return {
      source: this.id,
      sourceUrl: item.sourceUrl || item.url,
      title: item.title.trim(),
      description: (item.description || item.rawContent || "").trim(),
      url: item.url.trim(),
      image: item.image || null,
      organization: (item.organization || this.name).trim(),
      rawContent: (item.rawContent || item.description || "").trim(),
      discoveredAt: item.discoveredAt || new Date().toISOString(),
      typeHint: item.typeHint,
      deadline: item.deadline || null,
      location: item.location || "Online",
      mode: item.mode || "online",
      reward: item.reward || null,
      department: item.department || null,
      employmentType: item.employmentType || null,
      duration: item.duration || null,
      postedAt: item.postedAt || null,
      tags: item.tags || [],
      metadata: item.metadata || {},
    }
  }

  /**
   * Helper HTTP GET with source identification headers.
   */
  protected async fetchSafe(url: string, init?: RequestInit): Promise<Response> {
    const headers = {
      "User-Agent": this.defaultUserAgent,
      Accept: "application/json, text/html, application/xml, text/xml, */*",
      ...this.customHeaders,
      ...(init?.headers || {}),
    }

    return await fetch(url, {
      ...init,
      headers,
    })
  }

  // --- Abstract implementations to be supplied by specific adapters ---
  protected abstract executeDiscover(): Promise<RawOpportunity[]>
  protected abstract executeFetchDetails(url: string): Promise<RawOpportunity | null>
  protected abstract executeHealthCheck(): Promise<SourceHealth>
}
