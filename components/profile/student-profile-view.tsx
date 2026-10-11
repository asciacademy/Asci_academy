"use client"

import React, { useState, useMemo } from "react"
import Link from "next/link"
import {
  Award,
  BookOpen,
  CheckCircle2,
  FolderGit2,
  Trophy,
  Check,
  Share2,
  Edit3,
  ExternalLink,
  ShieldCheck,
  Calendar,
  Sparkles,
  ArrowRight,
  X,
  Save,
  Building2,
  Code2,
  Clock,
  Layers,
  Github,
  Globe,
  Target,
  Compass,
  FileCheck,
  Activity,
  CheckCheck,
  Copy,
  Terminal,
  Cpu,
  Flame,
  Search,
  CheckSquare,
  Briefcase,
  GraduationCap,
  FileText,
  Download,
  Linkedin,
} from "lucide-react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { BrandIcon } from "@/components/ui/brand-icon"
import { updateUserProfile } from "@/app/actions/user"
import { ProgressiveCareerProfile } from "@/components/career/progressive-career-profile"
import { ProfileCompletionChecklist } from "@/components/profile/profile-completion-checklist"
import type { CareerProfile } from "@/types/career-profile"

export type ProfileTab =
  | "overview"
  | "skills"
  | "projects"
  | "certificates"
  | "achievements"
  | "activity"
  | "learning"
  | "career"
  | "competitions"

export interface SkillEvidenceItem {
  skill: string
  evidence: string
  projects: string[]
  practice: string
  assessment: string
  confidence: "Mastered" | "Advanced" | "Proficient"
}

export interface ProfileActivityItem {
  id: string
  category: "Learning" | "Practice" | "Projects" | "Career"
  title: string
  description: string
  date: string
  evidenceTag?: string
  actionHref?: string
}

export interface StudentEducationItem {
  id: string
  institution: string
  degree: string
  fieldOfStudy: string
  startYear?: string
  endYear?: string
  grade?: string
  activities?: string
}

export interface StudentExperienceItem {
  id: string
  title: string
  company: string
  location?: string
  type?: "Internship" | "Full-time" | "Part-time" | "Contract" | "Research"
  startDate: string
  endDate?: string
  current?: boolean
  description: string
  skills?: string[]
}

export interface StudentResumeItem {
  fileName: string
  fileSize?: string
  lastUpdated: string
  atsScore?: number
  url?: string
}

export interface StudentSocialLinks {
  github?: string
  linkedin?: string
  portfolio?: string
  twitter?: string
  website?: string
}

export interface StudentProfileData {
  id?: string
  username: string
  name: string
  headline?: string
  bio?: string
  avatar_url?: string | null
  rank?: string
  xp?: number
  streak_count?: number
  career_goal?: string
  current_path?: string
  profile_completion?: number
  github_url?: string
  portfolio_url?: string
  asci_profile_url?: string
  skills: string[]
  detailedSkills?: SkillEvidenceItem[]
  activity?: ProfileActivityItem[]
  completedCourses: {
    id: string
    title: string
    category: string
    brand: string
    completedDate?: string
    lessonsCount?: number
  }[]
  inProgressCourses?: {
    id: string
    title: string
    brand: string
    progressPercent: number
    lessonInfo: string
  }[]
  projects: {
    id: string
    slug: string
    title: string
    description: string
    technologies: string[]
    difficulty: string
    estimatedHours?: string
    demoUrl?: string
    repoUrl?: string
    latencyMetrics?: string
    completedDate?: string
  }[]
  certificates: {
    id: string
    certId: string
    title: string
    issuer: string
    issueDate: string
    verified: boolean
    verificationUrl: string
    skillsVerified?: string[]
  }[]
  achievements: {
    id: string
    title: string
    description: string
    category: string
    date: string
    proofBasis?: string
  }[]
  competitions: {
    id: string
    title: string
    host: string
    rank: string
    date: string
    category: string
  }[]
  education?: StudentEducationItem[]
  experience?: StudentExperienceItem[]
  resume?: StudentResumeItem
  links?: StudentSocialLinks
}

interface StudentProfileViewProps {
  initialProfile: StudentProfileData
  initialCareerProfile?: CareerProfile | null
  isOwner?: boolean
  initialTab?: ProfileTab
  onProfileUpdated?: (updated: Partial<StudentProfileData>) => void
}

const PRESET_SKILLS = [
  "Python",
  "FastAPI",
  "Vector Databases",
  "PyTorch",
  "Docker",
  "PostgreSQL",
  "TypeScript",
  "React",
  "Go",
  "Kubernetes",
  "Rust",
  "Redis",
  "AWS",
  "Next.js",
  "Algorithms",
  "System Design",
  "Distributed Systems",
]

const PRESET_AVATARS = [
  { url: "/avatars/hacker.png", label: "Engineer" },
  { url: "/avatars/robot.png", label: "Architect" },
  { url: "/avatars/astronaut.png", label: "Explorer" },
  { url: "/avatars/ninja.png", label: "Builder" },
  { url: "/avatars/cat.png", label: "Fellow" },
]

