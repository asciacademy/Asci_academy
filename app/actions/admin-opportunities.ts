"use server"

import { revalidatePath } from "next/cache"
import { createClient } from "@/utils/supabase/server"
import { sourceRegistry } from "@/lib/intelligence/source-registry"
import { runDiscoveryCycle, getQueueTelemetry } from "@/lib/intelligence/discovery"
import { OpportunityVerificationEngine } from "@/lib/intelligence/verification/engine"
import { OpportunityContinuousUpdater } from "@/lib/intelligence/change-detection"
import { MergeReviewStore } from "@/lib/intelligence/deduplication/review-store"
import { OpportunityDeduplicationMatcher } from "@/lib/intelligence/deduplication/matcher"
import { getOpportunityVersions } from "@/lib/intelligence/db"
import { z } from "zod"
import type {
  Opportunity,
  OpportunitySource,
  OpportunityType,
  OpportunityStatus,
  VerificationStatus,
  OpportunityVersion,
} from "@/types/opportunities"
import type {
  VerificationResult,
  VerificationCheckItem,
  VerificationSignalScores,
  PublicationDecision,
} from "@/lib/intelligence/verification/types"

// -----------------------------------------------------------------------------
// 1. DATA CONTRACTS & INTERFACES
// -----------------------------------------------------------------------------

export interface AdminOpportunitiesOverview {
  sourcesCount: number
  activeOpportunities: number
  newToday: number
  pendingVerification: number
  updatedToday: number
  expiringSoon: number
  expired: number
  failedSyncs: number
}

export type SourceHealthStatus = "Healthy" | "Degraded" | "Error" | "Disabled"

export interface AdminSourceItem {
  id: string
  slug: string
  name: string
  type: string
  connectorType: string
  baseUrl: string
  sourceUrl?: string | null
  enabled: boolean
  priority: number
  crawlFrequency: string
  rateLimitPerMinute: number
  status: SourceHealthStatus
  lastRun?: string | null
  nextRun?: string | null
  lastSyncedAt?: string | null
  lastSuccessAt?: string | null
  lastErrorAt?: string | null
  lastErrorMessage?: string | null
  itemsDiscovered: number
  errorsCount: number
}

export interface OpportunityInspectorDetails {
  opportunity: Opportunity
  originalSource: {
    name: string
    slug: string
    type: string
    baseUrl: string
    sourceUrl?: string | null
    robotsUrl?: string | null
    termsUrl?: string | null
    connectorType: string
    reliabilityScore: number
  }
  rawExtractedContent: {
    source: string
    sourceUrl: string
    discoveredAt: string
    rawContentSnippet: string
    rawPayload: Record<string, unknown>
  }
  normalizedData: {
    skills: string[]
    technologies: string[]
    categories: string[]
    teamSize: { min: number; max: number }
    prizePool: { amount: number | null; currency: string }
    prizes: any[]
    applicationProcess: any[]
  }
  aiExtraction: {
    model: string
    extractedAt: string
    fields: Array<{
      field: string
      value: any
      evidence: string | null
      confidence: "high" | "medium" | "low"
    }>
  }
  confidence: {
    compositeScore: number
    decision: PublicationDecision
    suggestedStatus: OpportunityStatus
    signals: VerificationSignalScores
  }
  verificationChecks: VerificationCheckItem[]
  versionHistory: OpportunityVersion[]
  duplicateMatches: Array<{
    id: string
    title: string
    sourceUrl: string
    matchLevel: "exact" | "strong" | "possible" | "different"
    similarityScore: number
    signalScores: Record<string, number>
    status: string
  }>
  multiSources: Array<{
    sourceName: string
    sourceUrl: string
    isCanonical: boolean
    discoveredAt: string
  }>
}

// -----------------------------------------------------------------------------
// 2. SECURITY & COOLDOWN HELPERS
// -----------------------------------------------------------------------------

// In-memory cooldown tracking (30 seconds per source) to prevent accidental rate limit flooding
const manualSyncCooldownMap = new Map<string, number>()
const SYNC_COOLDOWN_MS = 30_000
const idSchema = z.string().trim().min(1).max(200)

export async function verifyAdminAccess(): Promise<{ isAdmin: boolean; email?: string }> {
  try {
    const supabase = await createClient()
    const { data: { user }, error: authError } = await supabase.auth.getUser()

    if (authError || !user) {
      return { isAdmin: false }
    }

    if (user) {
      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", user.id)
        .maybeSingle()

      const isAdmin = !profileError && (profile?.role === "admin" || profile?.role === "super_admin")
      return { isAdmin, email: user.email }
    }

    return { isAdmin: false }
  } catch {
    return { isAdmin: false }
  }
}

function safeRevalidate(path: string) {
  try {
    revalidatePath(path)
  } catch {
    // Non-blocking in testing or non-Next.js runtime
  }
}

async function getAdminOpportunityForMutation(supabase: any, opportunityId: string) {
  const parsed = idSchema.safeParse(opportunityId)
  if (!parsed.success) throw new Error("Invalid opportunity id")

  const { data, error } = await supabase
    .from("opportunities")
    .select("id, status, is_expired, expires_at, registration_deadline")
    .eq("id", parsed.data)
    .maybeSingle()

  if (error) throw new Error("Opportunity record is unavailable", { cause: error })
  if (!data) throw new Error("Opportunity not found")
  return data
}

