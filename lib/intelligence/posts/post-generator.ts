import { createClient } from "@/utils/supabase/server"
import type {
  Opportunity,
  OpportunityPost,
  OpportunityPostFacts,
  OpportunityPostSourceSnapshot,
  OpportunityPostType,
  OpportunityType,
  PostGenerationAudit,
  PostGenerationResult,
} from "@/types/opportunities"
import type { OpportunityDiffResult } from "../change-detection/types"

// In-memory fallback repository for unit tests and local evaluation
const inMemoryPosts = new Map<string, OpportunityPost>()

export function getInMemoryOpportunityPosts(): OpportunityPost[] {
  return Array.from(inMemoryPosts.values()).sort(
    (a, b) => new Date(b.published_at).getTime() - new Date(a.published_at).getTime()
  )
}

export function resetInMemoryOpportunityPosts(): void {
  inMemoryPosts.clear()
}

import { formatConciseDate } from "./date-utils"
export { formatConciseDate }

/**
 * Format currency and prize pool into human-friendly concise badge (e.g. ₹5L+ prizes).
 */
export function formatConciseBenefit(opp: Opportunity): string {
  if (opp.prize_pool && opp.prize_pool > 0) {
    const curr = opp.prize_pool_currency === "USD" ? "$" : "₹"
    const amount = opp.prize_pool

    if (opp.prize_pool_currency === "INR") {
      if (amount >= 10000000) {
        const cr = Math.floor(amount / 10000000)
        return `₹${cr}Cr+ prizes`
      } else if (amount >= 100000) {
        const lakh = Math.floor(amount / 100000)
        return `₹${lakh}L+ prizes`
      } else if (amount >= 1000) {
        const k = Math.floor(amount / 1000)
        return `₹${k}K+ prizes`
      }
      return `₹${amount.toLocaleString()} prizes`
    } else {
      if (amount >= 1000000) {
        return `$${Math.floor(amount / 1000000)}M+ prizes`
      } else if (amount >= 1000) {
        return `$${Math.floor(amount / 1000)}K+ prizes`
      }
      return `${curr}${amount.toLocaleString()} prizes`
    }
  }

  if (opp.stipend_amount && opp.stipend_amount > 0) {
    const curr = opp.stipend_currency === "USD" ? "$" : "₹"
    return `Stipend: ${curr}${opp.stipend_amount.toLocaleString()}/${opp.stipend_period || "mo"}`
  }

  if (opp.salary_max && opp.salary_max > 0) {
    const curr = opp.salary_currency === "USD" ? "$" : "₹"
    if (opp.salary_currency === "INR" && opp.salary_max >= 100000) {
      const minLpa = opp.salary_min ? (opp.salary_min / 100000).toFixed(0) : null
      const maxLpa = (opp.salary_max / 100000).toFixed(0)
      return minLpa ? `₹${minLpa} - ${maxLpa} LPA` : `Up to ₹${maxLpa} LPA`
    }
    return `${curr}${opp.salary_max.toLocaleString()}/${opp.salary_period || "yr"}`
  }

  if (opp.type === "hackathon" || opp.type === "competition") {
    return "Certificates & Swag"
  }

  return "Verified opportunity"
}

/**
 * Format eligibility into concise human copy.
 */
export function formatConciseEligibility(opp: Opportunity): string {
  if (opp.eligibility && opp.eligibility.trim()) {
    const text = opp.eligibility.trim()
    if (text.length <= 40) return text
    // Pick first clause or summarize
    const firstPart = text.split(/[.;,\n]/)[0].trim()
    if (firstPart.length > 0 && firstPart.length <= 40) return firstPart
    return `${text.substring(0, 36)}...`
  }

  if (opp.education_requirements && opp.education_requirements.length > 0) {
    return opp.education_requirements[0]
  }

  if (opp.type === "hackathon" || opp.type === "competition") {
    return "Students & developers"
  }

  if (opp.type === "internship") {
    return "College students & graduates"
  }

  return "Open to eligible applicants"
}

/**
 * Determine dynamic category badge/emoji for post header.
 */
