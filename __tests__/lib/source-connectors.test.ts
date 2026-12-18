import { describe, it, expect, beforeEach, afterEach, vi } from "vitest"
import { SourceRegistry } from "@/lib/intelligence/source-registry"
import { MockTestConnector } from "@/lib/intelligence/connectors/mock-test-connector"
import { UnstopConnector } from "@/lib/intelligence/connectors/unstop-connector"
import { DevpostConnector } from "@/lib/intelligence/connectors/devpost-connector"
import { rateLimiter } from "@/lib/intelligence/rate-limiter"
import type { SourceType, RawOpportunity } from "@/types/opportunities"

describe("Opportunity Source Connector Framework", () => {
  let registry: SourceRegistry

  beforeEach(() => {
    rateLimiter.reset()
    registry = SourceRegistry.getInstance()
  })

  describe("1. Source Types & Architectural Contracts", () => {
    it("supports all required source types without exception", () => {
      const validTypes: SourceType[] = [
        "API",
        "RSS",
        "SITEMAP",
        "WEB_PAGE",
        "WEB_DIRECTORY",
        "MANUAL",
      ]

      for (const st of validTypes) {
        const connector = new MockTestConnector({
          id: `test-source-${st.toLowerCase()}`,
          name: `Test Connector ${st}`,
          type: st,
        })
        expect(connector.type).toBe(st)
      }
    })

    it("verifies connector interface contracts: discover, fetchDetails, healthCheck", async () => {
      const connector = new MockTestConnector({ id: "contract-test-connector" })

      const health = await connector.healthCheck()
      expect(health.ok).toBe(true)
      expect(health.status).toBe("HEALTHY")
      expect(typeof health.latencyMs).toBe("number")

      const items = await connector.discover()
      expect(Array.isArray(items)).toBe(true)
      expect(items.length).toBeGreaterThan(0)

      const firstItem = items[0]
      const details = await connector.fetchDetails(firstItem.url)
      expect(details).not.toBeNull()
      expect(details?.title).toBe(firstItem.title)
    })
  })

  describe("2. Raw Opportunity Ingestion Format", () => {
    it("produces standardized RawOpportunity objects with source provenance", async () => {
      const connector = new MockTestConnector({ id: "provenance-source-1" })
      const items = await connector.discover()

      expect(items.length).toBeGreaterThan(0)
      const raw = items[0]

      // Strict validation of requested RawOpportunity fields
      expect(raw).toHaveProperty("source", "provenance-source-1")
      expect(raw).toHaveProperty("sourceUrl")
      expect(raw).toHaveProperty("title")
      expect(raw).toHaveProperty("description")
      expect(raw).toHaveProperty("url")
      expect(raw).toHaveProperty("image")
      expect(raw).toHaveProperty("organization")
      expect(raw).toHaveProperty("rawContent")
      expect(raw).toHaveProperty("discoveredAt")

      // URLs must be non-empty strings
      expect(raw.sourceUrl.length).toBeGreaterThan(5)
      expect(raw.url.length).toBeGreaterThan(5)
      expect(raw.rawContent.length).toBeGreaterThan(10)
    })
  })

  describe("3. Rate Limiter", () => {
    it("enforces rate limiting without blocking first token", async () => {
      const startTime = Date.now()
      await rateLimiter.acquire("fast-test-source", 120)
      const elapsed = Date.now() - startTime
      expect(elapsed).toBeLessThan(50)
    })
  })

  describe("4. Source Registry Dynamic Management", () => {
    it("registers and retrieves connectors dynamically", () => {
      const customConnector = new MockTestConnector({
        id: "custom-university-events",
        name: "University Events Feed",
        priority: 10,
      })

      registry.register(customConnector)
      const retrieved = registry.get("custom-university-events")
      expect(retrieved).toBeDefined()
      expect(retrieved?.name).toBe("University Events Feed")

      const enabled = registry.listEnabled()
      expect(enabled.some((c) => c.id === "custom-university-events")).toBe(true)

      // Unregister
      const removed = registry.unregister("custom-university-events")
      expect(removed).toBe(true)
      expect(registry.get("custom-university-events")).toBeUndefined()
    })

    it("respects priority ordering among enabled connectors", () => {
      const highPriority = new MockTestConnector({ id: "high-priority", priority: 100 })
      const lowPriority = new MockTestConnector({ id: "low-priority", priority: 1 })

      registry.register(highPriority)
      registry.register(lowPriority)

      const enabled = registry.listEnabled()
      const highIdx = enabled.findIndex((c) => c.id === "high-priority")
      const lowIdx = enabled.findIndex((c) => c.id === "low-priority")

      expect(highIdx).toBeLessThan(lowIdx)

      registry.unregister("high-priority")
      registry.unregister("low-priority")
    })

    it("allows disabling a connector without unregistering it", () => {
      const toggleConnector = new MockTestConnector({ id: "toggle-connector", enabled: true })
      registry.register(toggleConnector)

      expect(registry.listEnabled().some((c) => c.id === "toggle-connector")).toBe(true)

      registry.setEnabled("toggle-connector", false)
      expect(registry.listEnabled().some((c) => c.id === "toggle-connector")).toBe(false)
      expect(registry.get("toggle-connector")).toBeDefined()

      registry.unregister("toggle-connector")
    })
  })

  describe("5. Fault Isolation & Structured Telemetry", () => {
    it("produces structured logs: started, items_discovered, items_failed, duration, error", async () => {
      const connector = new MockTestConnector({ id: "telemetry-test" })
      const { items, log } = await connector.runSyncWithLogging()

      expect(log).toHaveProperty("sourceId", "telemetry-test")
      expect(log).toHaveProperty("started")
      expect(log).toHaveProperty("items_discovered", items.length)
      expect(log).toHaveProperty("items_failed", 0)
      expect(log).toHaveProperty("duration")
      expect(log).toHaveProperty("error", null)
      expect(typeof log.duration).toBe("number")
    })

    it("isolates errors: a failed connector does NOT crash syncAllEnabled", async () => {
      const healthyConnector = new MockTestConnector({
        id: "healthy-source",
        simulateErrorOnDiscover: false,
      })

      const failingConnector = new MockTestConnector({
        id: "failing-source",
        simulateErrorOnDiscover: true,
      })

      registry.register(healthyConnector)
      registry.register(failingConnector)

      // Run syncAllEnabled
      const summary = await registry.syncAllEnabled()

      // The failing connector must report an error in its log
      const failingLog = summary.logs.find((l) => l.sourceId === "failing-source")
      expect(failingLog).toBeDefined()
      expect(failingLog?.error).toContain("Simulated upstream API timeout")
      expect(failingLog?.items_failed).toBe(1)

      // The healthy connector must STILL succeed and return items
      const healthyLog = summary.logs.find((l) => l.sourceId === "healthy-source")
      expect(healthyLog).toBeDefined()
      expect(healthyLog?.error).toBeNull()
      expect(healthyLog?.items_discovered).toBeGreaterThan(0)

      // Overall summary contains items from healthy sources despite failure
      expect(summary.totalItemsDiscovered).toBeGreaterThan(0)
      expect(summary.failedSources).toBeGreaterThanOrEqual(1)
      expect(summary.successfulSources).toBeGreaterThanOrEqual(1)

      registry.unregister("healthy-source")
      registry.unregister("failing-source")
    })
  })

  describe("6. Reference Connectors Health & Structure", () => {
    afterEach(() => {
      vi.restoreAllMocks()
      vi.unstubAllGlobals()
    })

    it("parses live Unstop and Devpost payloads and propagates HTTP failures", async () => {
      const fetchMock = vi.fn().mockImplementation(async (input: RequestInfo | URL) => {
        const url = String(input)
        if (url.includes("unstop.com")) {
          return new Response(
            JSON.stringify({
              data: {
                data: [
                  {
                    id: 101,
                    title: "Open Systems Challenge",
                    public_url: "competitions/open-systems-challenge",
                    organisation: { name: "Example Org" },
                    region: "online",
                    type: "competition",
                  },
                ],
              },
            }),
            { status: 200, headers: { "Content-Type": "application/json" } }
          )
        }
        return new Response(
          JSON.stringify({
            hackathons: [
              {
                id: 202,
                title: "Open Builder Hackathon",
                url: "https://devpost.com/hackathons/open-builder",
                organization_name: "Builder Org",
                displayed_location: { location: "Online" },
              },
            ],
          }),
          { status: 200, headers: { "Content-Type": "application/json" } }
        )
      })
      vi.stubGlobal("fetch", fetchMock)

      const unstop = new UnstopConnector()
      expect(unstop.type).toBe("WEB_PAGE")
      const unstopHealth = await unstop.healthCheck()
      expect(unstopHealth.ok).toBe(true)

      const unstopItems = await unstop.discover()
      expect(unstopItems.length).toBe(1)
      expect(unstopItems[0].source).toBe("unstop")
      expect(unstopItems[0].title).toBe("Open Systems Challenge")

      const devpost = new DevpostConnector()
      expect(devpost.type).toBe("RSS")
      const devpostHealth = await devpost.healthCheck()
      expect(devpostHealth.ok).toBe(true)

      const devpostItems = await devpost.discover()
      expect(devpostItems.length).toBe(1)
      expect(devpostItems[0].source).toBe("devpost")
      expect(devpostItems[0].title).toBe("Open Builder Hackathon")

      // Verify HTTP failure propagates instead of returning hardcoded fallback items
      fetchMock.mockResolvedValue(new Response("Service Unavailable", { status: 503, statusText: "Service Unavailable" }))
      vi.spyOn(console, "error").mockImplementation(() => {})
      await expect(new UnstopConnector({ id: "unstop-fail-test" }).discover()).rejects.toThrow("HTTP 503")
      await expect(new DevpostConnector({ id: "devpost-fail-test" }).discover()).rejects.toThrow("HTTP 503")
    })
  })
})
