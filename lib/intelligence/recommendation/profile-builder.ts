import { createClient } from "@/utils/supabase/server"
import type { OpportunityType } from "@/types/opportunities"
import type { StudentRecommendationProfile } from "./types"
import { normalizeSkillToCanonical } from "@/lib/career-goal-engine/taxonomy"
import type { StructuredResumeData } from "@/lib/resume-analyzer/types"

/**
 * Default fallback profile for guest students or initial onboarding.
 */
export const DEFAULT_STUDENT_PROFILE: StudentRecommendationProfile = {
  name: "Scholar",
  targetRoles: ["AI Engineer", "Software Engineer"],
  skills: [
    "Python",
    "Machine Learning",
    "Git",
    "APIs",
    "SQL",
    "JavaScript",
    "TypeScript",
  ],
  education: {
    degree: "B.Tech",
    field: "Computer Science and Engineering",
    graduationYear: 2027,
    college: "Engineering Institute",
    cgpa: "8.8",
  },
  experience: [
    {
      company: "Tech Innovations",
      role: "Software Engineering Intern",
      responsibilities: ["Developed core Python microservices and REST APIs with Git version control."],
      technologies: ["Python", "APIs", "Git", "Docker"],
    },
  ],
  technologies: ["Python", "FastAPI", "Next.js", "PostgreSQL", "Docker", "Git"],
  location: {
    city: "Bengaluru",
    country: "India",
    preferredLocations: ["Bengaluru", "Remote", "India", "Hyderabad"],
  },
  preferredWorkModes: ["remote", "hybrid", "in-office"],
  careerInterests: ["Artificial Intelligence", "Web Development", "Distributed Systems", "FinTech"],
  preferredTypes: ["job", "internship", "hackathon", "competition"],
  eligibility: {
    minDegree: "B.Tech",
    graduationYears: [2026, 2027, 2028],
    minCgpa: 7.0,
  },
  resumeEvidence: {
    skills: ["Python", "Git", "APIs", "Machine Learning"],
    projects: [
      {
        title: "Microservice API Gateway",
        technologies: ["Python", "Git", "APIs"],
        impact: "Handled 10k requests/min with sub-100ms latency.",
      },
    ],
    certifications: ["ASCI Python Foundations"],
  },
  courseProgress: [
    {
      courseSlug: "deep-learning-specialization",
      title: "Machine Learning Foundations & Deep Learning",
      category: "AI & ML",
      progressPercent: 75,
      brand: "python",
    },
    {
      courseSlug: "dsa-sprint",
      title: "Data Structures & Algorithms Sprint",
      category: "Computer Science",
      progressPercent: 40,
      brand: "algorithm",
    },
  ],
  targetCompanies: ["Google", "Razorpay", "Zerodha", "Microsoft"],
  learningPaths: ["Artificial Intelligence & ML", "Full-Stack Engineering"],
  interests: ["Artificial Intelligence", "Web Development", "Open Source", "FinTech"],
  previousBookmarks: [],
  previousApplications: [],
  careerGoals: ["AI Engineer", "Software Engineer"],
}

export interface ProfileBuilderOptions {
  supabase?: any
  guestLearningData?: {
    enrollments?: Array<{ slug: string; title: string; category?: string; progressPercent?: number }>
    skills?: string[]
    interests?: string[]
    targetRoles?: string[]
    targetCompanies?: string[]
    preferredLocations?: string[]
    preferredWorkModes?: string[]
  }
}

/**
 * Builds a StudentRecommendationProfile by pulling together:
 * - Career Profiles table (target_roles, skills, technologies, education, locations, work modes, companies)
 * - Resume Analyses table (extracted skills, experience, projects, certifications)
 * - Course enrollments & progress
 * - Legacy profiles table & bookmarks
 */
