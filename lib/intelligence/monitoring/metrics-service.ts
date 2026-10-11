/**
 * Production Health & Rate Monitoring Service.
 *
 * Computes and tracks key operational health ratios:
 * - discovery_success_rate
 * - processing_success_rate
 * - verification_rate
 * - duplicate_rate
 * - ai_failure_rate
 * - source_failure_rate
 * - publication_rate
 */

export interface SystemRateMetrics {
  discovery_success_rate: number // % of source discovery syncs completing without error
  processing_success_rate: number // % of queue items successfully normalized
  verification_rate: number // % of normalized items meeting quality threshold
  duplicate_rate: number // % of discovered items merged into existing canonical entities
  ai_failure_rate: number // % of AI calls encountering errors/timeouts
  source_failure_rate: number // % of source requests resulting in 4xx/5xx or timeout
  publication_rate: number // % of verified items that transition to published
  timestamp: string
}

export interface MetricCountersSnapshot {
  discoveryRuns: { total: number; failed: number }
  queueItems: { processed: number; failed: number }
  verification: { evaluated: number; passed: number; rejected: number }
  deduplication: { duplicatesFound: number; uniqueCreated: number }
  aiOperations: { attempted: number; failed: number }
  sourceOperations: { attempted: number; failed: number }
  publishing: { published: number; closed: number; expired: number }
}

class OpportunityMetricsService {
  private discoveryRunsTotal = 0
  private discoveryRunsFailed = 0

  private queueProcessed = 0
  private queueFailed = 0

  private verificationEvaluated = 0
  private verificationPassed = 0
  private verificationRejected = 0

  private duplicatesFound = 0
  private uniqueCreated = 0

  private aiAttempted = 0
  private aiFailed = 0

  private sourceAttempted = 0
  private sourceFailed = 0

  private itemsPublished = 0
  private itemsClosed = 0
  private itemsExpired = 0

  // ---------------------------------------------------------------------------
  // Metric Recording Methods
  // ---------------------------------------------------------------------------

  public recordDiscoveryRun(success: boolean): void {
    this.discoveryRunsTotal++
    if (!success) this.discoveryRunsFailed++
  }

  public recordQueueProcessing(success: boolean): void {
    this.queueProcessed++
    if (!success) this.queueFailed++
  }

  public recordVerification(result: "verified" | "rejected" | "held"): void {
    this.verificationEvaluated++
    if (result === "verified") {
      this.verificationPassed++
    } else if (result === "rejected") {
      this.verificationRejected++
    }
  }

  public recordDeduplication(isDuplicate: boolean): void {
    if (isDuplicate) {
      this.duplicatesFound++
    } else {
      this.uniqueCreated++
    }
  }

  public recordAiCall(success: boolean): void {
    this.aiAttempted++
    if (!success) this.aiFailed++
  }

  public recordSourceRequest(success: boolean): void {
    this.sourceAttempted++
    if (!success) this.sourceFailed++
  }

  public recordPublication(status: "published" | "closed" | "expired"): void {
    if (status === "published") this.itemsPublished++
    if (status === "closed") this.itemsClosed++
    if (status === "expired") this.itemsExpired++
  }

  // ---------------------------------------------------------------------------
  // Rate Calculations (0.0000 - 1.0000)
  // ---------------------------------------------------------------------------

  public getDiscoverySuccessRate(): number {
    if (this.discoveryRunsTotal === 0) return 1.0
    return Number(
      ((this.discoveryRunsTotal - this.discoveryRunsFailed) / this.discoveryRunsTotal).toFixed(4)
    )
  }

  public getProcessingSuccessRate(): number {
    if (this.queueProcessed === 0) return 1.0
    return Number(
      ((this.queueProcessed - this.queueFailed) / this.queueProcessed).toFixed(4)
    )
  }

  public getVerificationRate(): number {
    if (this.verificationEvaluated === 0) return 1.0
    return Number((this.verificationPassed / this.verificationEvaluated).toFixed(4))
  }

  public getDuplicateRate(): number {
    const total = this.duplicatesFound + this.uniqueCreated
    if (total === 0) return 0.0
    return Number((this.duplicatesFound / total).toFixed(4))
  }

  public getAiFailureRate(): number {
    if (this.aiAttempted === 0) return 0.0
    return Number((this.aiFailed / this.aiAttempted).toFixed(4))
  }

  public getSourceFailureRate(): number {
    if (this.sourceAttempted === 0) return 0.0
    return Number((this.sourceFailed / this.sourceAttempted).toFixed(4))
  }

  public getPublicationRate(): number {
    if (this.verificationPassed === 0) return 1.0
    return Number((this.itemsPublished / this.verificationPassed).toFixed(4))
  }

  // ---------------------------------------------------------------------------
  // Snapshots
  // ---------------------------------------------------------------------------

  public getSystemRateMetrics(): SystemRateMetrics {
    return {
      discovery_success_rate: this.getDiscoverySuccessRate(),
      processing_success_rate: this.getProcessingSuccessRate(),
      verification_rate: this.getVerificationRate(),
      duplicate_rate: this.getDuplicateRate(),
      ai_failure_rate: this.getAiFailureRate(),
      source_failure_rate: this.getSourceFailureRate(),
      publication_rate: this.getPublicationRate(),
      timestamp: new Date().toISOString(),
    }
  }

  public getCountersSnapshot(): MetricCountersSnapshot {
    return {
      discoveryRuns: { total: this.discoveryRunsTotal, failed: this.discoveryRunsFailed },
      queueItems: { processed: this.queueProcessed, failed: this.queueFailed },
      verification: {
        evaluated: this.verificationEvaluated,
        passed: this.verificationPassed,
        rejected: this.verificationRejected,
      },
      deduplication: {
        duplicatesFound: this.duplicatesFound,
        uniqueCreated: this.uniqueCreated,
      },
      aiOperations: { attempted: this.aiAttempted, failed: this.aiFailed },
      sourceOperations: { attempted: this.sourceAttempted, failed: this.sourceFailed },
      publishing: {
        published: this.itemsPublished,
        closed: this.itemsClosed,
        expired: this.itemsExpired,
      },
    }
  }

  public reset(): void {
    this.discoveryRunsTotal = 0
    this.discoveryRunsFailed = 0
    this.queueProcessed = 0
    this.queueFailed = 0
    this.verificationEvaluated = 0
    this.verificationPassed = 0
    this.verificationRejected = 0
    this.duplicatesFound = 0
    this.uniqueCreated = 0
    this.aiAttempted = 0
    this.aiFailed = 0
    this.sourceAttempted = 0
    this.sourceFailed = 0
    this.itemsPublished = 0
    this.itemsClosed = 0
    this.itemsExpired = 0
  }
}

export const metricsService = new OpportunityMetricsService()
