"use server"

import { revalidatePath } from "next/cache"
import { createClient } from "@/utils/supabase/server"
import type {
  CareerProfile,
  ProgressiveStepId,
  EducationData,
  SalaryPreferences,
  CareerProject,
} from "@/types/career-profile"
import { PROGRESSIVE_PROFILE_STEPS, calculateProfileCompletion } from "@/types/career-profile"
import { CURRICULUM_COURSES } from "@/lib/curriculum-data"

/**
 * Server Action: Get the authenticated student's Career Profile.
 * Creates an initial normalized record if not yet created.
 */
export async function getCareerProfileAction(): Promise<{
  success: boolean
  profile: CareerProfile | null
  error?: string
}> {
  try {
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return { success: true, profile: null }
    }

    // 1. Fetch career profile
    const { data: careerProfile, error } = await supabase
      .from("career_profiles")
      .select("*")
      .eq("user_id", user.id)
      .maybeSingle()

    if (error && error.code !== "PGRST116") {
      console.error("[getCareerProfileAction] Error fetching career profile:", error)
    }

    if (careerProfile) {
      return {
        success: true,
        profile: {
          ...careerProfile,
          education: careerProfile.education || {},
          salary_preferences: careerProfile.salary_preferences || { currency: "INR" },
          projects: careerProfile.projects || [],
          certifications: careerProfile.certifications || [],
          target_roles: careerProfile.target_roles || [],
          target_industries: careerProfile.target_industries || [],
          target_companies: careerProfile.target_companies || [],
          preferred_locations: careerProfile.preferred_locations || [],
          preferred_work_modes: careerProfile.preferred_work_modes || [],
          skills: careerProfile.skills || [],
          tools: careerProfile.tools || [],
          technologies: careerProfile.technologies || [],
          career_interests: careerProfile.career_interests || [],
          job_preferences: careerProfile.job_preferences || [],
          career_goals: careerProfile.career_goals || [],
          learning_goals: careerProfile.learning_goals || [],
        },
      }
    }

    // 2. Fallback: Seed initial career profile from public.profiles
    const { data: baseProfile } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", user.id)
      .maybeSingle()

    const initialPayload: Partial<CareerProfile> = {
      user_id: user.id,
      headline: baseProfile?.bio
        ? baseProfile.bio.split("—")[0].trim()
        : "",
      skills: baseProfile?.skills || [],
      career_goals: baseProfile?.career_goals || [],
      target_roles: baseProfile?.career_goals || [],
      preferred_locations: baseProfile?.location_city
        ? [baseProfile.location_city]
        : [],
      preferred_work_modes: ["hybrid", "remote"],
      target_industries: [],
      target_companies: [],
      tools: [],
      technologies: [],
      learning_goals: [],
      education: {},
      experience_level: "fresher",
      salary_preferences: {
        currency: "INR",
        min_lpa: 0,
        expected_lpa: 0,
        stipend_min: 0,
      },
      onboarding_completed: false,
    }

    initialPayload.profile_completion = calculateProfileCompletion(initialPayload)

    const { data: newCareerProfile, error: insertErr } = await supabase
      .from("career_profiles")
      .insert(initialPayload)
      .select()
      .maybeSingle()

    if (insertErr) {
      console.warn("[getCareerProfileAction] Could not insert initial career profile row:", insertErr)
      return { success: true, profile: initialPayload as CareerProfile }
    }

    return { success: true, profile: newCareerProfile }
  } catch (err: any) {
    console.error("[getCareerProfileAction] Unexpected error:", err)
    return { success: false, profile: null, error: err.message || "Failed to load career profile" }
  }
}

/**
 * Server Action: Upsert Career Profile
 * Updates normalized table and mirrors shared fields back to public.profiles.
 */
