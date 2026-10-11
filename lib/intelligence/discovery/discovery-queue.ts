import { createClient } from "@/utils/supabase/server"
import type {
  RawOpportunity,
  DiscoveryQueueItem,
  QueueItemStatus,
} from "@/types/opportunities"

/**
 * Exponential backoff delays as required:
 * attempt 1 → 1 minute (60,000 ms)
 * attempt 2 → 5 minutes (300,000 ms)
 * attempt 3 → 15 minutes (900,000 ms)
 * attempt 4 → 1 hour (3,600,000 ms)
 * attempt 5+ → permanent failure or extended backoff
 */
export function calculateBackoffDelayMs(attemptCount: number): number {
  switch (attemptCount) {
    case 1:
      return 1 * 60 * 1000 // 1 minute
    case 2:
      return 5 * 60 * 1000 // 5 minutes
    case 3:
      return 15 * 60 * 1000 // 15 minutes
    case 4:
      return 60 * 60 * 1000 // 1 hour
    default:
      // For 5 or greater, 2 hours if not already marked failed
      return 2 * 60 * 60 * 1000
  }
}

/**
 * Calculate the next attempt ISO timestamp based on attempt count and current time.
 */
export function calculateNextAttemptAt(
  attemptCount: number,
  fromDate: Date = new Date()
): string {
  const delayMs = calculateBackoffDelayMs(attemptCount)
  return new Date(fromDate.getTime() + delayMs).toISOString()
}

// In-memory fallback storage for unit tests or offline execution
const inMemoryQueue = new Map<string, DiscoveryQueueItem>()

export function getInMemoryDiscoveryQueue(): DiscoveryQueueItem[] {
  return Array.from(inMemoryQueue.values())
}

export function resetInMemoryDiscoveryQueue(): void {
  inMemoryQueue.clear()
}

export interface EnqueueResult {
  queuedCount: number
  duplicateCount: number
  errors: string[]
}

/**
 * Enqueue discovered raw opportunities into the durable processing queue.
 *
 * Enforces:
 * - Deduplication by unique (source, source_url)
 * - Initial status: 'pending'
 * - Initial attempt_count: 0
 * - next_attempt_at: NOW()
 * - Never publishes anything directly to opportunities table
 */
export async function enqueueRawOpportunities(
  rawItems: RawOpportunity[],
  options: {
    supabase?: any
    maxAttempts?: number
    now?: Date
  } = {}
): Promise<EnqueueResult> {
  if (!rawItems || rawItems.length === 0) {
    return { queuedCount: 0, duplicateCount: 0, errors: [] }
  }

  const maxAttempts = options.maxAttempts ?? 5
  const now = (options.now || new Date()).toISOString()
  const errors: string[] = []
  let queuedCount = 0
  let duplicateCount = 0

  let supabase: any = options.supabase
  if (!supabase) {
    try {
      supabase = await createClient()
    } catch {
      // Offline / test fallback
      supabase = null
    }
  }

  // Format payload rows
  const queueRows = rawItems.map((item) => {
    const canonicalUrl = item.sourceUrl || item.url
    return {
      source: item.source,
      source_url: canonicalUrl,
      external_id: (item.metadata?.externalId as string) || null,
      title: item.title || "Untitled Opportunity",
      raw_payload: item,
      status: "pending" as QueueItemStatus,
      attempt_count: 0,
      max_attempts: maxAttempts,
      next_attempt_at: now,
      discovered_at: item.discoveredAt || now,
      created_at: now,
      updated_at: now,
    }
  })

  if (supabase) {
    try {
      // Upsert ignoring duplicates based on UNIQUE(source, source_url)
      const { data, error } = await supabase
        .from("opportunity_discovery_queue")
        .upsert(queueRows, {
          onConflict: "source,source_url",
          ignoreDuplicates: true,
        })
        .select("id, source, source_url")

      if (error) {
        // Fallback to in-memory if table is not yet migrated in connected DB
        errors.push(`Supabase queue insert: ${error.message}`)
        recordToMemoryQueue(queueRows)
        return {
          queuedCount: queueRows.length,
          duplicateCount: 0,
          errors,
        }
      }

      const insertedCount = data?.length ?? queueRows.length
      queuedCount = insertedCount
      duplicateCount = queueRows.length - insertedCount
      return { queuedCount, duplicateCount, errors }
    } catch (err: any) {
      errors.push(`Database error enqueuing items: ${err.message}`)
      recordToMemoryQueue(queueRows)
      return { queuedCount: queueRows.length, duplicateCount: 0, errors }
    }
  } else {
    // In-memory mode (tests and offline development)
    const result = recordToMemoryQueue(queueRows)
    return {
      queuedCount: result.queued,
      duplicateCount: result.duplicates,
      errors,
    }
  }
}

