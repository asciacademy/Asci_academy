import { createClient } from "@/utils/supabase/server"
import type {
  Opportunity,
  OpportunityBookmark,
  OpportunityNotification,
  OpportunityNotificationPreferences,
  OpportunityPost,
  OpportunityPostFilter,
  OpportunityReport,
  OpportunityStatus,
  OpportunityVersion,
  VerificationStatus,
} from "@/types/opportunities"
import type {
  OpportunityQueryOptions,
  OpportunityPaginatedResult,
} from "./types"
import { StudentRecommendationProfileBuilder } from "./recommendation/profile-builder"
import { OpportunityFeedBuilder } from "./recommendation/feed-builder"
import type { OpportunityFeedSections } from "./recommendation/types"
import { OpportunityNotificationEngine } from "./notifications/notification-engine"

/**
 * Fetch published opportunities for students and public visitors.
 * Strictly respects RLS: only published, non-expired records are displayed unless specified.
 */
export async function getPublishedOpportunities(
  options: OpportunityQueryOptions = {}
): Promise<OpportunityPaginatedResult> {
  const supabase = await createClient()

  const {
    type,
    mode,
    skill,
    skills,
    technology,
    technologies,
    category,
    categories,
    country,
    city,
    location,
    department,
    employmentType,
    duration,
    status: explicitStatus,
    eligibility,
    experienceLevel,
    deadlineFilter,
    organization,
    search,
    featuredOnly,
    excludeExpired = true,
    limit = 24,
    offset = 0,
    sortBy: rawSortBy,
    sort: rawSort,
    sortOrder = "asc",
  } = options

  const sortBy = rawSort || rawSortBy || "recommended"
  const activeSkills = skills || skill
  const activeTechnologies = technologies || technology
  const activeCategories = categories || category

  let query = supabase
    .from("opportunities")
    .select(
      `
      *,
      company:opportunity_companies!company_id (
        id, name, slug, logo_url, website_url, is_verified
      ),
      organizer:opportunity_companies!organizer_id (
        id, name, slug, logo_url, website_url, is_verified
      ),
      source:opportunity_sources!source_id (
        id, name, slug, type, base_url
      )
    `,
      { count: "exact" }
    )
  if (explicitStatus) {
    if (Array.isArray(explicitStatus)) {
      query = query.in("status", explicitStatus)
    } else {
      query = query.eq("status", explicitStatus)
    }
  } else {
    query = query.in("status", ["published", "updated"])
  }

  // Exclude expired opportunities
  if (excludeExpired) {
    query = query.or(`expires_at.is.null,expires_at.gt.${new Date().toISOString()}`)
  }

  // Type filter (single or array)
  if (type) {
    if (Array.isArray(type)) {
      query = query.in("type", type)
    } else {
      query = query.eq("type", type)
    }
  }

  // Mode filter (support "offline" as "in-person")
  if (mode) {
    const normalizeMode = (m: string) => (m.toLowerCase() === "offline" ? "in-person" : m)
    if (Array.isArray(mode)) {
      query = query.in("mode", mode.map(normalizeMode))
    } else {
      query = query.eq("mode", normalizeMode(mode))
    }
  }

  // Location, Country, and City
  if (country && country !== "all") {
    query = query.ilike("country", `%${country}%`)
  }
  if (city && city !== "all") {
    query = query.or(`city.ilike.%${city}%,location.ilike.%${city}%`)
  }
  if (location && location.trim()) {
    const loc = location.trim()
    query = query.or(`location.ilike.%${loc}%,city.ilike.%${loc}%,country.ilike.%${loc}%`)
  }

  // Featured flag
  if (featuredOnly) {
    query = query.eq("featured", true)
  }

  // Skills GIN array contains / overlaps
  if (activeSkills) {
    const skillsList = Array.isArray(activeSkills) ? activeSkills : [activeSkills]
    const filteredSkills = skillsList.filter((s) => s && s !== "All Skills" && s !== "all")
    if (filteredSkills.length > 0) {
      query = query.overlaps("skills", filteredSkills)
    }
  }

  // Technology GIN array overlaps
  if (activeTechnologies) {
    const techList = Array.isArray(activeTechnologies) ? activeTechnologies : [activeTechnologies]
    const filteredTech = techList.filter((t) => t && t !== "all")
    if (filteredTech.length > 0) {
      query = query.overlaps("technologies", filteredTech)
    }
  }

  // Category GIN array contains / overlaps
  if (activeCategories) {
    const catList = Array.isArray(activeCategories) ? activeCategories : [activeCategories]
    const filteredCats = catList.filter((c) => c && c !== "All Categories" && c !== "all")
    if (filteredCats.length > 0) {
      query = query.overlaps("categories", filteredCats)
    }
  }

  // Eligibility & Experience level
  if (eligibility && eligibility !== "all") {
    query = query.ilike("eligibility", `%${eligibility}%`)
  }
  if (experienceLevel && experienceLevel !== "all") {
    query = query.ilike("experience_requirements", `%${experienceLevel}%`)
  }

  // Career Attributes: Department, Employment Type & Duration
  if (department && department !== "all") {
    query = query.ilike("department", `%${department}%`)
  }
  if (employmentType && employmentType !== "all") {
    query = query.ilike("employment_type", `%${employmentType}%`)
  }
  if (duration && duration !== "all") {
    query = query.ilike("duration", `%${duration}%`)
  }

  // Deadline Filter
  if (deadlineFilter) {
    const nowIso = new Date().toISOString()
    if (deadlineFilter === "closing_today") {
      const tomorrowIso = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString()
      query = query.gte("registration_deadline", nowIso).lte("registration_deadline", tomorrowIso)
    } else if (deadlineFilter === "this_week") {
      const weekIso = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()
      query = query.gte("registration_deadline", nowIso).lte("registration_deadline", weekIso)
    } else if (deadlineFilter === "this_month") {
      const monthIso = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString()
      query = query.gte("registration_deadline", nowIso).lte("registration_deadline", monthIso)
    } else if (deadlineFilter === "later") {
      const monthIso = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString()
      query = query.gt("registration_deadline", monthIso)
    }
  }

  // Organization filter
  if (organization && organization.trim()) {
    const org = organization.trim()
    query = query.or(`company.name.ilike.%${org}%,organizer.name.ilike.%${org}%`)
  }

  // Indexed Search across title, description, skills, technologies, categories, location, department
  if (search && search.trim()) {
    const q = search.trim()
    query = query.or(
      `title.ilike.%${q}%,short_description.ilike.%${q}%,location.ilike.%${q}%,department.ilike.%${q}%,skills.cs.{${q}},technologies.cs.{${q}},categories.cs.{${q}}`
    )
  }

  // Sorting
  if (sortBy === "recommended" || sortBy === "best_match") {
    query = query
      .order("featured", { ascending: false })
      .order("verification_confidence", { ascending: false })
      .order("views_count", { ascending: false })
  } else if (sortBy === "newest") {
    query = query
      .order("published_at", { ascending: false, nullsFirst: false })
      .order("updated_at", { ascending: false })
  } else if (sortBy === "deadline_soon" || sortBy === "closing_soon" || sortBy === "deadline") {
    query = query.order("registration_deadline", {
      ascending: sortOrder === "asc",
      nullsFirst: false,
    })
  } else if (sortBy === "popular") {
    query = query
      .order("views_count", { ascending: false })
      .order("applicants_count", { ascending: false })
      .order("saves_count", { ascending: false })
  } else if (sortBy === "prize_pool") {
    query = query.order("prize_pool", {
      ascending: sortOrder === "asc",
      nullsFirst: false,
    })
  } else {
    query = query.order("updated_at", { ascending: false })
  }

  // Paginated Range Query - Indexed and fast, avoids fetching thousands of records
  query = query.range(offset, offset + limit - 1)

  const { data, count, error } = await query

  if (error) {
    console.error("Error fetching published opportunities:", error)
    return {
      opportunities: [],
      totalCount: 0,
      page: Math.floor(offset / limit) + 1,
      limit,
      hasMore: false,
    }
  }

  const opportunities = (data || []) as Opportunity[]
  const totalCount = count ?? opportunities.length

  return {
    opportunities,
    totalCount,
    page: Math.floor(offset / limit) + 1,
    limit,
    hasMore: offset + limit < totalCount,
  }
}