export function determinePostBadge(
  type: OpportunityType,
  skills: string[] = [],
  isUpdate = false,
  updateType?: string
): { badge: string; emoji: string } {
  if (isUpdate) {
    if (updateType === "deadline_extended") return { badge: "Deadline Extended", emoji: "🔄" }
    if (updateType === "deadline_shortened") return { badge: "Deadline Shortened", emoji: "⏳" }
    if (updateType === "prize_changed" || updateType === "prize_updated")
      return { badge: "Prize Pool Updated", emoji: "💰" }
    if (updateType === "opportunity_cancelled") return { badge: "Opportunity Cancelled", emoji: "⚠️" }
    return { badge: "Opportunity Updated", emoji: "🔄" }
  }

  const skillsText = skills.join(" ").toLowerCase()
  const hasAI = skillsText.includes("ai") || skillsText.includes("machine learning") || skillsText.includes("python") || skillsText.includes("deep learning")
  const hasWeb3 = skillsText.includes("web3") || skillsText.includes("blockchain") || skillsText.includes("solidity")

  switch (type) {
    case "hackathon":
      if (hasAI) return { badge: "New AI Hackathon", emoji: "🔥" }
      if (hasWeb3) return { badge: "New Web3 Hackathon", emoji: "⚡" }
      return { badge: "New Hackathon", emoji: "🔥" }
    case "internship":
      return { badge: "New Internship", emoji: "💼" }
    case "competition":
      return { badge: "New Competition", emoji: "🏆" }
    case "job":
      return { badge: "New Career Opportunity", emoji: "🚀" }
    default:
      return { badge: "New Opportunity", emoji: "✨" }
  }
}

/**
 * ASCI Automatic Opportunity Post Generator.
 *
 * Implements original concise copy generation from verified facts:
 * - Extracts verified facts without copying source page verbatim
 * - Composes concise, scannable posts with Emoji Header, Title, Host, Benefits, Eligibility, Deadline, Skills, CTA
 * - Handles automatic update posts for significant changes (🔄 Deadline extended)
 * - Audits all generation events: generated_by, source_opportunity, generation_time, facts_used
 */
export class OpportunityPostGenerator {
  public static readonly GENERATOR_VERSION = "asci_post_generator_v1"

  /**
   * Extract key verified facts from an opportunity.
   */
  public static extractFacts(
    opp: Opportunity,
    diffResult?: OpportunityDiffResult
  ): OpportunityPostFacts {
    const organizer =
      opp.organizer?.name ||
      opp.company?.name ||
      (typeof (opp as any).organizer === "string" ? (opp as any).organizer : null) ||
      (typeof (opp as any).company === "string" ? (opp as any).company : null) ||
      (opp.source_url ? new URL(opp.source_url).hostname.replace(/^www\./, "") : null)

    const topSkills = (opp.skills || [])
      .slice(0, 4)
      .map((s) => s.trim())
      .filter(Boolean)

    const facts: OpportunityPostFacts = {
      title: opp.title,
      organizer: organizer || "Verified Partner",
      type: opp.type,
      deadline: opp.registration_deadline,
      prize_or_benefit: formatConciseBenefit(opp),
      eligibility: formatConciseEligibility(opp),
      skills: topSkills.length > 0 ? topSkills : ["General Engineering"],
      mode: opp.mode,
      location: opp.location,
      original_source: opp.source?.name || organizer || "ASCI Intelligence",
      source_url: opp.source_url || null,
      cta_text: "View Opportunity",
      cta_href: `/opportunities/${opp.slug || opp.id}`,
    }

    if (diffResult) {
      facts.diff_summary = diffResult.diffs as Record<string, unknown>
      facts.change_type = diffResult.importantChanges[0] || diffResult.changedFields[0]
      const deadlineDiff = diffResult.diffs.deadline || (diffResult.diffs as any)?.registration_deadline
      if (deadlineDiff) {
        facts.old_deadline = (deadlineDiff.before || (deadlineDiff as any).previous) as string
        facts.new_deadline = (deadlineDiff.after || (deadlineDiff as any).current) as string
      }
      const prizeDiff = diffResult.diffs.prize || (diffResult.diffs as any)?.prize_pool
      if (prizeDiff) {
        facts.old_prize = String(prizeDiff.before || (prizeDiff as any).previous || "")
        facts.new_prize = String(prizeDiff.after || (prizeDiff as any).current || "")
      }
    }

    return facts
  }

  /**
   * Generate original concise copy strictly from verified facts.
   * Format adheres to the exact specification:
   *
   * 🔥 New AI Hackathon
   *
   * AI Innovation Challenge 2026
   *
   * Hosted by Example Corp
   *
   * ₹5L+ prizes
   * Students & developers
   * Registration closes Oct 15
   *
   * Skills:
   * Python · AI · Cloud
   *
   * [View Opportunity]
   */
  public static generatePostCopy(facts: OpportunityPostFacts): string {
    const { badge, emoji } = determinePostBadge(facts.type, facts.skills)
    const deadlineText = facts.deadline
      ? `Registration closes ${formatConciseDate(facts.deadline)}`
      : "Rolling registration"

    const skillsLine =
      facts.skills && facts.skills.length > 0
        ? facts.skills.join(" · ")
        : "Open across domains"

    const organizerLine = facts.organizer ? `Hosted by ${facts.organizer}` : "Hosted by ASCI Partner"

    const sections = [
      `${emoji} ${badge}`,
      facts.title,
      organizerLine,
      `${facts.prize_or_benefit}\n${facts.eligibility}\n${deadlineText}`,
      `Skills:\n${skillsLine}`,
      `[${facts.cta_text || "View Opportunity"}]`,
    ]

    return sections.join("\n\n").trim()
  }

