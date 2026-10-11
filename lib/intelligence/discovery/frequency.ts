import type { CrawlFrequency } from "@/types/opportunities"

/**
 * Standard supported crawl frequencies.
 * High-velocity sources (e.g. dynamic hackathon portals) can be scheduled every 15-30 minutes,
 * while slow-moving corporate job directories can run every 12-24 hours.
 */
export const STANDARD_CRAWL_FREQUENCIES = [
  { label: "15 minutes", value: "15 minutes", ms: 15 * 60 * 1000 },
  { label: "30 minutes", value: "30 minutes", ms: 30 * 60 * 1000 },
  { label: "1 hour", value: "1 hour", ms: 60 * 60 * 1000 },
  { label: "6 hours", value: "6 hours", ms: 6 * 60 * 60 * 1000 },
  { label: "12 hours", value: "12 hours", ms: 12 * 60 * 60 * 1000 },
  { label: "24 hours", value: "24 hours", ms: 24 * 60 * 60 * 1000 },
] as const

const DEFAULT_FREQUENCY_MS = 60 * 60 * 1000 // 1 hour default

/**
 * Parse a human frequency string (e.g., "15 minutes", "1 hour", "24 hours", "30m", "6h") into milliseconds.
 */
export function parseFrequencyToMs(frequencyStr?: string | null): number {
  if (!frequencyStr || typeof frequencyStr !== "string") {
    return DEFAULT_FREQUENCY_MS
  }

  const normalized = frequencyStr.trim().toLowerCase()

  // Match predefined constants directly
  switch (normalized) {
    case "15 minutes":
    case "15m":
    case "15 min":
    case "15 mins":
      return 15 * 60 * 1000
    case "30 minutes":
    case "30m":
    case "30 min":
    case "30 mins":
      return 30 * 60 * 1000
    case "1 hour":
    case "1h":
    case "1 hr":
    case "1 hours":
      return 60 * 60 * 1000
    case "6 hours":
    case "6h":
    case "6 hr":
    case "6 hrs":
      return 6 * 60 * 60 * 1000
    case "12 hours":
    case "12h":
    case "12 hr":
    case "12 hrs":
      return 12 * 60 * 60 * 1000
    case "24 hours":
    case "24h":
    case "24 hr":
    case "24 hrs":
    case "1 day":
    case "1d":
      return 24 * 60 * 60 * 1000
  }

  // Regex parser for dynamic variations (e.g., "45 minutes", "2 hours", "3 days")
  const regex = /^(\d+)\s*(m|min|mins|minute|minutes|h|hr|hrs|hour|hours|d|day|days)?$/i
  const match = normalized.match(regex)

  if (match) {
    const value = parseInt(match[1], 10)
    const unit = (match[2] || "h").toLowerCase()

    if (unit.startsWith("m")) {
      return value * 60 * 1000
    }
    if (unit.startsWith("h")) {
      return value * 60 * 60 * 1000
    }
    if (unit.startsWith("d")) {
      return value * 24 * 60 * 60 * 1000
    }
  }

  return DEFAULT_FREQUENCY_MS
}

/**
 * Calculate the next scheduled ISO timestamp given a crawl frequency and reference date.
 */
export function calculateNextRun(
  frequencyStr?: string | null,
  fromDate: Date = new Date()
): string {
  const intervalMs = parseFrequencyToMs(frequencyStr)
  const nextTimestamp = fromDate.getTime() + intervalMs
  return new Date(nextTimestamp).toISOString()
}

export interface SourceSyncScheduleCheck {
  crawl_frequency?: string | null
  last_run?: string | null
  next_run?: string | null
  enabled?: boolean
}

/**
 * Determine whether a source is due for synchronization.
 *
 * Rules:
 * 1. If source.enabled is explicitly false, it is NEVER due.
 * 2. If source has next_run set, it is due when now >= next_run.
 * 3. If source has no next_run but has last_run, it is due when (now - last_run) >= intervalMs.
 * 4. If source has neither next_run nor last_run, it has never run, so it is DUE immediately.
 */
export function isSourceDueForSync(
  source: SourceSyncScheduleCheck,
  now: Date = new Date()
): boolean {
  if (source.enabled === false) {
    return false
  }

  const nowMs = now.getTime()

  // If next_run is explicitly scheduled, check if we've passed or reached that time
  if (source.next_run) {
    const nextRunMs = new Date(source.next_run).getTime()
    if (!isNaN(nextRunMs)) {
      return nowMs >= nextRunMs
    }
  }

  // If only last_run is known, compute based on frequency interval
  if (source.last_run) {
    const lastRunMs = new Date(source.last_run).getTime()
    if (!isNaN(lastRunMs)) {
      const intervalMs = parseFrequencyToMs(source.crawl_frequency)
      return nowMs - lastRunMs >= intervalMs
    }
  }

  // Never run before: immediately due
  return true
}
