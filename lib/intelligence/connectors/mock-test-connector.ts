import { BaseOpportunityConnector, type BaseConnectorOptions } from "./base-connector"
import type { RawOpportunity, SourceHealth } from "@/types/opportunities"

export interface MockConnectorOptions extends Partial<BaseConnectorOptions> {
  simulateNetworkLatencyMs?: number
  simulateErrorOnDiscover?: boolean
  customItems?: RawOpportunity[]
}

/**
 * Mock & Test Connector.
 *
 * Provides a reliable, offline-safe connector emitting realistic, source-independent
 * RawOpportunity objects for Hackathons, Competitions, Internships, and Full-time Jobs.
 * Used for automated verification and test pipelines.
 */
export class MockTestConnector extends BaseOpportunityConnector {
  private latencyMs: number
  private shouldFail: boolean
  private mockItems: RawOpportunity[]

  constructor(options: MockConnectorOptions = {}) {
    super({
      id: options.id || "test-mock-source",
      name: options.name || "Test Mock Talent Network",
      type: options.type || "API",
      baseUrl: options.baseUrl || "https://mock.asci.academy",
      priority: options.priority ?? 1,
      rateLimitPerMinute: options.rateLimitPerMinute ?? 60,
      enabled: options.enabled ?? true,
      termsUrl: "https://mock.asci.academy/terms",
      robotsUrl: "https://mock.asci.academy/robots.txt",
    })

    this.latencyMs = options.simulateNetworkLatencyMs ?? 10
    this.shouldFail = options.simulateErrorOnDiscover ?? false
    this.mockItems = options.customItems || this.getDefaultMockItems()
  }

  public static assertNotProduction(context: string): void {
    if (process.env.NODE_ENV === "production") {
      throw new Error(`[MockTestConnector] Refused to ${context} in production environment.`)
    }
  }

  public setSimulateError(fail: boolean): void {
    this.shouldFail = fail
  }

  protected async executeDiscover(): Promise<RawOpportunity[]> {
    MockTestConnector.assertNotProduction("run discover()")
    if (this.latencyMs > 0) {
      await new Promise((r) => setTimeout(r, this.latencyMs))
    }

    if (this.shouldFail) {
      throw new Error(`[${this.id}] Simulated upstream API timeout (HTTP 503)`)
    }

    return this.mockItems
  }

  protected async executeFetchDetails(url: string): Promise<RawOpportunity | null> {
    MockTestConnector.assertNotProduction("run fetchDetails()")
    if (this.latencyMs > 0) {
      await new Promise((r) => setTimeout(r, this.latencyMs))
    }

    const found = this.mockItems.find((item) => item.url === url || item.sourceUrl === url)
    return found || null
  }

  protected async executeHealthCheck(): Promise<SourceHealth> {
    MockTestConnector.assertNotProduction("run healthCheck()")
    if (this.latencyMs > 0) {
      await new Promise((r) => setTimeout(r, this.latencyMs))
    }

    if (this.shouldFail) {
      return {
        ok: false,
        status: "DEGRADED",
        latencyMs: this.latencyMs,
        lastCheckedAt: new Date().toISOString(),
        message: "Simulated health degradation",
      }
    }

    return {
      ok: true,
      status: "HEALTHY",
      latencyMs: this.latencyMs,
      lastCheckedAt: new Date().toISOString(),
      message: "Mock connector operational",
    }
  }

  private getDefaultMockItems(): RawOpportunity[] {
    const now = new Date().toISOString()
    const twoWeeksLater = new Date(Date.now() + 14 * 86400000).toISOString()
    const threeWeeksLater = new Date(Date.now() + 21 * 86400000).toISOString()

    return [
      {
        source: this.id,
        sourceUrl: "https://mock.asci.academy/hackathons/distributed-systems-2026",
        title: "Autonomous Distributed Systems Hackathon 2026",
        description:
          "Build fault-tolerant microservices, Raft consensus engines, and event-driven architectures with Go and Rust.",
        url: "https://mock.asci.academy/hackathons/distributed-systems-2026/register",
        image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80",
        organization: "Zerodha Tech & ASCI Labs",
        rawContent: `
# Autonomous Distributed Systems Hackathon 2026
Hosted by Zerodha Tech & ASCI Labs.
Build low-latency in-memory data structures and distributed consensus engines.
- Mode: Online
- Team Size: 1-4 Members
- Prize Pool: ₹5,00,000 INR
- Eligibility: All engineering college students & recent graduates
- Skills: Go, Rust, Distributed Systems, Linux
- Registration Deadline: ${twoWeeksLater}
        `,
        discoveredAt: now,
        typeHint: "hackathon",
        deadline: twoWeeksLater,
        location: "Online",
        mode: "online",
        reward: "₹5,00,000 INR",
        tags: ["Distributed Systems", "Go", "Rust", "High-Frequency"],
        metadata: {
          prizePoolNumber: 500000,
          teamMin: 1,
          teamMax: 4,
        },
      },
      {
        source: this.id,
        sourceUrl: "https://mock.asci.academy/jobs/swe-core-platform",
        title: "Software Engineer — Backend & Core Platform",
        description:
          "Join the high-scale infrastructure team architecting transactional ledger APIs handling 50k+ QPS with PostgreSQL and Go.",
        url: "https://mock.asci.academy/jobs/swe-core-platform/apply",
        image: "/partners/razorpay.svg",
        organization: "Razorpay",
        rawContent: `
# Backend Platform Software Engineer
Organization: Razorpay
Location: Bengaluru, India (Hybrid)
Role: Full-Time
Experience: 0-2 Years
Compensation: ₹20,00,000 - ₹28,00,000 LPA + Stock Options
Requirements:
- Strong foundations in DSA, concurrency, and OOP (Go, Java, or Python)
- Relational database indexing (PostgreSQL / MySQL)
- Understanding of distributed messaging (Kafka / RabbitMQ)
Apply by: ${threeWeeksLater}
        `,
        discoveredAt: now,
        typeHint: "job",
        deadline: threeWeeksLater,
        location: "Bengaluru, India",
        mode: "hybrid",
        reward: "₹20-28 LPA",
        tags: ["Go", "Kafka", "PostgreSQL", "Backend"],
        metadata: {
          salaryMin: 2000000,
          salaryMax: 2800000,
          experience: "0-2 Years",
        },
      },
      {
        source: this.id,
        sourceUrl: "https://mock.asci.academy/internships/google-cloud-ai-intern",
        title: "Software Engineering Intern — Cloud & Generative Systems",
        description:
          "Summer fellowship solving LLM evaluation, low-precision quantization, and autonomous development agents.",
        url: "https://mock.asci.academy/internships/google-cloud-ai-intern/apply",
        image: "/partners/google.svg",
        organization: "Google India",
        rawContent: `
# Software Engineering Intern — Cloud AI
Organization: Google India
Location: Bengaluru / Remote
Role: Internship (Summer 2026)
Duration: 3 Months
Stipend: ₹1,15,000 per month
Batch Eligibility: 2026, 2027 Graduating Batch
Skills: Python, PyTorch, C++, Machine Learning
Application Deadline: ${twoWeeksLater}
        `,
        discoveredAt: now,
        typeHint: "internship",
        deadline: twoWeeksLater,
        location: "Bengaluru / Remote",
        mode: "online",
        reward: "₹1,15,000/mo",
        tags: ["Python", "AI", "Machine Learning", "Cloud"],
        metadata: {
          stipendNumber: 115000,
          duration: "3 Months",
        },
      },
    ]
  }
}
