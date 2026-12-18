import { BaseOpportunityConnector } from "./base-connector"
import type { OpportunityMode, OpportunityType, RawOpportunity, SourceHealth } from "@/types/opportunities"

export interface UnstopConnectorOptions {
  id?: string
  name?: string
  baseUrl?: string
  rateLimitPerMinute?: number
  enabled?: boolean
}

interface UnstopRawItem {
  id?: number | string
  title?: string
  public_url?: string
  seo_url?: string
  organisation?: { name?: string }
  logoUrl2?: string
  thumb?: string
  region?: string
  type?: string
  end_date?: string
  regnRequirements?: { end_regn_dt?: string }
  details?: string
  short_desc?: string
  filters?: Array<{ name?: string }>
  prizes?: Array<{ cash?: number | string; currency?: string }>
}

/**
 * Unstop Source Connector.
 *
 * Fetches live public listings from Unstop's public opportunity search endpoint.
 * Never returns fabricated/hardcoded opportunities on failure.
 */
export class UnstopConnector extends BaseOpportunityConnector {
  private readonly feedUrl: string

  constructor(options: UnstopConnectorOptions = {}) {
    const baseUrl = options.baseUrl || "https://unstop.com"
    super({
      id: options.id || "unstop",
      name: options.name || "Unstop Talent Ecosystem",
      type: "WEB_PAGE",
      baseUrl,
      priority: 1,
      rateLimitPerMinute: options.rateLimitPerMinute ?? 20,
      enabled: options.enabled ?? true,
      termsUrl: "https://unstop.com/terms-and-conditions",
      robotsUrl: "https://unstop.com/robots.txt",
    })
    this.feedUrl = `${baseUrl.replace(/\/+$/, "")}/api/public/opportunity/search-result?opportunity=competitions&per_page=20&open=true`
  }

  protected async executeDiscover(): Promise<RawOpportunity[]> {
    try {
      const response = await this.fetchSafe(this.feedUrl, {
        method: "GET",
        headers: { Accept: "application/json" },
      })

      if (!response.ok) {
        throw new Error(`Unstop API responded with HTTP ${response.status}: ${response.statusText}`)
      }

      const payload = (await response.json()) as {
        data?: { data?: UnstopRawItem[] } | UnstopRawItem[]
      }

      const rows = Array.isArray(payload?.data)
        ? payload.data
        : Array.isArray(payload?.data?.data)
        ? payload.data.data
        : null

      if (!rows) {
        throw new Error("Unstop API returned an unexpected payload shape.")
      }

      return rows
        .filter((item): item is UnstopRawItem & { title: string } => Boolean(item?.title))
        .map((item) => this.mapUnstopItemToRaw(item))
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err)
      console.error(`[Unstop:${this.id}] Discovery failed:`, message)
      throw new Error(`[Unstop:${this.id}] ${message}`)
    }
  }

  public mapUnstopItemToRaw(item: UnstopRawItem & { title: string }): RawOpportunity {
    const rawPath = item.public_url || item.seo_url || (item.id ? `competitions/${item.id}` : "")
    const fullUrl = rawPath.startsWith("http")
      ? rawPath
      : `${this.baseUrl.replace(/\/+$/, "")}/${rawPath.replace(/^\/+/, "")}`

    const rawRegion = (item.region || "online").toLowerCase()
    const mode: OpportunityMode = rawRegion.includes("offline")
      ? "in-person"
      : rawRegion.includes("hybrid")
      ? "hybrid"
      : "online"

    const rawType = (item.type || "").toLowerCase()
    const typeHint: OpportunityType = rawType.includes("hackathon")
      ? "hackathon"
      : rawType.includes("internship")
      ? "internship"
      : rawType.includes("job")
      ? "job"
      : "competition"

    const firstPrize = item.prizes?.[0]
    const reward = firstPrize?.cash ? `${firstPrize.currency || "INR"} ${firstPrize.cash}` : null

    return this.formatRawOpportunity({
      sourceUrl: fullUrl,
      url: fullUrl,
      title: item.title,
      description: item.short_desc || item.details || item.title,
      rawContent: item.details || item.short_desc || item.title,
      image: item.thumb || item.logoUrl2 || null,
      organization: item.organisation?.name || "Unstop",
      typeHint,
      deadline: item.regnRequirements?.end_regn_dt || item.end_date || null,
      location: mode === "online" ? "Online" : item.region || "See listing",
      mode,
      reward,
      tags: (item.filters || []).map((f) => f.name).filter((n): n is string => Boolean(n)),
      metadata: {
        platform: "unstop",
        unstopId: item.id,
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
        message: res.ok ? "Unstop public feed reachable" : `HTTP ${res.status}`,
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed health probe"
      console.error(`[Unstop:${this.id}] Health check failed:`, message)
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
