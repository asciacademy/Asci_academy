"use server"

import { revalidatePath } from "next/cache"
import { createClient } from "@/utils/supabase/server"
import {
  getAllTargetRoles,
  getTargetRoleBySlug,
} from "@/lib/career-goal-engine/roles-data"
import {
  analyzeGoalGap,
  extractCandidateProfileSignals,
  type CandidateProfileInput,
} from "@/lib/career-goal-engine/gap-analyzer"
import { getHierarchicalTaxonomy } from "@/lib/career-goal-engine/taxonomy"
import type {
  GoalGapAnalysisResult,
  TargetRoleDefinition,
} from "@/lib/career-goal-engine/types"
import type { CareerProfile } from "@/types/career-profile"
import type { StructuredResumeData } from "@/lib/resume-analyzer/types"

/**
 * Server Action: Get all defined target career roles
 */
export async function getTargetRolesAction(): Promise<{
  success: boolean
  roles: TargetRoleDefinition[]
}> {
  return {
    success: true,
    roles: getAllTargetRoles(),
  }
}

/**
 * Server Action: Get a specific target role definition by slug
 */
export async function getTargetRoleAction(slug: string): Promise<{
  success: boolean
  role: TargetRoleDefinition | null
}> {
  const role = getTargetRoleBySlug(slug)
  return {
    success: !!role,
    role: role || null,
  }
}

/**
 * Server Action: Get the hierarchical canonical skill taxonomy
 */
export async function getTaxonomyAction(): Promise<{
  success: boolean
  taxonomy: Record<string, string[]>
}> {
  return {
    success: true,
    taxonomy: getHierarchicalTaxonomy(),
  }
}

/**
 * Server Action: Run Goal Gap Analysis for the current student against a target role
 */
export async function getGoalGapAnalysisAction(
  targetRoleSlug?: string
): Promise<{
  success: boolean
  analysis: GoalGapAnalysisResult
  targetRoles: TargetRoleDefinition[]
  isAuthenticated: boolean
  hasResume: boolean
  error?: string
}> {
  try {
    const roles = getAllTargetRoles()
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    let candidateProfile: Partial<CareerProfile> | null = null
    let resumeData: StructuredResumeData | null = null
    let userTargetRoleSlug = targetRoleSlug

    if (user) {
      // 1. Fetch career profile
      const { data: profile } = await supabase
        .from("career_profiles")
        .select("*")
        .eq("user_id", user.id)
        .maybeSingle()

      if (profile) {
        candidateProfile = profile
        if (!userTargetRoleSlug && profile.target_roles && profile.target_roles.length > 0) {
          const match = roles.find((r) =>
            r.role.toLowerCase() === profile.target_roles[0].toLowerCase() ||
            r.slug.toLowerCase() === profile.target_roles[0].toLowerCase()
          )
          if (match) {
            userTargetRoleSlug = match.slug
          }
        }
      }

      // 2. Fetch latest resume analysis if available
      const { data: latestResume } = await supabase
        .from("resume_analyses")
        .select("extracted_profile")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })
        .limit(1)
        .maybeSingle()

      if (latestResume && latestResume.extracted_profile) {
        resumeData = latestResume.extracted_profile as StructuredResumeData
      }
    }

    const effectiveSlug = userTargetRoleSlug || roles[0].slug
    const roleDef = getTargetRoleBySlug(effectiveSlug) || roles[0]

    // Merge signals from profile and resume
    const mergedInput: CandidateProfileInput = {
      skills: [
        ...(candidateProfile?.skills || []),
        ...(resumeData?.skills?.languages || []),
        ...(resumeData?.skills?.frameworks || []),
        ...(resumeData?.skills?.databases || []),
        ...(resumeData?.skills?.cloud || []),
        ...(resumeData?.skills?.devops || []),
        ...(resumeData?.skills?.ai_ml || []),
        ...(resumeData?.skills?.tools || []),
      ],
      tools: candidateProfile?.tools || resumeData?.skills?.tools || [],
      technologies: candidateProfile?.technologies || [],
      projects: [
        ...(candidateProfile?.projects || []).map((p) => ({
          title: p.title,
          description: p.description,
          technologies: p.technologies,
          impact: (p as any).impact || (p.highlights ? p.highlights.join("; ") : undefined),
        })),
        ...(resumeData?.projects || []).map((p) => ({
          title: p.name,
          description: p.description,
          technologies: p.technologies,
          impact: p.impact,
        })),
      ],
      experience: [
        ...(resumeData?.experience || []).map((exp) => ({
          company: exp.company,
          role: exp.role,
          responsibilities: exp.responsibilities,
          technologies: exp.technologies,
        })),
      ],
      certifications: [
        ...(candidateProfile?.certifications || []).map((c) => ({
          title: c.title || (c as any).name || "",
          issuer: c.issuer,
        })),
        ...(resumeData?.certifications || []).map((c) => ({
          title: c.certification,
          issuer: c.issuer,
        })),
      ],
    }

    const analysis = analyzeGoalGap(roleDef, mergedInput)

    return {
      success: true,
      analysis,
      targetRoles: roles,
      isAuthenticated: !!user,
      hasResume: !!resumeData,
    }
  } catch (error: any) {
    console.error("[getGoalGapAnalysisAction] Error:", error)
    const roles = getAllTargetRoles()
    const defaultRole = roles[0]
    return {
      success: false,
      analysis: analyzeGoalGap(defaultRole, null),
      targetRoles: roles,
      isAuthenticated: false,
      hasResume: false,
      error: error.message || "Failed to analyze career goal gap",
    }
  }
}

/**
 * Server Action: Update student's target role in career_profiles
 */
export async function setTargetRoleAction(roleSlugOrTitle: string): Promise<{
  success: boolean
  error?: string
}> {
  try {
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return { success: false, error: "Authentication required to save target role." }
    }

    const roleDef = getTargetRoleBySlug(roleSlugOrTitle)
    const roleTitle = roleDef ? roleDef.role : roleSlugOrTitle

    // Check existing profile
    const { data: existing } = await supabase
      .from("career_profiles")
      .select("target_roles")
      .eq("user_id", user.id)
      .maybeSingle()

    const currentRoles: string[] = existing?.target_roles || []
    const updatedRoles = [roleTitle, ...currentRoles.filter((r) => r.toLowerCase() !== roleTitle.toLowerCase())]

    const { error: upsertError } = await supabase
      .from("career_profiles")
      .upsert(
        {
          user_id: user.id,
          target_roles: updatedRoles,
          updated_at: new Date().toISOString(),
        },
        { onConflict: "user_id" }
      )

    if (upsertError) {
      console.error("[setTargetRoleAction] Upsert error:", upsertError)
      return { success: false, error: upsertError.message }
    }

    revalidatePath("/career")
    revalidatePath("/career/goal-engine")
    revalidatePath("/career/profile")

    return { success: true }
  } catch (error: any) {
    console.error("[setTargetRoleAction] Error:", error)
    return { success: false, error: error.message || "Failed to update target role" }
  }
}