function recordToMemoryQueue(rows: any[]): { queued: number; duplicates: number } {
  let queued = 0
  let duplicates = 0

  for (const row of rows) {
    const key = `${row.source}:${row.source_url}`
    if (inMemoryQueue.has(key)) {
      duplicates++
    } else {
      const item: DiscoveryQueueItem = {
        id: `queue-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
        source: row.source,
        source_url: row.source_url,
        external_id: row.external_id,
        title: row.title,
        raw_payload: row.raw_payload,
        status: row.status,
        attempt_count: row.attempt_count,
        max_attempts: row.max_attempts,
        last_error: null,
        next_attempt_at: row.next_attempt_at,
        discovered_at: row.discovered_at,
        processed_at: null,
        created_at: row.created_at,
        updated_at: row.updated_at,
      }
      inMemoryQueue.set(key, item)
      queued++
    }
  }

  return { queued, duplicates }
}

/**
 * Poll the next batch of pending items that are ready to be processed
 * (i.e. status = 'pending' AND next_attempt_at <= NOW()).
 */
export async function pollPendingQueueBatch(
  batchSize: number = 20,
  options: { supabase?: any; now?: Date } = {}
): Promise<DiscoveryQueueItem[]> {
  const currentIso = (options.now || new Date()).toISOString()
  let supabase: any = options.supabase

  if (!supabase) {
    try {
      supabase = await createClient()
    } catch {
      supabase = null
    }
  }

  if (supabase) {
    try {
      const { data, error } = await supabase
        .from("opportunity_discovery_queue")
        .select("*")
        .eq("status", "pending")
        .lte("next_attempt_at", currentIso)
        .order("next_attempt_at", { ascending: true })
        .limit(batchSize)

      if (!error && data) {
        return data as DiscoveryQueueItem[]
      }
    } catch {
      // Fallback to memory
    }
  }

  // Fallback to in-memory queue
  const nowMs = (options.now || new Date()).getTime()
  const eligible = Array.from(inMemoryQueue.values())
    .filter(
      (item) =>
        item.status === "pending" &&
        new Date(item.next_attempt_at).getTime() <= nowMs
    )
    .sort(
      (a, b) =>
        new Date(a.next_attempt_at).getTime() -
        new Date(b.next_attempt_at).getTime()
    )
    .slice(0, batchSize)

  return eligible
}

/**
 * Mark a queue item as currently 'processing'.
 */
export async function markQueueItemProcessing(
  id: string,
  options: { supabase?: any } = {}
): Promise<boolean> {
  const now = new Date().toISOString()
  let supabase: any = options.supabase

  if (!supabase) {
    try {
      supabase = await createClient()
    } catch {
      supabase = null
    }
  }

  if (supabase) {
    try {
      const { error } = await supabase
        .from("opportunity_discovery_queue")
        .update({
          status: "processing",
          updated_at: now,
        })
        .eq("id", id)

      if (!error) return true
    } catch {
      // Fall through to memory
    }
  }

  for (const item of inMemoryQueue.values()) {
    if (item.id === id) {
      item.status = "processing"
      item.updated_at = now
      return true
    }
  }

  return false
}

/**
 * Mark a queue item as 'completed' once processed by the downstream pipeline.
 */
export async function markQueueItemCompleted(
  id: string,
  options: { supabase?: any } = {}
): Promise<boolean> {
  const now = new Date().toISOString()
  let supabase: any = options.supabase

  if (!supabase) {
    try {
      supabase = await createClient()
    } catch {
      supabase = null
    }
  }

  if (supabase) {
    try {
      const { error } = await supabase
        .from("opportunity_discovery_queue")
        .update({
          status: "completed",
          processed_at: now,
          updated_at: now,
        })
        .eq("id", id)

      if (!error) return true
    } catch {
      // Fall through to memory
    }
  }

  for (const item of inMemoryQueue.values()) {
    if (item.id === id) {
      item.status = "completed"
      item.processed_at = now
      item.updated_at = now
      return true
    }
  }

  return false
}

/**
 * Handle a processing failure for a queue item:
 * - If attempt_count + 1 >= maxAttempts: mark 'failed' permanently and surface to admins.
 * - Otherwise: calculate next exponential backoff timestamp and set status back to 'pending'.
 */
export async function markQueueItemFailed(
  id: string,
  errorMsg: string,
  currentAttempts: number,
  maxAttempts: number = 5,
  options: { supabase?: any; fromDate?: Date } = {}
): Promise<{ failedPermanently: boolean; nextAttemptAt?: string }> {
  const newAttempts = currentAttempts + 1
  const failedPermanently = newAttempts >= maxAttempts
  const now = (options.fromDate || new Date()).toISOString()
  const nextAttemptAt = failedPermanently
    ? undefined
    : calculateNextAttemptAt(newAttempts, options.fromDate)

  const newStatus: QueueItemStatus = failedPermanently ? "failed" : "pending"

  let supabase: any = options.supabase
  if (!supabase) {
    try {
      supabase = await createClient()
    } catch {
      supabase = null
    }
  }

  const updates: Partial<DiscoveryQueueItem> = {
    status: newStatus,
    attempt_count: newAttempts,
    last_error: errorMsg,
    updated_at: now,
  }

  if (nextAttemptAt) {
    updates.next_attempt_at = nextAttemptAt
  }

  if (supabase) {
    try {
      await supabase
        .from("opportunity_discovery_queue")
        .update(updates)
        .eq("id", id)
    } catch {
      // Continue to in-memory
    }
  }

  for (const item of inMemoryQueue.values()) {
    if (item.id === id) {
      item.status = newStatus
      item.attempt_count = newAttempts
      item.last_error = errorMsg
      item.updated_at = now
      if (nextAttemptAt) {
        item.next_attempt_at = nextAttemptAt
      }
      break
    }
  }

  return { failedPermanently, nextAttemptAt }
}

/**
 * Retrieve queue summary statistics for observability and monitoring.
 */
export async function getQueueTelemetry(
  options: { supabase?: any } = {}
): Promise<{
  pending: number
  processing: number
  completed: number
  failed: number
  total: number
}> {
  let supabase: any = options.supabase
  if (!supabase) {
    try {
      supabase = await createClient()
    } catch {
      supabase = null
    }
  }

  if (supabase) {
    try {
      const { data, error } = await supabase
        .from("opportunity_discovery_queue")
        .select("status")

      if (!error && data) {
        const stats = {
          pending: 0,
          processing: 0,
          completed: 0,
          failed: 0,
          total: data.length,
        }
        for (const row of data) {
          if (row.status in stats) {
            stats[row.status as keyof typeof stats]++
          }
        }
        return stats
      }
    } catch {
      // Fall through to memory
    }
  }

  // Memory fallback
  const items = Array.from(inMemoryQueue.values())
  const stats = {
    pending: 0,
    processing: 0,
    completed: 0,
    failed: 0,
    total: items.length,
  }
  for (const item of items) {
    if (item.status in stats) {
      stats[item.status as keyof typeof stats]++
    }
  }
  return stats
}

/**
 * Retrieve failed queue items to surface to administrators.
 */
export async function getFailedQueueItems(
  limit: number = 50,
  options: { supabase?: any } = {}
): Promise<DiscoveryQueueItem[]> {
  let supabase: any = options.supabase
  if (!supabase) {
    try {
      supabase = await createClient()
    } catch {
      supabase = null
    }
  }

  if (supabase) {
    try {
      const { data, error } = await supabase
        .from("opportunity_discovery_queue")
        .select("*")
        .eq("status", "failed")
        .order("updated_at", { ascending: false })
        .limit(limit)

      if (!error && data) {
        return data as DiscoveryQueueItem[]
      }
    } catch {
      // Fall through
    }
  }

  return Array.from(inMemoryQueue.values())
    .filter((item) => item.status === "failed")
    .sort(
      (a, b) =>
        new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
    )
    .slice(0, limit)
}