/**
 * Fetch a single opportunity by slug with company and source relationships.
 */
export async function getOpportunityBySlug(slug: string): Promise<Opportunity | null> {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from("opportunities")
    .select(
      `
      *,
      company:opportunity_companies!company_id (
        id, name, slug, logo_url, website_url, description, industry, is_verified
      ),
      organizer:opportunity_companies!organizer_id (
        id, name, slug, logo_url, website_url, description, is_verified
      ),
      source:opportunity_sources!source_id (
        id, name, slug, type, base_url, terms_url
      )
    `
    )
    .eq("slug", slug)
    .maybeSingle()

  if (error || !data) {
    if (error) console.error("Opportunity lookup failed:", error.message)
    return null
  }

  return data as Opportunity
}

/**
 * Toggle or create an opportunity bookmark for an authenticated student.
 */
export async function bookmarkOpportunity(
  opportunityId: string,
  notes?: string
): Promise<{ success: boolean; error?: string }> {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return { success: false, error: "Authentication required to bookmark opportunities." }
  }

  const { error } = await supabase.from("opportunity_bookmarks").upsert(
    {
      user_id: user.id,
      opportunity_id: opportunityId,
      notes: notes || null,
      created_at: new Date().toISOString(),
    },
    { onConflict: "user_id,opportunity_id" }
  )

  if (error) {
    console.error("Failed to bookmark opportunity:", error)
    return { success: false, error: error.message }
  }

  return { success: true }
}

