"use client"

import { useEffect, useState, useRef, useMemo } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { createClient } from "@/utils/supabase/client"
import {
  BookOpen, Award, Search, LogOut, ArrowRight,
  Target, Menu, X, Home, Briefcase, ChevronDown, Video,
  FolderGit2, Compass, Sparkles, Filter, Code2
} from "lucide-react"
import { updateUserProfile } from "@/app/actions/user"
import { DashboardOverview } from "@/components/dashboard/dashboard-overview"
import { DashboardCurriculum } from "@/components/dashboard/dashboard-curriculum"
import { DashboardPracticeArena } from "@/components/dashboard/dashboard-practice-arena"
import { DashboardCareer } from "@/components/dashboard/dashboard-career"
import { DashboardCertificates } from "@/components/dashboard/dashboard-certificates"
import { DashboardLiveClasses } from "@/components/dashboard/dashboard-live-classes"
import { BadgesShowcase } from "@/components/gamification/badges-showcase"
import { ThemeToggle } from "@/components/theme-toggle"
import { AsciLogo } from "@/components/asci-logo"
import { extractFirstName } from "@/lib/user-utils"
import { useUserSettings } from "@/context/user-settings-context"
import { getCourseCoverImage } from "@/lib/course-images"
import { awardUserXpServer } from "@/app/actions/gamification"
import { useEnrollments } from "@/lib/user-learning-store"
import { CURRICULUM_COURSES } from "@/lib/curriculum-data"
import { GUIDED_PROJECTS } from "@/lib/projects-data"
import { ProjectCard } from "@/components/cards/project-card"
import { DashboardShell, type ShellNavId } from "@/components/dashboard/dashboard-shell"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

import { CommunityContent } from "@/components/community/community-content"
import { ApplicationsContent } from "@/components/applications/applications-page-client"

/* ═══════════════════════════════════════════
   Core Workspace Tabs
═══════════════════════════════════════════ */
export type DashboardTab =
  | "home"
  | "courses"
  | "live"
  | "practice"
  | "build"
  | "opportunities"
  | "career"
  | "achievements"
  | "community"
  | "applications"

interface DashboardWorkspaceProps {
  initialData: {
    profile: any
    enrollments: any[]
    gamificationStats: any
    weeklyActivity: { day: string; minutes: number; solved: number }[]
    recentLogs: any[]
    activityEvents: any[]
    catalogTracks?: any[]
  }
  user: any
}

/* Legacy tab → new tab mapping */
const LEGACY_TAB_MAP: Record<string, DashboardTab> = {
  overview: "home",
  home: "home",
  courses: "courses",
  curriculum: "courses",
  wishlist: "courses",
  history: "courses",
  learn: "courses",
  live: "live",
  "live-classes": "live",
  zoom: "live",
  practice: "practice",
  "practice-arena": "practice",
  dsa: "practice",
  visualizers: "practice",
  visualizer: "practice",
  build: "build",
  projects: "build",
  career: "career",
  opportunities: "opportunities",
  jobs: "opportunities",
  hackathons: "opportunities",
  mentorship: "opportunities",
  "resume-ats": "career",
  resume: "career",
  assessments: "opportunities",
  certificates: "achievements",
  certifications: "achievements",
  achievements: "achievements",
  badges: "achievements",
  competitions: "career",
  contest: "career",
  contests: "career",
  community: "community",
  feed: "community",
  discussions: "community",
  forum: "community",
  questions: "community",
  applications: "applications",
  saved: "applications",
  ambassador: "home",
  activity: "home",
}

/* Legacy sub-tab extraction for DashboardCareer & Applications */
const CAREER_SUBTAB_MAP: Record<string, string> = {
  jobs: "jobs",
  hackathons: "hackathons",
  mentorship: "mentorship",
  "resume-ats": "resume",
  resume: "resume",
  saved: "saved",
}