export async function upsertCareerProfileAction(
  data: Partial<CareerProfile>
): Promise<{ success: boolean; profile?: CareerProfile; error?: string }> {
  try {
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return { success: false, error: "Please log in to save your career profile." }
    }

    const completion = calculateProfileCompletion({
      ...data,
      user_id: user.id,
    })

    const payload: Record<string, any> = {
      ...data,
      user_id: user.id,
      profile_completion: completion,
      updated_at: new Date().toISOString(),
    }

    const { data: updatedProfile, error } = await supabase
      .from("career_profiles")
      .upsert(payload, { onConflict: "user_id" })
      .select()
      .single()

    if (error) {
      console.error("[upsertCareerProfileAction] Database error:", error)
      return { success: false, error: error.message }
    }

    // Mirror key shared columns back to public.profiles
    const profileMirrorUpdates: Record<string, any> = {
      updated_at: new Date().toISOString(),
    }
    if (data.skills && data.skills.length > 0) profileMirrorUpdates.skills = data.skills
    if (data.career_goals && data.career_goals.length > 0) profileMirrorUpdates.career_goals = data.career_goals
    if (data.preferred_locations && data.preferred_locations.length > 0) {
      profileMirrorUpdates.location_city = data.preferred_locations[0]
    }
    if (data.headline) {
      profileMirrorUpdates.bio = data.headline
    }

    await supabase.from("profiles").update(profileMirrorUpdates).eq("id", user.id)

    revalidatePath("/profile")
    revalidatePath("/career")
    revalidatePath("/dashboard")
    revalidatePath("/")

    return { success: true, profile: updatedProfile }
  } catch (err: any) {
    console.error("[upsertCareerProfileAction] Unexpected error:", err)
    return { success: false, error: err.message || "Failed to update career profile" }
  }
}

/**
 * Server Action: Progressive Step Update
 * Allows progressive updates (e.g. updating just education, or just skills, or just target roles)
 * without requiring the student to fill out a giant form.
 */
export async function updateProgressiveStepAction(
  step: ProgressiveStepId,
  stepData: any
): Promise<{ success: boolean; completion?: number; error?: string }> {
  try {
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return { success: false, error: "Please log in to save changes." }
    }

    let updates: Partial<CareerProfile> = {}

    switch (step) {
      case "basic_profile":
        updates = {
          headline: stepData.headline,
          experience_level: stepData.experience_level,
        }
        break
      case "education":
        updates = {
          degree: stepData.degree,
          field_of_study: stepData.field_of_study,
          graduation_year: stepData.graduation_year ? Number(stepData.graduation_year) : undefined,
          education: {
            college: stepData.college,
            degree: stepData.degree,
            field_of_study: stepData.field_of_study,
            graduation_year: stepData.graduation_year ? Number(stepData.graduation_year) : undefined,
            cgpa: stepData.cgpa,
          },
        }
        break
      case "skills":
        updates = {
          skills: stepData.skills || [],
          tools: stepData.tools || [],
          technologies: stepData.technologies || [],
        }
        break
      case "career_goal":
        updates = {
          target_roles: stepData.target_roles || [],
          career_goals: stepData.career_goals || [],
          learning_goals: stepData.learning_goals || [],
          target_industries: stepData.target_industries || [],
          career_interests: stepData.career_interests || [],
        }
        break
      case "resume":
        updates = {
          resume_id: stepData.resume_id,
          resume_url: stepData.resume_url,
          resume_filename: stepData.resume_filename,
        }
        break
      case "projects":
        updates = {
          projects: stepData.projects || [],
          certifications: stepData.certifications || [],
        }
        break
      case "preferences":
        updates = {
          preferred_locations: stepData.preferred_locations || [],
          preferred_work_modes: stepData.preferred_work_modes || [],
          target_companies: stepData.target_companies || [],
          salary_preferences: stepData.salary_preferences || {},
          job_preferences: stepData.job_preferences || [],
        }
        break
      default:
        updates = stepData
    }

    const res = await upsertCareerProfileAction(updates)
    if (!res.success) {
      return { success: false, error: res.error }
    }

    return { success: true, completion: res.profile?.profile_completion }
  } catch (err: any) {
    return { success: false, error: err.message || "Failed to update step" }
  }
}

/**
 * Server Action: Save Onboarding Flow directly to Career Profile
 */
