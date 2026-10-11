import { describe, it, expect, beforeEach } from "vitest"
import type { Opportunity } from "@/types/opportunities"
import {
  OpportunityPostGenerator,
  resetInMemoryOpportunityPosts,
  getInMemoryOpportunityPosts,
} from "@/lib/intelligence/posts/post-generator"
import {
  OpportunityNotificationEngine,
  resetInMemoryNotifications,
  getInMemoryNotifications,
} from "@/lib/intelligence/notifications/notification-engine"
import { OpportunityVerificationEngine } from "@/lib/intelligence/verification/engine"
import { OpportunityContinuousUpdater } from "@/lib/intelligence/change-detection/updater"
import type { StudentRecommendationProfile } from "@/lib/intelligence/recommendation/types"

describe("ASCI Opportunity Posts and Notifications Engine", () => {
  beforeEach(() => {
    resetInMemoryOpportunityPosts()
    resetInMemoryNotifications()
  })

  const mockOpportunity: Opportunity = {
    id: "opp-ai-hack-2026",
    title: "AI Innovation Challenge 2026",
    slug: "ai-innovation-challenge-2026",
    type: "hackathon",
    mode: "online",
    status: "published",
    verification_status: "verified",
    skills: ["Python", "AI", "Cloud"],
    technologies: ["FastAPI", "PyTorch"],
    categories: ["Artificial Intelligence"],
    prize_pool: 500000,
    prize_pool_currency: "INR",
    eligibility: "Students & developers",
    registration_deadline: "2026-10-15T23:59:59Z",
    organizer: {
      id: "org-1",
      name: "Example Corp",
      slug: "example-corp",
    },
    source: {
      id: "src-1",
      name: "Devpost",
      slug: "devpost",
    },
    source_url: "https://devpost.com/hackathons/ai-innovation-challenge-2026",
    version_number: 1,
  }

  const mockStudentPythonAI: StudentRecommendationProfile = {
    userId: "student-python-dev-1",
    name: "Aarav Sharma",
    skills: ["Python", "AI", "Machine Learning", "FastAPI"],
    technologies: ["PyTorch", "Next.js"],
    courseProgress: [
      {
        courseSlug: "python-architect",
        title: "Python for Z — Architect Edition",
        progressPercent: 75,
      },
    ],
    learningPaths: ["Artificial Intelligence & ML"],
    interests: ["Artificial Intelligence", "Hackathons"],
    previousBookmarks: [],
    previousApplications: [],
    preferredTypes: ["hackathon", "internship"],
    careerGoals: ["AI/ML Engineer"],
  }

  const mockStudentFrontend: StudentRecommendationProfile = {
    userId: "student-frontend-2",
    name: "Priya Nair",
    skills: ["Figma", "UI Design", "CSS"],
    technologies: ["Tailwind", "HTML"],
    courseProgress: [],
    learningPaths: ["Frontend Design"],
    interests: ["Design Systems"],
    previousBookmarks: [],
    previousApplications: [],
    preferredTypes: ["job"],
    careerGoals: ["UI/UX Designer"],
  }

  describe("1. Automatic Post Generation from Verified Facts", () => {
    it("extracts verified facts without copying the source page verbatim", () => {
      const facts = OpportunityPostGenerator.extractFacts(mockOpportunity)

      expect(facts.title).toBe("AI Innovation Challenge 2026")
      expect(facts.organizer).toBe("Example Corp")
      expect(facts.type).toBe("hackathon")
      expect(facts.deadline).toBe("2026-10-15T23:59:59Z")
      expect(facts.prize_or_benefit).toBe("₹5L+ prizes")
      expect(facts.eligibility).toBe("Students & developers")
      expect(facts.skills).toEqual(["Python", "AI", "Cloud"])
      expect(facts.cta_text).toBe("View Opportunity")
      expect(facts.cta_href).toBe("/opportunities/ai-innovation-challenge-2026")
    })

    it("generates concise copy matching the required ASCI feed format", () => {
      const facts = OpportunityPostGenerator.extractFacts(mockOpportunity)
      const copy = OpportunityPostGenerator.generatePostCopy(facts)

      // Expected format:
      // 🔥 New AI Hackathon
      // AI Innovation Challenge 2026
      // Hosted by Example Corp
      // ₹5L+ prizes
      // Students & developers
      // Registration closes Oct 15
      // Skills:
      // Python · AI · Cloud
      // [View Opportunity]
      expect(copy).toContain("🔥 New AI Hackathon")
      expect(copy).toContain("AI Innovation Challenge 2026")
      expect(copy).toContain("Hosted by Example Corp")
      expect(copy).toContain("₹5L+ prizes")
      expect(copy).toContain("Students & developers")
      expect(copy).toContain("Registration closes Oct 15")
      expect(copy).toContain("Skills:\nPython · AI · Cloud")
      expect(copy).toContain("[View Opportunity]")
    })

    it("stores comprehensive auditability records so admins can trace why a post was generated", async () => {
      const result = await OpportunityPostGenerator.generatePostForOpportunity(mockOpportunity, {
        persist: false,
      })

      expect(result.post).toBeDefined()
      expect(result.post.opportunity_id).toBe("opp-ai-hack-2026")
      expect(result.post.post_type).toBe("new_opportunity")

      // Audit fields verification
      expect(result.post.generated_by).toBe("asci_post_generator_v1")
      expect(result.post.generation_time).toBeDefined()
      expect(result.post.source_opportunity.id).toBe("opp-ai-hack-2026")
      expect(result.post.source_opportunity.title).toBe("AI Innovation Challenge 2026")
      expect(result.post.facts_used.prize_or_benefit).toBe("₹5L+ prizes")
      expect(result.post.facts_used.skills).toEqual(["Python", "AI", "Cloud"])

      // Verifies post is available in feed store
      const allPosts = getInMemoryOpportunityPosts()
      expect(allPosts.length).toBe(1)
      expect(allPosts[0].id).toBe(result.post.id)
    })
  })

  describe("2. Automatic Update Posts for Significant Changes", () => {
    it("generates '🔄 Deadline extended' post for significant deadline extensions", async () => {
      const updatedOpp: Opportunity = {
        ...mockOpportunity,
        registration_deadline: "2026-10-25T23:59:59Z",
        version_number: 2,
      }

      const diffResult = {
        opportunityId: mockOpportunity.id,
        hasChanges: true,
        hasImportantChanges: true,
        changedFields: ["deadline" as const],
        importantChanges: ["deadline_extended" as const],
        diffs: {
          registration_deadline: {
            field: "deadline" as const,
            before: "2026-10-15T23:59:59Z",
            after: "2026-10-25T23:59:59Z",
            isImportant: true,
            changeType: "deadline_extended" as const,
            priority: "high" as const,
            humanReadable: "Registration deadline extended to Oct 25 (was Oct 15)",
            current: "2026-10-25T23:59:59Z",
            previous: "2026-10-15T23:59:59Z",
          } as any,
        },
        previousVersionNumber: 1,
        newVersionNumber: 2,
        summary: "Registration deadline extended to Oct 25 (was Oct 15)",
      }

      const isSig = OpportunityPostGenerator.isSignificantChange(diffResult)
      expect(isSig).toBe(true)

      const updatePostResult = await OpportunityPostGenerator.generateUpdatePost(
        updatedOpp,
        diffResult,
        { persist: false }
      )

      expect(updatePostResult).not.toBeNull()
      expect(updatePostResult!.post.post_type).toBe("deadline_extended")
      expect(updatePostResult!.post.content).toContain("🔄 Deadline Extended")
      expect(updatePostResult!.post.content).toContain("Registration deadline extended to Oct 25 (was Oct 15)")
    })

    it("does NOT create posts for trivial metadata changes", async () => {
      const trivialDiff = {
        opportunityId: mockOpportunity.id,
        hasChanges: true,
        hasImportantChanges: false,
        changedFields: ["description" as const],
        importantChanges: [],
        diffs: {
          description: {
            field: "description" as const,
            before: "Old minor description text",
            after: "Old minor description text with slight typo fix",
            isImportant: false,
            changeType: "content_updated" as const,
            priority: "low" as const,
            humanReadable: "Description updated",
          },
        },
        previousVersionNumber: 1,
        newVersionNumber: 2,
        summary: "Description updated",
      }

      const isSig = OpportunityPostGenerator.isSignificantChange(trivialDiff)
      expect(isSig).toBe(false)

      const updatePostResult = await OpportunityPostGenerator.generateUpdatePost(
        mockOpportunity,
        trivialDiff,
        { persist: false }
      )

      expect(updatePostResult).toBeNull()
    })
  })

  describe("3. User Notifications & Relevance Filtering", () => {
    it("notifies users when an opportunity is genuinely relevant to their skills", async () => {
      const candidates = [mockStudentPythonAI, mockStudentFrontend]

      const dispatchResult = await OpportunityNotificationEngine.notifyRelevantUsersForNewOpportunity(
        mockOpportunity,
        candidates,
        { persist: false }
      )

      // Only Aarav (Python/AI student) is notified, Priya (Frontend) is spared from irrelevant spam
      expect(dispatchResult.sentCount).toBe(1)
      expect(dispatchResult.notifications.length).toBe(1)
      expect(dispatchResult.notifications[0].user_id).toBe("student-python-dev-1")
      expect(dispatchResult.notifications[0].title).toBe("New AI hackathon matches your skills")
      expect(dispatchResult.notifications[0].message).toContain("AI Innovation Challenge 2026")
      expect(dispatchResult.notifications[0].message).toContain("Registration closes Oct 15")
    })

    it("respects user notification preferences to avoid unwanted notifications", async () => {
      // User disables skill match notifications
      await OpportunityNotificationEngine.updatePreferences(
        mockStudentPythonAI.userId!,
        { notify_skill_matches: false },
        { persist: false }
      )

      const dispatchResult = await OpportunityNotificationEngine.notifyRelevantUsersForNewOpportunity(
        mockOpportunity,
        [mockStudentPythonAI],
        { persist: false }
      )

      expect(dispatchResult.sentCount).toBe(0)
      expect(dispatchResult.skippedPreferenceCount).toBe(1)
    })

    it("notifies bookmarked users when saved opportunity deadline changes", async () => {
      const bookmarkedUsers = ["student-python-dev-1", "student-frontend-2"]

      const diffResult = {
        opportunityId: mockOpportunity.id,
        hasChanges: true,
        hasImportantChanges: true,
        changedFields: ["deadline" as const],
        importantChanges: ["deadline_extended" as const],
        diffs: {
          registration_deadline: {
            field: "deadline" as const,
            before: "2026-10-15T23:59:59Z",
            after: "2026-10-25T23:59:59Z",
            isImportant: true,
            changeType: "deadline_extended" as const,
            priority: "high" as const,
            humanReadable: "Registration deadline extended",
            current: "2026-10-25T23:59:59Z",
            previous: "2026-10-15T23:59:59Z",
          } as any,
        },
        previousVersionNumber: 1,
        newVersionNumber: 2,
        summary: "Registration deadline extended",
      }

      const result = await OpportunityNotificationEngine.notifySavedOpportunityChange(
        mockOpportunity,
        diffResult,
        bookmarkedUsers,
        { persist: false }
      )

      expect(result.sentCount).toBe(2)
      expect(result.notifications[0].title).toBe("Your saved opportunity deadline changed")
      expect(result.notifications[0].message).toContain("updated to Oct 25")
    })

    it("notifies bookmarked users when an opportunity deadline closes tomorrow", async () => {
      const closingTomorrowOpp: Opportunity = {
        ...mockOpportunity,
        registration_deadline: new Date(Date.now() + 18 * 60 * 60 * 1000).toISOString(), // 18 hours away
      }

      const bookmarkedUsers = ["student-python-dev-1"]

      const result = await OpportunityNotificationEngine.notifyApproachingDeadlinesForBookmarks(
        closingTomorrowOpp,
        bookmarkedUsers,
        { persist: false }
      )

      expect(result.sentCount).toBe(1)
      expect(result.notifications[0].title).toBe("A bookmarked opportunity closes tomorrow")
      expect(result.notifications[0].action_text).toBe("Complete Application")
    })

    it("enforces anti-spam daily quota limits to prevent notification fatigue", async () => {
      const userId = "student-rate-limit-test"

      // Set user preference to max 2 notifications per day
      await OpportunityNotificationEngine.updatePreferences(
        userId,
        { max_notifications_per_day: 2 },
        { persist: false }
      )

      // Deliver 2 non-urgent notifications
      await OpportunityNotificationEngine.deliverNotification(
        {
          user_id: userId,
          title: "Update 1",
          message: "First notification",
          notification_type: "new_match",
          action_href: "/opportunities",
          action_text: "View",
        },
        { persist: false }
      )

      await OpportunityNotificationEngine.deliverNotification(
        {
          user_id: userId,
          title: "Update 2",
          message: "Second notification",
          notification_type: "new_match",
          action_href: "/opportunities",
          action_text: "View",
        },
        { persist: false }
      )

      // Try delivering 3rd non-urgent match notification
      const profile: StudentRecommendationProfile = {
        ...mockStudentPythonAI,
        userId,
      }

      const thirdDispatch = await OpportunityNotificationEngine.notifyRelevantUsersForNewOpportunity(
        mockOpportunity,
        [profile],
        { persist: false }
      )

      expect(thirdDispatch.sentCount).toBe(0)
      expect(thirdDispatch.skippedSpamCount).toBe(1)
    })
  })

  describe("4. End-to-End Pipeline Verification", () => {
    it("completes the verification pipeline from Verified Opportunity -> Post Generator -> ASCI Feed -> Relevant Users", async () => {
      const candidates = [mockStudentPythonAI, mockStudentFrontend]

      const pubResult = await OpportunityVerificationEngine.publishVerifiedOpportunity(
        mockOpportunity,
        {
          candidateProfiles: candidates,
          persist: false,
        }
      )

      expect(pubResult.published).toBe(true)
      expect(mockOpportunity.status).toBe("published")
      expect(mockOpportunity.verification_status).toBe("verified")

      // Post generated and available in feed
      expect(pubResult.postResult).toBeDefined()
      expect(pubResult.postResult?.post.title).toBe("AI Innovation Challenge 2026")
      expect(pubResult.postResult?.audit.generated_by).toBe("asci_post_generator_v1")

      // Notification sent to relevant user
      expect(pubResult.notificationResult).toBeDefined()
      expect(pubResult.notificationResult?.sentCount).toBe(1)
      expect(pubResult.notificationResult?.notifications[0].user_id).toBe("student-python-dev-1")
    })

    it("completes continuous change updater with automatic update post and bookmark notification", async () => {
      const initialOpp = { ...mockOpportunity }
      const incomingUpdate: Partial<Opportunity> = {
        registration_deadline: "2026-11-01T23:59:59Z",
      }

      const updateResult = await OpportunityContinuousUpdater.processIncomingUpdate(
        initialOpp,
        incomingUpdate,
        {
          bookmarkedUserIds: ["student-python-dev-1"],
          changeSource: "verified_organizer_update",
        }
      )

      expect(updateResult.success).toBe(true)
      expect(updateResult.updated).toBe(true)
      expect(updateResult.newVersionNumber).toBe(2)

      // Update post created
      expect(updateResult.updatePost).toBeDefined()
      expect(updateResult.updatePost?.post_type).toBe("deadline_extended")
      expect(updateResult.updatePost?.content).toContain("🔄 Deadline Extended")

      // Bookmarked student notified
      expect(updateResult.notificationResult).toBeDefined()
      expect(updateResult.notificationResult?.sentCount).toBe(1)
      expect(updateResult.notificationResult?.notifications[0].title).toBe("Your saved opportunity deadline changed")
    })
  })
})