export class StudentRecommendationProfileBuilder {
  /**
   * Build profile for authenticated student, or resolve with fallback defaults.
   */
  public static async buildProfile(
    userId?: string | null,
    options: ProfileBuilderOptions = {}
  ): Promise<StudentRecommendationProfile> {
    if (!userId) {
      return this.buildGuestProfile(options.guestLearningData)
    }

    let supabase = options.supabase
    if (!supabase) {
      try {
        supabase = await createClient()
      } catch {
        supabase = null
      }
    }

    if (!supabase) {
      return this.buildGuestProfile(options.guestLearningData)
    }

    try {
      // Concurrently query career_profiles, resume_analyses, legacy profiles, enrollments, bookmarks, and applications
      const [
        careerProfileRes,
        resumeAnalysisRes,
        profileRes,
        enrollmentsRes,
        bookmarksRes,
        applicationsRes,
      ] = await Promise.all([
        supabase.from("career_profiles").select("*").eq("user_id", userId).maybeSingle(),
        supabase.from("resume_analyses").select("*").eq("user_id", userId).order("created_at", { ascending: false }).limit(1).maybeSingle(),
        supabase.from("profiles").select("*").eq("id", userId).maybeSingle(),
        supabase.from("enrollments").select("*, course:courses(id, title, description, category)").eq("user_id", userId),
        supabase.from("opportunity_bookmarks").select("opportunity_id").eq("user_id", userId),
        supabase.from("opportunity_applications").select("opportunity_id").eq("user_id", userId),
      ])

      const careerProfile = careerProfileRes?.data || {}
      const resumeAnalysis = resumeAnalysisRes?.data?.extracted_profile as StructuredResumeData | undefined
      const legacyProfile = profileRes?.data || {}

      // 1. Target Roles
      const targetRoles: string[] = []
      if (Array.isArray(careerProfile.target_roles) && careerProfile.target_roles.length > 0) {
        targetRoles.push(...careerProfile.target_roles)
      } else if (Array.isArray(legacyProfile.career_goals) && legacyProfile.career_goals.length > 0) {
        targetRoles.push(...legacyProfile.career_goals)
      } else if (options.guestLearningData?.targetRoles?.length) {
        targetRoles.push(...options.guestLearningData.targetRoles)
      } else {
        targetRoles.push(...DEFAULT_STUDENT_PROFILE.targetRoles)
      }

      // 2. Skills & Technologies (with Canonical mapping)
      const rawSkills = new Set<string>()
      const rawTechs = new Set<string>()

      // From career_profiles
      if (Array.isArray(careerProfile.skills)) careerProfile.skills.forEach((s: string) => rawSkills.add(s))
      if (Array.isArray(careerProfile.tools)) careerProfile.tools.forEach((t: string) => rawTechs.add(t))
      if (Array.isArray(careerProfile.technologies)) careerProfile.technologies.forEach((t: string) => rawTechs.add(t))

      // From resume_analyses
      if (resumeAnalysis?.skills) {
        const s = resumeAnalysis.skills
        if (s.languages) s.languages.forEach((l) => rawSkills.add(l))
        if (s.frameworks) s.frameworks.forEach((f) => rawTechs.add(f))
        if (s.databases) s.databases.forEach((d) => rawTechs.add(d))
        if (s.cloud) s.cloud.forEach((c) => rawTechs.add(c))
        if (s.devops) s.devops.forEach((d) => rawTechs.add(d))
        if (s.ai_ml) s.ai_ml.forEach((a) => rawSkills.add(a))
        if (s.tools) s.tools.forEach((t) => rawTechs.add(t))
      }

      // From legacy profile
      if (Array.isArray(legacyProfile.skills)) legacyProfile.skills.forEach((s: string) => rawSkills.add(s))

      if (rawSkills.size === 0) {
        DEFAULT_STUDENT_PROFILE.skills.forEach((s) => rawSkills.add(s))
      }
      if (rawTechs.size === 0) {
        DEFAULT_STUDENT_PROFILE.technologies.forEach((t) => rawTechs.add(t))
      }

      // Canonical normalize skills
      const normalizedSkills = Array.from(rawSkills).map((s) => normalizeSkillToCanonical(s).canonical)
      const normalizedTechs = Array.from(rawTechs)

      // 3. Education & Eligibility
      const education = {
        degree: careerProfile.degree || careerProfile.education?.degree || resumeAnalysis?.education?.[0]?.degree || legacyProfile.education_degree || "B.Tech",
        field: careerProfile.field_of_study || careerProfile.education?.field_of_study || resumeAnalysis?.education?.[0]?.field || legacyProfile.education_field || "Computer Science",
        graduationYear:
          careerProfile.graduation_year ||
          careerProfile.education?.graduation_year ||
          resumeAnalysis?.education?.[0]?.graduationYear ||
          (resumeAnalysis?.education?.[0] as any)?.graduation_year ||
          2027,
        college: careerProfile.education?.college || resumeAnalysis?.education?.[0]?.institution || "Engineering Institute",
        cgpa: careerProfile.education?.cgpa || resumeAnalysis?.education?.[0]?.gpa || "8.8",
      }

      // 4. Experience & Resume Evidence
      const experienceList: StudentRecommendationProfile["experience"] = []
      if (resumeAnalysis?.experience && resumeAnalysis.experience.length > 0) {
        for (const exp of resumeAnalysis.experience) {
          experienceList.push({
            company: exp.company,
            role: exp.role,
            responsibilities: exp.responsibilities,
            technologies: exp.technologies,
          })
        }
      } else {
        experienceList.push(...(DEFAULT_STUDENT_PROFILE.experience || []))
      }

      const resumeEvidence: StudentRecommendationProfile["resumeEvidence"] = {
        skills: Array.from(rawSkills),
        projects: (resumeAnalysis?.projects || careerProfile.projects || []).map((p: any) => ({
          title: p.title || p.name || "Capstone Project",
          technologies: p.technologies || [],
          impact: p.impact || (p.highlights ? p.highlights.join("; ") : undefined),
        })),
        certifications: (resumeAnalysis?.certifications || careerProfile.certifications || []).map(
          (c: any) => c.certification || c.title || c.name || "Certificate"
        ),
      }

      // 5. Course progress
      const courseProgress: StudentRecommendationProfile["courseProgress"] = []
      if (enrollmentsRes.data && enrollmentsRes.data.length > 0) {
        for (const enr of enrollmentsRes.data) {
          const courseTitle = enr.course?.title || "Enrolled Course"
          courseProgress.push({
            courseSlug: (enr.course?.id || enr.course_id || "").toLowerCase(),
            title: courseTitle,
            category: enr.course?.category || "Computer Science",
            progressPercent: enr.progress_percent ?? (enr.status === "completed" ? 100 : 50),
          })
          // Derive skills from course title
          if (courseTitle.toLowerCase().includes("python") && !normalizedSkills.includes("Python")) {
            normalizedSkills.push("Python")
          }
          if (courseTitle.toLowerCase().includes("machine learning") && !normalizedSkills.includes("Machine Learning")) {
            normalizedSkills.push("Machine Learning")
          }
        }
      } else {
        courseProgress.push(...DEFAULT_STUDENT_PROFILE.courseProgress)
      }

      // 6. Location, Work Modes, and Target Companies
      const location = {
        city: legacyProfile.location_city || "Bengaluru",
        country: legacyProfile.location_country || "India",
        preferredLocations: careerProfile.preferred_locations?.length
          ? careerProfile.preferred_locations
          : ["Bengaluru", "Remote", "India"],
      }

      const preferredWorkModes = careerProfile.preferred_work_modes?.length
        ? careerProfile.preferred_work_modes
        : ["remote", "hybrid", "in-office"]

      const targetCompanies = careerProfile.target_companies?.length
        ? careerProfile.target_companies
        : DEFAULT_STUDENT_PROFILE.targetCompanies

      // 7. Career Interests & Preferred Types
      const careerInterests = careerProfile.career_goals?.length
        ? careerProfile.career_goals
        : legacyProfile.interests || DEFAULT_STUDENT_PROFILE.careerInterests

      const preferredTypes: OpportunityType[] = Array.isArray(legacyProfile.preferred_types) && legacyProfile.preferred_types.length > 0
        ? (legacyProfile.preferred_types as OpportunityType[])
        : DEFAULT_STUDENT_PROFILE.preferredTypes

      const previousBookmarks = (bookmarksRes.data || []).map((b: any) => b.opportunity_id)
      const previousApplications = (applicationsRes.data || []).map((a: any) => a.opportunity_id)

      return {
        userId,
        name: legacyProfile.name || userMetadataName(careerProfile) || "Scholar",
        targetRoles: Array.from(new Set(targetRoles)),
        skills: Array.from(new Set(normalizedSkills)),
        technologies: Array.from(new Set(normalizedTechs)),
        education,
        experience: experienceList,
        location,
        preferredWorkModes,
        careerInterests,
        preferredTypes,
        eligibility: {
          minDegree: education.degree,
          graduationYears: [education.graduationYear - 1, education.graduationYear, education.graduationYear + 1],
          minCgpa: 6.5,
        },
        resumeEvidence,
        courseProgress,
        targetCompanies: Array.from(new Set(targetCompanies)),
        learningPaths: DEFAULT_STUDENT_PROFILE.learningPaths,
        interests: careerInterests,
        previousBookmarks,
        previousApplications,
        careerGoals: targetRoles,
      }
    } catch (err) {
      console.warn("Failed to fetch full student profile for recommendations, using fallback:", err)
      return this.buildGuestProfile(options.guestLearningData)
    }
  }

