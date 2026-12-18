import { BaseOpportunityConnector, type BaseConnectorOptions } from "./base-connector"
import type { RawOpportunity, OpportunityType, OpportunityMode, SourceHealth } from "@/types/opportunities"

export interface GreenhouseConnectorConfig extends Partial<BaseConnectorOptions> {
  boardToken: string // Company board slug e.g. "figma", "stripe", "github", "cloudflare"
  companyName: string
}

/**
 * Greenhouse Official Company Career API Connector.
 *
 * Consumes official, public Greenhouse job board API:
 * GET https://boards-api.greenhouse.io/v1/boards/{boardToken}/jobs?content=true
 *
 * Adheres to:
 * - Public official API without auth bypass or scraping
 * - Strict rate limiting and error isolation
 * - Full job and internship field extraction
 */
export class GreenhouseCareerConnector extends BaseOpportunityConnector {
  public readonly boardToken: string
  public readonly companyName: string

  constructor(configOrBoardToken: string | GreenhouseConnectorConfig, companyName?: string) {
    const config: GreenhouseConnectorConfig =
      typeof configOrBoardToken === "string"
        ? { boardToken: configOrBoardToken, companyName: companyName || configOrBoardToken, id: `greenhouse-${configOrBoardToken}`, name: `${companyName || configOrBoardToken} Careers (Greenhouse API)`, type: "API", baseUrl: `https://boards-api.greenhouse.io/v1/boards/${configOrBoardToken}` }
        : configOrBoardToken

    super({
      id: config.id || `greenhouse-${config.boardToken}`,
      name: config.name || `${config.companyName} Careers (Greenhouse API)`,
      type: "API",
      baseUrl: `https://boards-api.greenhouse.io/v1/boards/${config.boardToken}`,
      priority: config.priority ?? 1,
      rateLimitPerMinute: config.rateLimitPerMinute ?? 45,
      enabled: config.enabled ?? true,
      termsUrl: "https://www.greenhouse.com/privacy-policy",
      robotsUrl: "https://boards-api.greenhouse.io/robots.txt",
    })
    this.boardToken = config.boardToken
    this.companyName = config.companyName
  }

  /**
   * Fetches official active job postings from the Greenhouse public endpoint.
   */
  protected async executeDiscover(): Promise<RawOpportunity[]> {
    const url = `${this.baseUrl}/jobs?content=true`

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
          console.warn(`[Greenhouse:${this.boardToken}] Board not found (HTTP 404).`)
          return []
        }
        throw new Error(`Greenhouse API responded with HTTP ${response.status}: ${response.statusText}`)
      }

      const data = await response.json()
      const jobs = data.jobs || []

      return jobs.map((job: any) => this.mapGreenhouseJobToRaw(job))
    } catch (err: any) {
      const message = err?.message || String(err)
      console.error(`[Greenhouse:${this.boardToken}] Discovery failed:`, message)
      throw new Error(`[Greenhouse:${this.boardToken}] ${message}`)
    }
  }

  /**
   * Fetches an individual job detail by Greenhouse job ID or direct API URL.
   */
  protected async executeFetchDetails(jobUrl: string): Promise<RawOpportunity | null> {
    const match = jobUrl.match(/jobs\/(\d+)/)
    const jobId = match ? match[1] : null

    if (!jobId) {
      return null
    }

    const detailApiUrl = `${this.baseUrl}/jobs/${jobId}`
    try {
      const response = await fetch(detailApiUrl, {
        headers: {
          Accept: "application/json",
          "User-Agent": this.defaultUserAgent,
        },
      })

      if (!response.ok) {
        return null
      }

      const job = await response.json()
      return this.mapGreenhouseJobToRaw(job)
    } catch {
      return null
    }
  }

  /**
   * Maps a raw Greenhouse API record into ASCI's unified RawOpportunity representation.
   */
  public mapGreenhouseJobToRaw(job: any): RawOpportunity {
    const title = (job.title || "Untitled Role").trim()
    const isInternship =
      title.toLowerCase().includes("intern") ||
      title.toLowerCase().includes("internship") ||
      title.toLowerCase().includes("fellow") ||
      title.toLowerCase().includes("trainee")

    const typeHint: OpportunityType = isInternship ? "internship" : "job"

    // Department extraction
    const departments = (job.departments || []).map((d: any) => d.name).filter(Boolean)
    const primaryDept = departments[0] || "Engineering"

    // Location & Work Mode
    const locationName = job.location?.name || "Global / Remote"
    const lowerLoc = locationName.toLowerCase()
    let mode: OpportunityMode = "hybrid"
    if (lowerLoc.includes("remote") || lowerLoc.includes("virtual")) {
      mode = "online"
    } else if (lowerLoc.includes("on-site") || lowerLoc.includes("in-person")) {
      mode = "in-person"
    }

    // Clean description content
    const rawContent = job.content || ""

    return {
      source: this.id,
      sourceUrl: job.absolute_url || `${this.baseUrl}/jobs/${job.id}`,
      title,
      description: rawContent,
      url: job.absolute_url || `${this.baseUrl}/jobs/${job.id}`,
      organization: this.companyName,
      rawContent,
      discoveredAt: new Date().toISOString(),
      typeHint,
      location: locationName,
      mode,
      department: primaryDept,
      employmentType: isInternship ? "internship" : "full-time",
      duration: isInternship ? "3–6 Months" : undefined,
      postedAt: job.updated_at || new Date().toISOString(),
      metadata: {
        greenhouseId: job.id,
        boardToken: this.boardToken,
        departments,
        offices: (job.offices || []).map((o: any) => o.name),
        requisitionId: job.requisition_id,
      },
    }
  }

  /**
   * Probes public board health and reachability.
   */
  protected async executeHealthCheck(): Promise<SourceHealth> {
    const start = Date.now()
    try {
      const res = await this.fetchSafe(`${this.baseUrl}/jobs?content=false`)
      const latencyMs = Date.now() - start
      return {
        ok: res.ok,
        status: res.ok ? "HEALTHY" : "DEGRADED",
        latencyMs,
        lastCheckedAt: new Date().toISOString(),
        message: res.ok ? "Greenhouse board reachable" : `HTTP ${res.status}`,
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

export const GreenhouseConnector = GreenhouseCareerConnector
export type GreenhouseConnector = GreenhouseCareerConnector
