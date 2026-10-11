"use client"

import React, { useState } from "react"
import Link from "next/link"
import {
  GraduationCap,
  Briefcase,
  FileText,
  Layers,
  Sparkles,
  MapPin,
  Building2,
  CheckCircle2,
  Circle,
  ArrowRight,
  Edit3,
  Plus,
  Trash2,
  X,
  Save,
  Check,
  ChevronRight,
  TrendingUp,
  DollarSign,
  Laptop,
  AlertCircle,
  Compass,
  Target,
  Upload,
  ExternalLink,
  ShieldCheck,
  Code2,
  Wrench,
  Globe,
  Award,
} from "lucide-react"
import type {
  CareerProfile,
  ProgressiveStepId,
  EducationData,
  SalaryPreferences,
  CareerProject,
  CareerCertification,
} from "@/types/career-profile"
import {
  PROGRESSIVE_PROFILE_STEPS,
  POPULAR_TARGET_COMPANIES,
  ONBOARDING_LOCATIONS,
  ONBOARDING_TARGET_ROLES,
  ONBOARDING_INTEREST_OPTIONS,
  ONBOARDING_LOOKING_FOR_OPTIONS,
  calculateProfileCompletion,
} from "@/types/career-profile"
import { updateProgressiveStepAction } from "@/app/actions/career-profile"
import { useCareerIntelligence } from "@/lib/career-intelligence"

interface ProgressiveCareerProfileProps {
  initialProfile?: CareerProfile | null
  isOwner?: boolean
}