/**
 * Remove an opportunity bookmark.
 */
export async function removeOpportunityBookmark(
  opportunityId: string
): Promise<{ success: boolean; error?: string }> {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return { success: false, error: "Authentication required." }
  }

  const { error } = await supabase
    .from("opportunity_bookmarks")
    .delete()
    .eq("user_id", user.id)
    .eq("opportunity_id", opportunityId)

  if (error) {
    console.error("Failed to remove opportunity bookmark:", error)
    return { success: false, error: error.message }
  }

  return { success: true }
}

/**
 * Fetch all bookmarks saved by the current authenticated student.
 */
export async function getUserOpportunityBookmarks(): Promise<OpportunityBookmark[]> {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) return []

  const { data, error } = await supabase
    .from("opportunity_bookmarks")
    .select(
      `
      *,
      opportunity:opportunities (
        *,
        company:opportunity_companies!company_id (name, slug, logo_url)
      )
    `
    )
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })

  if (error) {
    console.error("Error fetching student bookmarks:", error)
    return []
  }

  return (data || []) as OpportunityBookmark[]
}

/**
 * Report inaccurate, misleading, or broken opportunity information.
 */
export async function reportOpportunityAccuracy(input: {
  opportunityId: string
  reportReason: OpportunityReport["report_reason"]
  details?: string
}): Promise<{ success: boolean; error?: string }> {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser().catch(() => ({ data: { user: null } }))

  const { error } = await supabase.from("opportunity_reports").insert({
    opportunity_id: input.opportunityId,
    reporter_id: user?.id || null,
    report_reason: input.reportReason,
    details: input.details || null,
    status: "pending",
  })

  if (error) {
    console.error("Error submitting opportunity report:", error)
    return { success: false, error: error.message }
  }

  return { success: true }
}

/**
 * Admin: Fetch review queue of opportunities awaiting verification.
 */
