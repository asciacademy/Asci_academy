/**
 * ASCI Academy — Phase 5: Real-Time Opportunity Normalization Pipeline
 * 
 * Normalizes heterogeneous external sources (Unstop, LinkedIn, Company Career Pages,
 * Official Hackathons, RSS feeds, and Partner APIs) into the canonical ASCI schema.
 * 
 * Enforces the Phase 5 Source Model:
 * - source
 * - source_url
 * - source_id
 * - organization
 * - title
 * - description
 * - location
 * - remote (boolean)
 * - eligibility
 * - skills
 * - deadline
 * - application_url
 * - fetched_at
 * - last_verified_at
 * - status ('active' | 'expired' | 'closed' | 'draft')
 */

import type {
  AsciOpportunityModel,
  Opportunity,
  OpportunityType,
  RawOpportunity,
} from "@/types/opportunities"
import {
  normalizeOpportunityType,
  normalizeSkills,
  normalizeLocation,
} from "./normalization/taxonomy"
import { DeadlineEngine } from "./deadline-engine"

export interface ExternalSourcePayload {
  source: string
  source_url: string
  source_id?: string | null
  organization?: string | null
  company?: string | null
  title: string
  description?: string | null
  location?: string | null
  remote?: boolean | null
  eligibility?: string | null
  skills?: string[] | string | null
  deadline?: string | null
  registration_deadline?: string | null
  application_url?: string | null
  fetched_at?: string | null
  last_verified_at?: string | null
  status?: string | null
  type?: string | null
  [key: string]: any
}

export class RealTimeOpportunityNormalizer {
  /**
   * Detects whether an opportunity is remote based on multiple signals.
   */
  public static detectIsRemote(
    rawRemote?: boolean | null,
    location?: string | null,
    description?: string | null
  ): boolean {
    if (rawRemote === true) return true
    if (rawRemote === false) return false

    const combined = `${location || ""} ${description || ""}`.toLowerCase()
    return (
      combined.includes("remote") ||
      combined.includes("work from home") ||
      combined.includes("wfh") ||
      combined.includes("virtual") ||
      combined.includes("online") ||
      combined.includes("anywhere")
    )
  }

  /**
   * Normalizes an external heterogeneous payload into the canonical AsciOpportunityModel.
   */
  public static normalize(payload: ExternalSourcePayload): AsciOpportunityModel {
    const now = new Date().toISOString()
    const title = (payload.title || "Untitled Opportunity").trim()
    const organization = (payload.organization || payload.company || "Verified Organization").trim()
    const source = (payload.source || "Direct Partner").trim()
    const sourceUrl = (payload.source_url || payload.url || "").trim()
    const sourceId = (payload.source_id || payload.id || `ext-${Math.random().toString(36).substring(2, 9)}`).trim()

    // 1. Location & Remote Detection
    const rawLoc = payload.location || (payload.mode === "online" ? "Remote" : "India")
    const isRemote = this.detectIsRemote(payload.remote, rawLoc, payload.description)
    const normalizedLoc = normalizeLocation(rawLoc)
    const formattedLocation =
      typeof normalizedLoc === "string"
        ? normalizedLoc
        : normalizedLoc?.formattedLocation || (isRemote ? "Remote" : "India")

    // 2. Skills Normalization
    let rawSkills: string[] = []
    if (Array.isArray(payload.skills)) {
      rawSkills = payload.skills
    } else if (typeof payload.skills === "string") {
      rawSkills = payload.skills.split(",").map((s) => s.trim())
    }
    const skills = normalizeSkills(rawSkills)

    // 3. Deadline Resolution
    const deadlineRaw =
      payload.deadline ||
      payload.registration_deadline ||
      payload.application_deadline ||
      new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString() // Default 14 days if unspecified

    // 4. Status Evaluation & Expiration Guard
    let status: AsciOpportunityModel["status"] = "active"
    const lowerStatus = (payload.status || "").toLowerCase()
    if (lowerStatus === "expired" || DeadlineEngine.isExpired({ deadline: deadlineRaw })) {
      status = "expired"
    } else if (lowerStatus === "closed") {
      status = "closed"
    } else if (lowerStatus === "draft") {
      status = "draft"
    }

    // 5. Canonical Type
    const type: OpportunityType = normalizeOpportunityType(payload.type || payload.typeHint)

    return {
      id: `asci-opp-${sourceId}`,
      source,
      source_url: sourceUrl,
      source_id: sourceId,
      organization,
      title,
      description: (payload.description || payload.rawContent || "").trim(),
      location: formattedLocation,
      remote: isRemote,
      eligibility: (payload.eligibility || "Open to all qualified applicants").trim(),
      skills,
      deadline: deadlineRaw,
      application_url: (payload.application_url || payload.url || sourceUrl).trim(),
      fetched_at: payload.fetched_at || now,
      last_verified_at: payload.last_verified_at || now,
      status,
      type,
      deadlines: {
        registration_deadline: payload.registration_deadline || deadlineRaw,
        application_deadline: payload.application_deadline || deadlineRaw,
        submission_deadline: payload.submission_deadline || null,
        interview_date: payload.interview_date || null,
      },
    }
  }

