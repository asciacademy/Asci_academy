"use server"

import { revalidatePath } from "next/cache"
import { z } from "zod"
import { AuthError, requireUser } from "@/lib/auth"
import { analyzeResumeDocument, generateResumeRecommendations } from "@/lib/resume-analyzer"
import type { ResumeAnalysisResult, StructuredResumeData } from "@/lib/resume-analyzer/types"
import { validateResumeBufferSignature, validateResumeUploadSafety } from "@/lib/security/ai-data-minimizer"
import { upsertCareerProfileAction } from "./career-profile"

/**
 * Server Action: Upload and analyze a resume file (PDF, DOCX, TXT)
 */
export async function analyzeResumeFileAction(
  formData: FormData
): Promise<{ success: boolean; result?: ResumeAnalysisResult; error?: string }> {
  try {
    const file = formData.get("file") as File | null
    if (!file) {
      return { success: false, error: "No resume file provided." }
    }

    const filename = file.name || "resume.pdf"
    const extension = filename.includes(".") ? filename.split(".").pop()?.toLowerCase() || "" : ""

    if (!["pdf", "docx", "txt"].includes(extension)) {
      return {
        success: false,
        error: `Unsupported file format (.${extension || "unknown"}). Please upload a PDF, DOCX, or TXT resume.`,
      }
    }

    const MAX_RESUME_SIZE_BYTES = 10 * 1024 * 1024 // 10MB
    if (file.size > MAX_RESUME_SIZE_BYTES) {
      return {
        success: false,
        error: "Resume file size exceeds the 10MB limit. Please upload a smaller file.",
      }
    }

    if (file.size === 0) {
      return {
        success: false,
        error: "The provided resume file is empty.",
      }
    }

    const metadataCheck = validateResumeUploadSafety({
      name: filename,
      size: file.size,
      type: file.type,
    })
    if (!metadataCheck.isValid) {
      return { success: false, error: metadataCheck.error || "Invalid resume file." }
    }

    // Require authenticated user before reading binary content or running parsing
    let auth
    try {
      auth = await requireUser({ mode: "throw", fetchProfile: false })
    } catch (err) {
      return {
        success: false,
        error: err instanceof AuthError ? err.message : "Unauthorized: Please sign in to upload and analyze a resume.",
      }
    }

    // Read bytes and verify file magic-byte signature matches declared extension
    const arrayBuffer = await file.arrayBuffer()
    const buffer = Buffer.from(arrayBuffer)
    const signatureCheck = validateResumeBufferSignature(buffer, extension)
    if (!signatureCheck.isValid) {
      return { success: false, error: signatureCheck.error || "Invalid resume file contents." }
    }

    // Execute the complete resume intelligence pipeline
    const result = await analyzeResumeDocument(buffer, filename, extension)

    const { data: savedRecord, error: dbError } = await auth.supabase
      .from("resume_analyses")
      .insert({
        user_id: auth.userId,
        filename,
        file_type: extension,
        file_size_bytes: buffer.length,
        extracted_profile: result.extractedProfile,
        quality_analysis: result.qualityReport,
        is_applied_to_career_profile: false,
      })
      .select("id")
      .maybeSingle()

    if (savedRecord) {
      result.id = savedRecord.id
    }
    if (dbError) {
      console.warn("[analyzeResumeFileAction] Could not store private analysis row:", dbError)
    }

    return { success: true, result }
  } catch (err: any) {
    console.error("[analyzeResumeFileAction] Pipeline error:", err)
    return { success: false, error: err.message || "Failed to parse resume document." }
  }
}

/**
 * Server Action: Apply Extracted Resume to ASCI Career Profile
 * Seamlessly populates education, skills, projects, and headline.
 */