export function DashboardWorkspace({ initialData, user }: DashboardWorkspaceProps) {
  const { settings, updateSetting } = useUserSettings()
  const { enrollments: storeEnrollments } = useEnrollments()

  const [profile, setProfile] = useState<any>(initialData?.profile || null)
  const [enrollments, setEnrollments] = useState<any[]>(initialData?.enrollments || [])

  // Unified enrollments across server state and client learning store
  const mergedEnrollments = useMemo(() => {
    const map = new Map<string, any>()
    const addOrMerge = (item: any) => {
      const slug = (item.slug || item.course?.slug || "").toLowerCase()
      const id = (item.id || item.courseId || item.course?.id || "").toLowerCase()
      let matchedKey: string | null = null
      if (slug && map.has(slug)) matchedKey = slug
      else if (id && map.has(id)) matchedKey = id
      else if (slug || id) {
        for (const [k, v] of map.entries()) {
          const vSlug = (v.slug || v.course?.slug || "").toLowerCase()
          const vId = (v.id || v.courseId || v.course?.id || "").toLowerCase()
          if ((slug && (slug === vSlug || slug === vId)) || (id && (id === vSlug || id === vId))) {
            matchedKey = k
            break
          }
        }
      }
      const primaryKey = slug || id
      if (!primaryKey) return
      if (matchedKey) {
        map.set(matchedKey, { ...map.get(matchedKey), ...item })
      } else {
        map.set(primaryKey, item)
      }
    }

    ;(initialData?.enrollments || []).forEach(addOrMerge)
    ;(enrollments || []).forEach(addOrMerge)
    storeEnrollments.forEach(addOrMerge)
    return Array.from(map.values())
  }, [initialData?.enrollments, enrollments, storeEnrollments])

  const [unlockedBadgeIds, setUnlockedBadgeIds] = useState<string[]>(
    initialData?.gamificationStats?.unlockedBadgeIds || []
  )
  const [weeklyActivity] = useState<{ day: string; minutes: number; solved: number }[]>(
    initialData?.weeklyActivity || [
      { day: "Sun", minutes: 0, solved: 0 },
      { day: "Mon", minutes: 0, solved: 0 },
      { day: "Tue", minutes: 0, solved: 0 },
      { day: "Wed", minutes: 0, solved: 0 },
      { day: "Thu", minutes: 0, solved: 0 },
      { day: "Fri", minutes: 0, solved: 0 },
      { day: "Sat", minutes: 0, solved: 0 },
    ]
  )
  const [activeTab, setActiveTab] = useState<DashboardTab>("home")
  const [activeSubTab, setActiveSubTab] = useState<string | undefined>(undefined)
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false)
  const [searchDialogOpen, setSearchDialogOpen] = useState(false)
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false)
  const profileDropdownRef = useRef<HTMLDivElement>(null)

  // Close dropdown on outside click or Escape
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (profileDropdownRef.current && !profileDropdownRef.current.contains(e.target as Node)) {
        setProfileDropdownOpen(false)
      }
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setProfileDropdownOpen(false)
    }
    document.addEventListener("mousedown", handleClickOutside)
    document.addEventListener("keydown", handleKeyDown)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
      document.removeEventListener("keydown", handleKeyDown)
    }
  }, [])

  const handleSwitchTab = (tab: DashboardTab, subTab?: string) => {
    setActiveTab(tab)
    setActiveSubTab(subTab)
    setMobileSidebarOpen(false)
    setProfileDropdownOpen(false)
    if (typeof window !== "undefined") {
      try {
        const url = new URL(window.location.href)
        if (tab === "applications" && subTab === "saved") {
          url.searchParams.set("tab", "saved")
        } else {
          url.searchParams.set("tab", tab)
        }
        window.history.pushState({}, "", url.toString())
      } catch {}
    }
  }

  // Mobile sidebar: Escape key + scroll lock
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileSidebarOpen(false)
    }
    if (mobileSidebarOpen) {
      window.addEventListener("keydown", handleKeyDown)
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown)
      document.body.style.overflow = ""
    }
  }, [mobileSidebarOpen])

  // Sync user/profile to localStorage for client navigations
  useEffect(() => {
    if (user && typeof window !== "undefined") {
      try {
        localStorage.setItem("asci_auth_user", JSON.stringify(user))
        if (initialData?.profile) {
          localStorage.setItem("asci_auth_profile", JSON.stringify(initialData.profile))
        }
      } catch {}
    }
  }, [user, initialData?.profile])

  // Parse initial tab from URL query params (legacy compat)
  useEffect(() => {
    if (typeof window !== "undefined") {
      const parseTabFromLocation = () => {
        const params = new URLSearchParams(window.location.search)
        const tabParam = params.get("tab")?.toLowerCase()
        if (tabParam) {
          if (tabParam === "saved") {
            setActiveTab("applications")
            setActiveSubTab("saved")
            return
          }
          const mapped =
            LEGACY_TAB_MAP[tabParam] ||
            ([
              "home",
              "courses",
              "live",
              "practice",
              "build",
              "opportunities",
              "career",
              "achievements",
              "community",
              "applications",
            ].includes(tabParam)
              ? (tabParam as DashboardTab)
              : null)

          if (mapped) {
            const sub = CAREER_SUBTAB_MAP[tabParam]
            setActiveTab(mapped)
            setActiveSubTab(sub)
          }
        }
      }

      parseTabFromLocation()
      window.addEventListener("popstate", parseTabFromLocation)
      return () => window.removeEventListener("popstate", parseTabFromLocation)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Real-time XP reward listener
  useEffect(() => {
    const onXpAward = (e: any) => {
      const amount = Number(e.detail?.amount)
      if (amount > 0) {
        setProfile((prev: any) => {
          const updated = { ...prev, xp: (prev?.xp ?? 0) + amount }
          try { localStorage.setItem("asci_auth_profile", JSON.stringify(updated)) } catch {}
          return updated
        })
        // Only call awardUserXpServer if requested (server actions like recordLessonCompletion, claimDailyTask, solvePOTDAction already persist to DB)
        if (e.detail?.syncServer) {
          awardUserXpServer(amount, e.detail?.reason || "Dashboard Activity").catch((err) =>
            console.warn("Error persisting XP:", err)
          )
        }
      }
    }
    window.addEventListener("asci-award-xp", onXpAward)
    return () => window.removeEventListener("asci-award-xp", onXpAward)
  }, [])

  const handleSignOut = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    if (typeof window !== "undefined") {
      try {
        localStorage.removeItem("asci_auth_user")
        localStorage.removeItem("asci_auth_profile")
        sessionStorage.clear()
        document.cookie = "demo_bypass=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;"
      } catch {}
    }
    window.location.href = "/login?switch=true"
  }

  const userName = extractFirstName(profile, user?.user_metadata, user?.email)
  const oauthAvatarUrl = user?.user_metadata?.avatar_url || user?.user_metadata?.picture || null
  const userAvatar = profile?.avatar_url || settings.avatar || oauthAvatarUrl || null

  const handleUpdateName = async (newName: string) => {
    setProfile((prev: any) => ({ ...prev, name: newName }))
    try { await updateUserProfile({ name: newName }) } catch (e) { console.warn("Error updating name:", e) }
  }

  const handleUpdateAvatar = async (newAvatarUrl: string) => {
    setProfile((prev: any) => ({ ...prev, avatar_url: newAvatarUrl }))
    updateSetting("avatar", newAvatarUrl)
    try { await updateUserProfile({ avatar_url: newAvatarUrl }) } catch (e) { console.warn("Error updating avatar:", e) }
  }

  const isMaxClearance = profile?.role === "admin" || profile?.role === "super_admin"
  const rank = profile?.rank || "Recruit"
  const totalXP = profile?.xp ?? 0
  const streak = profile?.streak_count ?? 0
  const currentLevel = Math.max(1, Math.floor(totalXP / 1000) + 1)
  const levelXP = totalXP % 1000
  const levelPercent = Math.min(100, Math.round((levelXP / 1000) * 100))

  const allCurriculumTracksFallback = useMemo(() => {
    return CURRICULUM_COURSES.map((c) => ({
      id: c.slug || c.id,
      slug: c.slug || c.id,
      title: c.title,
      category: c.category,
      difficulty: c.level,
      modules: c.modules?.length || 4,
      duration: c.duration_hours ? `${c.duration_hours}h` : (c.weeks || "Self-Paced"),
      duration_hours: c.duration_hours,
      desc: c.description,
      href: `/courses/${c.slug || c.id}/learn`,
      exploreHref: `/courses/${c.slug || c.id}`,
      image: getCourseCoverImage(c.category, c.slug || c.id, c.title, c.thumbnail_url),
      is_premium: c.is_premium,
      thumbnail_url: c.thumbnail_url,
    }))
  }, [])

  const catalogTracks = useMemo(() => {
    const rawList = (initialData?.catalogTracks && initialData.catalogTracks.length > 0)
      ? initialData.catalogTracks
      : allCurriculumTracksFallback

    return rawList.map((track: any) => {
      const trackSlug = (track.slug || track.id || "").toLowerCase()
      const isEnrolled = mergedEnrollments.some((e: any) => {
        const eSlug = (e.slug || "").toLowerCase()
        const eId = (e.id || "").toLowerCase()
        const eCourseId = (e.courseId || "").toLowerCase()
        return eSlug === trackSlug || eId === trackSlug || eCourseId === trackSlug
      })

      return {
        ...track,
        href: `/courses/${track.slug || track.id}/learn`,
        exploreHref: `/courses/${track.slug || track.id}`,
        image: track.image || getCourseCoverImage(track.category, track.slug || track.id, track.title, track.thumbnail_url),
        enrolled: isEnrolled,
      }
    })
  }, [initialData?.catalogTracks, allCurriculumTracksFallback, mergedEnrollments])

  const router = useRouter()

  const shellNavId: ShellNavId = useMemo(() => {
    switch (activeTab) {
      case "home":
        return "home"
      case "courses":
      case "live":
        return "courses"
      case "practice":
        return "dsa"
      case "build":
        return "projects"
      case "career":
      case "opportunities":
        return "career"
      case "achievements":
        return "certificates"
      case "community":
        return "community"
      case "applications":
        return activeSubTab === "saved" ? "saved" : "applications"
      default:
        return "home"
    }
  }, [activeTab, activeSubTab])

  const handleShellNavSelect = (id: ShellNavId) => {
    switch (id) {
      case "home":
        handleSwitchTab("home")
        break
      case "courses":
      case "learn":
        handleSwitchTab("courses")
        break
      case "dsa":
      case "practice":
        handleSwitchTab("practice")
        break
      case "projects":
      case "build":
      case "discover":
        handleSwitchTab("build")
        break
      case "career":
      case "opportunities":
        handleSwitchTab("career")
        break
      case "certificates":
      case "achievements":
        handleSwitchTab("achievements")
        break
      case "community":
        handleSwitchTab("community")
        break
      case "applications":
        handleSwitchTab("applications")
        break
      case "saved":
        handleSwitchTab("applications", "saved")
        break
      case "notifications":
        router.push("/notifications")
        break
      case "profile":
        router.push("/profile")
        break
      case "settings":
        router.push("/settings")
        break
      case "help":
        router.push("/help")
        break
      default:
        if (id) {
          router.push(`/${id}`)
        }
        break
    }
  }

  const breadcrumbLabels: Record<DashboardTab, string> = {
    home: "Overview",
    courses: "Courses & Curriculum",
    live: "Live Classes",
    practice: "Practice Arena",
    build: "Guided Projects",
    opportunities: "Opportunities",
    career: "Career Center",
    achievements: "Certificates & Achievements",
    community: "Community",
    applications: "Applications",
  }

  return (
    <DashboardShell
      activeNavId={shellNavId}
      onNavSelect={handleShellNavSelect}
      user={{
        name: userName,
        email: user?.email,
        avatar: userAvatar,
        rank: rank,
        xp: totalXP,
        streak: streak,
      }}
      onSignOut={handleSignOut}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: breadcrumbLabels[activeTab] || "Overview" },
      ]}
      contextualAction={
        activeTab === "courses" || activeTab === "live" ? (
          <Button
            size="xs"
            variant={activeTab === "live" ? "primary" : "secondary"}
            onClick={() => handleSwitchTab(activeTab === "live" ? "courses" : "live")}
            className="gap-1.5"
          >
            <Video className="size-3.5" />
            <span>{activeTab === "live" ? "View Courses" : "Live Classes"}</span>
          </Button>
        ) : (
          <Button
            size="xs"
            variant="secondary"
            onClick={() => handleSwitchTab("practice")}
            className="gap-1.5"
          >
            <Code2 className="size-3.5 text-primary" />
            <span>Daily Challenge</span>
          </Button>
        )
      }
    >
      <div className="space-y-6">
        {activeTab === "home" && (
          <DashboardOverview
            userName={userName}
            avatarUrl={userAvatar}
            oauthAvatarUrl={oauthAvatarUrl}
            onUpdateName={handleUpdateName}
            onUpdateAvatar={handleUpdateAvatar}
            onUpdateXp={(newXp) => setProfile((prev: any) => ({ ...prev, xp: newXp }))}
            rank={rank}
            totalXP={totalXP}
            streak={streak}
            currentLevel={currentLevel}
            levelXP={levelXP}
            levelPercent={levelPercent}
            isMaxClearance={isMaxClearance}
            enrollments={mergedEnrollments}
            weeklyActivity={weeklyActivity}
            catalogTracks={catalogTracks}
            recentLogs={initialData?.recentLogs || []}
            activityEvents={initialData?.activityEvents || []}
            unlockedBadgeIds={unlockedBadgeIds}
            onSwitchTab={(tab) => {
              const mapped = LEGACY_TAB_MAP[tab] || (tab as DashboardTab)
              const careerSub = CAREER_SUBTAB_MAP[tab]
              handleSwitchTab(mapped, careerSub)
            }}
          />
        )}

        {activeTab === "courses" && (
          <DashboardCurriculum
            enrollments={mergedEnrollments}
            catalogTracks={catalogTracks}
            onEnrollTrack={(track) => {
              const trackSlug = track.slug || track.id
              if (!enrollments.some((e) => e.id === track.id || e.slug === trackSlug)) {
                setEnrollments((prev) => [
                  ...prev,
                  {
                    id: track.id,
                    title: track.title,
                    slug: trackSlug,
                    progressPercent: 0,
                    lessonsCompleted: 0,
                    totalLessons: (track.modules || 4) * 3,
                    category: track.category,
                    difficulty: track.difficulty,
                  },
                ])
              }
            }}
          />
        )}

        {activeTab === "live" && <DashboardLiveClasses />}

        {activeTab === "practice" && <DashboardPracticeArena />}

        {activeTab === "build" && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-border">
              <div>
                <h2 className="text-xl font-bold tracking-tight text-foreground">
                  Guided Projects
                </h2>
                <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
                  Hands-on engineering capstones and systems to build and showcase in your portfolio.
                </p>
              </div>
              <Badge variant="outline" className="w-fit font-mono text-xs">
                {GUIDED_PROJECTS.length} Projects Available
              </Badge>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {GUIDED_PROJECTS.map((proj) => (
                <ProjectCard
                  key={proj.id}
                  id={proj.id}
                  slug={proj.slug}
                  title={proj.title}
                  description={proj.tagline || proj.problemStatement}
                  category={proj.category}
                  difficulty={proj.difficulty}
                  estimatedHours={proj.estimatedHours}
                  technologies={proj.technologies}
                  milestonesCount={proj.milestones?.length || 3}
                />
              ))}
            </div>
          </div>
        )}

        {activeTab === "opportunities" && (
          <DashboardCareer initialSubTab={(activeSubTab || "jobs") as any} />
        )}

        {activeTab === "career" && (
          <DashboardCareer initialSubTab="resume" />
        )}

        {activeTab === "achievements" && (
          <div className="space-y-8">
            <DashboardCertificates
              enrollments={mergedEnrollments}
              userName={userName}
              onExploreCourses={() => handleSwitchTab("courses")}
            />
            <div className="space-y-4">
              <h2 className="text-lg font-bold text-foreground">Badges & Honors</h2>
              <BadgesShowcase unlockedBadgeIds={unlockedBadgeIds} />
            </div>
          </div>
        )}

        {activeTab === "community" && (
          <CommunityContent embedded />
        )}

        {activeTab === "applications" && (
          <ApplicationsContent
            embedded
            initialTab={activeSubTab === "saved" ? "saved" : "all"}
          />
        )}
      </div>
    </DashboardShell>
  )
}