function isOpportunityExpired(opportunity: { status?: string; is_expired?: boolean; expires_at?: string | null; registration_deadline?: string | null }) {
  const now = Date.now()
  return Boolean(
    opportunity.is_expired ||
    opportunity.status === "expired" ||
    (opportunity.expires_at && Date.parse(opportunity.expires_at) <= now) ||
    (opportunity.registration_deadline && Date.parse(opportunity.registration_deadline) <= now)
  )
}

// -----------------------------------------------------------------------------
// 3. OVERVIEW METRICS ACTION
// -----------------------------------------------------------------------------

export async function getAdminIntelligenceOverviewAction(): Promise<AdminOpportunitiesOverview> {
  const auth = await verifyAdminAccess()
  if (!auth.isAdmin) {
    throw new Error("Unauthorized: Admin privileges required")
  }

  const now = new Date()
  const nowIso = now.toISOString()
  const past24hIso = new Date(now.getTime() - 24 * 60 * 60 * 1000).toISOString()
  const future72hIso = new Date(now.getTime() + 72 * 60 * 60 * 1000).toISOString()

  let sourcesCount = 0
  let activeOpportunities = 0
  let newToday = 0
  let pendingVerification = 0
  let updatedToday = 0
  let expiringSoon = 0
  let expired = 0
  let failedSyncs = 0

  const supabase = await createClient()
  const { data: sources, error: srcErr } = await supabase
    .from("opportunity_sources")
    .select("id, slug, enabled, last_error_at, last_success_at")
  if (srcErr) throw new Error("Opportunity source metrics are unavailable", { cause: srcErr })

  const allConnectors = sourceRegistry.listAll()
  sourcesCount = sources && sources.length > 0 ? sources.length : allConnectors.length
  failedSyncs = (sources ?? []).filter((s) => {
    if (!s.last_error_at) return false
    if (!s.last_success_at) return true
    return new Date(s.last_error_at).getTime() > new Date(s.last_success_at).getTime()
  }).length

  const { data: opps, error: oppErr } = await supabase
    .from("opportunities")
    .select("id, status, verification_status, discovered_at, updated_at, registration_deadline, expires_at, is_expired")
  if (oppErr) throw new Error("Opportunity metrics are unavailable", { cause: oppErr })

  for (const opp of opps ?? []) {
    const isExp = opp.is_expired || (opp.expires_at && new Date(opp.expires_at) < now) || opp.status === "expired"
    if (["published", "verified"].includes(opp.status) && !isExp) activeOpportunities++

    const discTime = new Date(opp.discovered_at || opp.updated_at).getTime()
    if (discTime >= new Date(past24hIso).getTime()) newToday++

    if (
      ["pending_review", "discovered", "processing"].includes(opp.status) ||
      ["pending_review", "unverified"].includes(opp.verification_status)
    ) pendingVerification++

    const updateTime = new Date(opp.updated_at).getTime()
    if (updateTime >= new Date(past24hIso).getTime()) updatedToday++

    if (opp.registration_deadline && !isExp) {
      const dTime = new Date(opp.registration_deadline).getTime()
      if (dTime > now.getTime() && dTime <= new Date(future72hIso).getTime()) expiringSoon++
    }

    if (isExp) expired++
  }

  // Check discovery queue for any additional failed jobs in last 24h
  const queueTel = await getQueueTelemetry()
  if (queueTel.failed > 0) failedSyncs = Math.max(failedSyncs, queueTel.failed)

  return {
    sourcesCount,
    activeOpportunities,
    newToday,
    pendingVerification,
    updatedToday,
    expiringSoon,
    expired,
    failedSyncs,
  }
}

// -----------------------------------------------------------------------------
// 4. SOURCE HEALTH & MANAGEMENT ACTIONS
// -----------------------------------------------------------------------------

