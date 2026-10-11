import { describe, it, expect, beforeEach } from "vitest"
import {
  parseFrequencyToMs,
  calculateNextRun,
  isSourceDueForSync,
  calculateBackoffDelayMs,
  calculateNextAttemptAt,
  enqueueRawOpportunities,
  pollPendingQueueBatch,
  markQueueItemProcessing,
  markQueueItemCompleted,
  markQueueItemFailed,
  getQueueTelemetry,
  getFailedQueueItems,
  resetInMemoryDiscoveryQueue,
  OpportunityDiscoveryEngine,
} from "@/lib/intelligence/discovery"
import { SourceRegistry } from "@/lib/intelligence/source-registry"
import { MockTestConnector } from "@/lib/intelligence/connectors/mock-test-connector"
import { BaseOpportunityConnector } from "@/lib/intelligence/connectors/base-connector"
import type { RawOpportunity, SourceHealth } from "@/types/opportunities"

describe("Opportunity Discovery Engine", () => {
  beforeEach(() => {
    resetInMemoryDiscoveryQueue()
  })

  // ============================================================================
  // 1. SCHEDULING & FREQUENCY LOGIC
  // ============================================================================
  describe("1. Scheduling & Frequency Evaluation", () => {
    it("parses all required standard crawl frequencies into milliseconds", () => {
      expect(parseFrequencyToMs("15 minutes")).toBe(15 * 60 * 1000)
      expect(parseFrequencyToMs("30 minutes")).toBe(30 * 60 * 1000)
      expect(parseFrequencyToMs("1 hour")).toBe(60 * 60 * 1000)
      expect(parseFrequencyToMs("6 hours")).toBe(6 * 60 * 60 * 1000)
      expect(parseFrequencyToMs("12 hours")).toBe(12 * 60 * 60 * 1000)
      expect(parseFrequencyToMs("24 hours")).toBe(24 * 60 * 60 * 1000)
    })

    it("parses shorthand frequency notations with fallback safety", () => {
      expect(parseFrequencyToMs("15m")).toBe(15 * 60 * 1000)
      expect(parseFrequencyToMs("30 min")).toBe(30 * 60 * 1000)
      expect(parseFrequencyToMs("1h")).toBe(60 * 60 * 1000)
      expect(parseFrequencyToMs("6 hrs")).toBe(6 * 60 * 60 * 1000)
      expect(parseFrequencyToMs("1d")).toBe(24 * 60 * 60 * 1000)
      // Invalid or empty fallback defaults to 1 hour (3600000 ms)
      expect(parseFrequencyToMs(undefined)).toBe(60 * 60 * 1000)
      expect(parseFrequencyToMs("unknown_interval")).toBe(60 * 60 * 1000)
    })

    it("calculates next run timestamps accurately", () => {
      const fixedBaseTime = new Date("2026-03-01T10:00:00.000Z")
      const nextRun15m = calculateNextRun("15 minutes", fixedBaseTime)
      expect(nextRun15m).toBe("2026-03-01T10:15:00.000Z")

      const nextRun6h = calculateNextRun("6 hours", fixedBaseTime)
      expect(nextRun6h).toBe("2026-03-01T16:00:00.000Z")
    })

    it("accurately evaluates whether a source is due for synchronization", () => {
      const now = new Date("2026-03-01T12:00:00.000Z")

      // Disabled sources are never due
      expect(
        isSourceDueForSync({ enabled: false, last_run: null, next_run: null }, now)
      ).toBe(false)

      // Sources that have never run are immediately due
      expect(
        isSourceDueForSync({ enabled: true, last_run: null, next_run: null }, now)
      ).toBe(true)

      // Source with next_run in past is due
      expect(
        isSourceDueForSync(
          {
            enabled: true,
            next_run: "2026-03-01T11:59:00.000Z", // 1 minute ago
          },
          now
        )
      ).toBe(true)

      // Source with next_run in future is NOT due
      expect(
        isSourceDueForSync(
          {
            enabled: true,
            next_run: "2026-03-01T12:30:00.000Z", // 30 minutes in future
          },
          now
        )
      ).toBe(false)

      // Source with only last_run: checked against crawl_frequency (30 min frequency)
      expect(
        isSourceDueForSync(
          {
            enabled: true,
            crawl_frequency: "30 minutes",
            last_run: "2026-03-01T11:20:00.000Z", // 40 minutes ago (> 30 min)
          },
          now
        )
      ).toBe(true)

      expect(
        isSourceDueForSync(
          {
            enabled: true,
            crawl_frequency: "30 minutes",
            last_run: "2026-03-01T11:45:00.000Z", // 15 minutes ago (< 30 min)
          },
          now
        )
      ).toBe(false)
    })
  })

  // ============================================================================
  // 2. DURABLE QUEUE & EXPONENTIAL BACKOFF
  // ============================================================================
  describe("2. Durable Processing Queue & Exponential Backoff Retries", () => {
    it("implements the specified exponential backoff progression", () => {
      // attempt 1 → 1 minute
      expect(calculateBackoffDelayMs(1)).toBe(1 * 60 * 1000)
      // attempt 2 → 5 minutes
      expect(calculateBackoffDelayMs(2)).toBe(5 * 60 * 1000)
      // attempt 3 → 15 minutes
      expect(calculateBackoffDelayMs(3)).toBe(15 * 60 * 1000)
      // attempt 4 → 1 hour
      expect(calculateBackoffDelayMs(4)).toBe(60 * 60 * 1000)
    })

    it("calculates next attempt ISO timestamp with backoff", () => {
      const base = new Date("2026-03-01T10:00:00.000Z")
      const attempt1Next = calculateNextAttemptAt(1, base)
      expect(attempt1Next).toBe("2026-03-01T10:01:00.000Z") // +1 min

      const attempt2Next = calculateNextAttemptAt(2, base)
      expect(attempt2Next).toBe("2026-03-01T10:05:00.000Z") // +5 min

      const attempt3Next = calculateNextAttemptAt(3, base)
      expect(attempt3Next).toBe("2026-03-01T10:15:00.000Z") // +15 min

      const attempt4Next = calculateNextAttemptAt(4, base)
      expect(attempt4Next).toBe("2026-03-01T11:00:00.000Z") // +1 hour
    })

    it("enqueues discovered raw opportunities and deduplicates by (source, source_url)", async () => {
      const rawItems: RawOpportunity[] = [
        {
          source: "test-feed",
          sourceUrl: "https://test.asci.io/hackathons/1",
          url: "https://test.asci.io/hackathons/1",
          title: "Hackathon Alpha",
          description: "A great hackathon",
          organization: "ASCI Tech",
          rawContent: "<p>Hackathon Alpha Details</p>",
          discoveredAt: new Date().toISOString(),
        },
        {
          source: "test-feed",
          sourceUrl: "https://test.asci.io/hackathons/2",
          url: "https://test.asci.io/hackathons/2",
          title: "Hackathon Beta",
          description: "Another hackathon",
          organization: "ASCI Global",
          rawContent: "<p>Hackathon Beta Details</p>",
          discoveredAt: new Date().toISOString(),
        },
      ]

      const firstEnqueue = await enqueueRawOpportunities(rawItems)
      expect(firstEnqueue.queuedCount).toBe(2)
      expect(firstEnqueue.duplicateCount).toBe(0)

      // Attempting to enqueue duplicate items should be detected
      const duplicateEnqueue = await enqueueRawOpportunities(rawItems)
      expect(duplicateEnqueue.queuedCount).toBe(0)
      expect(duplicateEnqueue.duplicateCount).toBe(2)
    })

    it("polls pending queue items and executes lifecycle transitions", async () => {
      const now = new Date("2026-03-01T10:00:00.000Z")
      await enqueueRawOpportunities(
        [
          {
            source: "test-source",
            sourceUrl: "https://test.org/job-101",
            url: "https://test.org/job-101",
            title: "Frontend Architect",
            description: "React and TS expert needed",
            organization: "Alpha Corp",
            rawContent: "Job Details",
            discoveredAt: now.toISOString(),
          },
        ],
        { now }
      )

      const batch = await pollPendingQueueBatch(10, { now })
      expect(batch.length).toBe(1)
      const item = batch[0]
      expect(item.status).toBe("pending")
      expect(item.attempt_count).toBe(0)
      expect(item.source).toBe("test-source")

      // 1. Mark processing
      await markQueueItemProcessing(item.id)
      let stats = await getQueueTelemetry()
      expect(stats.processing).toBe(1)
      expect(stats.pending).toBe(0)

      // 2. Mark completed
      await markQueueItemCompleted(item.id)
      stats = await getQueueTelemetry()
      expect(stats.completed).toBe(1)
      expect(stats.processing).toBe(0)
    })

    it("retries failed items with backoff and marks failed permanently after 5 attempts", async () => {
      const now = new Date("2026-03-01T10:00:00.000Z")
      await enqueueRawOpportunities(
        [
          {
            source: "failing-source",
            sourceUrl: "https://failing.org/item-999",
            url: "https://failing.org/item-999",
            title: "Unstable Opportunity",
            description: "Payload with parsing anomalies",
            organization: "Chaos Lab",
            rawContent: "Malformed HTML",
            discoveredAt: now.toISOString(),
          },
        ],
        { now }
      )

      const [item] = await pollPendingQueueBatch(10, { now })
      expect(item).toBeDefined()

      // Attempt 1 failure -> status pending with next_attempt_at +1 min
      const retry1 = await markQueueItemFailed(
        item.id,
        "Network connection reset",
        0,
        5,
        { fromDate: now }
      )
      expect(retry1.failedPermanently).toBe(false)
      expect(retry1.nextAttemptAt).toBe("2026-03-01T10:01:00.000Z")

      // Attempt 2 failure
      const retry2 = await markQueueItemFailed(
        item.id,
        "Parsing timeout",
        1,
        5,
        { fromDate: now }
      )
      expect(retry2.failedPermanently).toBe(false)
      expect(retry2.nextAttemptAt).toBe("2026-03-01T10:05:00.000Z")

      // Attempt 3 failure
      const retry3 = await markQueueItemFailed(
        item.id,
        "Upstream 502",
        2,
        5,
        { fromDate: now }
      )
      expect(retry3.failedPermanently).toBe(false)
      expect(retry3.nextAttemptAt).toBe("2026-03-01T10:15:00.000Z")

      // Attempt 4 failure
      const retry4 = await markQueueItemFailed(
        item.id,
        "Upstream 503",
        3,
        5,
        { fromDate: now }
      )
      expect(retry4.failedPermanently).toBe(false)
      expect(retry4.nextAttemptAt).toBe("2026-03-01T11:00:00.000Z")

      // Attempt 5 failure -> Permanently failed!
      const retry5 = await markQueueItemFailed(
        item.id,
        "Persistent Schema Violation",
        4,
        5,
        { fromDate: now }
      )
      expect(retry5.failedPermanently).toBe(true)
      expect(retry5.nextAttemptAt).toBeUndefined()

      const telemetry = await getQueueTelemetry()
      expect(telemetry.failed).toBe(1)

      const failedList = await getFailedQueueItems()
      expect(failedList.length).toBe(1)
      expect(failedList[0].last_error).toBe("Persistent Schema Violation")
      expect(failedList[0].attempt_count).toBe(5)
    })
  })

  // ============================================================================
  // 3. COMPLETE PIPELINE DEMO WITH SAFE TEST SOURCE
  // ============================================================================
  describe("3. Complete Discovery Pipeline Flow with Safe Test Source", () => {
    it("executes the full pipeline: Scheduler -> SourceRegistry -> Connector -> Raw Opportunities -> Queue", async () => {
      // Prepare custom isolated registry with MockTestConnector (safe test source)
      const registry = SourceRegistry.getInstance()
      const safeTestConnector = new MockTestConnector({
        id: "safe-test-pipeline-connector",
        name: "Safe Test Discovery Feed",
        customItems: [
          {
            source: "safe-test-pipeline-connector",
            sourceUrl: "https://safe.asci.io/hackathons/ai-nexus-2026",
            url: "https://safe.asci.io/hackathons/ai-nexus-2026",
            title: "ASCI AI Nexus Hackathon 2026",
            description: "Build autonomous multi-agent pipelines with Gemini",
            organization: "ASCI Academy Labs",
            rawContent: "<main><h1>AI Nexus 2026</h1><p>Prize: ₹5,00,000</p></main>",
            discoveredAt: new Date().toISOString(),
          },
          {
            source: "safe-test-pipeline-connector",
            sourceUrl: "https://safe.asci.io/internships/software-research-intern",
            url: "https://safe.asci.io/internships/software-research-intern",
            title: "Software Research Fellow 2026",
            description: "6-month fellowship researching agentic workflows",
            organization: "Google DeepMind ASCI Partner",
            rawContent: "<main><h1>Fellowship</h1><p>Stipend: ₹75,000/mo</p></main>",
            discoveredAt: new Date().toISOString(),
          },
        ],
      })
      registry.register(safeTestConnector)

      const engine = new OpportunityDiscoveryEngine(registry)

      // Run discovery cycle targeting only our safe test source
      const result = await engine.runDiscoveryCycle({
        forceAll: true,
        sourceIds: ["safe-test-pipeline-connector"],
        triggerType: "manual",
      })

      // Observability Assertions
      expect(result.status).toBe("completed")
      expect(result.sourcesProcessed).toBe(1)
      expect(result.itemsDiscovered).toBe(2)
      expect(result.itemsQueued).toBe(2)
      expect(result.itemsFailed).toBe(0)
      expect(result.processingDurationMs).toBeGreaterThanOrEqual(0)
      expect(result.sourcesBreakdown[0].sourceId).toBe("safe-test-pipeline-connector")
      expect(result.sourcesBreakdown[0].status).toBe("success")

      // Queue verification: Items must be safely held in durable queue in 'pending' status
      const queueItems = await pollPendingQueueBatch(10)
      const testItems = queueItems.filter(
        (i) => i.source === "safe-test-pipeline-connector"
      )
      expect(testItems.length).toBe(2)
      expect(testItems[0].status).toBe("pending")
      expect(testItems[0].attempt_count).toBe(0)

      // CRITICAL ARCHITECTURAL INVARIANT:
      // "Do not publish anything directly from discovery."
      // The items are placed strictly in the queue for the downstream processing pipeline.
      expect(testItems[0].raw_payload.title).toBe("ASCI AI Nexus Hackathon 2026")
      expect(testItems[1].raw_payload.title).toBe("Software Research Fellow 2026")

      // Cleanup test connector
      registry.unregister("safe-test-pipeline-connector")
    })

    it("isolates errors: a failing connector does not break discovery for healthy connectors", async () => {
      class FailingFaultyConnector extends BaseOpportunityConnector {
        constructor() {
          super({
            id: "failing-crash-source",
            name: "Crash Source",
            type: "API",
          })
        }

        async healthCheck(): Promise<SourceHealth> {
          return {
            ok: false,
            status: "DOWN",
            latencyMs: 10,
            lastCheckedAt: new Date().toISOString(),
          }
        }

        protected async executeDiscover(): Promise<RawOpportunity[]> {
          throw new Error("HTTP 500: Remote upstream server exploded")
        }

        protected async executeFetchDetails(): Promise<RawOpportunity | null> {
          return null
        }
      }

      const registry = SourceRegistry.getInstance()
      const healthyConnector = new MockTestConnector({
        id: "healthy-source-1",
        name: "Healthy Source",
      })
      const faultyConnector = new FailingFaultyConnector()

      registry.register(healthyConnector)
      registry.register(faultyConnector)

      const engine = new OpportunityDiscoveryEngine(registry)

      const result = await engine.runDiscoveryCycle({
        forceAll: true,
        sourceIds: ["healthy-source-1", "failing-crash-source"],
        triggerType: "cron",
      })

      // Faulty connector failed, healthy connector succeeded
      expect(result.sourcesProcessed).toBe(2)
      expect(result.itemsDiscovered).toBeGreaterThan(0)
      expect(result.itemsFailed).toBeGreaterThanOrEqual(1)
      expect(result.status).toBe("partial")

      // The healthy source's items were still collected and queued safely
      const healthyBreakdown = result.sourcesBreakdown.find(
        (b) => b.sourceId === "healthy-source-1"
      )
      expect(healthyBreakdown?.status).toBe("success")
      expect(healthyBreakdown?.itemsDiscovered).toBeGreaterThan(0)

      const faultyBreakdown = result.sourcesBreakdown.find(
        (b) => b.sourceId === "failing-crash-source"
      )
      expect(faultyBreakdown?.status).toBe("error")
      expect(faultyBreakdown?.error).toContain("Remote upstream server exploded")

      // Cleanup
      registry.unregister("healthy-source-1")
      registry.unregister("failing-crash-source")
    })

    it("operates asynchronously and returns immediately via triggerDiscoveryAsync", () => {
      const registry = SourceRegistry.getInstance()
      const engine = new OpportunityDiscoveryEngine(registry)

      const handle = engine.triggerDiscoveryAsync({
        forceAll: true,
        sourceIds: ["mock-test-source"],
      })

      expect(handle.status).toBe("initiated")
      expect(handle.mode).toBe("asynchronous")
      expect(handle.startedAt).toBeDefined()
    })
  })
})
