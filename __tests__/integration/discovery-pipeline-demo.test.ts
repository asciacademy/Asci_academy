import { describe, it, expect, beforeEach } from "vitest"
import {
  OpportunityDiscoveryEngine,
  calculateNextRun,
  isSourceDueForSync,
  enqueueRawOpportunities,
  pollPendingQueueBatch,
  markQueueItemProcessing,
  markQueueItemCompleted,
  markQueueItemFailed,
  getQueueTelemetry,
  resetInMemoryDiscoveryQueue,
} from "@/lib/intelligence/discovery"
import { SourceRegistry } from "@/lib/intelligence/source-registry"
import { MockTestConnector } from "@/lib/intelligence/connectors/mock-test-connector"
import type { RawOpportunity } from "@/types/opportunities"

describe("ASCI Opportunity Discovery Engine - End-to-End Pipeline Demonstration", () => {
  beforeEach(() => {
    resetInMemoryDiscoveryQueue()
  })

  it("demonstrates the complete discovery pipeline with a safe test source", async () => {
    console.log("\n=======================================================")
    console.log(" ASCI OPPORTUNITY DISCOVERY ENGINE - PIPELINE DEMO")
    console.log("=======================================================")

    // STEP 1: Scheduler & Source Configuration
    console.log("\n[1. Scheduler] Evaluating source synchronization readiness...")
    const now = new Date("2026-03-01T10:00:00.000Z")
    const safeSourceId = "asci-demo-source"

    // Source configured with 15 minutes crawl frequency
    const sourceSchedule = {
      crawl_frequency: "15 minutes",
      last_run: "2026-03-01T09:40:00.000Z", // 20 minutes ago (> 15 min interval)
      next_run: "2026-03-01T09:55:00.000Z", // Due 5 minutes ago
      enabled: true,
    }

    const isDue = isSourceDueForSync(sourceSchedule, now)
    console.log(` > Source "${safeSourceId}" frequency: ${sourceSchedule.crawl_frequency}`)
    console.log(` > Needs synchronization? ${isDue ? "YES (DUE)" : "NO"}`)
    expect(isDue).toBe(true)

    // STEP 2: Source Registry
    console.log("\n[2. Source Registry] Loading connector into registry...")
    const registry = SourceRegistry.getInstance()
    const demoItems: RawOpportunity[] = [
      {
        source: safeSourceId,
        sourceUrl: "https://asci.academy/opportunities/hackathon-2026",
        url: "https://asci.academy/opportunities/hackathon-2026",
        title: "National Smart City Innovation Hackathon 2026",
        description: "Develop IoT and AI solutions for municipal civic management",
        organization: "Ministry of Digital Affairs & ASCI",
        rawContent: "<section><h1>Hackathon 2026</h1><p>Prize: ₹10,00,000</p></section>",
        discoveredAt: now.toISOString(),
        typeHint: "hackathon",
      },
      {
        source: safeSourceId,
        sourceUrl: "https://asci.academy/opportunities/ai-intern-2026",
        url: "https://asci.academy/opportunities/ai-intern-2026",
        title: "Deep Learning Research Intern",
        description: "6-month full-time paid research internship with GPU cluster access",
        organization: "ASCI Frontier AI Lab",
        rawContent: "<section><h1>Research Intern</h1><p>Stipend: ₹60,000/mo</p></section>",
        discoveredAt: now.toISOString(),
        typeHint: "internship",
      },
    ]

    const testConnector = new MockTestConnector({
      id: safeSourceId,
      name: "ASCI Safe Test Opportunity Feed",
      customItems: demoItems,
    })
    registry.register(testConnector)

    // STEP 3 & 4: Connector Discovery & Raw Opportunities Collection
    console.log("\n[3. Connector & 4. Raw Opportunities] Running discovery engine...")
    const engine = new OpportunityDiscoveryEngine(registry)
    const discoveryResult = await engine.runDiscoveryCycle({
      forceAll: true,
      sourceIds: [safeSourceId],
      triggerType: "scheduled",
      now,
    })

    console.log(" > Discovery cycle execution summary:")
    console.log(`   - Sources processed:   ${discoveryResult.sourcesProcessed}`)
    console.log(`   - Items discovered:    ${discoveryResult.itemsDiscovered}`)
    console.log(`   - Items queued:        ${discoveryResult.itemsQueued}`)
    console.log(`   - Items failed:        ${discoveryResult.itemsFailed}`)
    console.log(`   - Processing duration: ${discoveryResult.processingDurationMs}ms`)
    console.log(`   - Status:              ${discoveryResult.status}`)

    expect(discoveryResult.status).toBe("completed")
    expect(discoveryResult.sourcesProcessed).toBe(1)
    expect(discoveryResult.itemsDiscovered).toBe(2)
    expect(discoveryResult.itemsQueued).toBe(2)
    expect(discoveryResult.itemsFailed).toBe(0)

    // STEP 5 & 6: Queue & Processing Jobs
    console.log("\n[5. Queue & 6. Processing Pipeline] Validating durable queue staging...")
    // Invariant: Do not publish directly from discovery. Items must be in the queue in 'pending' status.
    const queuedItems = await pollPendingQueueBatch(10, { now })
    console.log(` > Items retrieved from durable queue: ${queuedItems.length}`)

    for (const item of queuedItems) {
      console.log(`   • [Queue Job ${item.id}] Status="${item.status}", Attempts=${item.attempt_count}, Title="${item.title}"`)
      expect(item.status).toBe("pending")
      expect(item.attempt_count).toBe(0)
      expect(item.source).toBe(safeSourceId)
      expect(item.raw_payload).toBeDefined()
    }

    // Downstream Pipeline Handshake Demonstration:
    // A downstream worker polls the queue and processes item 1 to completion
    console.log("\n[Downstream Pipeline Handshake] Worker picking up items from queue...")
    const job1 = queuedItems[0]
    await markQueueItemProcessing(job1.id)
    console.log(` > Marked job ${job1.id} as 'processing'`)

    await markQueueItemCompleted(job1.id)
    console.log(` > Marked job ${job1.id} as 'completed'`)

    // Downstream worker encounters a transient error on item 2 -> Exponential backoff applied
    const job2 = queuedItems[1]
    await markQueueItemProcessing(job2.id)
    console.log(` > Simulating transient failure on job ${job2.id}...`)
    const retryResult = await markQueueItemFailed(
      job2.id,
      "Transient 429 Rate Limit from verification upstream",
      job2.attempt_count,
      5,
      { fromDate: now }
    )
    console.log(` > Exponential backoff scheduled next attempt at: ${retryResult.nextAttemptAt}`)
    expect(retryResult.failedPermanently).toBe(false)
    expect(retryResult.nextAttemptAt).toBe("2026-03-01T10:01:00.000Z") // 1 minute backoff for attempt 1

    // Observability Statistics
    const finalStats = await getQueueTelemetry()
    console.log("\n[7. Observability] Queue Health Telemetry:")
    console.log(`   - Pending:    ${finalStats.pending}`)
    console.log(`   - Processing: ${finalStats.processing}`)
    console.log(`   - Completed:  ${finalStats.completed}`)
    console.log(`   - Failed:     ${finalStats.failed}`)
    console.log(`   - Total Jobs: ${finalStats.total}`)

    expect(finalStats.completed).toBe(1)
    expect(finalStats.pending).toBe(1) // retrying with backoff
    expect(finalStats.processing).toBe(0)

    console.log("\n=======================================================")
    console.log(" END-TO-END DISCOVERY PIPELINE DEMO COMPLETED SUCCESSFULLY")
    console.log("=======================================================\n")

    // Cleanup
    registry.unregister(safeSourceId)
  })
})
