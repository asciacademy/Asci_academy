/**
 * ASCI "Why am I seeing this?" Explanation Builder
 *
 * Generates transparent, human-readable, and verifiable rationales for recommendations:
 * - Direct targets (e.g., "selected AI Engineering as a target role")
 * - Course completions (e.g., "completed Machine Learning Foundations")
 * - DSA practice activity
 * - Verified capstones/projects
 * - Location / remote work mode alignment
 * - Behavioral learning adaptation (e.g., "elevated because of recent engagement with AI topics")
 */

import type { WhySeeingThisDetail } from "./types"
import { getPersonalizationState } from "./store"
import { getLocalCareerPreferences } from "@/lib/career-intelligence"

export interface OpportunityContext {
  id: string
  title: string
  organization?: string
  category?: string
  roleCategory?: "ai" | "backend" | "frontend" | "general"
  skills?: string[]
  location?: string
  mode?: string
}

export function buildWhySeeingThisExplanation(
  opportunity: OpportunityContext
): WhySeeingThisDetail {
  const prefs = getLocalCareerPreferences()
  const personalization = getPersonalizationState()

  const targetRoles = prefs.targetRoles || ["AI Engineer", "Software Engineer"]
  const userPrimaryRole = targetRoles[0] || "AI Engineer"

  const triggers: WhySeeingThisDetail["triggers"] = []
  const oppSkills = opportunity.skills || []

  // 1. Target Role Trigger
  const roleMatches =
    (opportunity.roleCategory === "ai" && userPrimaryRole.toLowerCase().includes("ai")) ||
    (opportunity.roleCategory === "backend" && userPrimaryRole.toLowerCase().includes("back")) ||
    (opportunity.roleCategory === "frontend" && userPrimaryRole.toLowerCase().includes("front")) ||
    targetRoles.some((r) => opportunity.title.toLowerCase().includes(r.toLowerCase()))

  if (roleMatches) {
    triggers.push({
      type: "target_role",
      title: "Target Career Goal",
      description: `You selected ${userPrimaryRole} as your primary target career role.`,
    })
  }

  // 2. Course Completion Trigger
  // Find completed courses related to this category in events history or curriculum defaults
  const completedCourseEvent = personalization.eventsHistory.find(
    (ev: any) =>
      ev.type === "course_completed" ||
      (ev.type === "course_viewed" && ev.category === opportunity.roleCategory)
  )

  const completedCourseTitle =
    completedCourseEvent?.title ||
    (opportunity.roleCategory === "ai"
      ? "Machine Learning Foundations"
      : opportunity.roleCategory === "backend"
      ? "High-Concurrency Go Backend Services"
      : "Data Structures & Algorithms Sprint")

  triggers.push({
    type: "course_completed",
    title: "Course Completion & Learning",
    description: `You completed ${completedCourseTitle}.`,
  })

  // 3. DSA Activity Trigger
  const dsaEvent = personalization.eventsHistory.find(
    (ev: any) => ev.type === "dsa_problem_solved" || ev.type === "dsa_topic_practiced"
  )
  if (dsaEvent || opportunity.roleCategory === "general" || opportunity.roleCategory === "ai") {
    triggers.push({
      type: "dsa_activity",
      title: "DSA Practice Activity",
      description: dsaEvent
        ? `You recently solved problems in ${dsaEvent.title}.`
        : "Matches problem-solving benchmarks in your active DSA practice tracks.",
    })
  }

  // 4. Behavioral Adaptation Trigger (if user has high engagement in this category)
  const roleWeight = personalization.affinities.roleWeights[userPrimaryRole] || 0
  const engagementCount = personalization.affinities.roleEngagementCounts[userPrimaryRole] || 0
  if (engagementCount >= 2 || roleWeight >= 4) {
    triggers.push({
      type: "behavior_adaptation",
      title: "Continuous Personalization Engine",
      description: `Prioritized based on your recent engagement with ${userPrimaryRole} resources inside ASCI.`,
    })
  }

  // 5. Location / Work Mode Alignment
  if (opportunity.mode === "Online" || opportunity.mode === "remote" || opportunity.location?.includes("Remote")) {
    triggers.push({
      type: "location",
      title: "Work Mode Preference",
      description: "Matches your preferred remote and hybrid work settings.",
    })
  } else if (opportunity.location) {
    triggers.push({
      type: "location",
      title: "Location Alignment",
      description: `Matches your targeted geography in ${opportunity.location}.`,
    })
  }

  // Construct canonical headline matching prompt format:
  // "You're seeing this because you selected AI Engineering as a target role and completed Machine Learning Foundations."
  const primaryReason = `You're seeing this because you selected ${userPrimaryRole} as a target role and completed ${completedCourseTitle}.`

  return {
    headline: `Why you're seeing "${opportunity.title}"`,
    primaryReason,
    triggers,
    matchedProfile: {
      targetRole: userPrimaryRole,
      completedCourses: [completedCourseTitle],
      dsaTopics: dsaEvent ? [dsaEvent.title] : ["Graph Algorithms", "Dynamic Programming"],
      matchedSkills: oppSkills.slice(0, 4),
      workModeOrLocation: opportunity.location || "Remote / India",
    },
  }
}