  /**
   * Generate concise copy for significant update events.
   * e.g.:
   * 🔄 Deadline extended
   *
   * AI Innovation Challenge 2026
   *
   * Hosted by Example Corp
   *
   * Registration deadline extended to Oct 25
   * ₹5L+ prizes
   *
   * Skills:
   * Python · AI · Cloud
   *
   * [View Opportunity]
   */
  public static generateUpdateCopy(
    facts: OpportunityPostFacts,
    diffResult: OpportunityDiffResult
  ): string {
    const changeType = diffResult.importantChanges[0] || diffResult.changedFields[0]
    const { badge, emoji } = determinePostBadge(facts.type, facts.skills, true, changeType)

    let updateHighlight = ""
    const deadlineDiff = diffResult.diffs.deadline || (diffResult.diffs as any)?.registration_deadline
    const prizeDiff = diffResult.diffs.prize || (diffResult.diffs as any)?.prize_pool

    if (deadlineDiff) {
      const newDate = formatConciseDate((deadlineDiff.after || (deadlineDiff as any).current) as string)
      const oldDate = formatConciseDate((deadlineDiff.before || (deadlineDiff as any).previous) as string)
      updateHighlight = `Registration deadline extended to ${newDate} (was ${oldDate})`
    } else if (prizeDiff) {
      updateHighlight = `Prize pool updated: ${facts.prize_or_benefit}`
    } else if (changeType === "opportunity_cancelled") {
      updateHighlight = "Registration has been cancelled or closed early by the organizer."
    } else if (diffResult.diffs.mode) {
      updateHighlight = `Event format updated to ${facts.mode || "Online"}`
    } else {
      updateHighlight = diffResult.summary || "Key opportunity details were updated."
    }

    const skillsLine =
      facts.skills && facts.skills.length > 0
        ? facts.skills.join(" · ")
        : "Open across domains"

    const organizerLine = facts.organizer ? `Hosted by ${facts.organizer}` : "Hosted by ASCI Partner"

    const sections = [
      `${emoji} ${badge}`,
      facts.title,
      organizerLine,
      `${updateHighlight}\n${facts.prize_or_benefit}`,
      `Skills:\n${skillsLine}`,
      `[${facts.cta_text || "View Opportunity"}]`,
    ]

    return sections.join("\n\n").trim()
  }

  /**
   * Determine if a diff constitutes a significant change worthy of a public feed post.
   * Filters out trivial metadata changes (e.g. slight description formatting, minor tags).
   */
  public static isSignificantChange(diffResult: OpportunityDiffResult): boolean {
    if (!diffResult.hasChanges) return false

    // Only designated high-impact changes trigger automatic feed posts
    const significantTriggers = [
      "deadline_extended",
      "deadline_shortened",
      "prize_changed",
      "opportunity_cancelled",
      "eligibility_changed",
      "mode_changed",
      "application_link_changed",
    ]

    return diffResult.importantChanges.some((c) => significantTriggers.includes(c))
  }

