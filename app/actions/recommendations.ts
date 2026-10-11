"use server"

import { revalidatePath } from "next/cache"
import { createClient } from "@/utils/supabase/server"
import { getOpportunityFeed } from "@/lib/intelligence/db"
import {
  OpportunityMatchingEngine,
  StudentRecommendationProfileBuilder,
} from "@/lib/intelligence/recommendation"
import type {
  OpportunityFeedSections,
  OpportunityRecommendation,
  StudentRecommendationProfile,
} from "@/lib/intelligence/recommendation/types"
import type { Opportunity } from "@/types/opportunities"

/**
 * Server Action: Fetch personalized opportunity feed with 5 sections.
 */
export async function getPersonalizedOpportunityFeedAction(): Promise<{
  success: boolean
  feed: OpportunityFeedSections
  userName?: string
  error?: string
}> {
  try {
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    const feed = await getOpportunityFeed(user?.id || null)

    return {
      success: true,
      feed,
      userName: user?.user_metadata?.full_name || user?.email?.split("@")[0] || "Scholar",
    }
  } catch (err: any) {
    console.error("[Action:getPersonalizedOpportunityFeedAction] Error:", err)
    return {
      success: false,
      feed: {
        recommendedForYou: [],
        bestRoleMatches: [],
        internships: [],
        closingSoon: [],
        basedOnYourSkills: [],
        basedOnYourLearning: [],
        companiesOfInterest: [],
        newOpportunities: [],
        popular: [],
      },
      error: err.message || "Failed to load personalized feed",
    }
  }
}

/**
 * Server Action: Record student application to an opportunity.
 */
export async function recordOpportunityApplicationAction(
  opportunityId: string,
  notes?: string
): Promise<{ success: boolean; error?: string }> {
  try {
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return { success: false, error: "Authentication required to track applications." }
    }

    const { error } = await supabase.from("opportunity_applications").upsert(
      {
        user_id: user.id,
        opportunity_id: opportunityId,
        status: "applied",
        applied_at: new Date().toISOString(),
        notes: notes || null,
        source: "direct",
      },
      { onConflict: "user_id,opportunity_id" }
    )

    if (error) {
      return { success: false, error: error.message }
    }

    // Increment applicants_count on opportunities table
    try {
      const { data: opp } = await supabase
        .from("opportunities")
        .select("applicants_count")
        .eq("id", opportunityId)
        .single()

      if (opp) {
        await supabase
          .from("opportunities")
          .update({ applicants_count: (opp.applicants_count || 0) + 1 })
          .eq("id", opportunityId)
      }
    } catch {
      // Non-critical metric increment
    }

    revalidatePath("/opportunities")
    revalidatePath("/dashboard")
    revalidatePath("/")

    return { success: true }
  } catch (err: any) {
    return { success: false, error: err.message || "Failed to record application." }
  }
}
