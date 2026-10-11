import crypto from "node:crypto"
import { createClient } from "@/utils/supabase/server"
import type { RawAiExtractionResult } from "./types"

/**
 * Generate a deterministic SHA-256 content hash.
 * Normalizes redundant whitespace to avoid cache misses caused solely by indentation or line breaks.
 */
export function calculateContentHash(rawContent: string, sourceUrl?: string | null): string {
  const normalizedText = (rawContent || "").replace(/\s+/g, " ").trim()
  const payloadToHash = sourceUrl
    ? `${sourceUrl.trim().toLowerCase()}::${normalizedText}`
    : normalizedText

  return crypto.createHash("sha256").update(payloadToHash, "utf8").digest("hex")
}

// In-memory cache for fast repeated runs within process lifecycle
const inMemoryExtractionCache = new Map<
  string,
  {
    result: RawAiExtractionResult
    cachedAt: number
  }
>()

export class ContentHasherAndCache {
  /**
   * Check if an extraction for this content hash is already cached.
   */
  public static async getCachedExtraction(
    contentHash: string,
    options: { supabase?: any; ttlMs?: number } = {}
  ): Promise<RawAiExtractionResult | null> {
    if (!contentHash) return null

    // 1. Check in-memory cache
    const memoryHit = inMemoryExtractionCache.get(contentHash)
    if (memoryHit) {
      const ttl = options.ttlMs ?? 24 * 60 * 60 * 1000 // 24 hours default
      if (Date.now() - memoryHit.cachedAt < ttl) {
        return memoryHit.result
      }
      inMemoryExtractionCache.delete(contentHash)
    }

    // 2. Check Supabase database if connected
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
        // Check if an existing opportunity or version was already normalized with this content_hash
        const { data, error } = await supabase
          .from("opportunity_sources_map")
          .select("raw_data")
          .eq("content_hash", contentHash)
          .limit(1)
          .maybeSingle()

        if (!error && data?.raw_data) {
          const cachedPayload = data.raw_data as RawAiExtractionResult
          if (cachedPayload.title) {
            inMemoryExtractionCache.set(contentHash, {
              result: cachedPayload,
              cachedAt: Date.now(),
            })
            return cachedPayload
          }
        }
      } catch {
        // Fall through
      }
    }

    return null
  }

  /**
   * Store extraction result in cache keyed by content hash.
   */
  public static setCachedExtraction(
    contentHash: string,
    result: RawAiExtractionResult
  ): void {
    if (!contentHash || !result) return
    inMemoryExtractionCache.set(contentHash, {
      result,
      cachedAt: Date.now(),
    })
  }

  /**
   * Check whether a hash is present in cache without retrieving it.
   */
  public static isCachedInMemory(contentHash: string): boolean {
    return inMemoryExtractionCache.has(contentHash)
  }

  /**
   * Clear cache (useful for testing or cache eviction).
   */
  public static clearCache(): void {
    inMemoryExtractionCache.clear()
  }
}