  /**
   * Generate and persist an automatic feed post for a verified new opportunity.
   */
  public static async generatePostForOpportunity(
    opp: Opportunity,
    options: {
      supabase?: any
      persist?: boolean
    } = {}
  ): Promise<PostGenerationResult> {
    const facts = this.extractFacts(opp)
    const content = this.generatePostCopy(facts)
    const nowIso = new Date().toISOString()

    const sourceSnapshot: OpportunityPostSourceSnapshot = {
      id: opp.id,
      title: opp.title,
      slug: opp.slug,
      organizer: facts.organizer,
      source_id: opp.source_id,
      source_url: opp.source_url,
      registration_url: opp.registration_url,
    }

    const audit: PostGenerationAudit = {
      generated_by: this.GENERATOR_VERSION,
      source_opportunity: sourceSnapshot,
      generation_time: nowIso,
      facts_used: facts,
    }

    const post: OpportunityPost = {
      id: `post-${Date.now()}-${Math.random().toString(36).substring(2, 8)}`,
      opportunity_id: opp.id,
      author_id: null, // System generated post
      post_type: "new_opportunity",
      title: opp.title,
      content,
      is_pinned: opp.featured || false,
      likes_count: 0,
      created_at: nowIso,
      published_at: nowIso,
      generated_by: audit.generated_by,
      source_opportunity: audit.source_opportunity,
      generation_time: audit.generation_time,
      facts_used: audit.facts_used,
      opportunity: opp,
    }

    // Always cache in-memory
    inMemoryPosts.set(post.id, post)

    // Persist to Supabase if client available
    if (options.persist !== false) {
      let supabase = options.supabase
      if (!supabase) {
        try {
          supabase = await createClient()
        } catch {
          supabase = null
        }
      }

      if (supabase) {
        try {
          await supabase.from("opportunity_posts").insert({
            opportunity_id: post.opportunity_id,
            author_id: null,
            post_type: post.post_type,
            title: post.title,
            content: post.content,
            is_pinned: post.is_pinned,
            likes_count: 0,
            published_at: post.published_at,
            generated_by: post.generated_by,
            source_opportunity: post.source_opportunity,
            generation_time: post.generation_time,
            facts_used: post.facts_used,
          })
        } catch (dbErr) {
          console.warn(`[OpportunityPostGenerator] DB insert warning:`, dbErr)
        }
      }
    }

    return {
      post,
      isSignificantChange: true,
      audit,
    }
  }

  /**
   * Generate an automatic update post for an opportunity that underwent significant verified changes.
   * Returns null if changes are trivial metadata changes.
   */
  public static async generateUpdatePost(
    opp: Opportunity,
    diffResult: OpportunityDiffResult,
    options: {
      supabase?: any
      persist?: boolean
    } = {}
  ): Promise<PostGenerationResult | null> {
    if (!this.isSignificantChange(diffResult)) {
      // Do not create posts for trivial metadata changes
      return null
    }

    const facts = this.extractFacts(opp, diffResult)
    const content = this.generateUpdateCopy(facts, diffResult)
    const nowIso = new Date().toISOString()

    const primaryChange = diffResult.importantChanges[0]
    let postType: OpportunityPostType = "update"
    if (primaryChange === "deadline_extended") postType = "deadline_extended"
    else if (primaryChange === "prize_changed") postType = "prize_updated"
    else if (primaryChange === "opportunity_cancelled") postType = "cancelled"
    else if (primaryChange === "eligibility_changed") postType = "eligibility_updated"
    else if ((primaryChange as string) === "mode_changed" || diffResult.diffs.mode) postType = "mode_updated"

    const sourceSnapshot: OpportunityPostSourceSnapshot = {
      id: opp.id,
      title: opp.title,
      slug: opp.slug,
      organizer: facts.organizer,
      source_id: opp.source_id,
      source_url: opp.source_url,
      registration_url: opp.registration_url,
    }

    const audit: PostGenerationAudit = {
      generated_by: this.GENERATOR_VERSION,
      source_opportunity: sourceSnapshot,
      generation_time: nowIso,
      facts_used: facts,
    }

    const post: OpportunityPost = {
      id: `post-upd-${Date.now()}-${Math.random().toString(36).substring(2, 8)}`,
      opportunity_id: opp.id,
      author_id: null,
      post_type: postType,
      title: opp.title,
      content,
      is_pinned: false,
      likes_count: 0,
      created_at: nowIso,
      published_at: nowIso,
      generated_by: audit.generated_by,
      source_opportunity: audit.source_opportunity,
      generation_time: audit.generation_time,
      facts_used: audit.facts_used,
      opportunity: opp,
    }

    inMemoryPosts.set(post.id, post)

    if (options.persist !== false) {
      let supabase = options.supabase
      if (!supabase) {
        try {
          supabase = await createClient()
        } catch {
          supabase = null
        }
      }

      if (supabase) {
        try {
          await supabase.from("opportunity_posts").insert({
            opportunity_id: post.opportunity_id,
            author_id: null,
            post_type: post.post_type,
            title: post.title,
            content: post.content,
            is_pinned: post.is_pinned,
            likes_count: 0,
            published_at: post.published_at,
            generated_by: post.generated_by,
            source_opportunity: post.source_opportunity,
            generation_time: post.generation_time,
            facts_used: post.facts_used,
          })
        } catch (dbErr) {
          console.warn(`[OpportunityPostGenerator] DB update post insert warning:`, dbErr)
        }
      }
    }

    return {
      post,
      isSignificantChange: true,
      audit,
    }
  }
}