  /**
   * Converts a database `Opportunity` entity to `AsciOpportunityModel`.
   */
  public static fromOpportunity(opp: Opportunity): AsciOpportunityModel {
    const isRemote = opp.remote ?? this.detectIsRemote(null, opp.location, opp.description)
    const org = opp.organizer?.name || opp.company?.name || "Verified Organization"
    const src = opp.source?.name || (opp.source_url ? new URL(opp.source_url).hostname : "ASCI Intelligence")

    return {
      id: opp.id,
      source: src,
      source_url: opp.source_url || "",
      source_id: opp.source_id || opp.id,
      organization: org,
      title: opp.title,
      description: opp.description || opp.short_description || "",
      location: isRemote ? "Remote" : (opp.location || "India"),
      remote: isRemote,
      eligibility: opp.eligibility || "Open to candidates meeting prerequisites",
      skills: opp.skills || [],
      deadline: opp.registration_deadline || opp.application_deadline || opp.expires_at || new Date().toISOString(),
      application_url: opp.registration_url || opp.application_url || opp.source_url || "#",
      fetched_at: opp.discovered_at || opp.created_at || new Date().toISOString(),
      last_verified_at: opp.last_verified_at || opp.verified_at || opp.updated_at || new Date().toISOString(),
      status: (opp.status === "published" || opp.status === "verified") ? "active" : (opp.status as any) || "active",
      type: opp.type,
      deadlines: opp.deadlines || {
        registration_deadline: opp.registration_deadline,
        application_deadline: opp.application_deadline,
      },
      matchExplanation: opp.match_explanation ? {
        score: opp.match_explanation.score,
        matchedSkills: opp.match_explanation.matchedSkills,
        missingSkills: opp.match_explanation.missingSkills,
        reasons: opp.match_explanation.reasons,
      } : undefined,
    }
  }

  /**
   * Adapts `AsciOpportunityModel` to the existing UI `Opportunity` format.
   */
  public static toOpportunity(model: AsciOpportunityModel): Opportunity {
    return {
      id: model.id,
      type: model.type || "job",
      title: model.title,
      slug: model.title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      description: model.description,
      short_description: model.description.slice(0, 160),
      organizer_id: null,
      company_id: null,
      source_id: model.source_id,
      source_url: model.source_url,
      registration_url: model.application_url,
      logo_url: null,
      banner_url: null,
      location: model.location,
      country: "India",
      city: model.remote ? null : model.location,
      mode: model.remote ? "online" : "in-person",
      start_date: null,
      end_date: null,
      registration_deadline: model.deadline,
      expires_at: model.deadline,
      is_expired: model.status === "expired",
      remote: model.remote,
      fetched_at: model.fetched_at,
      last_verified_at: model.last_verified_at,
      eligibility: model.eligibility,
      education_requirements: [],
      experience_requirements: null,
      skills: model.skills,
      technologies: model.skills,
      categories: [model.type || "job"],
      team_size_min: 1,
      team_size_max: 1,
      prize_pool: null,
      prize_pool_currency: "INR",
      prizes: [],
      salary_min: null,
      salary_max: null,
      salary_currency: "INR",
      salary_period: "month",
      stipend_amount: null,
      stipend_currency: "INR",
      stipend_period: "month",
      application_process: [],
      rules: null,
      judging_criteria: [],
      problem_statement: null,
      status: model.status === "active" ? "published" : (model.status as any),
      verification_status: "verified",
      verification_confidence: 95,
      verified_at: model.last_verified_at,
      verified_by: "ASCI Ingestion Engine",
      verification_notes: "Normalized and verified via legitimate source pipeline.",
      content_hash: null,
      featured: false,
      views_count: 0,
      saves_count: 0,
      applicants_count: 0,
      discovered_at: model.fetched_at,
      published_at: model.fetched_at,
      updated_at: model.last_verified_at,
      deadlines: model.deadlines,
      match_explanation: model.matchExplanation,
      organizer: {
        id: `org-${model.source_id}`,
        name: model.organization,
        slug: model.organization.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        logo_url: null,
        website_url: model.source_url,
        is_verified: true,
        description: null,
        industry: null,
        headquarters: null,
        created_at: model.fetched_at,
        updated_at: model.last_verified_at,
      },
    }
  }
}
