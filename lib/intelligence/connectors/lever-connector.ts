import { BaseOpportunityConnector, type BaseConnectorOptions } from "./base-connector"
import type { RawOpportunity, OpportunityType, OpportunityMode, SourceHealth } from "@/types/opportunities"

export interface LeverConnectorConfig extends Partial<BaseConnectorOptions> {
  siteToken: string // Company career board slug on Lever e.g. "netflix", "atlassian", "spotify"
  companyName: string
}

/**
 * Lever Official Public Company Career API Connector.
 *
 * Consumes official Lever public job postings endpoint:
 * GET https://api.lever.co/v0/postings/{siteToken}?mode=json
 *
 * Adheres to:
 * - Public official API without auth bypass or web scraping
 * - Rate limiting and structured error handling
 * - Dedicated extraction of department, employment type, location, and apply URL
 */
export class LeverCareerConnector extends BaseOpportunityConnector {
  public readonly siteToken: string
  public readonly companyName: string

  constructor(configOrSiteToken: string | LeverConnectorConfig, companyName?: string) {
    const config: LeverConnectorConfig =
      typeof configOrSiteToken === "string"
        ? {
            siteToken: configOrSiteToken,
            companyName: companyName || configOrSiteToken,
            id: `lever-${configOrSiteToken}`,
            name: `${companyName || configOrSiteToken} Careers (Lever API)`,
            type: "API",
            baseUrl: `https://api.lever.co/v0/postings/${configOrSiteToken}`,
          }
        : configOrSiteToken

    super({
      id: config.id || `lever-${config.siteToken}`,
      name: config.name || `${config.companyName} Careers (Lever API)`,
      type: "API",
      baseUrl: `https://api.lever.co/v0/postings/${config.siteToken}`,
      priority: config.priority ?? 1,
      rateLimitPerMinute: config.rateLimitPerMinute ?? 45,
      enabled: config.enabled ?? true,
      termsUrl: "https://www.lever.co/privacy-policy",
      robotsUrl: "https://api.lever.co/robots.txt",
    })
    this.siteToken = config.siteToken
    this.companyName = config.companyName
  }

  /**
   * Fetches official active job postings from the Lever public endpoint.
   */
  protected async executeDiscover(): Promise<RawOpportunity[]> {
    const url = `${this.baseUrl}?mode=json`

    try {
      const response = await fetch(url, {
        method: "GET",
        headers: {
          Accept: "application/json",
          "User-Agent": this.defaultUserAgent,
          ...this.customHeaders,
        },
      })

      if (!response.ok) {
        if (response.status === 404) {
          console.warn(`[Lever:${this.siteToken}] Company board not found (HTTP 404).`)
          return []
        }
        throw new Error(`Lever API responded with HTTP ${response.status}: ${response.statusText}`)
      }

      const postings = await response.json()
      if (!Array.isArray(postings)) return []

      return postings.map((posting: any) => this.mapLeverPostingToRaw(posting))
    } catch (err: any) {
      const message = err?.message || String(err)
      console.error(`[Lever:${this.siteToken}] Discovery failed:`, message)
      throw new Error(`[Lever:${this.siteToken}] ${message}`)
    }
  }

  /**
   * Fetches specific job detail from Lever API.
   */
  protected async executeFetchDetails(jobUrl: string): Promise<RawOpportunity | null> {
    const parts = jobUrl.split("/")
    const jobId = parts[parts.length - 1]

    if (!jobId) return null

    const detailUrl = `${this.baseUrl}/${jobId}`
    try {
      const response = await fetch(detailUrl, {
        headers: {
          Accept: "application/json",
          "User-Agent": this.defaultUserAgent,
        },
      })

      if (!response.ok) return null

      const posting = await response.json()
      return this.mapLeverPostingToRaw(posting)
    } catch {
      return null
    }
  }

  /**
   * Maps a raw Lever API posting to ASCI RawOpportunity.
   */
  public mapLeverPostingToRaw(posting: any): RawOpportunity {
    const title = (posting.text || "Untitled Position").trim()
    const commitment = posting.categories?.commitment?.toLowerCase() || ""

    const isInternship =
      title.toLowerCase().includes("intern") ||
      title.toLowerCase().includes("internship") ||
      commitment.includes("intern")

    const typeHint: OpportunityType = isInternship ? "internship" : "job"

    // Department & Workplace
    const department = posting.categories?.department || posting.categories?.team || "Engineering"
    const location = posting.categories?.location || "Remote"
    const workplaceType = (posting.workplaceType || "").toLowerCase()

    let mode: OpportunityMode = "hybrid"
    if (workplaceType === "remote" || location.toLowerCase().includes("remote")) {
      mode = "online"
    } else if (workplaceType === "onsite" || workplaceType === "on-site") {
      mode = "in-person"
    }

    const description = posting.descriptionPlain || posting.description || ""
    const postedAt = posting.createdAt ? new Date(posting.createdAt).toISOString() : new Date().toISOString()

    return {
      source: this.id,
      sourceUrl: posting.hostedUrl || `${this.baseUrl}/${posting.id}`,
      title,
      description,
      url: posting.applyUrl || posting.hostedUrl || `${this.baseUrl}/${posting.id}`,
      organization: this.companyName,
      rawContent: description,
      discoveredAt: new Date().toISOString(),
      typeHint,
      location,
      mode,
      department,
      employmentType: isInternship ? "internship" : commitment || "full-time",
      duration: isInternship ? "Summer / 3-6 Months" : undefined,
      postedAt,
      metadata: {
        leverId: posting.id,
        siteToken: this.siteToken,
        workplaceType: posting.workplaceType,
        commitment: posting.categories?.commitment,
      },
    }
  }

  /**
   * Probes public board health and reachability.
   */
  protected async executeHealthCheck(): Promise<SourceHealth> {
    const start = Date.now()
    try {
      const res = await this.fetchSafe(`${this.baseUrl}?limit=1`)
      const latencyMs = Date.now() - start
      return {
        ok: res.ok,
        status: res.ok ? "HEALTHY" : "DEGRADED",
        latencyMs,
        lastCheckedAt: new Date().toISOString(),
        message: res.ok ? "Lever board reachable" : `HTTP ${res.status}`,
      }
    } catch (err: any) {
      return {
        ok: false,
        status: "DOWN",
        latencyMs: Date.now() - start,
        lastCheckedAt: new Date().toISOString(),
        message: err.message || "Failed health probe",
      }
    }
  }
}

export const LeverConnector = LeverCareerConnector
export type LeverConnector = LeverCareerConnector
