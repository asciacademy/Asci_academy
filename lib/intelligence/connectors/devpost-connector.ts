import { BaseOpportunityConnector } from "./base-connector"
import type { OpportunityMode, RawOpportunity, SourceHealth } from "@/types/opportunities"

export interface DevpostConnectorOptions {
  id?: string
  name?: string
  baseUrl?: string
  rateLimitPerMinute?: number
  enabled?: boolean
}

interface DevpostHackathonItem {
  id?: number | string
  title?: string
  url?: string
  thumbnail_url?: string
  organization_name?: string
  submission_period_dates?: string
  displayed_location?: { location?: string }
  prize_amount?: string
  themes?: Array<{ name?: string }>
  tagline?: string
}

/**
 * Devpost Source Connector.
 *
 * Fetches live public hackathons from Devpost's public hackathons endpoint.
 * Never returns fabricated/hardcoded hackathons on failure.
 */
export class DevpostConnector extends BaseOpportunityConnector {
  private readonly feedUrl: string

  constructor(options: DevpostConnectorOptions = {}) {
    const baseUrl = options.baseUrl || "https://devpost.com"
    super({
      id: options.id || "devpost",
      name: options.name || "Devpost Hackathons",
      type: "RSS",
      baseUrl,
      priority: 2,
      rateLimitPerMinute: options.rateLimitPerMinute ?? 20,
      enabled: options.enabled ?? true,
      termsUrl: "https://devpost.com/terms",
      robotsUrl: "https://devpost.com/robots.txt",
    })
    this.feedUrl = `${baseUrl.replace(/\/+$/, "")}/api/hackathons?status[]=open&per_page=20`
  }

  protected async executeDiscover(): Promise<RawOpportunity[]> {
    try {
      const response = await this.fetchSafe(this.feedUrl, {
        method: "GET",
        headers: { Accept: "application/json" },
      })

      if (!response.ok) {
        throw new Error(`Devpost API responded with HTTP ${response.status}: ${response.statusText}`)
      }

      const payload = (await response.json()) as { hackathons?: DevpostHackathonItem[] }
      if (!Array.isArray(payload?.hackathons)) {
        throw new Error("Devpost API returned an unexpected payload shape.")
      }

      return payload.hackathons
        .filter((item): item is DevpostHackathonItem & { title: string; url: string } =>
          Boolean(item?.title && item?.url)
        )
        .map((item) => this.mapDevpostItemToRaw(item))
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err)
      console.error(`[Devpost:${this.id}] Discovery failed:`, message)
      throw new Error(`[Devpost:${this.id}] ${message}`)
    }
  }

  public mapDevpostItemToRaw(item: DevpostHackathonItem & { title: string; url: string }): RawOpportunity {
    const location = item.displayed_location?.location || "Online"
    const lowerLoc = location.toLowerCase()
    const mode: OpportunityMode = lowerLoc.includes("online")
      ? "online"
      : lowerLoc.includes("hybrid")
      ? "hybrid"
      : "in-person"

    const image = item.thumbnail_url
      ? item.thumbnail_url.startsWith("//")
        ? `https:${item.thumbnail_url}`
        : item.thumbnail_url
      : null

    const description = item.tagline || `${item.title} (${item.submission_period_dates || "Open"})`

    return this.formatRawOpportunity({
      sourceUrl: item.url,
      url: item.url,
      title: item.title,
      description,
      rawContent: description,
      image,
      organization: item.organization_name || "Devpost",
      typeHint: "hackathon",
      deadline: null,
      location,
      mode,
      reward: item.prize_amount ? item.prize_amount.replace(/<[^>]+>/g, "").trim() : null,
      tags: (item.themes || []).map((t) => t.name).filter((n): n is string => Boolean(n)),
      metadata: {
        platform: "devpost",
        devpostId: item.id,
        submissionPeriodDates: item.submission_period_dates,
      },
    })
  }

  protected async executeFetchDetails(url: string): Promise<RawOpportunity | null> {
    const items = await this.executeDiscover()
    return items.find((i) => i.url === url || i.sourceUrl === url) || null
  }

  protected async executeHealthCheck(): Promise<SourceHealth> {
    const start = Date.now()
    try {
      const res = await this.fetchSafe(this.feedUrl, {
        method: "GET",
        headers: { Accept: "application/json" },
      })
      const latencyMs = Date.now() - start
      return {
        ok: res.ok,
        status: res.ok ? "HEALTHY" : "DEGRADED",
        latencyMs,
        lastCheckedAt: new Date().toISOString(),
        message: res.ok ? "Devpost public feed reachable" : `HTTP ${res.status}`,
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed health probe"
      console.error(`[Devpost:${this.id}] Health check failed:`, message)
      return {
        ok: false,
        status: "DOWN",
        latencyMs: Date.now() - start,
        lastCheckedAt: new Date().toISOString(),
        message,
      }
    }
  }
}
