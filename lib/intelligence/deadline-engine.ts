/**
 * ASCI Academy — Phase 5: Deadline & Expiration Intelligence Engine
 * 
 * Automatically detects:
 * - registration deadline
 * - application deadline
 * - submission deadline
 * - interview date
 * 
 * Surfaces urgent deadlines and enforces expiration policy:
 * - When deadline passes: mark expired.
 * - Do NOT recommend expired opportunities.
 */

import type { Opportunity, AsciOpportunityModel } from "@/types/opportunities"

export interface DetectedDeadlines {
  primaryDeadline: string | null
  primaryType: "registration" | "application" | "submission" | "interview"
  registrationDeadline: string | null
  applicationDeadline: string | null
  submissionDeadline: string | null
  interviewDate: string | null
  isUrgent: boolean
  isApproaching: boolean
  isExpired: boolean
  countdownText: string
  hoursRemaining: number | null
  daysRemaining: number | null
}

export class DeadlineEngine {
  /**
   * Extracts and categorizes all deadlines from opportunity data or text.
   */
  public static extractDeadlines(
    opp: Partial<Opportunity | AsciOpportunityModel> & {
      deadlines?: {
        registration_deadline?: string | null
        application_deadline?: string | null
        submission_deadline?: string | null
        interview_date?: string | null
      }
    }
  ): DetectedDeadlines {
    const registration =
      opp.deadlines?.registration_deadline ||
      ("registration_deadline" in opp ? opp.registration_deadline : null) ||
      null

    const application =
      opp.deadlines?.application_deadline ||
      ("application_deadline" in opp ? (opp as any).application_deadline : null) ||
      null

    const submission =
      opp.deadlines?.submission_deadline ||
      ("submission_deadline" in opp ? (opp as any).submission_deadline : null) ||
      null

    const interview =
      opp.deadlines?.interview_date ||
      ("interview_date" in opp ? (opp as any).interview_date : null) ||
      null

    // Fallback to generic `deadline` property on AsciOpportunityModel
    const genericDeadline = "deadline" in opp ? (opp as any).deadline : null

    // Determine the most immediate active deadline
    const now = Date.now()
    const candidates: Array<{
      date: string
      type: "registration" | "application" | "submission" | "interview"
    }> = []

    if (registration) candidates.push({ date: registration, type: "registration" })
    if (application) candidates.push({ date: application, type: "application" })
    if (submission) candidates.push({ date: submission, type: "submission" })
    if (interview) candidates.push({ date: interview, type: "interview" })
    if (candidates.length === 0 && genericDeadline) {
      candidates.push({ date: genericDeadline, type: "application" })
    }

    if (candidates.length === 0) {
      return {
        primaryDeadline: null,
        primaryType: "application",
        registrationDeadline: registration,
        applicationDeadline: application,
        submissionDeadline: submission,
        interviewDate: interview,
        isUrgent: false,
        isApproaching: false,
        isExpired: false,
        countdownText: "No deadline specified",
        hoursRemaining: null,
        daysRemaining: null,
      }
    }

    // Sort to find the earliest relevant deadline
    const sorted = candidates.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    // Prefer the first unexpired deadline, or the closest one
    const unexpired = sorted.find((c) => new Date(c.date).getTime() > now)
    const activeCandidate = unexpired || sorted[0]

    const targetDate = new Date(activeCandidate.date).getTime()
    const diffMs = targetDate - now
    const isExpired = diffMs <= 0

    const hoursRemaining = isExpired ? 0 : Math.floor(diffMs / (1000 * 60 * 60))
    const daysRemaining = isExpired ? 0 : Math.floor(diffMs / (1000 * 60 * 60 * 24))

    const isUrgent = !isExpired && hoursRemaining <= 72 // within 3 days
    const isApproaching = !isExpired && daysRemaining <= 7 // within 1 week

    let countdownText = ""
    if (isExpired) {
      countdownText = "Deadline passed · Expired"
    } else if (hoursRemaining < 24) {
      countdownText = `Closes in ${hoursRemaining} hour${hoursRemaining === 1 ? "" : "s"}`
    } else if (daysRemaining === 1) {
      countdownText = "Closes tomorrow"
    } else if (daysRemaining <= 7) {
      countdownText = `Closes in ${daysRemaining} days`
    } else {
      const d = new Date(targetDate)
      countdownText = `Closes ${d.toLocaleDateString("en-IN", { month: "short", day: "numeric" })}`
    }

    return {
      primaryDeadline: activeCandidate.date,
      primaryType: activeCandidate.type,
      registrationDeadline: registration,
      applicationDeadline: application,
      submissionDeadline: submission,
      interviewDate: interview,
      isUrgent,
      isApproaching,
      isExpired,
      countdownText,
      hoursRemaining,
      daysRemaining,
    }
  }

  /**
   * Evaluates if an opportunity has expired.
   */
  public static isExpired(opp: Partial<Opportunity | AsciOpportunityModel>): boolean {
    if (opp.status === "expired" || ("is_expired" in opp && opp.is_expired)) {
      return true
    }
    const deadlines = this.extractDeadlines(opp)
    return deadlines.isExpired
  }

  /**
   * Returns a copy with updated expiration status if the deadline has passed.
   */
  public static markExpiredIfPassed<T extends Opportunity | AsciOpportunityModel>(opp: T): T {
    const expired = this.isExpired(opp)
    if (!expired) return opp

    return {
      ...opp,
      status: "expired",
      ...("is_expired" in opp ? { is_expired: true } : {}),
    } as T
  }

  /**
   * Filters out expired opportunities so they are never recommended or surfaced actively.
   */
  public static filterActiveOnly<T extends Opportunity | AsciOpportunityModel>(opportunities: T[]): T[] {
    return opportunities.filter((opp) => !this.isExpired(opp))
  }
}
