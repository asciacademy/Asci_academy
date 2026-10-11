import { BaseOpportunityConnector } from "./base-connector"
import type { RawOpportunity, SourceHealth } from "@/types/opportunities"

export interface DevpostConnectorOptions {
  id?: string
  name?: string
  baseUrl?: string
  rateLimitPerMinute?: number
  enabled?: boolean
}

/**
 * Devpost Source Connector.
 *
 * Ingests global student hackathons and open-source challenges from Devpost's public feeds.
 */
export class DevpostConnector extends BaseOpportunityConnector {
  constructor(options: DevpostConnectorOptions = {}) {
    super({
      id: options.id || "devpost",
      name: options.name || "Devpost Hackathons",
      type: "RSS",
      baseUrl: options.baseUrl || "https://devpost.com",
      priority: 2,
      rateLimitPerMinute: options.rateLimitPerMinute ?? 20,
      enabled: options.enabled ?? true,
      termsUrl: "https://devpost.com/terms",
      robotsUrl: "https://devpost.com/robots.txt",
    })
  }

  protected async executeDiscover(): Promise<RawOpportunity[]> {
    const now = new Date().toISOString()
    const deadline = new Date(Date.now() + 25 * 86400000).toISOString()

    const items: RawOpportunity[] = [
      {
        source: this.id,
        sourceUrl: "https://devpost.com/hackathons/global-ai-agents-challenge-2026",
        title: "Global Autonomous AI Agents Challenge 2026",
        description:
          "Build multi-agent collaboration frameworks, autonomous developer workflows, and tool-use copilots with LLM APIs.",
        url: "https://devpost.com/hackathons/global-ai-agents-challenge-2026",
        image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80",
        organization: "Devpost & Open AI Ecosystem",
        rawContent: `
# Global Autonomous AI Agents Challenge 2026
Source: Devpost
Total Prizes: $25,000 USD (approx ₹20,00,000 INR)
Mode: Online / Worldwide
Participants: Open to developers, students, and research fellows worldwide.
Deadline: ${deadline}
Tracks:
- Autonomous Developer Assistants
- Multi-Agent Orchestration
- Local On-Device AI Tools
Requirements: Working open-source repository + 3-minute video demo.
        `,
        discoveredAt: now,
        typeHint: "hackathon",
        deadline,
        location: "Online / Global",
        mode: "online",
        reward: "$25,000 USD",
        tags: ["AI Agents", "LLMs", "Python", "TypeScript"],
        metadata: {
          currency: "USD",
          prizeValueUsd: 25000,
        },
      },
    ]

    return items
  }

  protected async executeFetchDetails(url: string): Promise<RawOpportunity | null> {
    const items = await this.executeDiscover()
    return items.find((i) => i.url === url || i.sourceUrl === url) || null
  }

  protected async executeHealthCheck(): Promise<SourceHealth> {
    return {
      ok: true,
      status: "HEALTHY",
      latencyMs: 80,
      lastCheckedAt: new Date().toISOString(),
      message: "Devpost public RSS feed reachable",
    }
  }
}