  /**
   * Build guest profile from local browser learning data if present.
   */
  public static buildGuestProfile(
    guestData?: ProfileBuilderOptions["guestLearningData"]
  ): StudentRecommendationProfile {
    const profile = { ...DEFAULT_STUDENT_PROFILE }
    if (guestData?.skills && guestData.skills.length > 0) {
      profile.skills = Array.from(new Set([...guestData.skills, ...profile.skills]))
    }
    if (guestData?.targetRoles && guestData.targetRoles.length > 0) {
      profile.targetRoles = Array.from(new Set([...guestData.targetRoles, ...profile.targetRoles]))
      profile.careerGoals = profile.targetRoles
    }
    if (guestData?.targetCompanies && guestData.targetCompanies.length > 0) {
      profile.targetCompanies = Array.from(new Set([...guestData.targetCompanies, ...profile.targetCompanies]))
    }
    if (guestData?.preferredLocations && guestData.preferredLocations.length > 0) {
      profile.location = {
        city: guestData.preferredLocations[0],
        country: "India",
        preferredLocations: guestData.preferredLocations,
      }
    }
    if (guestData?.enrollments && guestData.enrollments.length > 0) {
      profile.courseProgress = guestData.enrollments.map((e) => ({
        courseSlug: e.slug,
        title: e.title,
        category: e.category || "Engineering",
        progressPercent: e.progressPercent ?? 50,
      }))
    }
    return profile
  }
}

function userMetadataName(profile: any): string | undefined {
  if (profile?.headline) {
    const match = profile.headline.split("·")[0]?.trim()
    if (match && match.length < 25) return match
  }
  return undefined
}
