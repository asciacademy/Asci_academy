/**
 * Rate Limiter for Opportunity Source Connectors.
 *
 * Enforces per-source rate limits (requests per minute) to ensure crawlers,
 * APIs, and RSS feeds strictly respect source terms and anti-bot boundaries.
 */

interface Bucket {
  tokens: number
  lastRefill: number
  capacity: number
  refillRatePerMs: number
  minIntervalMs: number
  lastRequestTime: number
}

class OpportunityRateLimiter {
  private buckets = new Map<string, Bucket>()

  /**
   * Acquire execution slot according to source rate limits.
   * Delays execution asynchronously if token bucket is depleted or minInterval has not passed.
   */
  async acquire(sourceKey: string, rateLimitPerMinute: number = 30): Promise<void> {
    const limit = Math.max(1, rateLimitPerMinute)
    let bucket = this.buckets.get(sourceKey)

    const now = Date.now()
    const minIntervalMs = Math.ceil(60000 / limit)

    if (!bucket) {
      bucket = {
        tokens: limit,
        lastRefill: now,
        capacity: limit,
        refillRatePerMs: limit / 60000,
        minIntervalMs,
        lastRequestTime: 0,
      }
      this.buckets.set(sourceKey, bucket)
    } else {
      bucket.capacity = limit
      bucket.minIntervalMs = minIntervalMs
      bucket.refillRatePerMs = limit / 60000
    }

    // Refill tokens based on elapsed time
    const elapsed = now - bucket.lastRefill
    if (elapsed > 0) {
      bucket.tokens = Math.min(bucket.capacity, bucket.tokens + elapsed * bucket.refillRatePerMs)
      bucket.lastRefill = now
    }

    // Check min interval between requests
    const timeSinceLast = now - bucket.lastRequestTime
    let delayMs = 0

    if (timeSinceLast < bucket.minIntervalMs) {
      delayMs = Math.max(delayMs, bucket.minIntervalMs - timeSinceLast)
    }

    // Check token availability
    if (bucket.tokens < 1) {
      const waitMs = Math.ceil((1 - bucket.tokens) / bucket.refillRatePerMs)
      delayMs = Math.max(delayMs, waitMs)
    }

    if (delayMs > 0) {
      await new Promise((resolve) => setTimeout(resolve, delayMs))
      // After waiting, refill again
      const postWait = Date.now()
      bucket.tokens = Math.min(
        bucket.capacity,
        bucket.tokens + (postWait - bucket.lastRefill) * bucket.refillRatePerMs
      )
      bucket.lastRefill = postWait
    }

    bucket.tokens = Math.max(0, bucket.tokens - 1)
    bucket.lastRequestTime = Date.now()
  }

  /**
   * Helper that automatically acquires rate-limit slot and runs the provided task.
   */
  async throttle<T>(
    sourceKey: string,
    rateLimitPerMinute: number,
    fn: () => Promise<T>
  ): Promise<T> {
    await this.acquire(sourceKey, rateLimitPerMinute)
    return await fn()
  }

  /**
   * Reset specific or all rate limiter buckets.
   */
  reset(sourceKey?: string): void {
    if (sourceKey) {
      this.buckets.delete(sourceKey)
    } else {
      this.buckets.clear()
    }
  }
}

export const rateLimiter = new OpportunityRateLimiter()
