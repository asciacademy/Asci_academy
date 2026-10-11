/**
 * Queue Recovery, Dead-Letter Management, and Exponential Backoff with Jitter.
 *
 * Implements:
 * 1. Stuck Job Reaper: Recovers items left in 'processing' state after process aborts
 * 2. Dead-Letter Queue (DLQ): Safely quarantines permanently failed items with full diagnostic context
 * 3. Replay Facility: Allows admins to replay or discard DLQ items after upstream fixes
 * 4. Exponential Backoff with Jitter: Prevents thundering herds on retried external sources
 */

import { createClient } from "@/utils/supabase/server"
import type { DiscoveryQueueItem, QueueItemStatus } from "@/types/opportunities"
import { metricsService } from "../monitoring/metrics-service"

export interface DeadLetterRecord {
  id: string
  queue_item_id: string
  source: string
  source_url: string
  title?: string
  attempt_count: number
  last_error: string
  payload_snapshot: Record<string, unknown>
  created_at: string
  status: "unresolved" | "replayed" | "discarded"
  resolved_at?: string | null
  resolution_notes?: string | null
}

// In-memory dead-letter fallback for testing and offline execution
const inMemoryDeadLetter = new Map<string, DeadLetterRecord>()

/**
 * Calculates exponential backoff delay with full randomized jitter to decorrelate retries.
 * Delay formula: randomBetween(0, min(maxDelayMs, baseDelayMs * 2^(attempt - 1)))
 */
export function calculateBackoffWithJitter(
  attemptCount: number,
  baseDelayMs: number = 60 * 1000, // 1 minute base
  maxDelayMs: number = 2 * 60 * 60 * 1000 // 2 hours cap
): number {
  if (attemptCount <= 0) return 0
  const exponentialCap = Math.min(maxDelayMs, baseDelayMs * Math.pow(2, attemptCount - 1))
  // Full jitter: uniformly distributed between 50% and 100% of the exponential cap
  const minJitter = Math.floor(exponentialCap * 0.5)
  return minJitter + Math.floor(Math.random() * (exponentialCap - minJitter))
}

export class QueueRecoveryService {
  /**
   * Reaps stuck queue items that have remained in 'processing' status longer than timeoutMs.
   * Resets them to 'pending' with incremented attempt counts or moves them to DLQ.
   */
  public static async reapStuckProcessingJobs(
    options: {
      timeoutMs?: number // Default: 10 minutes
      maxAttempts?: number // Default: 5
      supabase?: any
    } = {}
  ): Promise<{ reapedCount: number; movedToDlqCount: number }> {
    const timeoutMs = options.timeoutMs ?? 10 * 60 * 1000
    const maxAttempts = options.maxAttempts ?? 5
    const cutoffTime = new Date(Date.now() - timeoutMs).toISOString()
    const nowIso = new Date().toISOString()

    let supabase = options.supabase
    if (!supabase) {
      try {
        supabase = await createClient()
      } catch {
        supabase = null
      }
    }

    let reapedCount = 0
    let movedToDlqCount = 0

    if (supabase) {
      try {
        // Query stuck items
        const { data: stuckItems, error } = await supabase
          .from("opportunity_discovery_queue")
          .select("*")
          .eq("status", "processing")
          .lte("updated_at", cutoffTime)

        if (!error && stuckItems && stuckItems.length > 0) {
          for (const item of stuckItems as DiscoveryQueueItem[]) {
            const nextAttempts = item.attempt_count + 1

            if (nextAttempts >= maxAttempts) {
              // Move to DLQ
              await this.moveToDeadLetter(item, "Processing lease timed out repeatedly (exceeded max attempts)", {
                supabase,
              })
              movedToDlqCount++
            } else {
              // Re-queue with jittered backoff
              const backoffMs = calculateBackoffWithJitter(nextAttempts)
              const nextAttemptAt = new Date(Date.now() + backoffMs).toISOString()

              await supabase
                .from("opportunity_discovery_queue")
                .update({
                  status: "pending",
                  attempt_count: nextAttempts,
                  next_attempt_at: nextAttemptAt,
                  last_error: `Recovered stuck job: processing lease timed out (> ${Math.round(timeoutMs / 60000)}m)`,
                  updated_at: nowIso,
                })
                .eq("id", item.id)

              reapedCount++
            }
          }
        }
      } catch (err: any) {
        console.error("[QueueRecoveryService] Error reaping stuck jobs from Supabase:", err.message)
      }
    }

    return { reapedCount, movedToDlqCount }
  }