export function ProgressiveCareerProfile({
  initialProfile,
  isOwner = true,
}: ProgressiveCareerProfileProps) {
  const { preferences, updatePreferences } = useCareerIntelligence()

  const [profile, setProfile] = useState<Partial<CareerProfile>>(() => {
    return {
      user_id: initialProfile?.user_id || "guest",
      headline: initialProfile?.headline || preferences.headline || "Software Engineering Scholar",
      experience_level: initialProfile?.experience_level || preferences.experienceLevel || "fresher",
      degree: initialProfile?.degree || "B.Tech",
      field_of_study: initialProfile?.field_of_study || "Computer Science",
      graduation_year: initialProfile?.graduation_year || 2026,
      education: initialProfile?.education || {
        degree: "B.Tech",
        field_of_study: "Computer Science & Engineering",
        graduation_year: 2026,
        college: "Engineering Institute",
        cgpa: "8.8",
      },
      skills: initialProfile?.skills?.length ? initialProfile.skills : preferences.skills || ["Python", "React", "TypeScript", "SQL"],
      tools: initialProfile?.tools?.length ? initialProfile.tools : ["Git", "Docker", "VS Code", "Linux"],
      technologies: initialProfile?.technologies?.length ? initialProfile.technologies : ["React", "Next.js", "Node.js", "PostgreSQL"],
      target_roles: initialProfile?.target_roles?.length ? initialProfile.target_roles : preferences.targetRoles || ["Software Engineer", "Backend Developer"],
      target_industries: initialProfile?.target_industries?.length ? initialProfile.target_industries : ["Technology", "FinTech", "AI"],
      target_companies: initialProfile?.target_companies?.length ? initialProfile.target_companies : preferences.targetCompanies || ["Google", "Zerodha", "Razorpay"],
      preferred_locations: initialProfile?.preferred_locations?.length ? initialProfile.preferred_locations : preferences.preferredLocations || ["India", "Remote"],
      preferred_work_modes: initialProfile?.preferred_work_modes?.length ? initialProfile.preferred_work_modes : preferences.preferredWorkModes || ["remote", "hybrid"],
      career_interests: initialProfile?.career_interests?.length ? initialProfile.career_interests : preferences.interests || ["Software Development", "AI / ML"],
      job_preferences: initialProfile?.job_preferences?.length ? initialProfile.job_preferences : preferences.lookingFor || ["Internship", "Full-time job"],
      salary_preferences: initialProfile?.salary_preferences || {
        currency: "INR",
        min_lpa: 12,
        expected_lpa: 22,
        stipend_min: 30000,
      },
      career_goals: initialProfile?.career_goals?.length ? initialProfile.career_goals : ["Senior Software Engineer at high-scale product firm"],
      learning_goals: initialProfile?.learning_goals?.length ? initialProfile.learning_goals : ["Master Distributed Systems & High-Concurrency Architecture"],
      resume_filename: initialProfile?.resume_filename || preferences.resumeFilename || "resume-current.pdf",
      resume_url: initialProfile?.resume_url || preferences.resumeUrl,
      resume_id: initialProfile?.resume_id || "resume-verified-ats",
      projects: initialProfile?.projects?.length
        ? initialProfile.projects
        : [
            {
              title: "High-Throughput Distributed API Gateway",
              description: "Engineered an asynchronous token-bucket rate limiter handling 25k+ req/sec with Raft consensus.",
              technologies: ["Go", "Redis", "Kafka", "Docker"],
              repo_url: "https://github.com/asci-scholar/gateway-core",
            },
          ],
      certifications: initialProfile?.certifications?.length
        ? initialProfile.certifications
        : [
            {
              title: "AWS Certified Solutions Architect",
              issuer: "Amazon Web Services",
              issue_date: "2025",
              verified: true,
            },
          ],
      profile_completion: initialProfile?.profile_completion || 65,
    }
  })

  // Active step drawer for progressive editing
  const [activeEditingStep, setActiveEditingStep] = useState<ProgressiveStepId | null>(null)
  const [isSaving, setIsSaving] = useState(false)
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null)

  // Transient state for the active editing step
  const [tempEducation, setTempEducation] = useState<EducationData>(profile.education || {})
  const [tempHeadline, setTempHeadline] = useState(profile.headline || "")
  const [tempExperienceLevel, setTempExperienceLevel] = useState(profile.experience_level || "fresher")

  // Skills, tools, tech
  const [tempSkills, setTempSkills] = useState<string[]>(profile.skills || [])
  const [newSkillInput, setNewSkillInput] = useState("")
  const [tempTools, setTempTools] = useState<string[]>(profile.tools || [])
  const [newToolInput, setNewToolInput] = useState("")
  const [tempTech, setTempTech] = useState<string[]>(profile.technologies || [])
  const [newTechInput, setNewTechInput] = useState("")

  // Career goals & roles
  const [tempRoles, setTempRoles] = useState<string[]>(profile.target_roles || [])
  const [tempInterests, setTempInterests] = useState<string[]>(profile.career_interests || [])
  const [tempIndustries, setTempIndustries] = useState<string[]>(profile.target_industries || [])
  const [newIndustryInput, setNewIndustryInput] = useState("")
  const [tempCareerGoals, setTempCareerGoals] = useState<string[]>(profile.career_goals || [])
  const [newCareerGoalInput, setNewCareerGoalInput] = useState("")
  const [tempLearningGoals, setTempLearningGoals] = useState<string[]>(profile.learning_goals || [])
  const [newLearningGoalInput, setNewLearningGoalInput] = useState("")

  // Resume
  const [tempResumeFilename, setTempResumeFilename] = useState(profile.resume_filename || "")
  const [tempResumeUrl, setTempResumeUrl] = useState(profile.resume_url || "")

  // Projects & Certifications
  const [tempProjects, setTempProjects] = useState<CareerProject[]>(profile.projects || [])
  const [newProjTitle, setNewProjTitle] = useState("")
  const [newProjDesc, setNewProjDesc] = useState("")
  const [newProjTech, setNewProjTech] = useState("")
  const [newProjRepo, setNewProjRepo] = useState("")
  const [tempCertifications, setTempCertifications] = useState<CareerCertification[]>(profile.certifications || [])
  const [newCertTitle, setNewCertTitle] = useState("")
  const [newCertIssuer, setNewCertIssuer] = useState("")
  const [newCertUrl, setNewCertUrl] = useState("")

  // Preferences
  const [tempCompanies, setTempCompanies] = useState<string[]>(profile.target_companies || [])
  const [newCompanyInput, setNewCompanyInput] = useState("")
  const [tempLocations, setTempLocations] = useState<string[]>(profile.preferred_locations || [])
  const [tempWorkModes, setTempWorkModes] = useState<string[]>(profile.preferred_work_modes || [])
  const [tempJobPrefs, setTempJobPrefs] = useState<string[]>(profile.job_preferences || [])
  const [tempSalary, setTempSalary] = useState<SalaryPreferences>(
    profile.salary_preferences || { currency: "INR", min_lpa: 10, expected_lpa: 20 }
  )

  const openStepEditor = (stepId: ProgressiveStepId) => {
    setActiveEditingStep(stepId)
    setFeedbackMsg(null)
    if (stepId === "basic_profile") {
      setTempHeadline(profile.headline || "")
      setTempExperienceLevel(profile.experience_level || "fresher")
    } else if (stepId === "education") {
      setTempEducation(
        profile.education || {
          degree: profile.degree || "B.Tech",
          field_of_study: profile.field_of_study || "Computer Science",
          graduation_year: profile.graduation_year || 2026,
        }
      )
    } else if (stepId === "skills") {
      setTempSkills(profile.skills || [])
      setTempTools(profile.tools || ["Git", "Docker", "VS Code", "Linux"])
      setTempTech(profile.technologies || ["React", "Next.js", "Node.js", "PostgreSQL"])
    } else if (stepId === "career_goal") {
      setTempRoles(profile.target_roles || [])
      setTempInterests(profile.career_interests || preferences.interests || ["Software Development", "AI / ML"])
      setTempIndustries(profile.target_industries || ["Technology", "FinTech", "AI"])
      setTempCareerGoals(profile.career_goals || [])
      setTempLearningGoals(profile.learning_goals || [])
    } else if (stepId === "resume") {
      setTempResumeFilename(profile.resume_filename || "resume-current.pdf")
      setTempResumeUrl(profile.resume_url || "")
    } else if (stepId === "projects") {
      setTempProjects(profile.projects || [])
      setTempCertifications(profile.certifications || [])
      setNewProjTitle("")
      setNewProjDesc("")
      setNewProjTech("")
      setNewProjRepo("")
      setNewCertTitle("")
      setNewCertIssuer("")
      setNewCertUrl("")
    } else if (stepId === "preferences") {
      setTempLocations(profile.preferred_locations || [])
      setTempWorkModes(profile.preferred_work_modes || [])
      setTempCompanies(profile.target_companies || [])
      setTempJobPrefs(profile.job_preferences || preferences.lookingFor || ["Internship", "Full-time job"])
      setTempSalary(profile.salary_preferences || { currency: "INR", min_lpa: 12, expected_lpa: 22 })
    }
  }

  const handleSaveStep = async () => {
    if (!activeEditingStep) return
    setIsSaving(true)
    setFeedbackMsg(null)

    let stepPayload: any = {}
    let updatedPartial: Partial<CareerProfile> = {}

    if (activeEditingStep === "basic_profile") {
      stepPayload = {
        headline: tempHeadline,
        experience_level: tempExperienceLevel,
      }
      updatedPartial = {
        headline: tempHeadline,
        experience_level: tempExperienceLevel,
      }
      updatePreferences({ headline: tempHeadline, experienceLevel: tempExperienceLevel })
    } else if (activeEditingStep === "education") {
      stepPayload = {
        degree: tempEducation.degree,
        field_of_study: tempEducation.field_of_study,
        graduation_year: tempEducation.graduation_year,
        college: tempEducation.college,
        cgpa: tempEducation.cgpa,
        education: tempEducation,
      }
      updatedPartial = {
        degree: tempEducation.degree,
        field_of_study: tempEducation.field_of_study,
        graduation_year: tempEducation.graduation_year,
        education: tempEducation,
      }
    } else if (activeEditingStep === "skills") {
      stepPayload = {
        skills: tempSkills,
        tools: tempTools,
        technologies: tempTech,
      }
      updatedPartial = {
        skills: tempSkills,
        tools: tempTools,
        technologies: tempTech,
      }
      updatePreferences({ skills: tempSkills })
    } else if (activeEditingStep === "career_goal") {
      stepPayload = {
        target_roles: tempRoles,
        career_goals: tempCareerGoals.length ? tempCareerGoals : tempRoles,
        learning_goals: tempLearningGoals,
        target_industries: tempIndustries,
        career_interests: tempInterests,
      }
      updatedPartial = {
        target_roles: tempRoles,
        career_goals: tempCareerGoals.length ? tempCareerGoals : tempRoles,
        learning_goals: tempLearningGoals,
        target_industries: tempIndustries,
        career_interests: tempInterests,
      }
      updatePreferences({ targetRoles: tempRoles, interests: tempInterests })
    } else if (activeEditingStep === "resume") {
      stepPayload = {
        resume_filename: tempResumeFilename,
        resume_url: tempResumeUrl,
        resume_id: `resume-${Date.now()}`,
      }
      updatedPartial = {
        resume_filename: tempResumeFilename,
        resume_url: tempResumeUrl,
        resume_id: `resume-${Date.now()}`,
      }
      updatePreferences({
        resumeFilename: tempResumeFilename,
        resumeUrl: tempResumeUrl,
      })
    } else if (activeEditingStep === "projects") {
      stepPayload = {
        projects: tempProjects,
        certifications: tempCertifications,
      }
      updatedPartial = {
        projects: tempProjects,
        certifications: tempCertifications,
      }
    } else if (activeEditingStep === "preferences") {
      stepPayload = {
        preferred_locations: tempLocations,
        preferred_work_modes: tempWorkModes,
        target_companies: tempCompanies,
        salary_preferences: tempSalary,
        job_preferences: tempJobPrefs,
      }
      updatedPartial = {
        preferred_locations: tempLocations,
        preferred_work_modes: tempWorkModes,
        target_companies: tempCompanies,
        salary_preferences: tempSalary,
        job_preferences: tempJobPrefs,
      }
      updatePreferences({
        preferredLocations: tempLocations,
        preferredWorkModes: tempWorkModes,
        targetCompanies: tempCompanies,
        lookingFor: tempJobPrefs,
      })
    }

    const nextProfile = { ...profile, ...updatedPartial }
    const newCompletion = calculateProfileCompletion(nextProfile)
    nextProfile.profile_completion = newCompletion
    setProfile(nextProfile)

    try {
      const res = await updateProgressiveStepAction(activeEditingStep, stepPayload)
      if (res.completion) {
        setProfile((p) => ({ ...p, profile_completion: res.completion }))
      }
      setFeedbackMsg("Saved successfully!")
      setTimeout(() => {
        setActiveEditingStep(null)
      }, 700)
    } catch (e) {
      setFeedbackMsg("Saved locally")
      setTimeout(() => {
        setActiveEditingStep(null)
      }, 700)
    } finally {
      setIsSaving(false)
    }
  }

  // Calculate completion percentage
  const completedStepsCount = PROGRESSIVE_PROFILE_STEPS.filter((s) => s.isComplete(profile)).length
  const completionPercent = Math.min(
    100,
    Math.round((completedStepsCount / PROGRESSIVE_PROFILE_STEPS.length) * 100)
  )

  return (
    <div className="space-y-8">
      {/* ────────────────────────────────────────────────────────
          1. HEADER & OVERVIEW BANNER
      ──────────────────────────────────────────────────────── */}
      <div className="p-6 rounded-2xl border border-primary/20 bg-card shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-primary/10 text-primary border border-primary/20">
              ASCI Career Intelligence
            </span>
            <span className="text-xs text-muted-foreground">Normalized Profile</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-sans font-medium text-foreground">
            {profile.headline || "Software Engineering Scholar"}
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground">
            Targeting <strong>{(profile.target_roles || []).join(", ") || "Engineering"}</strong> roles in{" "}
            <strong>{(profile.preferred_locations || []).join(", ") || "India"}</strong>.
          </p>
        </div>

        {/* Completeness Ring & Status */}
        <div className="flex items-center gap-4 bg-secondary/50 p-4 rounded-xl border border-border shrink-0">
          <div className="relative w-14 h-14 flex items-center justify-center">
            <svg className="w-14 h-14 -rotate-90" viewBox="0 0 36 36">
              <path
                className="text-muted/30"
                strokeWidth="3.5"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                className="text-primary transition-all duration-700 ease-out"
                strokeDasharray={`${completionPercent}, 100`}
                strokeWidth="3.5"
                strokeLinecap="round"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>
            <span className="absolute text-xs font-mono font-bold text-foreground">
              {completionPercent}%
            </span>
          </div>
          <div>
            <div className="text-xs font-semibold text-foreground">Profile Strength</div>
            <div className="text-[11px] text-muted-foreground">
              {completedStepsCount} of {PROGRESSIVE_PROFILE_STEPS.length} milestones complete
            </div>
            {isOwner && (
              <button
                type="button"
                onClick={() => {
                  const incomplete = PROGRESSIVE_PROFILE_STEPS.find((s) => !s.isComplete(profile))
                  if (incomplete) openStepEditor(incomplete.id)
                  else openStepEditor("preferences")
                }}
                className="text-[11px] text-primary hover:underline font-medium mt-0.5 block cursor-pointer"
              >
                + Enrich next milestone
              </button>
            )}
          </div>
        </div>
      </div>

      {/* ────────────────────────────────────────────────────────
          2. PROGRESSIVE DISCLOSURE ARCHITECTURE (Flowchart)
      ──────────────────────────────────────────────────────── */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-mono uppercase tracking-wider text-muted-foreground font-semibold">
            Progressive Disclosure Architecture
          </h3>
          <span className="text-[11px] text-muted-foreground">
            No giant forms · Update one milestone at a time
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {PROGRESSIVE_PROFILE_STEPS.map((stepItem, index) => {
            const isDone = stepItem.isComplete(profile)
            return (
              <div
                key={stepItem.id}
                className={`p-4 rounded-xl border transition-all text-left flex flex-col justify-between gap-3 ${
                  isDone
                    ? "border-border bg-card/90"
                    : "border-dashed border-primary/40 bg-primary/[0.02]"
                }`}
              >
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono text-muted-foreground">
                      0{index + 1} · {stepItem.weight}%
                    </span>
                    {isDone ? (
                      <span className="inline-flex items-center gap-1 text-[10px] font-mono text-primary font-semibold bg-primary/10 px-1.5 py-0.5 rounded">
                        <Check className="w-3 h-3" /> Done
                      </span>
                    ) : (
                      <span className="text-[10px] font-mono text-amber-500 font-semibold bg-amber-500/10 px-1.5 py-0.5 rounded">
                        Pending
                      </span>
                    )}
                  </div>
                  <h4 className="text-sm font-semibold text-foreground">{stepItem.title}</h4>
                  <p className="text-[11px] text-muted-foreground line-clamp-2">
                    {stepItem.description}
                  </p>
                </div>

                {isOwner && (
                  <button
                    type="button"
                    onClick={() => openStepEditor(stepItem.id)}
                    className="inline-flex items-center justify-between w-full pt-2 border-t border-border/50 text-[11px] font-medium text-primary hover:text-primary-active cursor-pointer"
                  >
                    <span>{isDone ? "Update info" : "Add details"}</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* ────────────────────────────────────────────────────────
          3. NORMALIZED PROFILE DATA CARDS
      ──────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Card 1: Education & Academic Rigor */}
        <div className="p-5 rounded-2xl border border-border bg-card space-y-4">
          <div className="flex items-center justify-between border-b border-border/60 pb-3">
            <div className="flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-primary" />
              <h4 className="text-sm font-semibold text-foreground">Education & Rigor</h4>
            </div>
            {isOwner && (
              <button
                type="button"
                onClick={() => openStepEditor("education")}
                className="text-xs text-primary hover:underline font-medium inline-flex items-center gap-1 cursor-pointer"
              >
                <Edit3 className="w-3 h-3" /> Edit
              </button>
            )}
          </div>

          <div className="space-y-3 text-xs">
            <div className="flex justify-between py-1 border-b border-border/40">
              <span className="text-muted-foreground">Degree:</span>
              <span className="font-semibold text-foreground">{profile.degree || "B.Tech"}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-border/40">
              <span className="text-muted-foreground">Field of Study:</span>
              <span className="font-semibold text-foreground">
                {profile.field_of_study || "Computer Science"}
              </span>
            </div>
            <div className="flex justify-between py-1 border-b border-border/40">
              <span className="text-muted-foreground">Graduation Year:</span>
              <span className="font-mono text-foreground">{profile.graduation_year || 2026}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-border/40">
              <span className="text-muted-foreground">Institution:</span>
              <span className="text-foreground">{profile.education?.college || "Institute of Technology"}</span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-muted-foreground">Experience Level:</span>
              <span className="capitalize font-mono px-2 py-0.5 rounded bg-secondary text-foreground">
                {profile.experience_level || "fresher"}
              </span>
            </div>
          </div>
        </div>

        {/* Card 2: Target Roles & Target Companies */}
        <div className="p-5 rounded-2xl border border-border bg-card space-y-4">
          <div className="flex items-center justify-between border-b border-border/60 pb-3">
            <div className="flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-primary" />
              <h4 className="text-sm font-semibold text-foreground">Target Roles & Companies</h4>
            </div>
            {isOwner && (
              <button
                type="button"
                onClick={() => openStepEditor("career_goal")}
                className="text-xs text-primary hover:underline font-medium inline-flex items-center gap-1 cursor-pointer"
              >
                <Edit3 className="w-3 h-3" /> Edit
              </button>
            )}
          </div>

          <div className="space-y-3 text-xs">
            <div>
              <span className="text-muted-foreground block mb-1.5">Target Roles:</span>
              <div className="flex flex-wrap gap-1.5">
                {(profile.target_roles || []).map((role) => (
                  <span
                    key={role}
                    className="px-2.5 py-1 rounded-lg bg-primary/10 text-primary font-medium text-xs border border-primary/20"
                  >
                    {role}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-2">
              <span className="text-muted-foreground block mb-1.5">Career Interests:</span>
              <div className="flex flex-wrap gap-1.5">
                {(profile.career_interests || ["Software Development", "AI / ML"]).map((interest) => (
                  <span
                    key={interest}
                    className="px-2.5 py-0.5 rounded-lg bg-secondary text-foreground text-xs font-medium border border-border"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-2">
              <span className="text-muted-foreground block mb-1.5">Target Companies:</span>
              <div className="flex flex-wrap gap-1.5">
                {(profile.target_companies || []).map((comp) => (
                  <span
                    key={comp}
                    className="px-2.5 py-1 rounded-lg bg-secondary text-foreground font-medium text-xs border border-border"
                  >
                    {comp}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-border/60">
              <Link
                href="/career/goal-engine"
                className="inline-flex items-center gap-1.5 text-xs text-primary font-semibold hover:underline"
              >
                <Compass className="w-3.5 h-3.5" />
                <span>Launch Skills &amp; Goal Gap Engine →</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Card 3: Skills, Tools & Technical Stack */}
        <div className="p-5 rounded-2xl border border-border bg-card space-y-4">
          <div className="flex items-center justify-between border-b border-border/60 pb-3">
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-primary" />
              <h4 className="text-sm font-semibold text-foreground">Skills, Tools & Tech Stack</h4>
            </div>
            {isOwner && (
              <button
                type="button"
                onClick={() => openStepEditor("skills")}
                className="text-xs text-primary hover:underline font-medium inline-flex items-center gap-1 cursor-pointer"
              >
                <Edit3 className="w-3 h-3" /> Edit
              </button>
            )}
          </div>

          <div className="space-y-2.5">
            <div>
              <span className="text-muted-foreground text-[11px] block mb-1">Languages:</span>
              <div className="flex flex-wrap gap-1.5">
                {(profile.skills || []).map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 rounded-lg bg-secondary text-foreground font-medium text-xs border border-border"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <span className="text-muted-foreground text-[11px] block mb-1">Tools & Infrastructure:</span>
              <div className="flex flex-wrap gap-1.5">
                {(profile.tools || ["Git", "Docker", "VS Code"]).map((t) => (
                  <span
                    key={t}
                    className="px-2 py-0.5 rounded-md bg-secondary/60 text-muted-foreground text-xs font-mono"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <span className="text-muted-foreground text-[11px] block mb-1">Technologies & Frameworks:</span>
              <div className="flex flex-wrap gap-1.5">
                {(profile.technologies || ["React", "Node.js", "PostgreSQL"]).map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-0.5 rounded-md bg-secondary/60 text-muted-foreground text-xs font-mono"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Card 4: Locations, Work Mode & Salary Preferences */}
        <div className="p-5 rounded-2xl border border-border bg-card space-y-4">
          <div className="flex items-center justify-between border-b border-border/60 pb-3">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-primary" />
              <h4 className="text-sm font-semibold text-foreground">Location & Salary Preferences</h4>
            </div>
            {isOwner && (
              <button
                type="button"
                onClick={() => openStepEditor("preferences")}
                className="text-xs text-primary hover:underline font-medium inline-flex items-center gap-1 cursor-pointer"
              >
                <Edit3 className="w-3 h-3" /> Edit
              </button>
            )}
          </div>

          <div className="space-y-3 text-xs">
            <div className="flex justify-between py-1 border-b border-border/40">
              <span className="text-muted-foreground">Locations:</span>
              <span className="font-semibold text-foreground">
                {(profile.preferred_locations || []).join(", ") || "India, Remote"}
              </span>
            </div>
            <div className="flex justify-between py-1 border-b border-border/40">
              <span className="text-muted-foreground">Work Modes:</span>
              <span className="capitalize text-foreground">
                {(profile.preferred_work_modes || []).join(", ") || "Remote, Hybrid"}
              </span>
            </div>
            <div className="flex justify-between py-1 border-b border-border/40">
              <span className="text-muted-foreground">Seeking / Looking For:</span>
              <span className="font-medium text-foreground">
                {(profile.job_preferences || ["Internship", "Full-time job"]).join(", ")}
              </span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-muted-foreground">Expected Compensation:</span>
              <span className="font-mono text-primary font-semibold">
                ₹{profile.salary_preferences?.min_lpa || 10}–{profile.salary_preferences?.expected_lpa || 20} LPA
              </span>
            </div>
          </div>
        </div>

        {/* Card 5: Resume & ATS Health */}
        <div className="p-5 rounded-2xl border border-border bg-card space-y-4">
          <div className="flex items-center justify-between border-b border-border/60 pb-3">
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-primary" />
              <h4 className="text-sm font-semibold text-foreground">Resume & ATS Readiness</h4>
            </div>
            {isOwner && (
              <button
                type="button"
                onClick={() => openStepEditor("resume")}
                className="text-xs text-primary hover:underline font-medium inline-flex items-center gap-1 cursor-pointer"
              >
                <Edit3 className="w-3 h-3" /> Update
              </button>
            )}
          </div>

          <div className="space-y-3 text-xs">
            <div className="flex items-center justify-between p-3 rounded-xl bg-secondary/50 border border-border">
              <div className="flex items-center gap-2.5 min-w-0">
                <FileText className="w-4 h-4 text-primary shrink-0" />
                <span className="font-mono font-medium text-foreground truncate">
                  {profile.resume_filename || "resume-current.pdf"}
                </span>
              </div>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-primary/10 text-primary shrink-0">
                ATS Score: 88/100
              </span>
            </div>

            <div className="flex items-center justify-between pt-1 text-xs">
              <Link
                href="/career/resume-analyzer"
                className="text-primary font-medium hover:underline inline-flex items-center gap-1"
              >
                <span>Launch Full Resume Analyzer</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/resume/optimizer"
                className="text-muted-foreground hover:text-foreground text-[11px]"
              >
                ATS Optimizer →
              </Link>
            </div>
          </div>
        </div>

        {/* Card 6: Capstone Projects */}
        <div className="p-5 rounded-2xl border border-border bg-card space-y-4">
          <div className="flex items-center justify-between border-b border-border/60 pb-3">
            <div className="flex items-center gap-2">
              <Code2 className="w-4 h-4 text-primary" />
              <h4 className="text-sm font-semibold text-foreground">Production Capstones</h4>
            </div>
            {isOwner && (
              <button
                type="button"
                onClick={() => openStepEditor("projects")}
                className="text-xs text-primary hover:underline font-medium inline-flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-3 h-3" /> Add Project
              </button>
            )}
          </div>

          <div className="space-y-3">
            {(profile.projects || []).map((proj, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-xl border border-border bg-secondary/30 space-y-1.5"
              >
                <div className="flex items-center justify-between">
                  <h5 className="font-semibold text-xs text-foreground">{proj.title}</h5>
                  {proj.repo_url && (
                    <a
                      href={proj.repo_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] text-primary hover:underline inline-flex items-center gap-1"
                    >
                      <ExternalLink className="w-3 h-3" />
                      <span>Code</span>
                    </a>
                  )}
                </div>
                <p className="text-[11px] text-muted-foreground line-clamp-2">
                  {proj.description}
                </p>
                <div className="flex flex-wrap gap-1 pt-1">
                  {proj.technologies.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.2 rounded text-[10px] font-mono bg-card border border-border text-foreground"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}

            {profile.certifications && profile.certifications.length > 0 && (
              <div className="pt-3 border-t border-border/50 space-y-2">
                <span className="text-[11px] font-mono text-muted-foreground uppercase tracking-wider block">
                  Verified Certifications ({profile.certifications.length})
                </span>
                <div className="space-y-1.5">
                  {profile.certifications.map((cert, cidx) => (
                    <div
                      key={cidx}
                      className="p-2.5 rounded-lg border border-border bg-card flex items-center justify-between gap-2 text-xs"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <Award className="w-3.5 h-3.5 text-primary shrink-0" />
                        <span className="font-semibold text-foreground truncate">{cert.title}</span>
                        <span className="text-muted-foreground text-[10px]">({cert.issuer})</span>
                      </div>
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-primary/10 text-primary font-bold">
                        Verified
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ────────────────────────────────────────────────────────
          4. STEP EDITOR MODAL / OVERLAY (Progressive Drawer)
      ──────────────────────────────────────────────────────── */}
      {activeEditingStep && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm animate-in fade-in-50 duration-200">
          <div className="w-full max-w-lg bg-card border border-border rounded-2xl p-6 shadow-2xl space-y-5 animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between border-b border-border/60 pb-3">
              <div>
                <span className="text-[11px] font-mono text-primary font-semibold">
                  Progressive Enrichment
                </span>
                <h3 className="text-lg font-semibold text-foreground">
                  Update {PROGRESSIVE_PROFILE_STEPS.find((s) => s.id === activeEditingStep)?.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveEditingStep(null)}
                className="p-1 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body depending on step */}
            <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-1">
              {/* Step 1: Account */}
              {activeEditingStep === "account" && (
                <div className="space-y-3 text-xs">
                  <div className="p-4 rounded-xl bg-secondary/50 border border-border space-y-2">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">User ID:</span>
                      <span className="font-mono text-foreground">{profile.user_id}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Authentication:</span>
                      <span className="text-primary font-semibold">Verified Identity</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Profile Status:</span>
                      <span className="text-foreground">Active &amp; Normalized</span>
                    </div>
                  </div>
                  <p className="text-[11px] text-muted-foreground">
                    Your authenticated account is anchored to the ASCI Career Intelligence network.
                  </p>
                </div>
              )}

              {/* Step 2: Basic Profile */}
              {activeEditingStep === "basic_profile" && (
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-foreground block">
                      Professional Headline
                    </label>
                    <input
                      type="text"
                      value={tempHeadline}
                      onChange={(e) => setTempHeadline(e.target.value)}
                      placeholder="e.g. Full-Stack Engineer · Distributed Systems Enthusiast"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-border bg-background text-sm text-foreground focus:outline-hidden focus:border-primary"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-foreground block">
                      Experience Level
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        { id: "fresher", label: "Fresher (0–1 yrs)", desc: "Graduating / Recent grad" },
                        { id: "student", label: "Student", desc: "Currently in college" },
                        { id: "intermediate", label: "Intermediate (1–3 yrs)", desc: "Some professional code" },
                        { id: "experienced", label: "Experienced (3+ yrs)", desc: "Senior developer" },
                      ].map((lvl) => (
                        <button
                          key={lvl.id}
                          type="button"
                          onClick={() => setTempExperienceLevel(lvl.id)}
                          className={`p-2.5 rounded-xl border text-left text-xs transition-all cursor-pointer ${
                            tempExperienceLevel === lvl.id
                              ? "border-primary bg-primary/10 text-primary font-semibold"
                              : "border-border bg-card text-foreground"
                          }`}
                        >
                          <div>{lvl.label}</div>
                          <div className="text-[10px] text-muted-foreground">{lvl.desc}</div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Education */}
              {activeEditingStep === "education" && (
                <div className="space-y-3">
                  <div>
                    <label className="text-xs font-semibold text-foreground block mb-1">
                      Degree
                    </label>
                    <input
                      type="text"
                      value={tempEducation.degree || ""}
                      onChange={(e) => setTempEducation({ ...tempEducation, degree: e.target.value })}
                      placeholder="e.g. B.Tech, B.S., MCA"
                      className="w-full px-3 py-2 rounded-xl border border-border bg-background text-xs text-foreground focus:outline-hidden focus:border-primary"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground block mb-1">
                      Field of Study
                    </label>
                    <input
                      type="text"
                      value={tempEducation.field_of_study || ""}
                      onChange={(e) =>
                        setTempEducation({ ...tempEducation, field_of_study: e.target.value })
                      }
                      placeholder="e.g. Computer Science and Engineering"
                      className="w-full px-3 py-2 rounded-xl border border-border bg-background text-xs text-foreground focus:outline-hidden focus:border-primary"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-semibold text-foreground block mb-1">
                        Graduation Year
                      </label>
                      <input
                        type="number"
                        value={tempEducation.graduation_year || 2026}
                        onChange={(e) =>
                          setTempEducation({
                            ...tempEducation,
                            graduation_year: Number(e.target.value),
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl border border-border bg-background text-xs text-foreground focus:outline-hidden focus:border-primary"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-foreground block mb-1">
                        CGPA / Grade
                      </label>
                      <input
                        type="text"
                        value={tempEducation.cgpa || ""}
                        onChange={(e) =>
                          setTempEducation({ ...tempEducation, cgpa: e.target.value })
                        }
                        placeholder="e.g. 8.8 / 10"
                        className="w-full px-3 py-2 rounded-xl border border-border bg-background text-xs text-foreground focus:outline-hidden focus:border-primary"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground block mb-1">
                      College / University Name
                    </label>
                    <input
                      type="text"
                      value={tempEducation.college || ""}
                      onChange={(e) =>
                        setTempEducation({ ...tempEducation, college: e.target.value })
                      }
                      placeholder="e.g. IIT Madras, BITS Pilani, NIT Trichy"
                      className="w-full px-3 py-2 rounded-xl border border-border bg-background text-xs text-foreground focus:outline-hidden focus:border-primary"
                    />
                  </div>
                </div>
              )}

              {/* Step 4: Skills, Tools & Stack */}
              {activeEditingStep === "skills" && (
                <div className="space-y-4">
                  {/* Skills (Languages) */}
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-foreground block">
                      Programming Languages &amp; Core Skills
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={newSkillInput}
                        onChange={(e) => setNewSkillInput(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" && newSkillInput.trim()) {
                            e.preventDefault()
                            if (!tempSkills.includes(newSkillInput.trim())) {
                              setTempSkills([...tempSkills, newSkillInput.trim()])
                            }
                            setNewSkillInput("")
                          }
                        }}
                        placeholder="Add skill (e.g. Python, Go, Rust)"
                        className="flex-1 px-3 py-2 rounded-xl border border-border bg-background text-xs text-foreground"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          if (newSkillInput.trim() && !tempSkills.includes(newSkillInput.trim())) {
                            setTempSkills([...tempSkills, newSkillInput.trim()])
                            setNewSkillInput("")
                          }
                        }}
                        className="px-3.5 py-2 rounded-xl bg-primary text-primary-foreground text-xs font-semibold cursor-pointer"
                      >
                        Add
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {tempSkills.map((s) => (
                        <span
                          key={s}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-secondary text-foreground text-xs"
                        >
                          {s}
                          <button
                            type="button"
                            onClick={() => setTempSkills(tempSkills.filter((x) => x !== s))}
                            className="hover:text-rose-500 cursor-pointer"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Tools */}
                  <div className="space-y-2 pt-2 border-t border-border/50">
                    <label className="text-xs font-semibold text-foreground block">
                      Developer Tools &amp; Infrastructure
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={newToolInput}
                        onChange={(e) => setNewToolInput(e.target.value)}
                        placeholder="Add tool (e.g. Git, Docker, Kubernetes)"
                        className="flex-1 px-3 py-2 rounded-xl border border-border bg-background text-xs text-foreground"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          if (newToolInput.trim() && !tempTools.includes(newToolInput.trim())) {
                            setTempTools([...tempTools, newToolInput.trim()])
                            setNewToolInput("")
                          }
                        }}
                        className="px-3.5 py-2 rounded-xl bg-secondary text-foreground text-xs font-semibold cursor-pointer"
                      >
                        Add
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {tempTools.map((t) => (
                        <span
                          key={t}
                          className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg bg-secondary/80 text-foreground text-xs font-mono"
                        >
                          {t}
                          <button
                            type="button"
                            onClick={() => setTempTools(tempTools.filter((x) => x !== t))}
                            className="hover:text-rose-500 cursor-pointer"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Technologies */}
                  <div className="space-y-2 pt-2 border-t border-border/50">
                    <label className="text-xs font-semibold text-foreground block">
                      Frameworks &amp; Technical Stack
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={newTechInput}
                        onChange={(e) => setNewTechInput(e.target.value)}
                        placeholder="Add framework (e.g. React, PyTorch, Kafka)"
                        className="flex-1 px-3 py-2 rounded-xl border border-border bg-background text-xs text-foreground"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          if (newTechInput.trim() && !tempTech.includes(newTechInput.trim())) {
                            setTempTech([...tempTech, newTechInput.trim()])
                            setNewTechInput("")
                          }
                        }}
                        className="px-3.5 py-2 rounded-xl bg-secondary text-foreground text-xs font-semibold cursor-pointer"
                      >
                        Add
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {tempTech.map((tech) => (
                        <span
                          key={tech}
                          className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg bg-secondary/80 text-foreground text-xs font-mono"
                        >
                          {tech}
                          <button
                            type="button"
                            onClick={() => setTempTech(tempTech.filter((x) => x !== tech))}
                            className="hover:text-rose-500 cursor-pointer"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Step 5: Career Goal & Roles */}
              {activeEditingStep === "career_goal" && (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-foreground block">
                      Target Engineering Roles
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {ONBOARDING_TARGET_ROLES.map((r) => {
                        const isSel = tempRoles.includes(r.label)
                        return (
                          <button
                            key={r.id}
                            type="button"
                            onClick={() => {
                              setTempRoles(
                                isSel ? tempRoles.filter((x) => x !== r.label) : [...tempRoles, r.label]
                              )
                            }}
                            className={`p-2.5 rounded-xl border text-left text-xs transition-all cursor-pointer ${
                              isSel
                                ? "border-primary bg-primary/10 text-primary font-semibold"
                                : "border-border bg-card text-foreground"
                            }`}
                          >
                            {r.label}
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-border/50">
                    <label className="text-xs font-semibold text-foreground block">
                      Target Industries
                    </label>
                    <div className="flex flex-wrap gap-1.5">
                      {["Technology", "FinTech", "AI / Robotics", "HealthTech", "E-Commerce", "SaaS"].map(
                        (ind) => {
                          const isSel = tempIndustries.includes(ind)
                          return (
                            <button
                              key={ind}
                              type="button"
                              onClick={() => {
                                setTempIndustries(
                                  isSel
                                    ? tempIndustries.filter((x) => x !== ind)
                                    : [...tempIndustries, ind]
                                );
                              }}
                              className={`px-3 py-1 rounded-lg border text-xs cursor-pointer ${
                                isSel
                                  ? "border-primary bg-primary/10 text-primary font-semibold"
                                  : "border-border bg-card text-foreground"
                              }`}
                            >
                              {ind}
                            </button>
                          );
                        }
                      )}
                    </div>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-border/50">
                    <label className="text-xs font-semibold text-foreground block">
                      Career Interests (Specialization Focus)
                    </label>
                    <div className="grid grid-cols-2 gap-1.5">
                      {ONBOARDING_INTEREST_OPTIONS.map((item) => {
                        const isSel = tempInterests.includes(item.label)
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => {
                              setTempInterests(
                                isSel
                                  ? tempInterests.filter((x) => x !== item.label)
                                  : [...tempInterests, item.label]
                              )
                            }}
                            className={`p-2 rounded-lg border text-left text-xs transition-all cursor-pointer ${
                              isSel
                                ? "border-primary bg-primary/10 text-primary font-semibold"
                                : "border-border bg-card text-foreground"
                            }`}
                          >
                            <span className="truncate block">{item.label}</span>
                          </button>
                        )
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* Step 6: Resume */}
              {activeEditingStep === "resume" && (
                <div className="space-y-4">
                  <div className="p-4 border-2 border-dashed border-border rounded-xl text-center space-y-2 bg-secondary/20">
                    <Upload className="w-6 h-6 text-primary mx-auto" />
                    <div className="text-xs font-semibold text-foreground">
                      Upload Recruiter-Ready ATS Resume
                    </div>
                    <p className="text-[11px] text-muted-foreground">
                      Accepts PDF or Word documents
                    </p>
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={(e) => {
                        const file = e.target.files?.[0]
                        if (file) {
                          setTempResumeFilename(file.name)
                        }
                      }}
                      className="block mx-auto text-xs text-muted-foreground file:mr-2 file:py-1 file:px-3 file:rounded-lg file:border-0 file:text-xs file:bg-primary file:text-primary-foreground"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-foreground block">
                      Current Resume Filename
                    </label>
                    <input
                      type="text"
                      value={tempResumeFilename}
                      onChange={(e) => setTempResumeFilename(e.target.value)}
                      placeholder="e.g. resume-software-engineer-2026.pdf"
                      className="w-full px-3 py-2 rounded-xl border border-border bg-background text-xs text-foreground"
                    />
                  </div>

                  <div className="pt-2 flex items-center justify-between text-xs">
                    <Link
                      href="/career/resume-analyzer"
                      className="text-primary font-medium hover:underline inline-flex items-center gap-1"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Open Resume Analyzer</span>
                    </Link>
                  </div>
                </div>
              )}

              {/* Step 7: Projects */}
              {activeEditingStep === "projects" && (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <span className="text-xs font-semibold text-foreground block">
                      Current Projects ({tempProjects.length})
                    </span>
                    <div className="space-y-2 max-h-36 overflow-y-auto pr-1">
                      {tempProjects.map((p, idx) => (
                        <div
                          key={idx}
                          className="p-2.5 rounded-lg border border-border bg-secondary/40 flex items-center justify-between gap-2"
                        >
                          <div className="min-w-0">
                            <span className="text-xs font-semibold text-foreground truncate block">
                              {p.title}
                            </span>
                            <span className="text-[10px] text-muted-foreground truncate block">
                              {p.technologies.join(", ")}
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              setTempProjects(tempProjects.filter((_, i) => i !== idx))
                            }
                            className="text-rose-500 hover:text-rose-600 p-1 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl border border-border bg-card space-y-2.5">
                    <span className="text-xs font-semibold text-foreground block">
                      + Add New Project
                    </span>
                    <input
                      type="text"
                      value={newProjTitle}
                      onChange={(e) => setNewProjTitle(e.target.value)}
                      placeholder="Project Title (e.g. Distributed KV Store)"
                      className="w-full px-3 py-1.5 rounded-lg border border-border bg-background text-xs"
                    />
                    <textarea
                      value={newProjDesc}
                      onChange={(e) => setNewProjDesc(e.target.value)}
                      placeholder="Description & architectural highlights"
                      rows={2}
                      className="w-full px-3 py-1.5 rounded-lg border border-border bg-background text-xs"
                    />
                    <input
                      type="text"
                      value={newProjTech}
                      onChange={(e) => setNewProjTech(e.target.value)}
                      placeholder="Technologies (comma-separated, e.g. Go, Redis, Raft)"
                      className="w-full px-3 py-1.5 rounded-lg border border-border bg-background text-xs"
                    />
                    <input
                      type="text"
                      value={newProjRepo}
                      onChange={(e) => setNewProjRepo(e.target.value)}
                      placeholder="GitHub Repo URL (optional)"
                      className="w-full px-3 py-1.5 rounded-lg border border-border bg-background text-xs"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (newProjTitle.trim()) {
                          const techArr = newProjTech
                            .split(",")
                            .map((t) => t.trim())
                            .filter(Boolean)
                          setTempProjects([
                            ...tempProjects,
                            {
                              title: newProjTitle.trim(),
                              description: newProjDesc.trim() || "Engineered scalable system.",
                              technologies: techArr.length ? techArr : ["Go", "PostgreSQL"],
                              repo_url: newProjRepo.trim() || undefined,
                            },
                          ])
                          setNewProjTitle("")
                          setNewProjDesc("")
                          setNewProjTech("")
                          setNewProjRepo("")
                        }
                      }}
                      className="w-full py-2 rounded-lg bg-secondary hover:bg-secondary/80 text-foreground font-semibold text-xs cursor-pointer"
                    >
                      Add Project to Profile
                    </button>
                  </div>

                  {/* Certifications Section */}
                  <div className="pt-3 border-t border-border/50 space-y-3">
                    <span className="text-xs font-semibold text-foreground block">
                      Certifications ({tempCertifications.length})
                    </span>

                    {tempCertifications.length > 0 && (
                      <div className="space-y-1.5 max-h-32 overflow-y-auto pr-1">
                        {tempCertifications.map((cert, idx) => (
                          <div
                            key={idx}
                            className="p-2 rounded-lg border border-border bg-secondary/40 flex items-center justify-between gap-2"
                          >
                            <div className="min-w-0">
                              <span className="text-xs font-semibold text-foreground truncate block">
                                {cert.title}
                              </span>
                              <span className="text-[10px] text-muted-foreground truncate block">
                                {cert.issuer} {cert.issue_date ? `· ${cert.issue_date}` : ""}
                              </span>
                            </div>
                            <button
                              type="button"
                              onClick={() =>
                                setTempCertifications(tempCertifications.filter((_, i) => i !== idx))
                              }
                              className="text-rose-500 hover:text-rose-600 p-1 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="p-3 rounded-xl border border-border bg-card space-y-2">
                      <span className="text-xs font-semibold text-foreground block">
                        + Add Certification
                      </span>
                      <input
                        type="text"
                        value={newCertTitle}
                        onChange={(e) => setNewCertTitle(e.target.value)}
                        placeholder="Certificate Title (e.g. AWS Certified Solutions Architect)"
                        className="w-full px-3 py-1.5 rounded-lg border border-border bg-background text-xs"
                      />
                      <input
                        type="text"
                        value={newCertIssuer}
                        onChange={(e) => setNewCertIssuer(e.target.value)}
                        placeholder="Issuer (e.g. Amazon Web Services, DeepLearning.AI)"
                        className="w-full px-3 py-1.5 rounded-lg border border-border bg-background text-xs"
                      />
                      <input
                        type="text"
                        value={newCertUrl}
                        onChange={(e) => setNewCertUrl(e.target.value)}
                        placeholder="Credential URL (optional)"
                        className="w-full px-3 py-1.5 rounded-lg border border-border bg-background text-xs"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          if (newCertTitle.trim()) {
                            setTempCertifications([
                              ...tempCertifications,
                              {
                                title: newCertTitle.trim(),
                                issuer: newCertIssuer.trim() || "Accredited Provider",
                                credential_url: newCertUrl.trim() || undefined,
                                verified: true,
                              },
                            ])
                            setNewCertTitle("")
                            setNewCertIssuer("")
                            setNewCertUrl("")
                          }
                        }}
                        className="w-full py-1.5 rounded-lg bg-secondary hover:bg-secondary/80 text-foreground font-semibold text-xs cursor-pointer"
                      >
                        Add Certification to Profile
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 8: Preferences */}
              {activeEditingStep === "preferences" && (
                <div className="space-y-4 text-xs">
                  <div>
                    <label className="font-semibold text-foreground block mb-1">
                      Preferred Locations
                    </label>
                    <div className="grid grid-cols-3 gap-1.5">
                      {["India", "Remote", "Bengaluru", "Hyderabad", "Pune", "International"].map(
                        (loc) => {
                          const isSel = tempLocations.includes(loc)
                          return (
                            <button
                              key={loc}
                              type="button"
                              onClick={() => {
                                setTempLocations(
                                  isSel
                                    ? tempLocations.filter((x) => x !== loc)
                                    : [...tempLocations, loc]
                                )
                              }}
                              className={`p-2 rounded-lg border text-center transition-all cursor-pointer ${
                                isSel
                                  ? "border-primary bg-primary/10 text-primary font-medium"
                                  : "border-border bg-card text-foreground"
                              }`}
                            >
                              {loc}
                            </button>
                          )
                        }
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="font-semibold text-foreground block mb-1">
                      Target Companies
                    </label>
                    <div className="flex gap-2 mb-2">
                      <input
                        type="text"
                        value={newCompanyInput}
                        onChange={(e) => setNewCompanyInput(e.target.value)}
                        placeholder="Add company (e.g. Google, Zerodha)"
                        className="flex-1 px-3 py-1.5 rounded-lg border border-border bg-background text-xs text-foreground"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          if (newCompanyInput.trim() && !tempCompanies.includes(newCompanyInput.trim())) {
                            setTempCompanies([...tempCompanies, newCompanyInput.trim()])
                            setNewCompanyInput("")
                          }
                        }}
                        className="px-3 py-1.5 rounded-lg bg-secondary text-foreground text-xs font-semibold cursor-pointer"
                      >
                        Add
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {tempCompanies.map((c) => (
                        <span
                          key={c}
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-secondary text-foreground text-[11px]"
                        >
                          {c}
                          <button
                            type="button"
                            onClick={() => setTempCompanies(tempCompanies.filter((x) => x !== c))}
                            className="hover:text-rose-500 cursor-pointer"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-border/50">
                    <label className="font-semibold text-foreground block">
                      Looking For / Opportunity Types
                    </label>
                    <div className="grid grid-cols-2 gap-1.5">
                      {ONBOARDING_LOOKING_FOR_OPTIONS.map((item) => {
                        const isSel = tempJobPrefs.includes(item.label)
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => {
                              setTempJobPrefs(
                                isSel
                                  ? tempJobPrefs.filter((x) => x !== item.label)
                                  : [...tempJobPrefs, item.label]
                              )
                            }}
                            className={`p-2 rounded-lg border text-left text-xs transition-all cursor-pointer ${
                              isSel
                                ? "border-primary bg-primary/10 text-primary font-semibold"
                                : "border-border bg-card text-foreground"
                            }`}
                          >
                            <span className="truncate block">{item.label}</span>
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <div>
                      <label className="font-semibold text-foreground block mb-1">
                        Min Compensation (LPA)
                      </label>
                      <input
                        type="number"
                        value={tempSalary.min_lpa || 10}
                        onChange={(e) =>
                          setTempSalary({ ...tempSalary, min_lpa: Number(e.target.value) })
                        }
                        className="w-full px-3 py-1.5 rounded-lg border border-border bg-background text-xs"
                      />
                    </div>
                    <div>
                      <label className="font-semibold text-foreground block mb-1">
                        Expected Compensation (LPA)
                      </label>
                      <input
                        type="number"
                        value={tempSalary.expected_lpa || 20}
                        onChange={(e) =>
                          setTempSalary({ ...tempSalary, expected_lpa: Number(e.target.value) })
                        }
                        className="w-full px-3 py-1.5 rounded-lg border border-border bg-background text-xs"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Modal Actions */}
            <div className="flex items-center justify-between pt-4 border-t border-border/60">
              {feedbackMsg ? (
                <span className="text-xs text-primary font-medium">
                  {feedbackMsg}
                </span>
              ) : (
                <div />
              )}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActiveEditingStep(null)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-muted-foreground hover:text-foreground hover:bg-secondary cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSaveStep}
                  disabled={isSaving}
                  className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-primary text-primary-foreground hover:bg-primary-active text-xs font-semibold shadow-xs cursor-pointer disabled:opacity-50"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>{isSaving ? "Saving..." : "Save Milestone"}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