export async function saveCareerOnboardingAction(data: {
  interests: string[]
  lookingFor: string[]
  targetRoles: string[]
  resumeFilename?: string
  resumeUrl?: string
  preferredLocations: string[]
  preferredWorkModes?: string[]
}): Promise<{ success: boolean; error?: string }> {
  try {
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      // Guest completed onboarding - handled on client via storage
      return { success: true }
    }

    const profileData: Partial<CareerProfile> = {
      user_id: user.id,
      headline: data.targetRoles.length > 0
        ? `Aspiring ${data.targetRoles[0]} · ${data.interests.join(" & ")}`
        : "Software Engineering Scholar",
      target_roles: data.targetRoles,
      career_goals: data.targetRoles,
      career_interests: data.interests,
      job_preferences: data.lookingFor,
      learning_goals: data.interests,
      preferred_locations: data.preferredLocations,
      preferred_work_modes: data.preferredWorkModes || ["remote", "hybrid"],
      resume_filename: data.resumeFilename,
      resume_url: data.resumeUrl,
      resume_id: data.resumeFilename ? `resume-${Date.now()}` : undefined,
      onboarding_completed: true,
    }

    return await upsertCareerProfileAction(profileData)
  } catch (err: any) {
    return { success: false, error: err.message || "Failed to save onboarding" }
  }
}

/**
 * Server Action: Get Personalized Recommendations for the Student
 * Matches jobs, internships, hackathons, and courses to their career profile.
 */
export async function getPersonalizedCareerRecommendationsAction(): Promise<{
  matchedRoles: string[]
  matchedLocations: string[]
  matchingJobs: any[]
  matchingInternships: any[]
  matchingCourses: any[]
  profileCompletion: number
}> {
  try {
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    let targetRoles: string[] = ["Software Engineer", "Backend Developer"]
    let preferredLocations: string[] = ["India", "Remote"]
    let skills: string[] = ["Python", "React", "Node.js"]
    let completion = 40

    if (user) {
      const { data: cp } = await supabase
        .from("career_profiles")
        .select("*")
        .eq("user_id", user.id)
        .maybeSingle()

      if (cp) {
        if (cp.target_roles?.length) targetRoles = cp.target_roles
        if (cp.preferred_locations?.length) preferredLocations = cp.preferred_locations
        if (cp.skills?.length) skills = cp.skills
        completion = cp.profile_completion || 40
      }
    }

    // Query matching opportunities
    const { data: opportunities } = await supabase
      .from("opportunities")
      .select("*, company:opportunity_companies!company_id(*)")
      .eq("status", "published")
      .limit(20)

    const allOpps = opportunities || []

    const jobs = allOpps.filter((o) => o.type === "job")
    const internships = allOpps.filter((o) => o.type === "internship")

    // Filter relevant courses based on target roles & skills
    const matchingCourses = CURRICULUM_COURSES.filter((c) => {
      const titleLower = c.title.toLowerCase()
      const descLower = (c.description || "").toLowerCase()
      return targetRoles.some((role) => {
        const r = role.toLowerCase().split(" ")[0]
        return titleLower.includes(r) || descLower.includes(r)
      }) || skills.some((s) => titleLower.includes(s.toLowerCase()))
    }).slice(0, 4)

    return {
      matchedRoles: targetRoles,
      matchedLocations: preferredLocations,
      matchingJobs: jobs.slice(0, 4),
      matchingInternships: internships.slice(0, 4),
      matchingCourses: matchingCourses.length > 0 ? matchingCourses : CURRICULUM_COURSES.slice(0, 4),
      profileCompletion: completion,
    }
  } catch (err) {
    console.error("[getPersonalizedCareerRecommendationsAction] Error:", err)
    return {
      matchedRoles: ["Software Engineer"],
      matchedLocations: ["India", "Remote"],
      matchingJobs: [],
      matchingInternships: [],
      matchingCourses: CURRICULUM_COURSES.slice(0, 4),
      profileCompletion: 30,
    }
  }
}