  /**
   * Quarantines a permanently failed queue item into the Dead-Letter Queue.
   */
  public static async moveToDeadLetter(
    item: DiscoveryQueueItem,
    finalError: string,
    options: { supabase?: any } = {}
  ): Promise<DeadLetterRecord> {
    const nowIso = new Date().toISOString()
    const dlqRecord: DeadLetterRecord = {
      id: `dlq-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      queue_item_id: item.id,
      source: item.source,
      source_url: item.source_url,
      title: (item.raw_payload as any)?.title || "Unknown Opportunity",
      attempt_count: item.attempt_count,
      last_error: finalError,
      payload_snapshot: (item.raw_payload as unknown as Record<string, unknown>) || {},
      created_at: nowIso,
      status: "unresolved",
    }

    let supabase = options.supabase
    if (!supabase) {
      try {
        supabase = await createClient()
      } catch {
        supabase = null
      }
    }

    if (supabase) {
      try {
        // Mark queue item failed permanently
        await supabase
          .from("opportunity_discovery_queue")
          .update({
            status: "failed",
            last_error: finalError,
            updated_at: nowIso,
          })
          .eq("id", item.id)

        // Insert into opportunity_dead_letter if table exists
        await supabase.from("opportunity_dead_letter").insert({
          id: dlqRecord.id,
          queue_item_id: dlqRecord.queue_item_id,
          source: dlqRecord.source,
          source_url: dlqRecord.source_url,
          title: dlqRecord.title,
          attempt_count: dlqRecord.attempt_count,
          last_error: dlqRecord.last_error,
          payload_snapshot: dlqRecord.payload_snapshot,
          status: dlqRecord.status,
          created_at: dlqRecord.created_at,
        })
      } catch {
        // Continue to memory
      }
    }

    // Always maintain in memory store
    inMemoryDeadLetter.set(dlqRecord.id, dlqRecord)
    metricsService.recordQueueProcessing(false)

    return dlqRecord
  }

  /**
   * Replays an item from the Dead-Letter Queue back into the active processing queue.
   */
  public static async replayDeadLetterItem(
    deadLetterId: string,
    options: { supabase?: any } = {}
  ): Promise<boolean> {
    let supabase = options.supabase
    if (!supabase) {
      try {
        supabase = await createClient()
      } catch {
        supabase = null
      }
    }

    const nowIso = new Date().toISOString()
    const memoryRecord = inMemoryDeadLetter.get(deadLetterId)

    if (supabase) {
      try {
        // Fetch DLQ item from DB
        const { data: dlqItem } = await supabase
          .from("opportunity_dead_letter")
          .select("*")
          .eq("id", deadLetterId)
          .single()

        if (dlqItem) {
          // Re-queue the original queue item
          await supabase
            .from("opportunity_discovery_queue")
            .update({
              status: "pending",
              attempt_count: 0,
              next_attempt_at: nowIso,
              last_error: null,
              updated_at: nowIso,
            })
            .eq("id", dlqItem.queue_item_id)

          // Mark DLQ item replayed
          await supabase
            .from("opportunity_dead_letter")
            .update({
              status: "replayed",
              resolved_at: nowIso,
              resolution_notes: "Replayed by administrator",
            })
            .eq("id", deadLetterId)

          if (memoryRecord) {
            memoryRecord.status = "replayed"
            memoryRecord.resolved_at = nowIso
          }
          return true
        }
      } catch {
        // Fall back
      }
    }

    if (memoryRecord) {
      memoryRecord.status = "replayed"
      memoryRecord.resolved_at = nowIso
      return true
    }

    return false
  }

  /**
   * Retrieve all items currently in the Dead-Letter Queue.
   */
  public static async getDeadLetterQueue(
    options: { status?: "unresolved" | "replayed" | "discarded"; limit?: number; supabase?: any } = {}
  ): Promise<DeadLetterRecord[]> {
    const limit = options.limit ?? 50
    let supabase = options.supabase
    if (!supabase) {
      try {
        supabase = await createClient()
      } catch {
        supabase = null
      }
    }

    if (supabase) {
      try {
        let query = supabase.from("opportunity_dead_letter").select("*").order("created_at", { ascending: false }).limit(limit)
        if (options.status) {
          query = query.eq("status", options.status)
        }
        const { data, error } = await query
        if (!error && data) {
          return data as DeadLetterRecord[]
        }
      } catch {
        // Fall through
      }
    }

    const items = Array.from(inMemoryDeadLetter.values())
    const filtered = options.status ? items.filter((i) => i.status === options.status) : items
    return filtered
      .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
      .slice(0, limit)
  }

  /**
   * Reset in-memory DLQ store (for tests).
   */
  public static resetInMemory(): void {
    inMemoryDeadLetter.clear()
  }
}