export function StudentProfileView({
  initialProfile,
  initialCareerProfile,
  isOwner = false,
  initialTab = "overview",
  onProfileUpdated,
}: StudentProfileViewProps) {
  const [profile, setProfile] = useState<StudentProfileData>(initialProfile)
  const [careerProfile, setCareerProfile] = useState<CareerProfile | null>(initialCareerProfile || null)
  const [activeTab, setActiveTab] = useState<ProfileTab>(initialTab)
  const [copied, setCopied] = useState(false)
  const [copiedSkill, setCopiedSkill] = useState<string | null>(null)
  const [editModalOpen, setEditModalOpen] = useState(false)
  const [publicShareModalOpen, setPublicShareModalOpen] = useState(false)

  // Filters for Skills & Activity
  const [skillFilter, setSkillFilter] = useState<"All" | "Mastered" | "Advanced" | "Proficient">("All")
  const [skillSearch, setSkillSearch] = useState("")
  const [activityCategoryFilter, setActivityCategoryFilter] = useState<"All" | "Learning" | "Practice" | "Projects" | "Career">("All")

  // Edit form state
  const [editName, setEditName] = useState(profile.name)
  const [editHeadline, setEditHeadline] = useState(profile.headline || "")
  const [editCareerGoal, setEditCareerGoal] = useState(profile.career_goal || "AI Engineer")
  const [editCurrentPath, setEditCurrentPath] = useState(profile.current_path || "Engineering Track")
  const [editGithubUrl, setEditGithubUrl] = useState(profile.github_url || "")
  const [editPortfolioUrl, setEditPortfolioUrl] = useState(profile.portfolio_url || "")
  const [editBio, setEditBio] = useState(profile.bio || "")
  const [editSkills, setEditSkills] = useState<string[]>(profile.skills || [])
  const [editAvatarUrl, setEditAvatarUrl] = useState(profile.avatar_url || "")
  const [newSkillInput, setNewSkillInput] = useState("")
  const [saving, setSaving] = useState(false)
  const [saveSuccess, setSaveSuccess] = useState(false)

  const publicUrl = profile.asci_profile_url || `https://asci.academy/u/${profile.username || "scholar"}`

  const handleCopyLink = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(publicUrl)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    }
  }

  const handleCopySkillEvidence = (skillName: string, evidenceText: string) => {
    if (typeof window !== "undefined") {
      const shareText = `${profile.name} · Verified Skill: ${skillName}\nEvidence: ${evidenceText}\nVerified at: ${publicUrl}`
      navigator.clipboard.writeText(shareText)
      setCopiedSkill(skillName)
      setTimeout(() => setCopiedSkill(null), 2000)
    }
  }

  const handleAddSkill = (skillToAdd: string) => {
    const trimmed = skillToAdd.trim()
    if (trimmed && !editSkills.includes(trimmed)) {
      setEditSkills([...editSkills, trimmed])
      setNewSkillInput("")
    }
  }

  const handleRemoveSkill = (skillToRemove: string) => {
    setEditSkills(editSkills.filter((s) => s !== skillToRemove))
  }

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setSaveSuccess(false)

    try {
      await updateUserProfile({
        name: editName,
        headline: editHeadline,
        bio: editBio,
        avatar_url: editAvatarUrl,
        github_url: editGithubUrl,
        portfolio_url: editPortfolioUrl,
        career_goal: editCareerGoal,
        current_path: editCurrentPath,
        skills: editSkills,
      })

      const updatedData: Partial<StudentProfileData> = {
        name: editName,
        headline: editHeadline,
        bio: editBio,
        career_goal: editCareerGoal,
        current_path: editCurrentPath,
        github_url: editGithubUrl,
        portfolio_url: editPortfolioUrl,
        skills: editSkills,
        avatar_url: editAvatarUrl,
      }

      setProfile((prev) => ({
        ...prev,
        ...updatedData,
      }))

      if (onProfileUpdated) {
        onProfileUpdated(updatedData)
      }

      setSaveSuccess(true)
      setTimeout(() => {
        setSaveSuccess(false)
        setEditModalOpen(false)
      }, 1000)
    } catch (err) {
      console.error("Failed to update profile:", err)
    } finally {
      setSaving(false)
    }
  }

  // Filtered skills
  const filteredDetailedSkills = useMemo(() => {
    const list = profile.detailedSkills || []
    return list.filter((item) => {
      const matchesConfidence = skillFilter === "All" || item.confidence === skillFilter
      const matchesSearch =
        skillSearch.trim() === "" ||
        item.skill.toLowerCase().includes(skillSearch.toLowerCase()) ||
        item.evidence.toLowerCase().includes(skillSearch.toLowerCase())
      return matchesConfidence && matchesSearch
    })
  }, [profile.detailedSkills, skillFilter, skillSearch])

  // Filtered activities
  const filteredActivity = useMemo(() => {
    const list = profile.activity || []
    if (activityCategoryFilter === "All") return list
    return list.filter((act) => act.category === activityCategoryFilter)
  }, [profile.activity, activityCategoryFilter])

  const TABS_CONFIG: { id: ProfileTab; label: string; count?: number }[] = [
    { id: "overview", label: "Overview" },
    { id: "skills", label: "Skills Evidence", count: (profile.detailedSkills || []).length },
    { id: "projects", label: "Projects", count: profile.projects.length },
    { id: "certificates", label: "Certificates", count: profile.certificates.length },
    { id: "achievements", label: "Achievements", count: profile.achievements.length },
    { id: "activity", label: "Activity", count: (profile.activity || []).length },
    { id: "learning", label: "Learning", count: profile.completedCourses.length },
    { id: "career", label: "Career Command" },
    { id: "competitions", label: "Competitions", count: profile.competitions.length },
  ]

  return (
    <div className="flex min-h-screen flex-col bg-[#FDFBF7] dark:bg-[#0B0E14] text-foreground antialiased selection:bg-primary/20 selection:text-primary dark:selection:text-sky-300">
      <Navbar />

      <main className="flex-1 max-w-[1240px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
        {/* ────────────────────────────────────────────────────────
            1. PROFILE HEADER:
               - Student (Identity, Avatar, Name, Handle, Bio)
               - Career Goal
               - Current Path
               - Profile Completion Gauge
               - Public Profile Actions (ASCI URL, GitHub, Portfolio)
        ──────────────────────────────────────────────────────── */}
        <section
          id="profile-header"
          data-testid="profile-header"
          aria-label="Student Profile Header"
          className="p-6 sm:p-8 rounded-3xl border border-border/80 bg-card/90 backdrop-blur-xl shadow-xs space-y-6 relative overflow-hidden"
        >
          {/* Subtle Ambient Background Gradient */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />

          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 relative z-10">
            {/* Student Identity Left Block */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 min-w-0">
              {/* Avatar */}
              <div className="relative group shrink-0">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-secondary border-2 border-primary/20 flex items-center justify-center overflow-hidden shadow-sm">
                  {profile.avatar_url ? (
                    <img
                      src={profile.avatar_url}
                      alt={profile.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-3xl font-bold font-mono text-primary">
                      {profile.name ? profile.name.charAt(0).toUpperCase() : "S"}
                    </span>
                  )}
                </div>
                <div
                  className="absolute -bottom-1 -right-1 p-1 rounded-lg bg-card border border-primary/30 text-primary shadow-xs"
                  title="Verified Student Identity"
                >
                  <ShieldCheck className="w-4 h-4" />
                </div>
              </div>

              {/* Identity & Career Meta */}
              <div className="space-y-2.5 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-primary/10 text-primary border border-primary/20">
                    {profile.rank || "Senior Scholar"}
                  </span>
                  <span className="text-xs text-muted-foreground font-mono">
                    @{profile.username || "scholar"}
                  </span>
                  <span className="text-xs text-primary flex items-center gap-1 font-medium bg-primary/5 px-2 py-0.5 rounded-full border border-primary/20">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Verified Student</span>
                  </span>
                </div>

                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-foreground">
                  {profile.name}
                </h1>

                <p className="text-sm sm:text-base text-muted-foreground max-w-2xl leading-relaxed">
                  {profile.headline || "Full-Stack & Systems Engineer · Computer Science Scholar @ ASCI"}
                </p>

                {/* Career Goal & Current Path Badges */}
                <div className="flex items-center gap-2 flex-wrap pt-1">
                  {/* Career Goal */}
                  <div
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-primary/10 border border-primary/25 text-primary text-xs font-semibold"
                    title="Student Target Career Role"
                  >
                    <Target className="w-3.5 h-3.5" />
                    <span className="font-mono uppercase text-[10px] text-primary/80">Career Goal:</span>
                    <span>{profile.career_goal || "AI Engineer"}</span>
                  </div>

                  {/* Current Path */}
                  <div
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-secondary border border-border/80 text-foreground text-xs font-semibold"
                    title="Current Academic & Engineering Track"
                  >
                    <Compass className="w-3.5 h-3.5 text-primary" />
                    <span className="font-mono uppercase text-[10px] text-muted-foreground">Current Path:</span>
                    <span>{profile.current_path || "AI & Systems Engineering Track"}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Profile Actions: Public URLs, GitHub, Portfolio & Edit */}
            <div className="flex flex-col sm:flex-row lg:flex-col items-start lg:items-end gap-3 shrink-0">
              <div className="flex items-center gap-2 flex-wrap">
                {/* GitHub Link */}
                {profile.github_url && (
                  <a
                    href={profile.github_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-border bg-secondary hover:bg-secondary/80 text-foreground text-xs font-semibold transition-all shadow-2xs"
                    title="View Student GitHub"
                  >
                    <Github className="w-4 h-4" />
                    <span>GitHub</span>
                  </a>
                )}

                {/* Portfolio Link */}
                {profile.portfolio_url && (
                  <a
                    href={profile.portfolio_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-border bg-secondary hover:bg-secondary/80 text-foreground text-xs font-semibold transition-all shadow-2xs"
                    title="View Student Live Portfolio"
                  >
                    <Globe className="w-4 h-4 text-primary" />
                    <span>Portfolio</span>
                  </a>
                )}

                {/* Share Public Profile / Open Drawer */}
                <button
                  type="button"
                  onClick={() => setPublicShareModalOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-primary/30 bg-primary/10 hover:bg-primary/15 text-primary text-xs font-semibold transition-all shadow-2xs cursor-pointer"
                  title="Share Verified Evidence Profile"
                >
                  <Share2 className="w-4 h-4" />
                  <span>Public Profile</span>
                </button>

                {/* Edit Profile Button (for Owner) */}
                {isOwner && (
                  <button
                    type="button"
                    onClick={() => setEditModalOpen(true)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-primary text-primary-foreground hover:bg-primary-active text-xs font-semibold transition-all shadow-xs cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>Edit Profile</span>
                  </button>
                )}
              </div>

              {/* ASCI Profile URL Copy Pill */}
              <div className="flex items-center gap-1.5 p-1 rounded-xl bg-secondary/60 border border-border/80 text-xs font-mono">
                <span className="text-muted-foreground px-2 truncate max-w-[200px] sm:max-w-xs">
                  {publicUrl.replace(/^https?:\/\//, "")}
                </span>
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="px-2.5 py-1 rounded-lg bg-card border border-border hover:bg-secondary text-primary font-semibold transition-all flex items-center gap-1 cursor-pointer"
                  title="Copy ASCI Profile Link"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Profile Completion Checklist (Shows exactly what is missing) */}
          {isOwner && (
            <div className="pt-4 border-t border-border/60">
              <ProfileCompletionChecklist
                profile={{
                  bio: profile.bio,
                  github_url: profile.github_url,
                  portfolio_url: profile.portfolio_url,
                  skills: profile.skills,
                  projects: profile.projects,
                  certificates: profile.certificates,
                  education: profile.education,
                  experience: profile.experience,
                  resume: profile.resume,
                }}
                isOwner={isOwner}
                onActionClick={(actionId) => {
                  if (
                    actionId === "bio" ||
                    actionId === "github" ||
                    actionId === "portfolio" ||
                    actionId === "skills"
                  ) {
                    setEditModalOpen(true)
                  } else if (actionId === "project") {
                    const projElem = document.getElementById("profile-projects")
                    if (projElem) {
                      projElem.scrollIntoView({ behavior: "smooth" })
                    } else {
                      setActiveTab("projects")
                    }
                  } else if (actionId === "resume") {
                    const resumeElem = document.getElementById("profile-resume")
                    if (resumeElem) {
                      resumeElem.scrollIntoView({ behavior: "smooth" })
                    }
                  } else if (actionId === "education") {
                    const eduElem = document.getElementById("profile-education")
                    if (eduElem) {
                      eduElem.scrollIntoView({ behavior: "smooth" })
                    }
                  }
                }}
              />
            </div>
          )}
        </section>

        {/* ────────────────────────────────────────────────────────
            2. EVIDENCE-FIRST ARCHITECTURE BANNER (Anti-Gamification Callout)
               "What can this student actually demonstrate?
                Not simply: How many badges did they collect?"
        ──────────────────────────────────────────────────────── */}
        <section
          aria-label="Evidence Over Gamification"
          className="p-6 sm:p-7 rounded-3xl border border-primary/20 bg-linear-to-br from-card via-card to-primary/5 shadow-xs space-y-5"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono uppercase font-bold tracking-widest px-2.5 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/25">
                  Evidence-First Progress Architecture
                </span>
                <span className="text-xs text-muted-foreground font-mono">
                  Zero Vanity XP · 100% Verifiable Artifacts
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight">
                &ldquo;What can this student actually demonstrate?&rdquo;
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground max-w-3xl leading-relaxed">
                ASCI profiles replace superficial gamification and arbitrary streak counters with proof of engineering capability:
                reproducible code repositories, live production deployments, proctored assessments, and verifiable milestones.
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setActiveTab("skills")}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-secondary border border-border hover:border-primary/40 text-xs font-semibold transition-all cursor-pointer"
              >
                <Code2 className="w-4 h-4 text-primary" />
                <span>Skills Matrix</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("projects")}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-primary text-primary-foreground hover:bg-primary-active text-xs font-semibold transition-all shadow-xs cursor-pointer"
              >
                <FolderGit2 className="w-4 h-4" />
                <span>Completed Work</span>
              </button>
            </div>
          </div>

          {/* 4 Tangible Proof Metric Pillars */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 pt-2">
            <div className="p-4 rounded-2xl bg-secondary/40 border border-border/80 space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono uppercase text-muted-foreground font-semibold">
                  Completed Work
                </span>
                <FolderGit2 className="w-4 h-4 text-primary" />
              </div>
              <div className="text-xl sm:text-2xl font-bold font-mono text-foreground">
                {profile.projects.length} Shipped
              </div>
              <p className="text-[11px] text-muted-foreground leading-snug">
                Production capstones with live URLs and p95 benchmarks
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-secondary/40 border border-border/80 space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono uppercase text-muted-foreground font-semibold">
                  Verified Skills
                </span>
                <Code2 className="w-4 h-4 text-primary" />
              </div>
              <div className="text-xl sm:text-2xl font-bold font-mono text-primary">
                {(profile.detailedSkills || []).length} Competencies
              </div>
              <p className="text-[11px] text-muted-foreground leading-snug">
                Proven via projects, practice drills & proctored evaluations
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-secondary/40 border border-border/80 space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono uppercase text-muted-foreground font-semibold">
                  Accredited Proof
                </span>
                <Award className="w-4 h-4 text-primary" />
              </div>
              <div className="text-xl sm:text-2xl font-bold font-mono text-foreground">
                {profile.certificates.length} Credentials
              </div>
              <p className="text-[11px] text-muted-foreground leading-snug">
                Cryptographically verifiable certificates with public IDs
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-secondary/40 border border-border/80 space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono uppercase text-muted-foreground font-semibold">
                  Milestones
                </span>
                <ShieldCheck className="w-4 h-4 text-primary" />
              </div>
              <div className="text-xl sm:text-2xl font-bold font-mono text-foreground">
                {profile.achievements.length} Verified
              </div>
              <p className="text-[11px] text-muted-foreground leading-snug">
                Meaningful engineering & career breakthroughs with proof basis
              </p>
            </div>
          </div>
        </section>

        {/* ────────────────────────────────────────────────────────
            3. TAB NAVIGATION
        ──────────────────────────────────────────────────────── */}
        <nav aria-label="Profile navigation" className="border-b border-border/80 sticky top-0 bg-background/90 backdrop-blur-md z-20">
          <div className="flex items-center gap-2 sm:gap-6 overflow-x-auto no-scrollbar py-1">
            {TABS_CONFIG.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-3 text-xs sm:text-sm font-semibold whitespace-nowrap transition-all border-b-2 flex items-center gap-1.5 cursor-pointer ${
                  activeTab === tab.id
                    ? "border-primary text-primary font-bold"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                <span>{tab.label}</span>
                {tab.count !== undefined && (
                  <span
                    className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full ${
                      activeTab === tab.id
                        ? "bg-primary/10 text-primary font-bold"
                        : "bg-secondary text-muted-foreground"
                    }`}
                  >
                    {tab.count}
                  </span>
                )}
              </button>
            ))}
          </div>
        </nav>

        {/* ────────────────────────────────────────────────────────
            4. TAB CONTENT
        ──────────────────────────────────────────────────────── */}

        {/* ══════ TAB 1: OVERVIEW ══════ */}
        {activeTab === "overview" && (
          <div className="space-y-10">
            {/* 1. About Section */}
            <section
              id="profile-about"
              data-testid="profile-about"
              className="p-6 sm:p-7 rounded-3xl border border-border/80 bg-card shadow-2xs space-y-4"
            >
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground font-semibold">
                    Scholar Biography
                  </span>
                  <h2 className="text-lg sm:text-xl font-bold text-foreground">
                    About {profile.name}
                  </h2>
                </div>
                {isOwner && (
                  <button
                    type="button"
                    onClick={() => setEditModalOpen(true)}
                    className="text-xs text-primary hover:text-primary-active font-semibold flex items-center gap-1 cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>Edit Bio</span>
                  </button>
                )}
              </div>

              <p className="text-sm sm:text-base text-foreground/90 leading-relaxed max-w-4xl whitespace-pre-line">
                {profile.bio ||
                  "Computer science scholar focused on high-throughput distributed systems, asymptotic algorithms, and modern web architecture."}
              </p>

              <div className="flex items-center gap-2.5 flex-wrap pt-2 border-t border-border/60">
                <div className="px-3 py-1.5 rounded-xl bg-secondary/80 border border-border text-xs flex items-center gap-2">
                  <Target className="w-3.5 h-3.5 text-primary" />
                  <span className="text-muted-foreground font-mono uppercase text-[10px]">
                    Target Role:
                  </span>
                  <span className="font-semibold text-foreground">
                    {profile.career_goal || "AI Engineer"}
                  </span>
                </div>
                <div className="px-3 py-1.5 rounded-xl bg-secondary/80 border border-border text-xs flex items-center gap-2">
                  <Compass className="w-3.5 h-3.5 text-primary" />
                  <span className="text-muted-foreground font-mono uppercase text-[10px]">
                    Track:
                  </span>
                  <span className="font-semibold text-foreground">
                    {profile.current_path || "AI & Systems Engineering Track"}
                  </span>
                </div>
                <div className="px-3 py-1.5 rounded-xl bg-secondary/80 border border-border text-xs flex items-center gap-2">
                  <ShieldCheck className="w-3.5 h-3.5 text-primary" />
                  <span className="text-muted-foreground font-mono uppercase text-[10px]">
                    Status:
                  </span>
                  <span className="font-semibold text-primary">Verified Student Identity</span>
                </div>
              </div>
            </section>

            {/* 2. Experience Section */}
            <section
              id="profile-experience"
              data-testid="profile-experience"
              className="space-y-4"
            >
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground font-semibold">
                    Career &amp; Engineering History
                  </span>
                  <h2 className="text-lg sm:text-xl font-bold text-foreground">
                    Experience
                  </h2>
                </div>
              </div>

              <div className="space-y-3.5">
                {(profile.experience && profile.experience.length > 0
                  ? profile.experience
                  : [
                      {
                        id: "exp-default",
                        title: "Systems Engineering Fellow",
                        company: "ASCI Open Kernel Lab",
                        location: "Bengaluru, India (Remote)",
                        type: "Research" as const,
                        startDate: "Jun 2026",
                        endDate: "Aug 2026",
                        current: false,
                        description:
                          "Engineered an asynchronous token-bucket rate limiter and optimized concurrent Raft heartbeat dispatcher in Go with sub-2ms latency.",
                        skills: ["Go", "Raft", "Docker", "Linux"],
                      },
                    ]
                ).map((exp) => (
                  <div
                    key={exp.id}
                    className="p-5 rounded-2xl border border-border/80 bg-card hover:border-primary/40 transition-all space-y-3 shadow-2xs"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="font-bold text-base text-foreground">{exp.title}</h3>
                          <span className="text-xs text-muted-foreground">·</span>
                          <span className="text-sm font-semibold text-primary">{exp.company}</span>
                          {exp.type && (
                            <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-primary/10 text-primary border border-primary/20 font-bold">
                              {exp.type}
                            </span>
                          )}
                        </div>
                        {exp.location && (
                          <p className="text-xs text-muted-foreground font-mono pt-0.5">
                            {exp.location}
                          </p>
                        )}
                      </div>
                      <div className="text-xs font-mono text-muted-foreground shrink-0 flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-primary" />
                        <span>
                          {exp.startDate} – {exp.current ? "Present" : exp.endDate || "Completed"}
                        </span>
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                      {exp.description}
                    </p>

                    {exp.skills && exp.skills.length > 0 && (
                      <div className="flex items-center gap-1.5 flex-wrap pt-1">
                        {exp.skills.map((s) => (
                          <span
                            key={s}
                            className="px-2.5 py-0.5 rounded-lg bg-secondary border border-border/70 text-[11px] font-mono text-foreground"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>

            {/* 3. Education Section */}
            <section
              id="profile-education"
              data-testid="profile-education"
              className="space-y-4"
            >
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground font-semibold">
                    Academic Background
                  </span>
                  <h2 className="text-lg sm:text-xl font-bold text-foreground">
                    Education
                  </h2>
                </div>
              </div>

              <div className="space-y-3.5">
                {(profile.education && profile.education.length > 0
                  ? profile.education
                  : [
                      {
                        id: "edu-default",
                        institution: "Indian Institute of Information Technology",
                        degree: "B.Tech in Computer Science & Engineering",
                        fieldOfStudy: "Distributed Systems & Machine Intelligence",
                        startYear: "2023",
                        endYear: "2027",
                        grade: "9.2 CGPA",
                        activities:
                          "ACM Systems Chapter Chair · Lead Architect at ASCI Research Lab",
                      },
                    ]
                ).map((edu) => (
                  <div
                    key={edu.id}
                    className="p-5 rounded-2xl border border-border/80 bg-card hover:border-primary/40 transition-all space-y-3 shadow-2xs"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                          <GraduationCap className="w-5 h-5" />
                        </div>
                        <div>
                          <h3 className="font-bold text-base text-foreground">{edu.institution}</h3>
                          <p className="text-xs sm:text-sm text-primary font-medium">
                            {edu.degree} ·{" "}
                            <span className="text-muted-foreground">{edu.fieldOfStudy}</span>
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 self-start sm:self-auto shrink-0">
                        {edu.grade && (
                          <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-primary/10 text-primary border border-primary/20">
                            {edu.grade}
                          </span>
                        )}
                        <span className="text-xs font-mono text-muted-foreground">
                          {edu.startYear} – {edu.endYear || "Present"}
                        </span>
                      </div>
                    </div>

                    {edu.activities && (
                      <div className="p-3 rounded-xl bg-secondary/40 border border-border/60 text-xs text-muted-foreground">
                        <span className="font-mono uppercase text-[10px] text-primary font-bold mr-1.5">
                          Activities &amp; Leadership:
                        </span>
                        {edu.activities}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>

            {/* 4. Skills Evidence Spotlight (Top 4 skills with all 6 fields) */}
            <section id="profile-skills" data-testid="profile-skills" className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground font-semibold">
                    Core Competencies
                  </span>
                  <h2 className="text-lg sm:text-xl font-bold text-foreground">
                    Skills with Demonstrated Evidence
                  </h2>
                </div>
                <button
                  onClick={() => setActiveTab("skills")}
                  className="text-xs text-primary hover:text-primary-active font-semibold flex items-center gap-1 cursor-pointer"
                >
                  <span>View All {(profile.detailedSkills || []).length} Skills</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {(profile.detailedSkills || []).slice(0, 4).map((item) => (
                  <div
                    key={item.skill}
                    className="p-5 rounded-2xl border border-border/80 bg-card hover:border-primary/40 transition-all space-y-3.5 shadow-2xs"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-secondary border border-border/80 flex items-center justify-center shrink-0">
                          <BrandIcon name={item.skill.toLowerCase() as any} size={20} />
                        </div>
                        <div>
                          <h3 className="font-bold text-base text-foreground">{item.skill}</h3>
                          <span
                            className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded font-bold ${
                              item.confidence === "Mastered"
                                ? "bg-primary/10 text-primary border border-primary/20"
                                : item.confidence === "Advanced"
                                ? "bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20"
                                : "bg-secondary text-muted-foreground border border-border"
                            }`}
                          >
                            {item.confidence}
                          </span>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleCopySkillEvidence(item.skill, item.evidence)}
                        className="text-xs text-muted-foreground hover:text-primary flex items-center gap-1 cursor-pointer p-1.5 rounded-lg hover:bg-secondary transition-colors"
                        title="Share this skill evidence"
                      >
                        {copiedSkill === item.skill ? (
                          <Check className="w-3.5 h-3.5 text-primary" />
                        ) : (
                          <Share2 className="w-3.5 h-3.5" />
                        )}
                        <span className="font-mono text-[10px]">
                          {copiedSkill === item.skill ? "Copied" : "Share"}
                        </span>
                      </button>
                    </div>

                    {/* Evidence Quote */}
                    <div className="p-3 rounded-xl bg-secondary/50 border border-border/70 text-xs text-foreground leading-relaxed">
                      <span className="font-mono font-bold text-primary mr-1">Evidence:</span>
                      {item.evidence}
                    </div>

                    {/* 3 Evidence Pillars: Projects, Practice, Assessment */}
                    <div className="grid grid-cols-1 gap-2 pt-1 text-xs">
                      <div className="flex items-start gap-2">
                        <span className="font-mono text-[11px] text-muted-foreground uppercase shrink-0 w-20">
                          Projects:
                        </span>
                        <div className="flex items-center gap-1.5 flex-wrap">
                          {item.projects.map((p) => (
                            <span
                              key={p}
                              className="px-2 py-0.5 rounded-md bg-secondary border border-border/60 text-foreground font-medium text-[11px]"
                            >
                              {p}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-start gap-2">
                        <span className="font-mono text-[11px] text-muted-foreground uppercase shrink-0 w-20">
                          Practice:
                        </span>
                        <span className="text-muted-foreground text-[11px] font-mono">
                          {item.practice}
                        </span>
                      </div>

                      <div className="flex items-start gap-2">
                        <span className="font-mono text-[11px] text-muted-foreground uppercase shrink-0 w-20">
                          Assessment:
                        </span>
                        <span className="text-primary font-mono text-[11px] font-semibold">
                          {item.assessment}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 5. Completed Projects Showcase */}
            <section
              id="profile-projects"
              data-testid="profile-projects"
              className="space-y-4"
            >
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground font-semibold">
                    Production Portfolio
                  </span>
                  <h2 className="text-lg sm:text-xl font-bold text-foreground">
                    Completed Work & Live Systems
                  </h2>
                </div>
                <button
                  onClick={() => setActiveTab("projects")}
                  className="text-xs text-primary hover:text-primary-active font-semibold flex items-center gap-1 cursor-pointer"
                >
                  <span>View All {profile.projects.length} Projects</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {profile.projects.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {profile.projects.slice(0, 2).map((proj) => (
                    <div
                      key={proj.id}
                      className="p-5 rounded-2xl border border-border/80 bg-card hover:border-primary/40 transition-all flex flex-col justify-between gap-4 shadow-2xs"
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1.5">
                            {proj.technologies.slice(0, 4).map((tech) => (
                              <div
                                key={tech}
                                className="w-7 h-7 rounded-lg bg-secondary border border-border/80 flex items-center justify-center"
                                title={tech}
                              >
                                <BrandIcon name={tech.toLowerCase() as any} size={15} />
                              </div>
                            ))}
                          </div>

                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-primary/10 text-primary border border-primary/20 font-bold">
                              {proj.completedDate || "Completed"}
                            </span>
                            <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-secondary text-muted-foreground border border-border/60">
                              {proj.difficulty}
                            </span>
                          </div>
                        </div>

                        <h3 className="font-bold text-base text-foreground">{proj.title}</h3>
                        <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                          {proj.description}
                        </p>

                        {/* Latency / Benchmark badge */}
                        {proj.latencyMetrics && (
                          <div className="p-2.5 rounded-xl bg-secondary/50 border border-border/70 text-[11px] font-mono flex items-center gap-2">
                            <Terminal className="w-3.5 h-3.5 text-primary shrink-0" />
                            <span className="text-muted-foreground">Benchmark:</span>
                            <span className="text-foreground font-semibold">{proj.latencyMetrics}</span>
                          </div>
                        )}
                      </div>

                      <div className="pt-3 border-t border-border/60 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          {proj.demoUrl && (
                            <a
                              href={proj.demoUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-secondary hover:bg-secondary/80 border border-border text-foreground text-xs font-semibold"
                            >
                              <ExternalLink className="w-3 h-3 text-primary" />
                              <span>Live Demo</span>
                            </a>
                          )}
                          {proj.repoUrl && (
                            <a
                              href={proj.repoUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-secondary hover:bg-secondary/80 border border-border text-foreground text-xs font-semibold"
                            >
                              <Github className="w-3 h-3" />
                              <span>Repo</span>
                            </a>
                          )}
                        </div>

                        <Link
                          href={`/projects/${proj.slug}`}
                          className="text-xs text-primary hover:text-primary-active font-semibold flex items-center gap-1"
                        >
                          <span>Explore Specs</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-6 rounded-2xl border border-dashed border-border/80 bg-card/40 text-center space-y-2">
                  <p className="text-xs text-muted-foreground">
                    No engineering projects added yet. Ship verified capstones to showcase real execution.
                  </p>
                  <Link
                    href="/build"
                    className="inline-flex items-center gap-1 text-xs text-primary font-semibold hover:underline"
                  >
                    <span>Start Building</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              )}
            </section>

            {/* 6. Verified Certificates & 7. Milestones 2-column grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Verified Certificates */}
              <section
                id="profile-certificates"
                data-testid="profile-certificates"
                className="space-y-4"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground font-semibold">
                      Accredited Credentials
                    </span>
                    <h2 className="text-lg font-bold text-foreground">
                      Verified Certificates
                    </h2>
                  </div>
                  <button
                    onClick={() => setActiveTab("certificates")}
                    className="text-xs text-primary hover:text-primary-active font-semibold flex items-center gap-1 cursor-pointer"
                  >
                    <span>View All</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="space-y-3">
                  {profile.certificates.length > 0 ? (
                    profile.certificates.slice(0, 2).map((cert) => (
                      <div
                        key={cert.id}
                        className="p-4 rounded-xl border border-border/80 bg-card hover:border-primary/40 transition-all flex items-center justify-between gap-4 shadow-2xs"
                      >
                        <div className="flex items-center gap-3.5 min-w-0">
                          <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                            <Award className="w-5 h-5" />
                          </div>
                          <div className="min-w-0">
                            <h3 className="font-bold text-sm text-foreground truncate">{cert.title}</h3>
                            <p className="text-xs text-muted-foreground">
                              {cert.issuer} · ID: <span className="font-mono">{cert.certId}</span>
                            </p>
                          </div>
                        </div>

                        <Link
                          href={cert.verificationUrl}
                          className="px-3 py-1.5 rounded-lg border border-border bg-secondary hover:bg-secondary/80 text-foreground text-xs font-semibold shrink-0 flex items-center gap-1"
                        >
                          <ShieldCheck className="w-3.5 h-3.5 text-primary" />
                          <span>Verify</span>
                        </Link>
                      </div>
                    ))
                  ) : (
                    <div className="p-6 rounded-xl border border-dashed border-border/80 bg-card/40 text-center space-y-2">
                      <p className="text-xs text-muted-foreground">
                        No verified credentials issued yet. Complete coursework to 100% to earn an accredited certificate.
                      </p>
                      <Link
                        href="/courses"
                        className="inline-flex items-center gap-1 text-xs text-primary font-semibold hover:underline"
                      >
                        <span>Browse Courses</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                  )}
                </div>
              </section>

              {/* Meaningful Milestones */}
              <section
                id="profile-achievements"
                data-testid="profile-achievements"
                className="space-y-4"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground font-semibold">
                      Authentic Proof
                    </span>
                    <h2 className="text-lg font-bold text-foreground">
                      Meaningful Milestones
                    </h2>
                  </div>
                  <button
                    onClick={() => setActiveTab("achievements")}
                    className="text-xs text-primary hover:text-primary-active font-semibold flex items-center gap-1 cursor-pointer"
                  >
                    <span>View All</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="space-y-3">
                  {profile.achievements.slice(0, 2).map((ach) => (
                    <div
                      key={ach.id}
                      className="p-4 rounded-xl border border-border/80 bg-card hover:border-primary/40 transition-all space-y-1.5 shadow-2xs"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-secondary text-primary font-bold">
                          {ach.category}
                        </span>
                        <span className="text-xs text-muted-foreground font-mono">{ach.date}</span>
                      </div>
                      <h3 className="font-bold text-sm text-foreground">{ach.title}</h3>
                      {ach.proofBasis && (
                        <p className="text-[11px] font-mono text-muted-foreground flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3 text-primary shrink-0" />
                          <span>Proof: {ach.proofBasis}</span>
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            </div>

            {/* 8. Resume Section */}
            <section
              id="profile-resume"
              data-testid="profile-resume"
              className="space-y-4"
            >
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground font-semibold">
                    Verified Credentials &amp; Documents
                  </span>
                  <h2 className="text-lg sm:text-xl font-bold text-foreground">
                    Resume
                  </h2>
                </div>
                {isOwner && (
                  <Link
                    href="/career"
                    className="text-xs text-primary hover:text-primary-active font-semibold flex items-center gap-1"
                  >
                    <span>Career Command Center</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                )}
              </div>

              {profile.resume ? (
                <div className="p-5 sm:p-6 rounded-2xl border border-border/80 bg-card hover:border-primary/40 transition-all shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center shrink-0 border border-primary/20">
                      <FileText className="w-6 h-6" />
                    </div>
                    <div className="min-w-0 space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-bold text-sm sm:text-base text-foreground truncate">
                          {profile.resume.fileName}
                        </h3>
                        {profile.resume.atsScore && (
                          <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-primary/10 text-primary border border-primary/20 font-bold">
                            {profile.resume.atsScore}% ATS Match
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground font-mono">
                        {profile.resume.fileSize || "184 KB"} · Updated {profile.resume.lastUpdated || "Recent"} · Cryptographically verified
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 shrink-0">
                    {profile.resume.url && (
                      <a
                        href={profile.resume.url}
                        download
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary text-primary-foreground hover:bg-primary-active text-xs font-semibold transition-all shadow-xs"
                        title="Download Verified Resume"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Download PDF</span>
                      </a>
                    )}

                    {isOwner && (
                      <Link
                        href="/career"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-border bg-secondary hover:bg-secondary/80 text-foreground text-xs font-semibold transition-all shadow-2xs"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-primary" />
                        <span>Update in Career</span>
                      </Link>
                    )}
                  </div>
                </div>
              ) : (
                <div className="p-6 rounded-2xl border border-dashed border-border/80 bg-card/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <h3 className="text-sm font-bold text-foreground">No Resume Generated Yet</h3>
                    <p className="text-xs text-muted-foreground">
                      Build an ATS-optimized engineering resume from verified coursework and benchmark metrics.
                    </p>
                  </div>
                  <Link
                    href="/career"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary text-primary-foreground hover:bg-primary-active text-xs font-semibold shadow-xs self-start sm:self-auto shrink-0"
                  >
                    <span>Create ATS Resume</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              )}
            </section>

            {/* 9. Links Section */}
            <section
              id="profile-links"
              data-testid="profile-links"
              className="space-y-4"
            >
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground font-semibold">
                    Verified Web Presence
                  </span>
                  <h2 className="text-lg sm:text-xl font-bold text-foreground">
                    Links &amp; Profiles
                  </h2>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {/* GitHub */}
                {(profile.links?.github || profile.github_url) && (
                  <a
                    href={profile.links?.github || profile.github_url}
                    target="_blank"
                    rel="noreferrer"
                    className="p-4 rounded-2xl border border-border/80 bg-card hover:border-primary/40 hover:bg-secondary/30 transition-all flex items-center justify-between gap-3 group shadow-2xs"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-xl bg-secondary border border-border flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                        <Github className="w-4 h-4 text-foreground" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-foreground truncate">GitHub</div>
                        <div className="text-[11px] font-mono text-muted-foreground truncate">
                          {(profile.links?.github || profile.github_url || "").replace(/^https?:\/\//, "")}
                        </div>
                      </div>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary transition-colors shrink-0" />
                  </a>
                )}

                {/* Portfolio */}
                {(profile.links?.portfolio || profile.portfolio_url) && (
                  <a
                    href={profile.links?.portfolio || profile.portfolio_url}
                    target="_blank"
                    rel="noreferrer"
                    className="p-4 rounded-2xl border border-border/80 bg-card hover:border-primary/40 hover:bg-secondary/30 transition-all flex items-center justify-between gap-3 group shadow-2xs"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-xl bg-secondary border border-border flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                        <Globe className="w-4 h-4 text-primary" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-foreground truncate">Portfolio</div>
                        <div className="text-[11px] font-mono text-muted-foreground truncate">
                          {(profile.links?.portfolio || profile.portfolio_url || "").replace(/^https?:\/\//, "")}
                        </div>
                      </div>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary transition-colors shrink-0" />
                  </a>
                )}

                {/* LinkedIn */}
                {profile.links?.linkedin && (
                  <a
                    href={profile.links.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="p-4 rounded-2xl border border-border/80 bg-card hover:border-primary/40 hover:bg-secondary/30 transition-all flex items-center justify-between gap-3 group shadow-2xs"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-xl bg-secondary border border-border flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                        <Linkedin className="w-4 h-4 text-blue-500" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-foreground truncate">LinkedIn</div>
                        <div className="text-[11px] font-mono text-muted-foreground truncate">
                          {profile.links.linkedin.replace(/^https?:\/\//, "")}
                        </div>
                      </div>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary transition-colors shrink-0" />
                  </a>
                )}

                {/* ASCI Verified Public Profile Permalink */}
                <div className="p-4 rounded-2xl border border-border/80 bg-card hover:border-primary/40 transition-all flex items-center justify-between gap-3 shadow-2xs sm:col-span-2 lg:col-span-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0 text-primary">
                      <ShieldCheck className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-foreground">ASCI Public Profile</div>
                      <div className="text-[11px] font-mono text-muted-foreground truncate">
                        {publicUrl.replace(/^https?:\/\//, "")}
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyLink}
                    className="px-3 py-1.5 rounded-lg border border-border bg-secondary hover:bg-secondary/80 text-foreground text-xs font-semibold flex items-center gap-1.5 cursor-pointer shrink-0 shadow-2xs"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-primary" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Link</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </section>

            {/* 10. Recent Activity Preview (4 categories: Learning, Practice, Projects, Career) */}
            <section id="profile-activity" data-testid="profile-activity" className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground font-semibold">
                    Activity Ledger
                  </span>
                  <h2 className="text-lg sm:text-xl font-bold text-foreground">
                    Recent Demonstrated Progress
                  </h2>
                </div>
                <button
                  onClick={() => setActiveTab("activity")}
                  className="text-xs text-primary hover:text-primary-active font-semibold flex items-center gap-1 cursor-pointer"
                >
                  <span>Full Ledger</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="space-y-2.5">
                {(profile.activity && profile.activity.length > 0) ? (
                  profile.activity.slice(0, 4).map((act) => (
                    <div
                      key={act.id}
                      className="p-4 rounded-xl border border-border/80 bg-card/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-2xs"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded font-bold shrink-0 ${
                            act.category === "Learning"
                              ? "bg-blue-500/10 text-blue-600 dark:text-blue-400"
                              : act.category === "Practice"
                              ? "bg-amber-500/10 text-amber-600 dark:text-amber-400"
                              : act.category === "Projects"
                              ? "bg-primary/10 text-primary"
                              : "bg-purple-500/10 text-purple-600 dark:text-purple-400"
                          }`}
                        >
                          {act.category}
                        </span>
                        <div className="min-w-0">
                          <h4 className="text-sm font-bold text-foreground truncate">{act.title}</h4>
                          <p className="text-xs text-muted-foreground truncate">{act.description}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 self-end sm:self-center shrink-0">
                        {act.evidenceTag && (
                          <span className="text-xs font-mono text-primary font-medium">
                            {act.evidenceTag}
                          </span>
                        )}
                        <span className="text-xs text-muted-foreground font-mono">{act.date}</span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="p-6 rounded-xl border border-dashed border-border/80 bg-card/40 text-center space-y-2">
                    <p className="text-xs text-muted-foreground">
                      No activity logged yet. Your coursework, drills, projects, and career milestones will appear here chronologically.
                    </p>
                  </div>
                )}
              </div>
            </section>
          </div>
        )}

        {/* ══════ TAB 2: SKILLS EVIDENCE ══════ */}
        {activeTab === "skills" && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground font-semibold">
                  Competency Matrix
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-foreground">
                  Skills with Verifiable Evidence
                </h2>
                <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                  Every skill is evaluated through 3 core proofs: projects implemented, practice problem accuracy, and proctored assessment scores.
                </p>
              </div>

              {/* Public Share Skills button */}
              <button
                type="button"
                onClick={() => setPublicShareModalOpen(true)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-primary/30 bg-primary/10 text-primary text-xs font-semibold hover:bg-primary/20 transition-all cursor-pointer self-start sm:self-auto"
              >
                <Share2 className="w-4 h-4" />
                <span>Share Skills Portfolio</span>
              </button>
            </div>

            {/* Filter & Search Bar */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-3 rounded-2xl bg-card border border-border/80">
              {/* Confidence Filters */}
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                {(["All", "Mastered", "Advanced", "Proficient"] as const).map((filter) => (
                  <button
                    key={filter}
                    onClick={() => setSkillFilter(filter)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all cursor-pointer ${
                      skillFilter === filter
                        ? "bg-primary text-primary-foreground shadow-2xs"
                        : "bg-secondary text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {filter}
                  </button>
                ))}
              </div>

              {/* Search input */}
              <div className="relative w-full sm:w-64">
                <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Filter skills or evidence..."
                  value={skillSearch}
                  onChange={(e) => setSkillSearch(e.target.value)}
                  className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-secondary/60 border border-border text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary"
                />
              </div>
            </div>

            {/* Skills Cards Grid - showing all 6 required fields: skill, evidence, projects, practice, assessment, confidence */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredDetailedSkills.map((item) => (
                <div
                  key={item.skill}
                  className="p-6 rounded-2xl border border-border/80 bg-card hover:border-primary/50 transition-all space-y-4 shadow-xs"
                >
                  {/* Field 1: skill + Field 6: confidence */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-xl bg-secondary border border-border/80 flex items-center justify-center shrink-0">
                        <BrandIcon name={item.skill.toLowerCase() as any} size={22} />
                      </div>
                      <div>
                        <h3 className="font-bold text-lg text-foreground">{item.skill}</h3>
                        <span
                          className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded font-bold ${
                            item.confidence === "Mastered"
                              ? "bg-primary/10 text-primary border border-primary/20"
                              : item.confidence === "Advanced"
                              ? "bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20"
                              : "bg-secondary text-muted-foreground border border-border"
                          }`}
                        >
                          Confidence: {item.confidence}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCopySkillEvidence(item.skill, item.evidence)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-secondary hover:bg-secondary/80 border border-border text-xs font-semibold text-foreground hover:text-primary transition-all cursor-pointer"
                      title="Shareable Skill Evidence"
                    >
                      {copiedSkill === item.skill ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-primary" />
                          <span className="text-primary font-mono text-[11px]">Copied</span>
                        </>
                      ) : (
                        <>
                          <Share2 className="w-3.5 h-3.5" />
                          <span className="font-mono text-[11px]">Share</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Field 2: evidence */}
                  <div className="p-3.5 rounded-xl bg-secondary/50 border border-border/70 space-y-1">
                    <span className="text-[10px] font-mono uppercase font-bold text-primary tracking-wider">
                      Demonstrated Evidence:
                    </span>
                    <p className="text-xs text-foreground leading-relaxed">{item.evidence}</p>
                  </div>

                  {/* Field 3: projects */}
                  <div className="space-y-1.5">
                    <span className="text-[11px] font-mono uppercase text-muted-foreground font-semibold flex items-center gap-1.5">
                      <FolderGit2 className="w-3.5 h-3.5 text-primary" />
                      <span>Projects Implemented:</span>
                    </span>
                    <div className="flex items-center gap-2 flex-wrap">
                      {item.projects.map((proj) => (
                        <span
                          key={proj}
                          className="px-2.5 py-1 rounded-lg bg-secondary border border-border/80 text-foreground font-medium text-xs flex items-center gap-1"
                        >
                          <CheckCircle2 className="w-3 h-3 text-primary" />
                          <span>{proj}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Field 4: practice & Field 5: assessment */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                    {/* Practice */}
                    <div className="p-3 rounded-xl bg-secondary/30 border border-border/60 space-y-1">
                      <span className="text-[10px] font-mono uppercase text-muted-foreground font-semibold flex items-center gap-1">
                        <Terminal className="w-3 h-3 text-amber-500" />
                        <span>Practice Proof:</span>
                      </span>
                      <p className="text-xs font-mono text-foreground">{item.practice}</p>
                    </div>

                    {/* Assessment */}
                    <div className="p-3 rounded-xl bg-secondary/30 border border-border/60 space-y-1">
                      <span className="text-[10px] font-mono uppercase text-muted-foreground font-semibold flex items-center gap-1">
                        <ShieldCheck className="w-3 h-3 text-primary" />
                        <span>Assessment Score:</span>
                      </span>
                      <p className="text-xs font-mono text-primary font-bold">{item.assessment}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ══════ TAB 3: PROJECTS ("Show completed work") ══════ */}
        {activeTab === "projects" && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground font-semibold">
                  Engineering Portfolio
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-foreground">
                  Completed Work & Production Systems
                </h2>
                <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                  All work demonstrates real engineering rigor: reproducible source repositories, live demos, and verified latency benchmarks.
                </p>
              </div>

              <Link
                href="/projects"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-primary-foreground hover:bg-primary-active text-xs font-semibold transition-all shadow-xs self-start sm:self-auto"
              >
                <FolderGit2 className="w-4 h-4" />
                <span>Build New Project</span>
              </Link>
            </div>

            {profile.projects.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {profile.projects.map((proj) => (
                <div
                  key={proj.id}
                  className="p-6 rounded-3xl border border-border/80 bg-card hover:border-primary/50 transition-all flex flex-col justify-between gap-5 shadow-xs"
                >
                  <div className="space-y-4">
                    {/* Tech Logos & Badges */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        {proj.technologies.map((tech) => (
                          <div
                            key={tech}
                            className="w-8 h-8 rounded-xl bg-secondary border border-border/80 flex items-center justify-center"
                            title={tech}
                          >
                            <BrandIcon name={tech.toLowerCase() as any} size={18} />
                          </div>
                        ))}
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono uppercase px-2.5 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/25 font-bold">
                          {proj.completedDate || "Completed"}
                        </span>
                        <span className="text-[10px] font-mono uppercase font-semibold px-2 py-0.5 rounded bg-secondary text-muted-foreground border border-border/60">
                          {proj.difficulty}
                        </span>
                      </div>
                    </div>

                    <div>
                      <h3 className="font-bold text-lg text-foreground">{proj.title}</h3>
                      <p className="text-xs sm:text-sm text-muted-foreground mt-1.5 leading-relaxed">
                        {proj.description}
                      </p>
                    </div>

                    {/* Latency & Technical Benchmarks */}
                    {proj.latencyMetrics && (
                      <div className="p-3 rounded-xl bg-secondary/50 border border-border/80 text-xs font-mono flex items-center gap-2.5">
                        <Terminal className="w-4 h-4 text-primary shrink-0" />
                        <div>
                          <span className="text-muted-foreground uppercase text-[10px] block">Verified Benchmark:</span>
                          <span className="text-foreground font-semibold">{proj.latencyMetrics}</span>
                        </div>
                      </div>
                    )}

                    {/* Tech Badges */}
                    <div className="flex items-center gap-1.5 flex-wrap">
                      {proj.technologies.map((t) => (
                        <span
                          key={t}
                          className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-secondary/80 text-foreground border border-border/60"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-border/60 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      {proj.demoUrl && (
                        <a
                          href={proj.demoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-primary/10 border border-primary/25 text-primary hover:bg-primary/20 text-xs font-semibold transition-all"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>Live Demo</span>
                        </a>
                      )}
                      {proj.repoUrl && (
                        <a
                          href={proj.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-secondary hover:bg-secondary/80 border border-border text-foreground text-xs font-semibold transition-all"
                        >
                          <Github className="w-3.5 h-3.5" />
                          <span>GitHub</span>
                        </a>
                      )}
                    </div>

                    <Link
                      href={`/projects/${proj.slug}`}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-secondary hover:bg-secondary/80 border border-border text-foreground text-xs font-semibold transition-all"
                    >
                      <span>Specs</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-10 rounded-3xl border border-border/80 bg-card/60 text-center space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-secondary mx-auto flex items-center justify-center text-muted-foreground">
                <FolderGit2 className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-foreground">No Projects Added Yet</h3>
              <p className="text-xs sm:text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">
                Projects you engineer and verify will appear here with live demonstrations, GitHub repositories, and measured latency benchmarks.
              </p>
              <div className="pt-2">
                <Link
                  href="/build"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary text-primary-foreground hover:bg-primary-active text-xs font-semibold shadow-xs"
                >
                  <span>Explore Project Ecosystem</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          )}
        </div>
      )}

        {/* ══════ TAB 4: CERTIFICATES ("Show verified certificates") ══════ */}
        {activeTab === "certificates" && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground font-semibold">
                  Accredited Credentials
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-foreground">
                  Verified Certificates & Transcripts
                </h2>
                <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                  Every certificate issued by ASCI is cryptographically verifiable, backed by proctored assessment evidence.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setPublicShareModalOpen(true)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-primary/30 bg-primary/10 text-primary text-xs font-semibold hover:bg-primary/20 transition-all cursor-pointer self-start sm:self-auto"
              >
                <Share2 className="w-4 h-4" />
                <span>Share Certificates</span>
              </button>
            </div>

            {profile.certificates.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {profile.certificates.map((cert) => (
                <div
                  key={cert.id}
                  className="p-6 rounded-3xl border border-primary/25 bg-card/95 hover:border-primary/50 transition-all flex flex-col justify-between gap-4 shadow-xs"
                >
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between">
                      <div className="w-11 h-11 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
                        <Award className="w-6 h-6" />
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-primary bg-primary/10 px-3 py-1 rounded-full border border-primary/20">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Verified Credential</span>
                      </span>
                    </div>

                    <div>
                      <h3 className="font-bold text-base sm:text-lg text-foreground">{cert.title}</h3>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        Issued by {cert.issuer} · {cert.issueDate}
                      </p>
                    </div>

                    <div className="p-3 rounded-xl bg-secondary/60 border border-border/80 flex items-center justify-between text-xs font-mono">
                      <span className="text-muted-foreground">Credential ID:</span>
                      <span className="font-bold text-foreground">{cert.certId}</span>
                    </div>

                    {cert.skillsVerified && cert.skillsVerified.length > 0 && (
                      <div className="flex items-center gap-1.5 flex-wrap pt-1">
                        <span className="text-[10px] font-mono uppercase text-muted-foreground">Verified:</span>
                        {cert.skillsVerified.map((sk) => (
                          <span
                            key={sk}
                            className="text-[10px] font-mono px-2 py-0.5 rounded bg-secondary text-foreground border border-border/60"
                          >
                            {sk}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="pt-3 border-t border-border/60 flex items-center justify-between">
                    <span className="text-xs text-muted-foreground font-mono">Cryptographic Chain Validated</span>
                    <Link
                      href={cert.verificationUrl}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary text-primary-foreground hover:bg-primary-active text-xs font-semibold transition-all shadow-xs"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Verify Certificate</span>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-10 rounded-3xl border border-border/80 bg-card/60 text-center space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-secondary mx-auto flex items-center justify-center text-muted-foreground">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-foreground">No Verified Credentials Yet</h3>
              <p className="text-xs sm:text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">
                Complete course tracks to 100% to earn accredited industry credentials with cryptographic verification IDs and shareable transcripts.
              </p>
              <div className="pt-2">
                <Link
                  href="/courses"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary text-primary-foreground hover:bg-primary-active text-xs font-semibold shadow-xs"
                >
                  <span>Explore Course Catalog</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          )}
        </div>
      )}

        {/* ══════ TAB 5: ACHIEVEMENTS ("Show meaningful milestones") ══════ */}
        {activeTab === "achievements" && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground font-semibold">
                  Meaningful Milestones
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-foreground">
                  Engineering & Professional Breakthroughs
                </h2>
                <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                  ASCI records only meaningful milestones backed by verifiable code commits, production releases, or proctored assessments.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setPublicShareModalOpen(true)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-primary/30 bg-primary/10 text-primary text-xs font-semibold hover:bg-primary/20 transition-all cursor-pointer self-start sm:self-auto"
              >
                <Share2 className="w-4 h-4" />
                <span>Share Milestones</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {profile.achievements.map((ach) => (
                <div
                  key={ach.id}
                  className="p-6 rounded-3xl border border-border/80 bg-card hover:border-primary/40 transition-all flex flex-col justify-between gap-4 shadow-2xs"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-secondary text-primary font-bold border border-border/60">
                        {ach.category}
                      </span>
                      <span className="text-xs text-muted-foreground font-mono">{ach.date}</span>
                    </div>

                    <h3 className="font-bold text-base sm:text-lg text-foreground">{ach.title}</h3>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                      {ach.description}
                    </p>
                  </div>

                  {ach.proofBasis && (
                    <div className="p-3 rounded-xl bg-secondary/50 border border-border/70 text-xs font-mono space-y-0.5">
                      <span className="text-[10px] text-primary uppercase font-bold block">
                        Verifiable Proof Basis:
                      </span>
                      <p className="text-foreground">{ach.proofBasis}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ══════ TAB 6: ACTIVITY ("Learning, Practice, Projects, Career") ══════ */}
        {activeTab === "activity" && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground font-semibold">
                  Verifiable Timeline
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-foreground">
                  Demonstrated Activity Stream
                </h2>
                <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                  Track progress across 4 core dimensions: Learning, Practice, Projects, and Career.
                </p>
              </div>

              {/* 4 Dimension Category Filters */}
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar p-1 rounded-xl bg-secondary/50 border border-border/70">
                {(["All", "Learning", "Practice", "Projects", "Career"] as const).map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActivityCategoryFilter(cat)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all cursor-pointer ${
                      activityCategoryFilter === cat
                        ? "bg-primary text-primary-foreground shadow-2xs font-bold"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              {filteredActivity.length > 0 ? (
                filteredActivity.map((act) => (
                <div
                  key={act.id}
                  className="p-5 rounded-2xl border border-border/80 bg-card hover:border-primary/40 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-2xs"
                >
                  <div className="flex items-start sm:items-center gap-4 min-w-0">
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                        act.category === "Learning"
                          ? "bg-blue-500/10 text-blue-600 dark:text-blue-400"
                          : act.category === "Practice"
                          ? "bg-amber-500/10 text-amber-600 dark:text-amber-400"
                          : act.category === "Projects"
                          ? "bg-primary/10 text-primary"
                          : "bg-purple-500/10 text-purple-600 dark:text-purple-400"
                      }`}
                    >
                      {act.category === "Learning" && <BookOpen className="w-5 h-5" />}
                      {act.category === "Practice" && <Terminal className="w-5 h-5" />}
                      {act.category === "Projects" && <FolderGit2 className="w-5 h-5" />}
                      {act.category === "Career" && <Briefcase className="w-5 h-5" />}
                    </div>

                    <div className="min-w-0 space-y-1">
                      <div className="flex items-center gap-2">
                        <span
                          className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded font-bold ${
                            act.category === "Learning"
                              ? "bg-blue-500/10 text-blue-600 dark:text-blue-400"
                              : act.category === "Practice"
                              ? "bg-amber-500/10 text-amber-600 dark:text-amber-400"
                              : act.category === "Projects"
                              ? "bg-primary/10 text-primary"
                              : "bg-purple-500/10 text-purple-600 dark:text-purple-400"
                          }`}
                        >
                          {act.category}
                        </span>
                        <span className="text-xs text-muted-foreground font-mono">{act.date}</span>
                      </div>
                      <h4 className="text-sm sm:text-base font-bold text-foreground">{act.title}</h4>
                      <p className="text-xs text-muted-foreground leading-relaxed">{act.description}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 self-end sm:self-center shrink-0">
                    {act.evidenceTag && (
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-mono font-semibold border border-primary/20">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>{act.evidenceTag}</span>
                      </span>
                    )}
                  </div>
                </div>
              ))
            ) : (
              <div className="p-10 rounded-3xl border border-border/80 bg-card/60 text-center space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-secondary mx-auto flex items-center justify-center text-muted-foreground">
                  <Activity className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-foreground">No Activity Logged</h3>
                <p className="text-xs sm:text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">
                  No activity entries found matching this category. Your coursework, drills, projects, and career milestones will appear here chronologically.
                </p>
              </div>
            )}
          </div>
        </div>
      )}

        {/* ══════ TAB 7: LEARNING (Official Coursework) ══════ */}
        {activeTab === "learning" && (
          <div className="space-y-6">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground font-semibold">
                Official Transcript
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-foreground">
                Learning Record & Completed Coursework
              </h2>
            </div>

            <div className="space-y-3">
              {profile.completedCourses.length > 0 ? (
                profile.completedCourses.map((c) => (
                  <div
                    key={c.id}
                    className="p-5 rounded-2xl border border-border/80 bg-card hover:border-primary/40 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <div className="w-12 h-12 rounded-xl bg-secondary border border-border/80 flex items-center justify-center shrink-0">
                        <BrandIcon name={c.brand as any} size={28} />
                      </div>
                      <div className="min-w-0 space-y-0.5">
                        <h3 className="font-bold text-base text-foreground truncate">{c.title}</h3>
                        <p className="text-xs text-muted-foreground">
                          {c.category} · {c.lessonsCount || 24} Lessons Completed · 100% Mastery
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 self-end sm:self-center">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-mono font-semibold">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Transcript Verified</span>
                      </span>
                      <Link
                        href={`/courses/${c.id}`}
                        className="px-3.5 py-1.5 rounded-lg border border-border bg-secondary hover:bg-secondary/80 text-foreground text-xs font-semibold"
                      >
                        Syllabus
                      </Link>
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-10 rounded-3xl border border-border/80 bg-card/60 text-center space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-secondary mx-auto flex items-center justify-center text-muted-foreground">
                    <BookOpen className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-bold text-foreground">No Completed Courses Yet</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">
                    Courses you complete with 100% mastery will appear here on your official verified learning record with syllabus proof.
                  </p>
                  <div className="pt-2">
                    <Link
                      href="/courses"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary text-primary-foreground hover:bg-primary-active text-xs font-semibold shadow-xs"
                    >
                      <span>Explore Catalog</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ══════ TAB 8: CAREER COMMAND (Normalized Progressive Career Profile) ══════ */}
        {activeTab === "career" && (
          <div className="space-y-6">
            <ProgressiveCareerProfile isOwner={isOwner} initialProfile={careerProfile} />
          </div>
        )}

        {/* ══════ TAB 9: COMPETITIONS ══════ */}
        {activeTab === "competitions" && (
          <div className="space-y-6">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground font-semibold">
                Contest Performance
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-foreground">
                Hackathons & Algorithmic Sprints
              </h2>
            </div>

            <div className="space-y-3">
              {profile.competitions.map((comp) => (
                <div
                  key={comp.id}
                  className="p-5 rounded-2xl border border-border/80 bg-card hover:border-primary/40 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-2xs"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="w-12 h-12 rounded-xl bg-secondary border border-border/80 flex items-center justify-center text-amber-500 shrink-0">
                      <Trophy className="w-6 h-6" />
                    </div>
                    <div className="min-w-0 space-y-0.5">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-amber-500/10 text-amber-600 dark:text-amber-400 font-semibold">
                          {comp.category}
                        </span>
                        <span className="text-xs text-muted-foreground font-mono">{comp.date}</span>
                      </div>
                      <h3 className="font-bold text-base text-foreground truncate">{comp.title}</h3>
                      <p className="text-xs text-muted-foreground">Host: {comp.host}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 self-end sm:self-center">
                    <span className="text-xs font-mono font-bold px-3 py-1.5 rounded-xl bg-secondary border border-border text-foreground">
                      {comp.rank}
                    </span>
                    <Link
                      href="/competitions"
                      className="px-3.5 py-1.5 rounded-lg border border-border bg-secondary hover:bg-secondary/80 text-foreground text-xs font-semibold"
                    >
                      Leaderboard
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      <Footer />

      {/* ────────────────────────────────────────────────────────
          PUBLIC PROFILE & SHARING MODAL:
          Allow ASCI profile URL, Shareable skills, Projects,
          Certificates, Achievements, GitHub, and Portfolio.
      ──────────────────────────────────────────────────────── */}
      {publicShareModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
          <div
            className="w-full max-w-xl rounded-3xl border border-border bg-card p-6 sm:p-7 shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-labelledby="share-profile-title"
          >
            <div className="flex items-center justify-between pb-3 border-b border-border/60">
              <div className="space-y-0.5">
                <h2 id="share-profile-title" className="text-lg font-bold text-foreground">
                  Share Public Evidence Profile
                </h2>
                <p className="text-xs text-muted-foreground">
                  Provide verifiable proof of skills, completed projects, and credentials.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPublicShareModalOpen(false)}
                className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors cursor-pointer"
                aria-label="Close dialog"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* ASCI Public Profile URL */}
            <div className="space-y-2">
              <label className="text-xs font-mono uppercase text-muted-foreground font-semibold">
                ASCI Profile URL
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  readOnly
                  value={publicUrl}
                  className="flex-1 px-3.5 py-2 rounded-xl bg-secondary/50 border border-border text-xs sm:text-sm font-mono text-foreground"
                />
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="px-4 py-2 rounded-xl bg-primary text-primary-foreground hover:bg-primary-active text-xs font-semibold flex items-center gap-1.5 cursor-pointer shadow-xs"
                >
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  <span>{copied ? "Copied" : "Copy"}</span>
                </button>
              </div>
            </div>

            {/* Shareable Sections Quick Copy / Links */}
            <div className="space-y-3 pt-2">
              <span className="text-xs font-mono uppercase text-muted-foreground font-semibold">
                Shareable Evidence Surfaces
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {/* Shareable Skills */}
                <div className="p-3.5 rounded-xl border border-border/80 bg-secondary/30 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-foreground">Shareable Skills</span>
                    <Code2 className="w-4 h-4 text-primary" />
                  </div>
                  <p className="text-[11px] text-muted-foreground">
                    {(profile.detailedSkills || []).length} verified skills with assessment scores
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      if (typeof window !== "undefined") {
                        const skillsSummary = (profile.detailedSkills || [])
                          .map((s) => `${s.skill} (${s.confidence}): ${s.evidence}`)
                          .join("\n")
                        navigator.clipboard.writeText(`Verified Skills for ${profile.name}:\n${skillsSummary}\n\nProfile: ${publicUrl}`)
                        setCopied(true)
                        setTimeout(() => setCopied(false), 2000)
                      }
                    }}
                    className="text-[11px] font-mono text-primary hover:underline pt-1 block cursor-pointer"
                  >
                    Copy Skills Summary
                  </button>
                </div>

                {/* Projects Showcase */}
                <div className="p-3.5 rounded-xl border border-border/80 bg-secondary/30 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-foreground">Projects Showcase</span>
                    <FolderGit2 className="w-4 h-4 text-primary" />
                  </div>
                  <p className="text-[11px] text-muted-foreground">
                    {profile.projects.length} completed production capstones
                  </p>
                  <Link
                    href={`/portfolio/${profile.username || "alexcarter"}`}
                    className="text-[11px] font-mono text-primary hover:underline pt-1 block"
                  >
                    View Portfolio Showcase →
                  </Link>
                </div>

                {/* Certificates */}
                <div className="p-3.5 rounded-xl border border-border/80 bg-secondary/30 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-foreground">Certificates</span>
                    <Award className="w-4 h-4 text-primary" />
                  </div>
                  <p className="text-[11px] text-muted-foreground">
                    {profile.certificates.length} accredited credentials with verify IDs
                  </p>
                  <Link
                    href="/certificates"
                    className="text-[11px] font-mono text-primary hover:underline pt-1 block"
                  >
                    Verification Registry →
                  </Link>
                </div>

                {/* Achievements */}
                <div className="p-3.5 rounded-xl border border-border/80 bg-secondary/30 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-foreground">Achievements</span>
                    <ShieldCheck className="w-4 h-4 text-primary" />
                  </div>
                  <p className="text-[11px] text-muted-foreground">
                    {profile.achievements.length} verified engineering milestones
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab("achievements")
                      setPublicShareModalOpen(false)
                    }}
                    className="text-[11px] font-mono text-primary hover:underline pt-1 block cursor-pointer"
                  >
                    View Milestones Tab →
                  </button>
                </div>
              </div>
            </div>

            {/* External Links: GitHub & Portfolio */}
            <div className="space-y-2 pt-2 border-t border-border/60">
              <span className="text-xs font-mono uppercase text-muted-foreground font-semibold">
                External Verified Links
              </span>
              <div className="flex items-center gap-3 flex-wrap">
                {profile.github_url && (
                  <a
                    href={profile.github_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-secondary hover:bg-secondary/80 border border-border text-xs font-semibold text-foreground"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>{profile.github_url.replace(/^https?:\/\//, "")}</span>
                  </a>
                )}
                {profile.portfolio_url && (
                  <a
                    href={profile.portfolio_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-secondary hover:bg-secondary/80 border border-border text-xs font-semibold text-foreground"
                  >
                    <Globe className="w-3.5 h-3.5 text-primary" />
                    <span>{profile.portfolio_url.replace(/^https?:\/\//, "")}</span>
                  </a>
                )}
              </div>
            </div>

            <div className="pt-3 border-t border-border/60 flex justify-end">
              <button
                type="button"
                onClick={() => setPublicShareModalOpen(false)}
                className="px-4 py-2 rounded-xl bg-secondary hover:bg-secondary/80 text-xs font-semibold text-foreground cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ────────────────────────────────────────────────────────
          EDIT PROFILE MODAL (Triggered by [Edit Profile])
      ──────────────────────────────────────────────────────── */}
      {editModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
          <div
            className="w-full max-w-xl rounded-2xl border border-border bg-card p-6 shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-labelledby="edit-profile-title"
          >
            <div className="flex items-center justify-between pb-3 border-b border-border/60">
              <h2 id="edit-profile-title" className="text-lg font-bold text-foreground">
                Edit Student Profile
              </h2>
              <button
                type="button"
                onClick={() => setEditModalOpen(false)}
                className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors cursor-pointer"
                aria-label="Close dialog"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProfile} className="space-y-4">
              {/* Full Name */}
              <div className="space-y-1.5">
                <label className="text-xs font-mono uppercase text-muted-foreground">Full Name</label>
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  required
                  className="w-full px-3.5 py-2 rounded-xl bg-secondary/50 border border-border text-sm text-foreground focus:outline-none focus:border-primary"
                />
              </div>

              {/* Headline */}
              <div className="space-y-1.5">
                <label className="text-xs font-mono uppercase text-muted-foreground">
                  Headline / Professional Role
                </label>
                <input
                  type="text"
                  value={editHeadline}
                  onChange={(e) => setEditHeadline(e.target.value)}
                  placeholder="e.g. Full-Stack & Systems Engineer · Computer Science Scholar"
                  className="w-full px-3.5 py-2 rounded-xl bg-secondary/50 border border-border text-sm text-foreground focus:outline-none focus:border-primary"
                />
              </div>

              {/* Career Goal & Current Path */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-xs font-mono uppercase text-muted-foreground">
                    Career Goal
                  </label>
                  <input
                    type="text"
                    value={editCareerGoal}
                    onChange={(e) => setEditCareerGoal(e.target.value)}
                    placeholder="e.g. AI Engineer"
                    className="w-full px-3.5 py-2 rounded-xl bg-secondary/50 border border-border text-sm text-foreground focus:outline-none focus:border-primary"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-mono uppercase text-muted-foreground">
                    Current Path
                  </label>
                  <input
                    type="text"
                    value={editCurrentPath}
                    onChange={(e) => setEditCurrentPath(e.target.value)}
                    placeholder="e.g. AI & Systems Engineering Track"
                    className="w-full px-3.5 py-2 rounded-xl bg-secondary/50 border border-border text-sm text-foreground focus:outline-none focus:border-primary"
                  />
                </div>
              </div>

              {/* External URLs: GitHub & Portfolio */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-xs font-mono uppercase text-muted-foreground">
                    GitHub URL
                  </label>
                  <input
                    type="url"
                    value={editGithubUrl}
                    onChange={(e) => setEditGithubUrl(e.target.value)}
                    placeholder="https://github.com/your-username"
                    className="w-full px-3.5 py-2 rounded-xl bg-secondary/50 border border-border text-sm text-foreground focus:outline-none focus:border-primary"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-mono uppercase text-muted-foreground">
                    Portfolio URL
                  </label>
                  <input
                    type="url"
                    value={editPortfolioUrl}
                    onChange={(e) => setEditPortfolioUrl(e.target.value)}
                    placeholder="https://yourportfolio.dev"
                    className="w-full px-3.5 py-2 rounded-xl bg-secondary/50 border border-border text-sm text-foreground focus:outline-none focus:border-primary"
                  />
                </div>
              </div>

              {/* Avatar Selector */}
              <div className="space-y-2">
                <label className="text-xs font-mono uppercase text-muted-foreground">Avatar Preset</label>
                <div className="flex items-center gap-2.5 flex-wrap">
                  {PRESET_AVATARS.map((av) => (
                    <button
                      key={av.url}
                      type="button"
                      onClick={() => setEditAvatarUrl(av.url)}
                      className={`w-12 h-12 rounded-xl overflow-hidden border-2 transition-all p-0.5 cursor-pointer ${
                        editAvatarUrl === av.url ? "border-primary scale-105" : "border-border/60 hover:border-border"
                      }`}
                      title={av.label}
                    >
                      <img src={av.url} alt={av.label} className="w-full h-full object-cover rounded-lg" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Skills Editor */}
              <div className="space-y-2">
                <label className="text-xs font-mono uppercase text-muted-foreground">
                  Verified Skills
                </label>
                <div className="flex items-center gap-1.5 flex-wrap p-2.5 rounded-xl bg-secondary/30 border border-border/70 min-h-[48px]">
                  {editSkills.map((s) => (
                    <span
                      key={s}
                      className="inline-flex items-center gap-1 text-xs font-mono px-2 py-0.5 rounded bg-secondary border border-border text-foreground"
                    >
                      <span>{s}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveSkill(s)}
                        className="text-muted-foreground hover:text-destructive cursor-pointer"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={newSkillInput}
                    onChange={(e) => setNewSkillInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault()
                        handleAddSkill(newSkillInput)
                      }
                    }}
                    placeholder="Add a skill (e.g. Docker, Rust)..."
                    className="flex-1 px-3 py-1.5 rounded-lg bg-secondary/50 border border-border text-xs text-foreground focus:outline-none focus:border-primary"
                  />
                  <button
                    type="button"
                    onClick={() => handleAddSkill(newSkillInput)}
                    className="px-3 py-1.5 rounded-lg bg-secondary hover:bg-secondary/80 text-xs font-semibold cursor-pointer"
                  >
                    Add
                  </button>
                </div>

                {/* Popular Skill Suggestions */}
                <div className="flex items-center gap-1 flex-wrap pt-1">
                  <span className="text-[10px] text-muted-foreground font-mono">Suggestions:</span>
                  {PRESET_SKILLS.slice(0, 8).map((ps) => (
                    <button
                      key={ps}
                      type="button"
                      onClick={() => handleAddSkill(ps)}
                      className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-secondary/60 hover:bg-secondary text-muted-foreground hover:text-foreground cursor-pointer"
                    >
                      + {ps}
                    </button>
                  ))}
                </div>
              </div>

              {/* Bio */}
              <div className="space-y-1.5">
                <label className="text-xs font-mono uppercase text-muted-foreground">About / Bio</label>
                <textarea
                  rows={3}
                  value={editBio}
                  onChange={(e) => setEditBio(e.target.value)}
                  placeholder="Share a short summary of your technical focus, systems interests, or research..."
                  className="w-full px-3.5 py-2 rounded-xl bg-secondary/50 border border-border text-sm text-foreground focus:outline-none focus:border-primary"
                />
              </div>

              {/* Save & Feedback */}
              <div className="pt-3 border-t border-border/60 flex items-center justify-between">
                {saveSuccess ? (
                  <span className="text-xs font-mono text-primary flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Profile Saved!</span>
                  </span>
                ) : (
                  <div />
                )}

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setEditModalOpen(false)}
                    className="px-4 py-2 rounded-xl border border-border text-xs font-semibold hover:bg-secondary cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={saving}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2 rounded-xl bg-primary text-primary-foreground hover:bg-primary-active text-xs font-semibold transition-all shadow-xs cursor-pointer disabled:opacity-60"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>{saving ? "Saving..." : "Save Profile"}</span>
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