export async function applyResumeToCareerProfileAction(
  extractedData: StructuredResumeData,
  filename?: string
): Promise<{ success: boolean; message?: string; error?: string }> {
  try {
    const auth = await requireUser({ mode: "throw", fetchProfile: false })
    const supabase = auth.supabase
    const user = auth.user

    // Flatten categorized skills into list
    const combinedSkills = Array.from(
      new Set([
        ...extractedData.skills.languages,
        ...extractedData.skills.frameworks,
        ...extractedData.skills.databases,
        ...extractedData.skills.cloud,
        ...extractedData.skills.devops,
        ...extractedData.skills.ai_ml,
      ])
    )

    const primaryEdu = extractedData.education[0] || {}

    const careerProfilePayload = {
      headline: extractedData.personal.headline || `Software Engineer · ${extractedData.skills.languages.slice(0, 3).join(", ")}`,
      degree: primaryEdu.degree || "B.Tech",
      field_of_study: primaryEdu.field || "Computer Science",
      graduation_year: Number(primaryEdu.graduationYear) || 2026,
      education: {
        college: primaryEdu.institution || "Institute of Technology",
        degree: primaryEdu.degree || "B.Tech",
        field_of_study: primaryEdu.field || "Computer Science",
        graduation_year: Number(primaryEdu.graduationYear) || 2026,
        cgpa: primaryEdu.gpa,
      },
      skills: combinedSkills.length > 0 ? combinedSkills : ["Python", "JavaScript", "Algorithms"],
      tools: extractedData.skills.tools,
      technologies: [...extractedData.skills.frameworks, ...extractedData.skills.databases],
      resume_filename: filename || "uploaded-resume.pdf",
      resume_id: `resume-${Date.now()}`,
      projects: extractedData.projects.map((p) => ({
        title: p.name,
        description: p.description,
        technologies: p.technologies,
      })),
    }

    const saveRes = await upsertCareerProfileAction(careerProfilePayload)
    if (!saveRes.success) {
      return { success: false, error: saveRes.error }
    }

    // Mark latest analysis as applied
    await supabase
      .from("resume_analyses")
      .update({ is_applied_to_career_profile: true })
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(1)

    revalidatePath("/profile")
    revalidatePath("/career")
    revalidatePath("/")

    return {
      success: true,
      message: "Successfully synchronized resume facts to your ASCI Career Profile.",
    }
  } catch (err: any) {
    return { success: false, error: err.message || "Failed to update career profile." }
  }
}

/**
 * Server Action: Delete Uploaded Resume & Extracted Data (Privacy Guarantee)
 * Purges the user's private resume analysis record and removes stored resume reference.
 */
export async function deleteResumeDataAction(
  analysisId?: string
): Promise<{ success: boolean; error?: string }> {
  try {
    const parsedId = analysisId ? z.string().uuid().safeParse(analysisId) : null
    if (parsedId && !parsedId.success) {
      return { success: false, error: "Invalid analysis identifier." }
    }

    const auth = await requireUser({ mode: "throw", fetchProfile: false })
    const supabase = auth.supabase
    const user = auth.user

    if (analysisId) {
      await supabase
        .from("resume_analyses")
        .delete()
        .eq("id", analysisId)
        .eq("user_id", user.id)
    } else {
      // Delete all private analyses for user
      await supabase.from("resume_analyses").delete().eq("user_id", user.id)
    }

    // Clear resume filename from career profile
    await supabase
      .from("career_profiles")
      .update({
        resume_id: null,
        resume_url: null,
        resume_filename: null,
      })
      .eq("user_id", user.id)

    revalidatePath("/career")
    revalidatePath("/profile")
    revalidatePath("/")

    return { success: true }
  } catch (err: any) {
    return { success: false, error: err.message || "Failed to delete resume data." }
  }
}

/**
 * Server Action: Get user's most recent private resume analysis
 */
export async function getLatestResumeAnalysisAction(): Promise<{
  success: boolean
  analysis?: ResumeAnalysisResult
  error?: string
}> {
  try {
    const auth = await requireUser({ mode: "throw", fetchProfile: false })
    const supabase = auth.supabase
    const user = auth.user

    const { data: record } = await supabase
      .from("resume_analyses")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle()

    if (!record) {
      return { success: true }
    }

    const recommendations =
      record.recommendations ||
      (record.extracted_profile && record.quality_analysis
        ? generateResumeRecommendations(record.extracted_profile, record.quality_analysis)
        : generateResumeRecommendations(
            {
              personal: { name: "Candidate" },
              education: [],
              experience: [],
              projects: [],
              skills: {
                languages: [],
                frameworks: [],
                databases: [],
                cloud: [],
                devops: [],
                ai_ml: [],
                tools: [],
                soft_skills: [],
              },
              certifications: [],
            },
            record.quality_analysis || {
              overallScore: 70,
              overallLevel: "strong",
              metrics: {} as any,
              dimensions: {} as any,
              quantifiedAchievementsCount: 0,
              vagueStatements: [],
              potentialAtsIssues: [],
              missingSections: [],
              duplicateSkills: [],
              improvementAreas: [],
              missingSignals: [],
              factsVsRecommendations: [] as any,
            }
          ))

    return {
      success: true,
      analysis: {
        id: record.id,
        filename: record.filename,
        fileType: record.file_type,
        fileSizeBytes: record.file_size_bytes || 0,
        extractedProfile: record.extracted_profile,
        qualityReport: record.quality_analysis,
        recommendations,
        analyzedAt: record.created_at,
      },
    }
  } catch (err: any) {
    return { success: false, error: err.message }
  }
}