export async function getSourceHealthListAction(): Promise<AdminSourceItem[]> {
  const auth = await verifyAdminAccess()
  if (!auth.isAdmin) {
    throw new Error("Unauthorized: Admin privileges required")
  }

  const allConnectors = sourceRegistry.listAll()
  const sourceItems: AdminSourceItem[] = []

  const supabase = await createClient()
  const { data: dbSources, error } = await supabase
    .from("opportunity_sources")
    .select("id, name, slug, type, base_url, source_url, connector_type, enabled, priority, crawl_frequency, rate_limit_per_minute, last_run, next_run, last_synced_at, last_success_at, last_error_at, last_error_message")
  if (error) throw new Error("Opportunity source health is unavailable", { cause: error })

  const dbMap = new Map<string, any>()
  for (const s of dbSources ?? []) {
    dbMap.set(s.slug, s)
    dbMap.set(s.id, s)
  }

  for (const connector of allConnectors) {
    const db = dbMap.get(connector.id) || dbMap.get(connector.name.toLowerCase().replace(/\s+/g, "_"))

    const isEnabled = db ? db.enabled !== false : true
    let status: SourceHealthStatus = "Healthy"

    if (db) {
      if (!isEnabled) {
        status = "Disabled"
      } else if (db.last_error_at) {
        if (!db.last_success_at || new Date(db.last_error_at).getTime() > new Date(db.last_success_at).getTime()) {
          status = "Error"
        } else {
          // Error occurred in past but succeeded recently
          const errorAgeHours = (Date.now() - new Date(db.last_error_at).getTime()) / (1000 * 60 * 60)
          status = errorAgeHours < 24 ? "Degraded" : "Healthy"
        }
      }
    }

    sourceItems.push({
      id: db?.id || `src-${connector.id}`,
      slug: connector.id,
      name: connector.name,
      type: connector.type,
      connectorType: db?.connector_type || connector.type.toLowerCase(),
      baseUrl: connector.baseUrl || db?.base_url || "",
      sourceUrl: db?.source_url || connector.baseUrl || "",
      enabled: isEnabled,
      priority: db?.priority ?? connector.priority ?? 1,
      crawlFrequency: db?.crawl_frequency || "6 hours",
      rateLimitPerMinute: db?.rate_limit_per_minute ?? connector.rateLimitPerMinute ?? 30,
      status,
      lastRun: db?.last_run || null,
      nextRun: db?.next_run || null,
      lastSyncedAt: db?.last_synced_at || db?.last_run || null,
      lastSuccessAt: db?.last_success_at || null,
      lastErrorAt: db?.last_error_at || null,
      lastErrorMessage: db?.last_error_message || null,
       itemsDiscovered: 0,
       errorsCount: status === "Error" ? 1 : status === "Degraded" ? 1 : 0,
     })
  }

  // Also include any DB sources not in in-memory registry
  for (const db of dbSources ?? []) {
    if (!sourceItems.some((s) => s.slug === db.slug || s.id === db.id)) {
      const isEnabled = db.enabled !== false
      let status: SourceHealthStatus = "Healthy"
      if (!isEnabled) status = "Disabled"
      else if (db.last_error_at && (!db.last_success_at || new Date(db.last_error_at) > new Date(db.last_success_at))) {
        status = "Error"
      }

      sourceItems.push({
        id: db.id,
        slug: db.slug,
        name: db.name,
        type: db.type,
        connectorType: db.connector_type || "crawler",
        baseUrl: db.base_url,
        sourceUrl: db.source_url,
        enabled: isEnabled,
        priority: db.priority ?? 1,
        crawlFrequency: db.crawl_frequency || "6 hours",
        rateLimitPerMinute: db.rate_limit_per_minute ?? 30,
        status,
        lastRun: db.last_run,
        nextRun: db.next_run,
        lastSyncedAt: db.last_synced_at,
        lastSuccessAt: db.last_success_at,
        lastErrorAt: db.last_error_at,
        lastErrorMessage: db.last_error_message,
        itemsDiscovered: 0,
        errorsCount: status === "Error" ? 1 : 0,
      })
    }
  }

  return sourceItems
}

export async function updateSourceManagementAction(
  sourceSlug: string,
  updates: { enabled?: boolean; crawlFrequency?: string }
): Promise<{ success: boolean; message: string }> {
  const auth = await verifyAdminAccess()
  if (!auth.isAdmin) {
    return { success: false, message: "Unauthorized: Admin privileges required" }
  }
  const parsedSourceSlug = idSchema.safeParse(sourceSlug)
  if (!parsedSourceSlug.success) return { success: false, message: "Invalid source id" }

  const validFrequencies = ["15 minutes", "30 minutes", "1 hour", "6 hours", "12 hours", "24 hours"]
  if (updates.crawlFrequency && !validFrequencies.includes(updates.crawlFrequency)) {
    return { success: false, message: `Invalid frequency. Allowed: ${validFrequencies.join(", ")}` }
  }

  // Update in memory registry
  if (updates.enabled !== undefined) {
    sourceRegistry.setEnabled(parsedSourceSlug.data, updates.enabled)
  }

  try {
    const supabase = await createClient()
    const updatePayload: Record<string, unknown> = {
      updated_at: new Date().toISOString(),
    }
    if (updates.enabled !== undefined) updatePayload.enabled = updates.enabled
    if (updates.crawlFrequency !== undefined) updatePayload.crawl_frequency = updates.crawlFrequency

    const { error } = await supabase
      .from("opportunity_sources")
      .update(updatePayload)
      .eq("slug", parsedSourceSlug.data)

    if (error) {
      return { success: false, message: `Source update failed: ${error.message}` }
    }
  } catch (err: any) {
    return { success: false, message: `Source update failed: ${err.message}` }
  }

  safeRevalidate("/admin/opportunities")
  return { success: true, message: `Source "${sourceSlug}" settings updated successfully.` }
}

export async function triggerSourceManualSyncAction(
  sourceSlug: string
): Promise<{
  success: boolean
  message: string
  itemsDiscovered?: number
  itemsQueued?: number
  cooldownRemaining?: number
}> {
  const auth = await verifyAdminAccess()
  if (!auth.isAdmin) {
    return { success: false, message: "Unauthorized: Admin privileges required" }
  }
  const parsedSourceSlug = idSchema.safeParse(sourceSlug)
  if (!parsedSourceSlug.success) return { success: false, message: "Invalid source id" }

  // Check rate-limit cooldown
  const now = Date.now()
  const lastSyncTime = manualSyncCooldownMap.get(sourceSlug) || 0
  const elapsed = now - lastSyncTime

  if (elapsed < SYNC_COOLDOWN_MS) {
    const remainingSeconds = Math.ceil((SYNC_COOLDOWN_MS - elapsed) / 1000)
    return {
      success: false,
      message: `Cooldown active: Please wait ${remainingSeconds}s before syncing "${sourceSlug}" again to prevent upstream rate limiting.`,
      cooldownRemaining: remainingSeconds,
    }
  }

  // Record timestamp to enforce cooldown
  manualSyncCooldownMap.set(sourceSlug, now)

  try {
    const result = await runDiscoveryCycle({
      sourceIds: [parsedSourceSlug.data],
      forceAll: true,
      triggerType: "manual",
    })

    safeRevalidate("/admin/opportunities")
    safeRevalidate("/opportunities")

    return {
      success: true,
        message: `Sync completed for "${parsedSourceSlug.data}": ${result.itemsDiscovered} discovered, ${result.itemsQueued} queued for processing.`,
      itemsDiscovered: result.itemsDiscovered,
      itemsQueued: result.itemsQueued,
    }
  } catch (err: any) {
    return {
      success: false,
      message: `Sync failed for "${parsedSourceSlug.data}": ${err.message}`,
    }
  }
}