export async function getAdminOpportunityReviewQueue(options: {
  status?: OpportunityStatus
  verificationStatus?: VerificationStatus
  limit?: number
  offset?: number
} = {}): Promise<{ queue: Opportunity[]; total: number }> {
  const supabase = await createClient()

  const {
    status = "pending_review",
    verificationStatus,
    limit = 50,
    offset = 0,
  } = options

  let query = supabase
    .from("opportunities")
    .select(
      `
      *,
      company:opportunity_companies!company_id (name, slug, logo_url),
      source:opportunity_sources!source_id (name, slug, base_url, connector_type)
    `,
      { count: "exact" }
    )
    .eq("status", status)

  if (verificationStatus) {
    query = query.eq("verification_status", verificationStatus)
  }

  query = query
    .order("verification_confidence", { ascending: false })
    .order("discovered_at", { ascending: false })
    .range(offset, offset + limit - 1)

  const { data, count, error } = await query

  if (error) {
    console.error("Error fetching admin review queue:", error)
    return { queue: [], total: 0 }
  }

  return {
    queue: (data || []) as Opportunity[],
    total: count ?? (data?.length || 0),
  }
}

/**
 * Admin: Update opportunity status and verification state.
 */
export async function updateAdminOpportunityStatus(
  opportunityId: string,
  update: {
    status: OpportunityStatus
    verificationStatus: VerificationStatus
    verificationNotes?: string
    confidenceScore?: number
  }
): Promise<{ success: boolean; error?: string }> {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  const payload: Record<string, unknown> = {
    status: update.status,
    verification_status: update.verificationStatus,
    updated_at: new Date().toISOString(),
  }

  if (update.verificationStatus === "verified") {
    payload.verified_at = new Date().toISOString()
    payload.verified_by = user?.id || null
    payload.published_at = new Date().toISOString()
  }

  if (update.verificationNotes !== undefined) {
    payload.verification_notes = update.verificationNotes
  }

  if (update.confidenceScore !== undefined) {
    payload.verification_confidence = update.confidenceScore
  }

  const { error } = await supabase
    .from("opportunities")
    .update(payload)
    .eq("id", opportunityId)

  if (error) {
    console.error(`Error updating verification status for opportunity ${opportunityId}:`, error)
    return { success: false, error: error.message }
  }

  return { success: true }
}

/**
 * Fetch historical version snapshots for an opportunity.
 */
export async function getOpportunityVersions(
  opportunityId: string
): Promise<OpportunityVersion[]> {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from("opportunity_versions")
    .select("*")
    .eq("opportunity_id", opportunityId)
    .order("version_number", { ascending: false })

  if (error) {
    console.error(`Error querying opportunity versions for ${opportunityId}:`, error)
    return []
  }

  return (data || []) as OpportunityVersion[]
}

/**
 * Fetch personalized opportunity feed organized into the 5 core sections:
 * Recommended for you, Closing soon, New opportunities, Popular, Based on your learning.
 */
export async function getOpportunityFeed(
  userId?: string | null
): Promise<OpportunityFeedSections> {
  const supabase = await createClient()

  // Query active published opportunities
  const result = await getPublishedOpportunities({
    limit: 60,
    excludeExpired: true,
  })

  // Build recommendation profile for authenticated student or guest
  const studentProfile = await StudentRecommendationProfileBuilder.buildProfile(userId, {
    supabase,
  })

  // Assemble 5 structured discovery sections
  return OpportunityFeedBuilder.buildFeed(studentProfile, result.opportunities || [])
}

// -----------------------------------------------------------------------------
// OPPORTUNITY COMMUNITY POSTS & FEED HELPERS
// -----------------------------------------------------------------------------

/**
 * Fetch opportunity feed posts with optional filters for type, opportunity, and keyword.
 */
