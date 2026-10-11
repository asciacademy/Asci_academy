import { createClient } from "@/utils/supabase/server"
import type {
  Opportunity,
  OpportunityNotification,
  OpportunityNotificationPreferences,
  OpportunityNotificationType,
  OpportunityType,
  NotificationDispatchResult,
} from "@/types/opportunities"
import type { OpportunityDiffResult } from "../change-detection/types"
import { OpportunityMatchingEngine } from "../recommendation/matching-engine"
import type { StudentRecommendationProfile } from "../recommendation/types"
import { formatConciseDate } from "../posts/post-generator"

// In-memory fallback repositories for unit testing and offline execution
const inMemoryNotifications = new Map<string, OpportunityNotification>()
const inMemoryPreferences = new Map<string, OpportunityNotificationPreferences>()

export function getInMemoryNotifications(): OpportunityNotification[] {
  return Array.from(inMemoryNotifications.values()).sort(
    (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  )
}

export function resetInMemoryNotifications(): void {
  inMemoryNotifications.clear()
  inMemoryPreferences.clear()
}

export interface NotificationEngineOptions {
  supabase?: any
  currentTime?: Date | string
  persist?: boolean
}

/**
 * ASCI Intelligent Opportunity Notification Engine.
 *
 * Implements targeted, preference-aware, anti-spam notifications:
 * - Only notifies users when an opportunity is genuinely relevant (score >= 45/100 or matching skills)
 * - Directly handles saved/bookmarked opportunity deadline changes ("Your saved opportunity deadline changed")
 * - Sweeps bookmarked opportunities approaching cutoff ("A bookmarked opportunity closes tomorrow")
 * - Enforces daily caps and anti-spam frequency guards (max_notifications_per_day)
 * - Respects granular user notification preferences
 */
export class OpportunityNotificationEngine {
  public static readonly DEFAULT_MAX_NOTIFICATIONS_PER_DAY = 3

  /**
   * Return baseline default preferences for a user.
   */
  public static getDefaultPreferences(userId: string): OpportunityNotificationPreferences {
    return {
      user_id: userId,
      notify_skill_matches: true,
      notify_bookmark_deadline_approaching: true,
      notify_bookmark_deadline_changed: true,
      notify_new_internships: true,
      notify_new_hackathons: true,
      notify_new_competitions: true,
      notify_new_jobs: true,
      max_notifications_per_day: this.DEFAULT_MAX_NOTIFICATIONS_PER_DAY,
    }
  }

  /**
   * Fetch notification preferences for a user, falling back to defaults if not configured.
   */
  public static async getPreferences(
    userId: string,
    options: NotificationEngineOptions = {}
  ): Promise<OpportunityNotificationPreferences> {
    if (inMemoryPreferences.has(userId)) {
      return inMemoryPreferences.get(userId)!
    }

    let supabase = options.supabase
    if (!supabase) {
      try {
        supabase = await createClient()
      } catch {
        supabase = null
      }
    }

    if (supabase) {
      try {
        const { data, error } = await supabase
          .from("opportunity_notification_preferences")
          .select("*")
          .eq("user_id", userId)
          .maybeSingle()

        if (!error && data) {
          inMemoryPreferences.set(userId, data)
          return data as OpportunityNotificationPreferences
        }
      } catch {
        // Fall back to default
      }
    }

    const defaultPrefs = this.getDefaultPreferences(userId)
    inMemoryPreferences.set(userId, defaultPrefs)
    return defaultPrefs
  }

  /**
   * Update and persist notification preferences for a user.
   */
  public static async updatePreferences(
    userId: string,
    updates: Partial<OpportunityNotificationPreferences>,
    options: NotificationEngineOptions = {}
  ): Promise<OpportunityNotificationPreferences> {
    const current = await this.getPreferences(userId, options)
    const updated: OpportunityNotificationPreferences = {
      ...current,
      ...updates,
      user_id: userId,
      updated_at: new Date().toISOString(),
    }

    inMemoryPreferences.set(userId, updated)

    let supabase = options.supabase
    if (!supabase) {
      try {
        supabase = await createClient()
      } catch {
        supabase = null
      }
    }

    if (supabase) {
      try {
        await supabase
          .from("opportunity_notification_preferences")
          .upsert(updated, { onConflict: "user_id" })
      } catch (err) {
        console.warn(`[OpportunityNotificationEngine] Failed to persist preferences for ${userId}:`, err)
      }
    }

    return updated
  }

  /**
   * Count how many notifications a user has received in the last 24 hours.
   */
  public static async getRecentNotificationCount(
    userId: string,
    options: NotificationEngineOptions = {}
  ): Promise<number> {
    const now = options.currentTime ? new Date(options.currentTime).getTime() : Date.now()
    const oneDayAgo = now - 24 * 60 * 60 * 1000

    // Count in-memory
    const memoryCount = Array.from(inMemoryNotifications.values()).filter(
      (n) => n.user_id === userId && new Date(n.created_at).getTime() >= oneDayAgo
    ).length

    let supabase = options.supabase
    if (!supabase) {
      try {
        supabase = await createClient()
      } catch {
        supabase = null
      }
    }

    if (supabase) {
      try {
        const { count, error } = await supabase
          .from("opportunity_notifications")
          .select("id", { count: "exact", head: true })
          .eq("user_id", userId)
          .gte("created_at", new Date(oneDayAgo).toISOString())

        if (!error && count !== null) {
          return Math.max(count, memoryCount)
        }
      } catch {
        // Fallback to in-memory
      }
    }

    return memoryCount
  }

  /**
   * Check if a notification is permitted under user preferences and anti-spam limits.
   */
  public static async isNotificationPermitted(
    userId: string,
    oppType: OpportunityType,
    notificationType: OpportunityNotificationType,
    isUrgent = false,
    options: NotificationEngineOptions = {}
  ): Promise<{ permitted: boolean; reason?: string }> {
    const prefs = await this.getPreferences(userId, options)

    // 1. Preference check
    if (notificationType === "new_match") {
      if (!prefs.notify_skill_matches) {
        return { permitted: false, reason: "Skill match notifications disabled by user" }
      }
      if (oppType === "internship" && !prefs.notify_new_internships) {
        return { permitted: false, reason: "Internship notifications disabled by user" }
      }
      if (oppType === "hackathon" && !prefs.notify_new_hackathons) {
        return { permitted: false, reason: "Hackathon notifications disabled by user" }
      }
      if (oppType === "competition" && !prefs.notify_new_competitions) {
        return { permitted: false, reason: "Competition notifications disabled by user" }
      }
      if (oppType === "job" && !prefs.notify_new_jobs) {
        return { permitted: false, reason: "Job notifications disabled by user" }
      }
    } else if (notificationType === "deadline_changed") {
      if (!prefs.notify_bookmark_deadline_changed) {
        return { permitted: false, reason: "Bookmark deadline change notifications disabled by user" }
      }
    } else if (notificationType === "deadline_approaching") {
      if (!prefs.notify_bookmark_deadline_approaching) {
        return { permitted: false, reason: "Bookmark approaching deadline notifications disabled by user" }
      }
    }

    // 2. Anti-spam daily cap check (urgent notifications like deadline tomorrow bypass this)
    if (!isUrgent) {
      const recentCount = await this.getRecentNotificationCount(userId, options)
      const maxAllowed = prefs.max_notifications_per_day || this.DEFAULT_MAX_NOTIFICATIONS_PER_DAY
      if (recentCount >= maxAllowed) {
        return {
          permitted: false,
          reason: `Daily notification limit reached (${recentCount}/${maxAllowed})`,
        }
      }
    }

    return { permitted: true }
  }

  /**
   * Deliver an individual notification to Supabase and in-memory cache.
   */
  public static async deliverNotification(
    notificationData: Omit<OpportunityNotification, "id" | "created_at" | "is_read">,
    options: NotificationEngineOptions = {}
  ): Promise<OpportunityNotification> {
    const nowIso = options.currentTime
      ? new Date(options.currentTime).toISOString()
      : new Date().toISOString()

    const notification: OpportunityNotification = {
      id: `notif-${Date.now()}-${Math.random().toString(36).substring(2, 8)}`,
      ...notificationData,
      is_read: false,
      created_at: nowIso,
    }

    inMemoryNotifications.set(notification.id, notification)

    if (options.persist !== false) {
      let supabase = options.supabase
      if (!supabase) {
        try {
          supabase = await createClient()
        } catch {
          supabase = null
        }
      }

      if (supabase) {
        try {
          await supabase.from("opportunity_notifications").insert({
            user_id: notification.user_id,
            opportunity_id: notification.opportunity_id,
            post_id: notification.post_id || null,
            title: notification.title,
            message: notification.message,
            notification_type: notification.notification_type,
            action_href: notification.action_href,
            action_text: notification.action_text,
            is_read: false,
            reason: notification.reason || null,
            created_at: notification.created_at,
          })
        } catch (dbErr) {
          console.warn(`[OpportunityNotificationEngine] DB insert warning:`, dbErr)
        }
      }
    }

    return notification
  }

  /**
   * SCENARIO 1: New Opportunity Matching.
   *
   * Only notifies users when the opportunity is genuinely relevant.
   * "New AI hackathon matches your skills"
   * "A new internship matches your profile"
   */
  public static async notifyRelevantUsersForNewOpportunity(
    opp: Opportunity,
    candidateProfiles: StudentRecommendationProfile[],
    options: NotificationEngineOptions = {}
  ): Promise<NotificationDispatchResult> {
    const result: NotificationDispatchResult = {
      recipientCount: 0,
      sentCount: 0,
      skippedSpamCount: 0,
      skippedPreferenceCount: 0,
      notifications: [],
    }

    for (const student of candidateProfiles) {
      if (!student.userId) continue
      result.recipientCount++

      // 1. Evaluate relevance using the transparent matching engine
      const rec = OpportunityMatchingEngine.matchOpportunity(student, opp)

      // Strict relevance gate: Only notify on "Strong match" or score >= 45
      // Avoids noisy alerts for weak or tangential correlations
      const isHighlyRelevant = rec.score >= 45 || rec.matchLabel === "Strong match" || rec.matchLabel === "Matches your skills"
      if (!isHighlyRelevant) {
        continue
      }

      // 2. Check user preferences and anti-spam quota
      const check = await this.isNotificationPermitted(
        student.userId,
        opp.type,
        "new_match",
        false,
        options
      )

      if (!check.permitted) {
        if (check.reason?.includes("limit reached")) {
          result.skippedSpamCount++
        } else {
          result.skippedPreferenceCount++
        }
        continue
      }

      // 3. Compose personalized concise notification title & message
      let title = "New Opportunity Matches Your Profile"
      const skillsStr = rec.matchDetails.matchedSkills.slice(0, 2).join(" · ")

      if (opp.type === "hackathon") {
        const isAI = (opp.skills || []).some((s) => /ai|machine learning|python|data/i.test(s))
        title = isAI ? "New AI hackathon matches your skills" : "New hackathon matches your skills"
      } else if (opp.type === "internship") {
        title = "A new internship matches your profile"
      } else if (opp.type === "competition") {
        title = "New coding competition matches your skills"
      } else if (opp.type === "job") {
        title = "New career role matches your skills"
      }

      const organizer = opp.organizer?.name || opp.company?.name || "Verified Partner"
      const message = `${opp.title} hosted by ${organizer}.${skillsStr ? ` Aligned with: ${skillsStr}.` : ""} Registration closes ${formatConciseDate(opp.registration_deadline)}.`

      const notif = await this.deliverNotification(
        {
          user_id: student.userId,
          opportunity_id: opp.id,
          title,
          message,
          notification_type: "new_match",
          action_href: `/opportunities/${opp.slug || opp.id}`,
          action_text: "View Opportunity",
          reason: rec.explanation,
        },
        options
      )

      result.sentCount++
      result.notifications.push(notif)
    }

    return result
  }

  /**
   * SCENARIO 2: Saved Opportunity Changes.
   *
   * "Your saved opportunity deadline changed"
   * Only notifies users who have bookmarked/saved the opportunity.
   */
  public static async notifySavedOpportunityChange(
    opp: Opportunity,
    diffResult: OpportunityDiffResult,
    bookmarkedUserIds: string[],
    options: NotificationEngineOptions = {}
  ): Promise<NotificationDispatchResult> {
    const result: NotificationDispatchResult = {
      recipientCount: bookmarkedUserIds.length,
      sentCount: 0,
      skippedSpamCount: 0,
      skippedPreferenceCount: 0,
      notifications: [],
    }

    const deadlineDiff = diffResult.diffs.deadline || (diffResult.diffs as any)?.registration_deadline
    const prizeDiff = diffResult.diffs.prize || (diffResult.diffs as any)?.prize_pool
    const hasDeadlineChange =
      !!deadlineDiff ||
      diffResult.importantChanges.includes("deadline_extended") ||
      diffResult.importantChanges.includes("deadline_shortened")
    const hasPrizeChange =
      !!prizeDiff ||
      diffResult.importantChanges.includes("prize_changed")
    const isCancelled = diffResult.importantChanges.includes("opportunity_cancelled")

    for (const userId of bookmarkedUserIds) {
      const check = await this.isNotificationPermitted(
        userId,
        opp.type,
        "deadline_changed",
        true, // Urgent: user specifically bookmarked this!
        options
      )

      if (!check.permitted) {
        result.skippedPreferenceCount++
        continue
      }

      let title = "Your saved opportunity details updated"
      let message = `Key updates were published for "${opp.title}".`

      if (hasDeadlineChange) {
        const rawDate = deadlineDiff
          ? ((deadlineDiff.after || (deadlineDiff as any).current) as string)
          : opp.registration_deadline
        const newDeadline = formatConciseDate(rawDate as string)
        title = "Your saved opportunity deadline changed"
        message = `The registration deadline for "${opp.title}" was updated to ${newDeadline}.`
      } else if (hasPrizeChange) {
        title = "Your saved opportunity prize pool updated"
        message = `The prize pool for "${opp.title}" has been updated.`
      } else if (isCancelled) {
        title = "Your saved opportunity was cancelled"
        message = `"${opp.title}" has been marked as cancelled by the organizer.`
      }

      const notif = await this.deliverNotification(
        {
          user_id: userId,
          opportunity_id: opp.id,
          title,
          message,
          notification_type: "deadline_changed",
          action_href: `/opportunities/${opp.slug || opp.id}`,
          action_text: "View Opportunity",
          reason: "You saved this opportunity to your bookmarks.",
        },
        options
      )

      result.sentCount++
      result.notifications.push(notif)
    }

    return result
  }

  /**
   * SCENARIO 3: Approaching Deadline Alerts.
   *
   * "A bookmarked opportunity closes tomorrow"
   * Triggers when a saved opportunity's deadline is within 24 to 48 hours.
   */
  public static async notifyApproachingDeadlinesForBookmarks(
    opp: Opportunity,
    bookmarkedUserIds: string[],
    options: NotificationEngineOptions = {}
  ): Promise<NotificationDispatchResult> {
    const result: NotificationDispatchResult = {
      recipientCount: bookmarkedUserIds.length,
      sentCount: 0,
      skippedSpamCount: 0,
      skippedPreferenceCount: 0,
      notifications: [],
    }

    if (!opp.registration_deadline) {
      return result
    }

    const now = options.currentTime ? new Date(options.currentTime).getTime() : Date.now()
    const deadlineMs = new Date(opp.registration_deadline).getTime()
    const diffHours = (deadlineMs - now) / (1000 * 60 * 60)

    // Check if within 24h to 48h window
    if (diffHours < 0 || diffHours > 48) {
      return result
    }

    const deadlineFormatted = formatConciseDate(opp.registration_deadline)
    const isTomorrow = diffHours <= 24

    for (const userId of bookmarkedUserIds) {
      const check = await this.isNotificationPermitted(
        userId,
        opp.type,
        "deadline_approaching",
        true, // Approaching deadline is high priority
        options
      )

      if (!check.permitted) {
        result.skippedPreferenceCount++
        continue
      }

      const title = isTomorrow
        ? "A bookmarked opportunity closes tomorrow"
        : "A bookmarked opportunity deadline is approaching"

      const message = `Registration for "${opp.title}" closes on ${deadlineFormatted}. Submit your application before the deadline.`

      const notif = await this.deliverNotification(
        {
          user_id: userId,
          opportunity_id: opp.id,
          title,
          message,
          notification_type: "deadline_approaching",
          action_href: `/opportunities/${opp.slug || opp.id}`,
          action_text: "Complete Application",
          reason: "You bookmarked this opportunity.",
        },
        options
      )

      result.sentCount++
      result.notifications.push(notif)
    }

    return result
  }

  /**
   * Query notifications for a specific user.
   */
  public static async getUserNotifications(
    userId: string,
    options: {
      unreadOnly?: boolean
      limit?: number
      offset?: number
      supabase?: any
    } = {}
  ): Promise<OpportunityNotification[]> {
    const { unreadOnly = false, limit = 50, offset = 0 } = options

    let supabase = options.supabase
    if (!supabase) {
      try {
        supabase = await createClient()
      } catch {
        supabase = null
      }
    }

    if (supabase) {
      try {
        let query = supabase
          .from("opportunity_notifications")
          .select("*, opportunity:opportunities!opportunity_id(*)")
          .eq("user_id", userId)
          .order("created_at", { ascending: false })
          .range(offset, offset + limit - 1)

        if (unreadOnly) {
          query = query.eq("is_read", false)
        }

        const { data, error } = await query
        if (!error && data && data.length > 0) {
          return data as OpportunityNotification[]
        }
      } catch {
        // Fallback to in-memory
      }
    }

    // In-memory fallback
    const list = Array.from(inMemoryNotifications.values())
      .filter((n) => n.user_id === userId && (!unreadOnly || !n.is_read))
      .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())

    return list.slice(offset, offset + limit)
  }

  /**
   * Mark a notification as read.
   */
  public static async markAsRead(
    notificationId: string,
    userId: string,
    options: NotificationEngineOptions = {}
  ): Promise<boolean> {
    const memoryItem = inMemoryNotifications.get(notificationId)
    if (memoryItem && memoryItem.user_id === userId) {
      memoryItem.is_read = true
    }

    let supabase = options.supabase
    if (!supabase) {
      try {
        supabase = await createClient()
      } catch {
        supabase = null
      }
    }

    if (supabase) {
      try {
        await supabase
          .from("opportunity_notifications")
          .update({ is_read: true })
          .eq("id", notificationId)
          .eq("user_id", userId)
      } catch (err) {
        console.warn(`[OpportunityNotificationEngine] DB mark as read warning:`, err)
      }
    }

    return true
  }

  /**
   * Mark all notifications as read for a user.
   */
  public static async markAllAsRead(
    userId: string,
    options: NotificationEngineOptions = {}
  ): Promise<boolean> {
    for (const n of inMemoryNotifications.values()) {
      if (n.user_id === userId) {
        n.is_read = true
      }
    }

    let supabase = options.supabase
    if (!supabase) {
      try {
        supabase = await createClient()
      } catch {
        supabase = null
      }
    }

    if (supabase) {
      try {
        await supabase
          .from("opportunity_notifications")
          .update({ is_read: true })
          .eq("user_id", userId)
      } catch (err) {
        console.warn(`[OpportunityNotificationEngine] DB mark all as read warning:`, err)
      }
    }

    return true
  }
}