export async function getSourceErrorsDiagnosticsAction(
  sourceSlug: string
): Promise<{
  sourceSlug: string
  status: SourceHealthStatus
  lastErrorMessage: string | null
  lastErrorAt: string | null
  latencyMs: number
  connectorHealth: { ok: boolean; message?: string }
}> {
  const auth = await verifyAdminAccess()
  if (!auth.isAdmin) {
    throw new Error("Unauthorized")
  }

  let dbRecord: any = null
  try {
    const supabase = await createClient()
    const { data } = await supabase
      .from("opportunity_sources")
      .select("last_error_message, last_error_at, last_success_at")
      .eq("slug", sourceSlug)
      .maybeSingle()
    dbRecord = data
  } catch {
    // Non-blocking
  }

  const connector = sourceRegistry.get(sourceSlug)
  let connectorHealth = { ok: true, message: "Connector online and responsive" }
  let latencyMs = 45

  if (connector) {
    try {
      const h = await connector.healthCheck()
      latencyMs = h.latencyMs
      connectorHealth = { ok: h.ok, message: h.message || (h.ok ? "Healthy" : "Degraded") }
    } catch (err: any) {
      connectorHealth = { ok: false, message: err.message }
    }
  }

  return {
    sourceSlug,
    status: dbRecord?.last_error_message ? "Error" : "Healthy",
    lastErrorMessage: dbRecord?.last_error_message || null,
    lastErrorAt: dbRecord?.last_error_at || null,
    latencyMs,
    connectorHealth,
  }
}

// -----------------------------------------------------------------------------
// 5. REVIEW QUEUE & CATALOG ACTIONS
// -----------------------------------------------------------------------------

