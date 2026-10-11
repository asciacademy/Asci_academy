/**
 * Cost & Resource Consumption Tracker for Opportunity Intelligence.
 *
 * Tracks:
 * - AI requests count
 * - Prompt & completion tokens consumed
 * - Source network requests
 * - Processing time / latency
 * - Cache hits / duplicate bypasses (cost saved)
 * - Estimated USD spend
 */

export interface CostTrackerSnapshot {
  aiRequests: {
    total: number
    successful: number
    failed: number
    cachedBypasses: number // calls avoided via content hashing
  }
  tokens: {
    promptTokens: number
    completionTokens: number
    totalTokens: number
  }
  sourceRequests: {
    total: number
    successful: number
    failed: number
  }
  performance: {
    totalProcessingTimeMs: number
    avgAiLatencyMs: number
    avgSourceLatencyMs: number
  }
  estimatedCostUsd: number
  lastUpdated: string
}

// Approximate Gemini Flash / Standard Token Pricing (USD per 1M tokens)
// Input: ~$0.10 / 1M tokens, Output: ~$0.40 / 1M tokens
const PROMPT_COST_PER_MILLION = 0.10
const COMPLETION_COST_PER_MILLION = 0.40

class OpportunityCostTracker {
  private totalAiRequests = 0
  private successfulAiRequests = 0
  private failedAiRequests = 0
  private cachedBypasses = 0

  private promptTokens = 0
  private completionTokens = 0

  private totalSourceRequests = 0
  private successfulSourceRequests = 0
  private failedSourceRequests = 0

  private totalAiLatencyMs = 0
  private totalSourceLatencyMs = 0
  private totalProcessingTimeMs = 0

  /**
   * Record an AI extraction request.
   */
  public recordAiUsage(metrics: {
    promptTokens?: number
    completionTokens?: number
    latencyMs?: number
    success: boolean
  }): void {
    this.totalAiRequests++
    if (metrics.success) {
      this.successfulAiRequests++
    } else {
      this.failedAiRequests++
    }

    const pTokens = metrics.promptTokens ?? 0
    const cTokens = metrics.completionTokens ?? 0

    this.promptTokens += pTokens
    this.completionTokens += cTokens

    if (metrics.latencyMs) {
      this.totalAiLatencyMs += metrics.latencyMs
      this.totalProcessingTimeMs += metrics.latencyMs
    }
  }

  /**
   * Record a skipped AI call due to deterministic content-hash match.
   */
  public recordCacheHit(latencySavedMs: number = 0): void {
    this.cachedBypasses++
  }

  /**
   * Record an external source request (crawler, RSS fetch, or API query).
   */
  public recordSourceRequest(metrics: {
    status: number
    latencyMs: number
    success?: boolean
  }): void {
    this.totalSourceRequests++
    const isSuccess = metrics.success ?? (metrics.status >= 200 && metrics.status < 400)
    if (isSuccess) {
      this.successfulSourceRequests++
    } else {
      this.failedSourceRequests++
    }

    this.totalSourceLatencyMs += metrics.latencyMs
    this.totalProcessingTimeMs += metrics.latencyMs
  }

  /**
   * Compute estimated spend in USD based on tracked tokens.
   */
  public getEstimatedCostUsd(): number {
    const promptSpend = (this.promptTokens / 1_000_000) * PROMPT_COST_PER_MILLION
    const completionSpend = (this.completionTokens / 1_000_000) * COMPLETION_COST_PER_MILLION
    return Number((promptSpend + completionSpend).toFixed(6))
  }

  /**
   * Get an immutable snapshot of all cost, token, and request metrics.
   */
  public getSnapshot(): CostTrackerSnapshot {
    const avgAiLatency =
      this.totalAiRequests > 0
        ? Math.round(this.totalAiLatencyMs / this.totalAiRequests)
        : 0

    const avgSourceLatency =
      this.totalSourceRequests > 0
        ? Math.round(this.totalSourceLatencyMs / this.totalSourceRequests)
        : 0

    return {
      aiRequests: {
        total: this.totalAiRequests,
        successful: this.successfulAiRequests,
        failed: this.failedAiRequests,
        cachedBypasses: this.cachedBypasses,
      },
      tokens: {
        promptTokens: this.promptTokens,
        completionTokens: this.completionTokens,
        totalTokens: this.promptTokens + this.completionTokens,
      },
      sourceRequests: {
        total: this.totalSourceRequests,
        successful: this.successfulSourceRequests,
        failed: this.failedSourceRequests,
      },
      performance: {
        totalProcessingTimeMs: this.totalProcessingTimeMs,
        avgAiLatencyMs: avgAiLatency,
        avgSourceLatencyMs: avgSourceLatency,
      },
      estimatedCostUsd: this.getEstimatedCostUsd(),
      lastUpdated: new Date().toISOString(),
    }
  }

  /**
   * Reset metrics (useful for testing or period rotations).
   */
  public reset(): void {
    this.totalAiRequests = 0
    this.successfulAiRequests = 0
    this.failedAiRequests = 0
    this.cachedBypasses = 0
    this.promptTokens = 0
    this.completionTokens = 0
    this.totalSourceRequests = 0
    this.successfulSourceRequests = 0
    this.failedSourceRequests = 0
    this.totalAiLatencyMs = 0
    this.totalSourceLatencyMs = 0
    this.totalProcessingTimeMs = 0
  }
}

export const costTracker = new OpportunityCostTracker()
