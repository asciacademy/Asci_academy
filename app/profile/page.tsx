import { redirect } from "next/navigation"
import { createClient } from "@/utils/supabase/server"
import { getUserGamificationStats } from "@/app/actions/gamification"
import { getUserEnrollmentsWithProgress } from "@/app/actions/user"
import { getUserCertificatesAction } from "@/app/actions/certificates"
import { extractFirstName } from "@/lib/user-utils"
import { StudentProfileView } from "@/components/profile/student-profile-view"
import { resolveStudentProfile } from "@/lib/student-profile-data"
import type { Metadata } from "next"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "Student Profile & Career Proof | ASCI",
  description: "Verified student identity, production portfolio, learning record, and accredited credentials.",
}

interface ProfilePageProps {
  searchParams?: Promise<{
    tab?: string
  }>
}

export default async function ProfilePage({ searchParams }: ProfilePageProps) {
  const params = searchParams ? await searchParams : {}
  const tabParam = params?.tab
  let initialTab: any = "overview"
  if (tabParam === "achievements") initialTab = "achievements"
  else if (tabParam === "certificates") initialTab = "certificates"
  else if (tabParam === "skills") initialTab = "skills"
  else if (tabParam === "projects") initialTab = "projects"
  else if (tabParam === "activity") initialTab = "activity"
  else if (tabParam === "career" || tabParam === "resume") initialTab = "career"

  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    const dest = tabParam ? `/profile?tab=${encodeURIComponent(tabParam)}` : "/profile"
    redirect(`/login?next=${encodeURIComponent(dest)}`)
  }

  // Fetch profile, career profile, gamification stats, enrollments, certificates, and external links concurrently
  const [profileRes, careerProfileRes, gamificationStats, enrollments, userCertificates, atsResumeRes] = await Promise.all([
    supabase
      .from("profiles")
      .select("*")
      .eq("id", user.id)
      .maybeSingle(),
    supabase
      .from("career_profiles")
      .select("*")
      .eq("user_id", user.id)
      .maybeSingle(),
    getUserGamificationStats(user.id).catch(() => null),
    getUserEnrollmentsWithProgress().catch(() => []),
    getUserCertificatesAction().catch(() => []),
    supabase
      .from("ats_resumes")
      .select("github_url, linkedin_url")
      .eq("user_id", user.id)
      .maybeSingle(),
  ])

  let profileData = profileRes?.data

  if (!profileData) {
    const meta = user.user_metadata || {}
    const defaultName = extractFirstName(null, meta, user.email)
    const avatarUrl = meta.avatar_url || meta.picture || null
    const usernameSlug = user.email?.split("@")[0]?.toLowerCase().replace(/[^a-z0-9_]/g, "") || "scholar"

    try {
      const { data: createdProfile } = await supabase
        .from("profiles")
        .insert({
          id: user.id,
          email: user.email,
          name: defaultName,
          avatar_url: avatarUrl,
          role: "user",
          xp: 0,
          streak_count: 0,
          rank: "Recruit",
          bio: "",
          username: usernameSlug,
          is_public: true,
        })
        .select()
        .maybeSingle()

      profileData = createdProfile
    } catch (e) {
      console.warn("Could not insert profile row, using fallback profile object:", e)
    }

    if (!profileData) {
      profileData = {
        id: user.id,
        email: user.email,
        name: defaultName,
        avatar_url: avatarUrl,
        role: "user",
        xp: 0,
        streak_count: 0,
        rank: "Recruit",
        bio: "",
        username: usernameSlug,
        is_public: true,
      }
    }
  }

  const careerData = careerProfileRes?.data
  const atsData = atsResumeRes?.data

  const resolvedProfile = {
    ...profileData,
    headline:
      careerData?.headline ||
      (profileData?.bio
        ? profileData.bio.includes("—")
          ? profileData.bio.split("—")[0].trim()
          : profileData.bio
        : "Scholar @ ASCI"),
    career_goal: careerData?.career_goals?.[0] || profileData?.career_goal,
    current_path: profileData?.current_path || "Engineering Track",
    github_url: atsData?.github_url || careerData?.github_url || profileData?.github_url || "",
    linkedin_url: atsData?.linkedin_url || careerData?.linkedin_url || profileData?.linkedin_url || "",
    portfolio_url: careerData?.resume_url || profileData?.portfolio_url || "",
    skills: careerData?.skills || profileData?.skills || [],
    xp: gamificationStats?.totalXp ?? profileData?.xp ?? 0,
    streak_count: gamificationStats?.streakCount ?? profileData?.streak_count ?? profileData?.streak ?? 0,
    rank: gamificationStats?.rank || profileData?.rank || "Scholar",
  }

  const studentProfile = resolveStudentProfile(
    resolvedProfile,
    user,
    gamificationStats,
    enrollments || [],
    userCertificates || []
  )

  return (
    <StudentProfileView
      initialProfile={studentProfile}
      initialCareerProfile={careerProfileRes?.data || null}
      isOwner={true}
      initialTab={initialTab}
    />
  )
}