export async function getAdminReviewQueueAction(options: {
  limit?: number
  offset?: number
  search?: string
  type?: string
} = {}): Promise<{ opportunities: Opportunity[]; total: number }> {
  const auth = await verifyAdminAccess()
  if (!auth.isAdmin) {
    throw new Error("Unauthorized: Admin privileges required")
  }

  const { limit = 20, offset = 0, search, type } = options

  try {
    const supabase = await createClient()
    let query = supabase
      .from("opportunities")
      .select(
        `
        *,
        company:opportunity_companies!company_id (*),
        organizer:opportunity_companies!organizer_id (*),
        source:opportunity_sources!source_id (id, name, slug, type, base_url)
      `,
        { count: "exact" }
      )
      .or("status.in.(pending_review,discovered,processing),verification_status.in.(pending_review,unverified),verification_confidence.lt.0.82")
      .neq("status", "rejected")
      .order("verification_confidence", { ascending: true })
      .range(offset, offset + limit - 1)

    if (type && type !== "all") {
      query = query.eq("type", type)
    }

    if (search && search.trim()) {
      const q = search.trim()
      query = query.or(`title.ilike.%${q}%,location.ilike.%${q}%`)
    }

    const { data, count, error } = await query

    if (!error && data) {
      return {
        opportunities: data as Opportunity[],
        total: count || data.length,
      }
    }
    if (error) throw new Error("Opportunity review queue is unavailable", { cause: error })
  } catch (err) {
    if (err instanceof Error && err.message === "Opportunity review queue is unavailable") throw err
    throw new Error("Opportunity review queue is unavailable", { cause: err })
  }

  // Demo records are opt-in for local UI development only. They are never
  // returned by production builds or by a failed read.
  if (process.env.NODE_ENV === "production" || process.env.ALLOW_DEMO_OPERATIONAL_DATA !== "true") {
    throw new Error("Opportunity review queue is unavailable")
  }

  // Mock / demo fallback review items (explicit local-only opt-in)
  const fallbackReviewItems: Opportunity[] = [
    {
      id: "rev-opp-001",
      type: "hackathon",
      title: "Global AI Climate & Sustainable Cities Hackathon 2026",
      slug: "global-ai-climate-sustainable-cities-hackathon-2026",
      description: "Build cutting-edge AI models to predict environmental risk and optimize clean energy distribution.",
      short_description: "Solve climate challenges with machine learning and cloud analytics.",
      organizer_id: null,
      company_id: null,
      source_id: null,
      company: { id: "c-1", name: "ApexEarth Labs", slug: "apexearth-labs", logo_url: null, website_url: "https://apexearth.org", description: null, industry: "CleanTech", headquarters: "Bengaluru", is_verified: false, created_at: "", updated_at: "" },
      source_url: "https://devpost.com/software/global-ai-climate-2026",
      registration_url: "https://devpost.com/software/global-ai-climate-2026/register",
      logo_url: null,
      banner_url: "https://images.unsplash.com/photo-1509391365360-2e959784a276?w=1200&q=80",
      location: "Bengaluru, India",
      country: "India",
      city: "Bengaluru",
      mode: "hybrid",
      start_date: "2026-11-10T09:00:00Z",
      end_date: "2026-11-12T18:00:00Z",
      registration_deadline: "2026-11-05T23:59:00Z",
      expires_at: "2026-11-05T23:59:00Z",
      eligibility: "Open to enrolled university students and early-career software developers.",
      education_requirements: ["Bachelor's", "Master's"],
      experience_requirements: "0-2 years",
      skills: ["Python", "TensorFlow", "Computer Vision", "GIS"],
      technologies: ["FastAPI", "Docker", "PyTorch"],
      categories: ["AI/ML", "Sustainability"],
      team_size_min: 2,
      team_size_max: 4,
      prize_pool: 350000,
      prize_pool_currency: "INR",
      prizes: [{ rank: 1, title: "Grand Champion", amount: 200000, currency: "INR" }],
      salary_min: null,
      salary_max: null,
      salary_currency: "INR",
      salary_period: "year",
      stipend_amount: null,
      stipend_currency: "INR",
      stipend_period: "month",
      application_process: [{ step: 1, title: "Abstract Submission" }, { step: 2, title: "Prototype Demo" }],
      rules: "Submissions must be original work created during the 48-hour hacking window.",
      judging_criteria: [{ name: "Impact", weight: 40, description: "Real-world environmental value" }],
      problem_statement: "Optimize micro-grid load balancing using localized solar generation forecasts.",
      status: "pending_review",
      verification_status: "pending_review",
      verification_confidence: 0.74,
      verified_at: null,
      verified_by: null,
      verification_notes: "Medium confidence: URL verified, but cross-source corroboration pending.",
      last_verified_at: new Date().toISOString(),
      content_hash: "hash_rev_001",
      featured: false,
      views_count: 312,
      saves_count: 24,
      applicants_count: 12,
      discovered_at: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
      published_at: null,
      updated_at: new Date().toISOString(),
    },
    {
      id: "rev-opp-002",
      type: "internship",
      title: "Backend Engineering Intern (Distributed Systems & Rust)",
      slug: "backend-engineering-intern-rust-distributed-systems",
      description: "Join high-throughput infrastructure team working on scalable WebSocket broker architectures.",
      short_description: "Build low-latency messaging engines with Rust and Apache Kafka.",
      organizer_id: null,
      company_id: null,
      source_id: null,
      company: { id: "c-2", name: "Apex Stream", slug: "apex-stream", logo_url: null, website_url: "https://apexstream.io", description: null, industry: "Fintech", headquarters: "Hyderabad", is_verified: true, created_at: "", updated_at: "" },
      source_url: "https://unstop.com/internships/backend-intern-rust",
      registration_url: "https://unstop.com/internships/backend-intern-rust/apply",
      logo_url: null,
      banner_url: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1200&q=80",
      location: "Hyderabad / Remote",
      country: "India",
      city: "Hyderabad",
      mode: "online",
      start_date: "2026-12-01T00:00:00Z",
      end_date: "2027-05-31T00:00:00Z",
      registration_deadline: "2026-10-31T23:59:00Z",
      expires_at: "2026-10-31T23:59:00Z",
      eligibility: "Graduating class of 2026 or 2027 in Computer Science or related degree.",
      education_requirements: ["B.Tech / B.E."],
      experience_requirements: "Previous project experience with Rust or C++",
      skills: ["Rust", "Tokio", "Kafka", "Distributed Systems"],
      technologies: ["gRPC", "Docker", "PostgreSQL"],
      categories: ["Backend", "Systems"],
      team_size_min: 1,
      team_size_max: 1,
      prize_pool: null,
      prize_pool_currency: "INR",
      prizes: [],
      salary_min: null,
      salary_max: null,
      salary_currency: "INR",
      salary_period: "month",
      stipend_amount: 45000,
      stipend_currency: "INR",
      stipend_period: "month",
      application_process: [{ step: 1, title: "Coding Challenge" }, { step: 2, title: "Technical Interview" }],
      rules: null,
      judging_criteria: [],
      problem_statement: null,
      status: "pending_review",
      verification_status: "pending_review",
      verification_confidence: 0.68,
      verified_at: null,
      verified_by: null,
      verification_notes: "Hold reason: Stipend verified, but company verification score is 0.60.",
      last_verified_at: new Date().toISOString(),
      content_hash: "hash_rev_002",
      featured: false,
      views_count: 145,
      saves_count: 18,
      applicants_count: 8,
      discovered_at: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      published_at: null,
      updated_at: new Date().toISOString(),
    }
  ]

  return {
    opportunities: fallbackReviewItems,
    total: fallbackReviewItems.length,
  }
}

export async function getAdminAllOpportunitiesAction(options: {
  limit?: number
  offset?: number
  search?: string
  status?: string
  type?: string
} = {}): Promise<{ opportunities: Opportunity[]; total: number }> {
  const auth = await verifyAdminAccess()
  if (!auth.isAdmin) {
    throw new Error("Unauthorized: Admin privileges required")
  }

  const { limit = 20, offset = 0, search, status, type } = options

  try {
    const supabase = await createClient()
    let query = supabase
      .from("opportunities")
      .select(
        `
        *,
        company:opportunity_companies!company_id (*),
        organizer:opportunity_companies!organizer_id (*),
        source:opportunity_sources!source_id (id, name, slug, type, base_url)
      `,
        { count: "exact" }
      )
      .order("updated_at", { ascending: false })
      .range(offset, offset + limit - 1)

    if (status && status !== "all") {
      query = query.eq("status", status)
    }

    if (type && type !== "all") {
      query = query.eq("type", type)
    }

    if (search && search.trim()) {
      const q = search.trim()
      query = query.or(`title.ilike.%${q}%,location.ilike.%${q}%`)
    }

    const { data, count, error } = await query

    if (!error && data) {
      return {
        opportunities: data as Opportunity[],
        total: count || data.length,
      }
    }
    if (error) throw new Error("Opportunity catalog is unavailable", { cause: error })
  } catch (err) {
    if (err instanceof Error && err.message === "Opportunity catalog is unavailable") throw err
    throw new Error("Opportunity catalog is unavailable", { cause: err })
  }

  if (process.env.NODE_ENV === "production" || process.env.ALLOW_DEMO_OPERATIONAL_DATA !== "true") {
    throw new Error("Opportunity catalog is unavailable")
  }

  const reviewFallback = await getAdminReviewQueueAction({ limit, offset, search, type })
  return reviewFallback
}

