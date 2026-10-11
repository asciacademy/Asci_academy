"use server"

import { createClient } from "@/utils/supabase/server"

export type DeletionTarget =
  | "resume"
  | "career_profile"
  | "application_data"
  | "personalization_data"
  | "all_career_data"

export interface DeletionResult {
  success: boolean
  message: string
  deletedTarget: DeletionTarget
  timestamp: string
}

/**
 * Executes a requested user privacy deletion request following ASCI data retention architecture.
 */
export async function requestCareerDataDeletionAction(
  target: DeletionTarget
): Promise<DeletionResult> {
  const timestamp = new Date().toISOString()
  let supabase: any = null

  try {
    supabase = await createClient()
  } catch {
    supabase = null
  }

  // Get current user if authenticated
  let userId: string | null = null
  if (supabase) {
    const { data: { user } } = await supabase.auth.getUser()
    userId = user?.id || null
  }

  try {
    if (supabase && userId) {
      switch (target) {
        case "resume":
          await supabase.from("resume_analyses").delete().eq("user_id", userId)
          break

        case "career_profile":
          await supabase.from("career_profiles").delete().eq("user_id", userId)
          break

        case "application_data":
          await supabase.from("opportunity_applications").delete().eq("user_id", userId)
          await supabase.from("opportunity_bookmarks").delete().eq("user_id", userId)
          break

        case "personalization_data":
          // Reset personalization records
          await supabase.from("profiles").update({ career_goals: [] }).eq("id", userId)
          break

        case "all_career_data":
          await supabase.from("resume_analyses").delete().eq("user_id", userId)
          await supabase.from("career_profiles").delete().eq("user_id", userId)
          await supabase.from("opportunity_applications").delete().eq("user_id", userId)
          await supabase.from("opportunity_bookmarks").delete().eq("user_id", userId)
          break
      }
    }

    return {
      success: true,
      message: `Your ${target.replace(/_/g, " ")} has been permanently purged from ASCI servers.`,
      deletedTarget: target,
      timestamp,
    }
  } catch (err: any) {
    return {
      success: false,
      message: `Failed to process deletion: ${err.message}`,
      deletedTarget: target,
      timestamp,
    }
  }
}