export async function getOpportunityPosts(
  options: OpportunityPostFilter = {}
): Promise<{ posts: OpportunityPost[]; total: number }> {
  const { opportunityId, postType, limit = 30, offset = 0, search } = options

  try {
    const supabase = await createClient()

    let query = supabase
      .from("opportunity_posts")
      .select(
        `
        *,
        opportunity:opportunities!opportunity_id (
          id, title, slug, type, mode, location, registration_deadline, prize_pool, prize_pool_currency, skills, technologies, banner_url, logo_url,
          company:opportunity_companies!company_id (name, slug, logo_url),
          organizer:opportunity_companies!organizer_id (name, slug, logo_url),
          source:opportunity_sources!source_id (name, slug)
        )
      `,
        { count: "exact" }
      )
      .order("published_at", { ascending: false })
      .range(offset, offset + limit - 1)

    if (opportunityId) {
      query = query.eq("opportunity_id", opportunityId)
    }

    if (postType) {
      if (Array.isArray(postType)) {
        query = query.in("post_type", postType)
      } else {
        query = query.eq("post_type", postType)
      }
    }

    if (search && search.trim()) {
      const q = search.trim()
      query = query.or(`title.ilike.%${q}%,content.ilike.%${q}%`)
    }

    const { data, count, error } = await query

    if (!error) {
      return {
        posts: (data || []) as OpportunityPost[],
        total: count ?? data?.length ?? 0,
      }
    }
    console.error("[getOpportunityPosts] Database query failed:", error)
  } catch (err) {
    console.error(`[getOpportunityPosts] Database query failed:`, err)
  }
  return { posts: [], total: 0 }
}

/**
 * Persist a newly created opportunity post to the feed.
 */
export async function createOpportunityPost(
  post: Omit<OpportunityPost, "id" | "created_at" | "published_at"> & {
    id?: string
    published_at?: string
  }
): Promise<{ success: boolean; post?: OpportunityPost; error?: string }> {
  const nowIso = new Date().toISOString()
  const completePost: OpportunityPost = {
    id: post.id || `post-${Date.now()}-${Math.random().toString(36).substring(2, 8)}`,
    opportunity_id: post.opportunity_id,
    author_id: post.author_id || null,
    post_type: post.post_type,
    title: post.title,
    content: post.content,
    is_pinned: post.is_pinned || false,
    likes_count: post.likes_count || 0,
    created_at: nowIso,
    published_at: post.published_at || nowIso,
    generated_by: post.generated_by || "manual_author",
    source_opportunity: post.source_opportunity,
    generation_time: post.generation_time || nowIso,
    facts_used: post.facts_used,
  }

  try {
    const supabase = await createClient()
    const { error } = await supabase.from("opportunity_posts").insert(completePost)

    if (error) {
      console.error(`[createOpportunityPost] DB insert failed:`, error)
      return { success: false, error: error.message }
    }
  } catch (err) {
    console.error(`[createOpportunityPost] DB insert failed:`, err)
    return { success: false, error: "Unable to save opportunity post. Please try again." }
  }

  return { success: true, post: completePost }
}

// -----------------------------------------------------------------------------
// USER NOTIFICATIONS & PREFERENCES HELPERS
// -----------------------------------------------------------------------------

/**
 * Fetch notifications for authenticated user.
 */
export async function getOpportunityNotifications(
  userId: string,
  options: { unreadOnly?: boolean; limit?: number; offset?: number } = {}
): Promise<OpportunityNotification[]> {
  return OpportunityNotificationEngine.getUserNotifications(userId, options)
}

/**
 * Mark a single notification as read.
 */
export async function markNotificationRead(
  notificationId: string,
  userId: string
): Promise<boolean> {
  return OpportunityNotificationEngine.markAsRead(notificationId, userId)
}

/**
 * Mark all notifications as read for a user.
 */
export async function markAllNotificationsRead(userId: string): Promise<boolean> {
  return OpportunityNotificationEngine.markAllAsRead(userId)
}

/**
 * Retrieve user notification preferences.
 */
export async function getNotificationPreferences(
  userId: string
): Promise<OpportunityNotificationPreferences> {
  return OpportunityNotificationEngine.getPreferences(userId)
}

/**
 * Update user notification preferences.
 */
export async function updateNotificationPreferences(
  userId: string,
  prefs: Partial<OpportunityNotificationPreferences>
): Promise<OpportunityNotificationPreferences> {
  return OpportunityNotificationEngine.updatePreferences(userId, prefs)
}