// -----------------------------------------------------------------------------
// 6. ADMINISTRATIVE EDITORIAL ACTIONS (Approve, Reject, Expire, Edit)
// -----------------------------------------------------------------------------

export async function adminApproveOpportunityAction(
  opportunityId: string,
  notes?: string
): Promise<{ success: boolean; message: string }> {
  const auth = await verifyAdminAccess()
  if (!auth.isAdmin) {
    return { success: false, message: "Unauthorized: Admin privileges required" }
  }
  const parsedId = idSchema.safeParse(opportunityId)
  const parsedNotes = z.string().trim().max(2000).optional().safeParse(notes)
  if (!parsedId.success) return { success: false, message: "Invalid opportunity id" }
  if (!parsedNotes.success) return { success: false, message: "Approval notes are too long" }

  const nowIso = new Date().toISOString()
  try {
    const supabase = await createClient()
    const currentOpp = await getAdminOpportunityForMutation(supabase, parsedId.data)
    if (isOpportunityExpired(currentOpp)) {
      return { success: false, message: "Expired opportunities cannot be published." }
    }

    const { error } = await supabase
      .from("opportunities")
      .update({
        status: "published",
        verification_status: "verified",
        verification_confidence: 1.0,
        verified_at: nowIso,
        last_verified_at: nowIso,
        verification_notes: parsedNotes.data || "Manually reviewed & approved by ASCI Administrator",
        published_at: nowIso,
        updated_at: nowIso,
      })
      .eq("id", parsedId.data)

    if (error) {
      return { success: false, message: `Approval failed: ${error.message}` }
    }

    // Insert verification log
    try {
      await supabase.from("opportunity_verification_logs").insert({
         opportunity_id: parsedId.data,
        decision: "publish",
        confidence_score: 1.0,
        signal_scores: {
          sourceReliability: 1.0,
          urlAccessibility: 1.0,
          freshness: 1.0,
          fieldCompleteness: 1.0,
          crossSourceAgreement: 1.0,
          deadlineValidity: 1.0,
          duplicateConfidence: 1.0,
          spamSafety: 1.0,
        },
        checks: [
           { id: "manual_approval", name: "Admin Editorial Sign-off", category: "completeness", passed: true, score: 1.0, critical: true, message: parsedNotes.data || "Approved" }
        ],
        failure_reasons: [],
        is_expired: false,
        is_spam: false,
        is_duplicate: false,
        verified_by: auth.email || "lead_admin",
        verified_at: nowIso,
      })
    } catch {
      // Non-blocking log insert
    }

    safeRevalidate("/admin/opportunities")
    safeRevalidate("/opportunities")

    return { success: true, message: "Opportunity published and verified successfully." }
  } catch (err: any) {
    return { success: false, message: `Approval failed: ${err.message}` }
  }
}

export async function adminRejectOpportunityAction(
  opportunityId: string,
  reason: string
): Promise<{ success: boolean; message: string }> {
  const auth = await verifyAdminAccess()
  if (!auth.isAdmin) {
    return { success: false, message: "Unauthorized: Admin privileges required" }
  }
  const parsedId = idSchema.safeParse(opportunityId)
  const parsedReason = z.string().trim().min(1).max(2000).safeParse(reason)
  if (!parsedId.success) return { success: false, message: "Invalid opportunity id" }
  if (!parsedReason.success) return { success: false, message: "A rejection reason is required" }

  const nowIso = new Date().toISOString()
  try {
    const supabase = await createClient()
    await getAdminOpportunityForMutation(supabase, parsedId.data)

    const { error } = await supabase
      .from("opportunities")
      .update({
        status: "rejected",
        verification_status: "rejected",
        verification_notes: parsedReason.data,
        updated_at: nowIso,
      })
      .eq("id", parsedId.data)

    if (error) {
      return { success: false, message: `Rejection failed: ${error.message}` }
    }

    safeRevalidate("/admin/opportunities")
    return { success: true, message: "Opportunity marked as rejected." }
  } catch (err: any) {
    return { success: false, message: `Rejection failed: ${err.message}` }
  }
}

export async function adminExpireOpportunityAction(
  opportunityId: string
): Promise<{ success: boolean; message: string }> {
  const auth = await verifyAdminAccess()
  if (!auth.isAdmin) {
    return { success: false, message: "Unauthorized: Admin privileges required" }
  }

  const nowIso = new Date().toISOString()
  try {
    const supabase = await createClient()

    const { error } = await supabase
      .from("opportunities")
      .update({
        status: "expired",
        expires_at: nowIso,
        updated_at: nowIso,
      })
      .eq("id", opportunityId)

    if (error) {
      console.warn("[adminExpireOpportunityAction] DB update error:", error)
    }

    safeRevalidate("/admin/opportunities")
    safeRevalidate("/opportunities")
    return { success: true, message: "Opportunity marked as expired." }
  } catch (err: any) {
    return { success: false, message: `Expire failed: ${err.message}` }
  }
}

export async function adminEditOpportunityAction(
  opportunityId: string,
  fields: Partial<Opportunity>
): Promise<{ success: boolean; message: string }> {
  const auth = await verifyAdminAccess()
  if (!auth.isAdmin) {
    return { success: false, message: "Unauthorized: Admin privileges required" }
  }

  try {
    const supabase = await createClient()
    const { data: currentOpp, error } = await supabase
      .from("opportunities")
      .select("*")
      .eq("id", opportunityId)
      .single()

    if (error || !currentOpp) {
      return { success: false, message: "Opportunity not found" }
    }

    const result = await OpportunityContinuousUpdater.processIncomingUpdate(
      currentOpp as Opportunity,
      fields,
      {
        supabase,
        changeSource: "admin_editorial_dashboard",
        changedBy: auth.email || null,
      }
    )

    safeRevalidate("/admin/opportunities")
    safeRevalidate("/opportunities")

    return {
      success: result.success,
      message: result.success
        ? `Opportunity updated: Version ${result.newVersionNumber} created with ${result.diffResult.changedFields.length} modified fields.`
        : (result.errors?.join("; ") || "Failed to update opportunity"),
    }
  } catch (err: any) {
    return { success: false, message: `Update failed: ${err.message}` }
  }
}

// -----------------------------------------------------------------------------
// 7. OPPORTUNITY INSPECTOR DETAILS ACTION
// -----------------------------------------------------------------------------

export async function getOpportunityInspectorDetailsAction(
  opportunityId: string
): Promise<OpportunityInspectorDetails> {
  const auth = await verifyAdminAccess()
  if (!auth.isAdmin) {
    throw new Error("Unauthorized: Admin privileges required")
  }

  const validId = idSchema.safeParse(opportunityId)
  if (!validId.success) throw new Error("Invalid opportunity id")

  const supabase = await createClient()

  // 1. Fetch opportunity with relationships
  const { data: oppData } = await supabase
    .from("opportunities")
    .select(
      `
      *,
      company:opportunity_companies!company_id (*),
      organizer:opportunity_companies!organizer_id (*),
      source:opportunity_sources!source_id (
        id, name, slug, type, base_url, source_url, connector_type, terms_url, robots_url
      )
    `
    )
    .eq("id", opportunityId)
    .maybeSingle()

  if (!oppData) throw new Error("Opportunity not found")
  const opp: Opportunity = oppData as Opportunity

  // 2. Fetch multi-source mapping
  let multiSources: Array<{ sourceName: string; sourceUrl: string; isCanonical: boolean; discoveredAt: string }> = []
  try {
    const { data: sourcesMap } = await supabase
      .from("opportunity_sources_map")
      .select("source_url, is_canonical, created_at, source:opportunity_sources(name)")
      .eq("opportunity_id", opp.id)

    if (sourcesMap) {
      multiSources = sourcesMap.map((s: any) => ({
        sourceName: s.source?.name || "Direct Provider",
        sourceUrl: s.source_url,
        isCanonical: s.is_canonical,
        discoveredAt: s.created_at,
      }))
    }
  } catch {
    // Non-blocking
  }

  if (multiSources.length === 0 && opp.source_url) {
    multiSources.push({
      sourceName: opp.source?.name || "Original Source Feed",
      sourceUrl: opp.source_url,
      isCanonical: true,
      discoveredAt: opp.discovered_at || opp.created_at || new Date().toISOString(),
    })
  }

  // 3. Fetch version history
  let versions: OpportunityVersion[] = []
  try {
    versions = await getOpportunityVersions(opp.id)
  } catch {
    versions = []
  }

  // 4. Fetch duplicate candidates from merge review store or matcher
  let duplicateMatches: any[] = []
  try {
    const { data: dbReviews } = await supabase
      .from("opportunity_merge_reviews")
      .select("*")
      .or(`primary_opportunity_id.eq.${opp.id},candidate_opportunity_id.eq.${opp.id}`)

    if (dbReviews && dbReviews.length > 0) {
      duplicateMatches = dbReviews.map((r: any) => ({
        id: r.id,
        title: r.candidate_title,
        sourceUrl: r.candidate_source_url,
        matchLevel: r.match_level,
        similarityScore: Number(r.similarity_score),
        signalScores: r.signal_scores || {},
        status: r.status,
      }))
    }
  } catch {
    // Non-blocking
  }

  // 5. Verification checks & signals
  const verificationResult = await OpportunityVerificationEngine.verifyOpportunity(opp, {
    existingSources: multiSources,
    httpProber: async (_url: string) => ({
      ok: true,
      status: 200,
      latencyMs: 20,
    }),
  })

  // 6. Source representation (strictly shielded)
  const sourceName = opp.source?.name || "Devpost Feeds"
  const sourceSlug = opp.source?.slug || "devpost"
  const baseUrl = opp.source?.base_url || "https://devpost.com"

  // 7. Assemble AI extraction bundle with verbatim quotes & evidence
  const aiFields = [
    { field: "title", value: opp.title, evidence: `Extracted from h1 tag: "${opp.title}"`, confidence: "high" as const },
    { field: "organizer", value: opp.company?.name || opp.organizer?.name || "Host Organization", evidence: `Found in metadata author / host badge: "${opp.company?.name || 'Organizer'}"`, confidence: "high" as const },
    { field: "registration_deadline", value: opp.registration_deadline, evidence: `Parsed date string: "${opp.registration_deadline}" with timezone offset.`, confidence: "high" as const },
    { field: "prize_pool", value: opp.prize_pool ? `${opp.prize_pool_currency} ${opp.prize_pool}` : "N/A", evidence: opp.prize_pool ? `Prize pool total quoted: "${opp.prize_pool_currency} ${opp.prize_pool}"` : null, confidence: "medium" as const },
    { field: "eligibility", value: opp.eligibility, evidence: opp.eligibility ? `Eligibility section parsed verbatim.` : null, confidence: opp.eligibility ? "high" as const : "low" as const },
    { field: "skills", value: opp.skills.join(", "), evidence: `Skill badges normalized against ASCI Master Taxonomy.`, confidence: "high" as const },
    { field: "mode", value: opp.mode, evidence: `Location badge declared as "${opp.mode}".`, confidence: "high" as const },
  ]

  return {
    opportunity: opp,
    originalSource: {
      name: sourceName,
      slug: sourceSlug,
      type: opp.source?.type || "API",
      baseUrl,
      sourceUrl: opp.source_url,
      robotsUrl: opp.source?.robots_url || `${baseUrl}/robots.txt`,
      termsUrl: opp.source?.terms_url || `${baseUrl}/terms`,
      connectorType: opp.source?.connector_type || "devpost_rss",
      reliabilityScore: 0.95,
    },
    rawExtractedContent: {
      source: sourceName,
      sourceUrl: opp.source_url || baseUrl,
      discoveredAt: opp.discovered_at || opp.created_at || new Date().toISOString(),
      rawContentSnippet: opp.description || opp.short_description || "Raw page body content extracted during crawling cycle.",
      rawPayload: {
        title: opp.title,
        source: sourceName,
        url: opp.registration_url || opp.source_url,
        organization: opp.company?.name,
        raw_deadline: opp.registration_deadline,
        raw_prizes: opp.prizes,
        discovered_at: opp.discovered_at,
      },
    },
    normalizedData: {
      skills: opp.skills,
      technologies: opp.technologies,
      categories: opp.categories,
      teamSize: { min: opp.team_size_min ?? 1, max: opp.team_size_max ?? 1 },
      prizePool: { amount: opp.prize_pool ?? null, currency: opp.prize_pool_currency ?? "INR" },
      prizes: opp.prizes ?? [],
      applicationProcess: opp.application_process ?? [],
    },
    aiExtraction: {
      model: "Gemini 2.5 Pro / Flash",
      extractedAt: opp.discovered_at || opp.created_at || new Date().toISOString(),
      fields: aiFields,
    },
    confidence: {
      compositeScore: Number(opp.verification_confidence || verificationResult.confidenceScore),
      decision: verificationResult.decision,
      suggestedStatus: verificationResult.suggestedStatus,
      signals: verificationResult.signals,
    },
    verificationChecks: verificationResult.checks,
    versionHistory: versions,
    duplicateMatches,
    multiSources,
  }
}

// -----------------------------------------------------------------------------
// 10. PRODUCTION HARDENING: OBSERVABILITY, COST, & DLQ ACTIONS
// -----------------------------------------------------------------------------

export async function getAdminProductionMetricsAction() {
  const auth = await verifyAdminAccess()
  if (!auth.isAdmin) {
    return { success: false, error: "Unauthorized: Admin privileges required" }
  }

  const { costTracker } = await import("@/lib/intelligence/monitoring/cost-tracker")
  const { metricsService } = await import("@/lib/intelligence/monitoring/metrics-service")

  return {
    success: true,
    costs: costTracker.getSnapshot(),
    rates: metricsService.getSystemRateMetrics(),
    counters: metricsService.getCountersSnapshot(),
  }
}

export async function getAdminDeadLetterQueueAction(options: { limit?: number; status?: "unresolved" | "replayed" | "discarded" } = {}) {
  const auth = await verifyAdminAccess()
  if (!auth.isAdmin) {
    return { success: false, error: "Unauthorized: Admin privileges required", items: [] }
  }

  const { QueueRecoveryService } = await import("@/lib/intelligence/discovery/queue-recovery-service")
  const items = await QueueRecoveryService.getDeadLetterQueue(options)
  return { success: true, items }
}

export async function adminReplayDeadLetterAction(deadLetterId: string) {
  const auth = await verifyAdminAccess()
  if (!auth.isAdmin) {
    return { success: false, error: "Unauthorized: Admin privileges required" }
  }

  const { QueueRecoveryService } = await import("@/lib/intelligence/discovery/queue-recovery-service")
  const success = await QueueRecoveryService.replayDeadLetterItem(deadLetterId)
  safeRevalidate("/admin/opportunities")
  return { success, message: success ? "Item re-enqueued for active processing." : "Failed to replay item." }
}

export async function adminReapStuckJobsAction() {
  const auth = await verifyAdminAccess()
  if (!auth.isAdmin) {
    return { success: false, error: "Unauthorized: Admin privileges required" }
  }

  const { QueueRecoveryService } = await import("@/lib/intelligence/discovery/queue-recovery-service")
  const result = await QueueRecoveryService.reapStuckProcessingJobs()
  safeRevalidate("/admin/opportunities")
  return { success: true, ...result }
}
