import type { Opportunity } from "@/types/opportunities"
import type {
  FieldDiffRecord,
  ImportantChangeType,
  OpportunityChangeType,
  OpportunityDiffResult,
  OpportunityUpdateIndicatorData,
  TrackedOpportunityField,
} from "./types"

/**
 * Normalizes text for comparison (strips excessive whitespace, trims).
 */
function normalizeText(text?: string | null): string {
  if (!text) return ""
  return text.trim().replace(/\s+/g, " ")
}

/**
 * Normalizes string arrays (sorts, deduplicates, trims).
 */
function normalizeArray(arr?: string[] | null): string[] {
  if (!Array.isArray(arr)) return []
  return Array.from(new Set(arr.map((item) => item.trim()).filter(Boolean))).sort()
}

/**
 * Parses a date value into an epoch millisecond timestamp or null.
 */
function parseDateEpoch(dateVal?: string | Date | null): number | null {
  if (!dateVal) return null
  const d = new Date(dateVal)
  const time = d.getTime()
  return isNaN(time) ? null : time
}

/**
 * Formats a date for human-readable diff strings.
 */
function formatDateShort(dateVal?: string | null): string {
  if (!dateVal) return "N/A"
  try {
    const d = new Date(dateVal)
    if (isNaN(d.getTime())) return dateVal
    return d.toLocaleDateString("en-IN", { month: "short", day: "numeric", year: "numeric" })
  } catch {
    return dateVal
  }
}

/**
 * Formats currency amount for diff logs.
 */
function formatAmount(amount?: number | null, currency: string = "INR"): string {
  if (!amount || amount <= 0) return "None"
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: currency || "INR",
    maximumFractionDigits: 0,
  }).format(amount)
}

/**
 * ASCI Continuous Opportunity Change Detector.
 *
 * Compares incoming newly discovered/normalized records against the previous
 * published version across 12 required fields and classifies high-priority updates.
 */
export class OpportunityChangeDetector {
  /**
   * Compare previous opportunity against incoming record and compute comprehensive diff.
   */
  public static detectDiff(
    previous: Partial<Opportunity>,
    incoming: Partial<Opportunity>
  ): OpportunityDiffResult {
    const opportunityId = previous.id || incoming.id || "unknown-id"
    const diffs: Partial<Record<TrackedOpportunityField, FieldDiffRecord>> = {}
    const changedFields: TrackedOpportunityField[] = []
    const importantChanges: ImportantChangeType[] = []

    const prevVerNum = previous.version_number ?? 1
    const newVerNum = prevVerNum + 1

    // -----------------------------------------------------------------------
    // 1. TITLE
    // -----------------------------------------------------------------------
    const prevTitle = normalizeText(previous.title)
    const nextTitle = normalizeText(incoming.title)
    if (nextTitle && prevTitle !== nextTitle) {
      diffs.title = {
        field: "title",
        before: previous.title ?? null,
        after: incoming.title ?? null,
        isImportant: false,
        changeType: "title_changed",
        priority: "normal",
        humanReadable: `Title changed from "${previous.title}" to "${incoming.title}"`,
      }
      changedFields.push("title")
    }

    // -----------------------------------------------------------------------
    // 2. DEADLINE (registration_deadline) -> HIGH PRIORITY (Extended / Shortened)
    // -----------------------------------------------------------------------
    const prevDeadlineEpoch = parseDateEpoch(previous.registration_deadline)
    const nextDeadlineEpoch = parseDateEpoch(incoming.registration_deadline)

    if (
      incoming.registration_deadline !== undefined &&
      prevDeadlineEpoch !== nextDeadlineEpoch &&
      nextDeadlineEpoch !== null
    ) {
      let isExtended = false
      let isShortened = false
      let changeType: OpportunityChangeType = "dates_changed"
      let humanReadable = `Deadline updated from ${formatDateShort(previous.registration_deadline)} to ${formatDateShort(incoming.registration_deadline)}`

      if (prevDeadlineEpoch !== null) {
        if (nextDeadlineEpoch > prevDeadlineEpoch) {
          isExtended = true
          changeType = "deadline_extended"
          importantChanges.push("deadline_extended")
          humanReadable = `Deadline extended to ${formatDateShort(incoming.registration_deadline)}`
        } else if (nextDeadlineEpoch < prevDeadlineEpoch) {
          isShortened = true
          changeType = "deadline_shortened"
          importantChanges.push("deadline_shortened")
          humanReadable = `Deadline moved earlier to ${formatDateShort(incoming.registration_deadline)}`
        }
      } else {
        // Was null before, newly specified
        isExtended = true
        changeType = "deadline_extended"
        importantChanges.push("deadline_extended")
        humanReadable = `Deadline set to ${formatDateShort(incoming.registration_deadline)}`
      }

      diffs.deadline = {
        field: "deadline",
        before: previous.registration_deadline ?? null,
        after: incoming.registration_deadline ?? null,
        isImportant: isExtended || isShortened,
        changeType,
        priority: isExtended || isShortened ? "high" : "normal",
        humanReadable,
      }
      changedFields.push("deadline")
    }

    // -----------------------------------------------------------------------
    // 3. START DATE
    // -----------------------------------------------------------------------
    const prevStartEpoch = parseDateEpoch(previous.start_date)
    const nextStartEpoch = parseDateEpoch(incoming.start_date)
    if (incoming.start_date !== undefined && prevStartEpoch !== nextStartEpoch) {
      diffs.start_date = {
        field: "start_date",
        before: previous.start_date ?? null,
        after: incoming.start_date ?? null,
        isImportant: false,
        changeType: "dates_changed",
        priority: "normal",
        humanReadable: `Start date changed from ${formatDateShort(previous.start_date)} to ${formatDateShort(incoming.start_date)}`,
      }
      changedFields.push("start_date")
    }

    // -----------------------------------------------------------------------
    // 4. END DATE
    // -----------------------------------------------------------------------
    const prevEndEpoch = parseDateEpoch(previous.end_date)
    const nextEndEpoch = parseDateEpoch(incoming.end_date)
    if (incoming.end_date !== undefined && prevEndEpoch !== nextEndEpoch) {
      diffs.end_date = {
        field: "end_date",
        before: previous.end_date ?? null,
        after: incoming.end_date ?? null,
        isImportant: false,
        changeType: "dates_changed",
        priority: "normal",
        humanReadable: `End date changed from ${formatDateShort(previous.end_date)} to ${formatDateShort(incoming.end_date)}`,
      }
      changedFields.push("end_date")
    }

    // -----------------------------------------------------------------------
    // 5. PRIZE (prize_pool, prizes) -> HIGH PRIORITY
    // -----------------------------------------------------------------------
    const prevPool = previous.prize_pool ?? null
    const nextPool = incoming.prize_pool ?? null
    const prevPrizesJson = JSON.stringify(previous.prizes ?? [])
    const nextPrizesJson = incoming.prizes ? JSON.stringify(incoming.prizes) : prevPrizesJson

    const poolChanged = incoming.prize_pool !== undefined && prevPool !== nextPool
    const prizesListChanged = incoming.prizes !== undefined && prevPrizesJson !== nextPrizesJson

    if (poolChanged || prizesListChanged) {
      importantChanges.push("prize_changed")
      let desc = "Prizes updated"
      if (poolChanged) {
        desc = `Prize pool updated from ${formatAmount(prevPool, previous.prize_pool_currency)} to ${formatAmount(nextPool, incoming.prize_pool_currency || previous.prize_pool_currency)}`
      }

      diffs.prize = {
        field: "prize",
        before: {
          prize_pool: prevPool,
          currency: previous.prize_pool_currency ?? "INR",
          prizes: previous.prizes ?? [],
        },
        after: {
          prize_pool: nextPool,
          currency: incoming.prize_pool_currency ?? previous.prize_pool_currency ?? "INR",
          prizes: incoming.prizes ?? previous.prizes ?? [],
        },
        isImportant: true,
        changeType: "prize_changed",
        priority: "high",
        humanReadable: desc,
      }
      changedFields.push("prize")
    }

    // -----------------------------------------------------------------------
    // 6. ELIGIBILITY (eligibility, education_requirements, experience) -> HIGH PRIORITY
    // -----------------------------------------------------------------------
    const prevElig = normalizeText(previous.eligibility)
    const nextElig = normalizeText(incoming.eligibility)
    const prevEdu = normalizeArray(previous.education_requirements)
    const nextEdu = incoming.education_requirements
      ? normalizeArray(incoming.education_requirements)
      : prevEdu
    const prevExp = normalizeText(previous.experience_requirements)
    const nextExp = normalizeText(incoming.experience_requirements)

    const eligChanged = incoming.eligibility !== undefined && prevElig !== nextElig
    const eduChanged = incoming.education_requirements !== undefined && prevEdu.join(",") !== nextEdu.join(",")
    const expChanged = incoming.experience_requirements !== undefined && prevExp !== nextExp

    if (eligChanged || eduChanged || expChanged) {
      importantChanges.push("eligibility_changed")
      diffs.eligibility = {
        field: "eligibility",
        before: {
          eligibility: previous.eligibility ?? null,
          education: previous.education_requirements ?? [],
          experience: previous.experience_requirements ?? null,
        },
        after: {
          eligibility: incoming.eligibility ?? previous.eligibility ?? null,
          education: incoming.education_requirements ?? previous.education_requirements ?? [],
          experience: incoming.experience_requirements ?? previous.experience_requirements ?? null,
        },
        isImportant: true,
        changeType: "eligibility_changed",
        priority: "high",
        humanReadable: "Eligibility criteria or education requirements updated",
      }
      changedFields.push("eligibility")
    }

    // -----------------------------------------------------------------------
    // 7. LOCATION
    // -----------------------------------------------------------------------
    const prevLoc = normalizeText(previous.location)
    const nextLoc = normalizeText(incoming.location)
    const prevCity = normalizeText(previous.city)
    const nextCity = normalizeText(incoming.city)

    if (
      (incoming.location !== undefined && prevLoc !== nextLoc) ||
      (incoming.city !== undefined && prevCity !== nextCity)
    ) {
      diffs.location = {
        field: "location",
        before: { location: previous.location ?? null, city: previous.city ?? null },
        after: {
          location: incoming.location ?? previous.location ?? null,
          city: incoming.city ?? previous.city ?? null,
        },
        isImportant: false,
        changeType: "location_changed",
        priority: "normal",
        humanReadable: `Location changed from "${previous.location || 'N/A'}" to "${incoming.location || 'N/A'}"`,
      }
      changedFields.push("location")
    }

    // -----------------------------------------------------------------------
    // 8. MODE
    // -----------------------------------------------------------------------
    if (incoming.mode !== undefined && previous.mode !== incoming.mode) {
      diffs.mode = {
        field: "mode",
        before: previous.mode ?? "online",
        after: incoming.mode,
        isImportant: false,
        changeType: "mode_changed",
        priority: "normal",
        humanReadable: `Mode changed from ${previous.mode} to ${incoming.mode}`,
      }
      changedFields.push("mode")
    }

    // -----------------------------------------------------------------------
    // 9. TEAM SIZE
    // -----------------------------------------------------------------------
    const prevMin = previous.team_size_min ?? 1
    const nextMin = incoming.team_size_min ?? prevMin
    const prevMax = previous.team_size_max ?? 1
    const nextMax = incoming.team_size_max ?? prevMax

    if (
      (incoming.team_size_min !== undefined && prevMin !== nextMin) ||
      (incoming.team_size_max !== undefined && prevMax !== nextMax)
    ) {
      diffs.team_size = {
        field: "team_size",
        before: { min: prevMin, max: prevMax },
        after: { min: nextMin, max: nextMax },
        isImportant: false,
        changeType: "team_size_changed",
        priority: "normal",
        humanReadable: `Team size requirement changed from ${prevMin}–${prevMax} to ${nextMin}–${nextMax}`,
      }
      changedFields.push("team_size")
    }

    // -----------------------------------------------------------------------
    // 10. APPLICATION URL -> HIGH PRIORITY
    // -----------------------------------------------------------------------
    const prevRegUrl = normalizeText(previous.registration_url)
    const nextRegUrl = normalizeText(incoming.registration_url)

    if (incoming.registration_url !== undefined && nextRegUrl && prevRegUrl !== nextRegUrl) {
      importantChanges.push("application_link_changed")
      diffs.application_url = {
        field: "application_url",
        before: previous.registration_url ?? null,
        after: incoming.registration_url,
        isImportant: true,
        changeType: "application_link_changed",
        priority: "high",
        humanReadable: `Application link updated to ${incoming.registration_url}`,
      }
      changedFields.push("application_url")
    }

    // -----------------------------------------------------------------------
    // 11. DESCRIPTION
    // -----------------------------------------------------------------------
    const prevDesc = normalizeText(previous.description)
    const nextDesc = normalizeText(incoming.description)
    const prevShortDesc = normalizeText(previous.short_description)
    const nextShortDesc = normalizeText(incoming.short_description)

    if (
      (incoming.description !== undefined && prevDesc !== nextDesc) ||
      (incoming.short_description !== undefined && prevShortDesc !== nextShortDesc)
    ) {
      diffs.description = {
        field: "description",
        before: {
          description: previous.description?.slice(0, 100) ?? null,
          short: previous.short_description ?? null,
        },
        after: {
          description: incoming.description?.slice(0, 100) ?? null,
          short: incoming.short_description ?? null,
        },
        isImportant: false,
        changeType: "content_updated",
        priority: "normal",
        humanReadable: "Overview or short description updated",
      }
      changedFields.push("description")
    }

    // -----------------------------------------------------------------------
    // 12. STATUS -> HIGH PRIORITY (Opportunity Cancelled or Status Changed)
    // -----------------------------------------------------------------------
    const isCancelledIncoming =
      incoming.status === "rejected" ||
      (incoming.title && /\b(cancelled|canceled|withdrawn|postponed)\b/i.test(incoming.title)) ||
      (incoming.description && /\b(this event has been cancelled|competition is cancelled|internship cancelled)\b/i.test(incoming.description))

    if (incoming.status !== undefined && previous.status !== incoming.status) {
      const isCancellation = isCancelledIncoming || incoming.status === "rejected"
      const changeType: OpportunityChangeType = isCancellation
        ? "opportunity_cancelled"
        : "status_changed"

      if (isCancellation) {
        importantChanges.push("opportunity_cancelled")
      }

      diffs.status = {
        field: "status",
        before: previous.status ?? "published",
        after: incoming.status,
        isImportant: isCancellation,
        changeType,
        priority: isCancellation ? "high" : "normal",
        humanReadable: isCancellation
          ? "Opportunity has been marked as cancelled"
          : `Status changed from ${previous.status} to ${incoming.status}`,
      }
      changedFields.push("status")
    } else if (isCancelledIncoming && previous.status !== "rejected") {
      importantChanges.push("opportunity_cancelled")
      diffs.status = {
        field: "status",
        before: previous.status ?? "published",
        after: "rejected",
        isImportant: true,
        changeType: "opportunity_cancelled",
        priority: "high",
        humanReadable: "Opportunity cancellation detected in updated feed",
      }
      changedFields.push("status")
    }

    const hasChanges = changedFields.length > 0
    const hasImportantChanges = importantChanges.length > 0

    // Construct human-readable summary
    const summary = hasChanges
      ? `Updated ${changedFields.length} field(s): ${changedFields.join(", ")}`
      : "No changes detected"

    // Construct UI Update Indicator
    let updateIndicator: OpportunityUpdateIndicatorData | undefined
    const nowIso = new Date().toISOString()

    if (importantChanges.includes("deadline_extended")) {
      updateIndicator = {
        type: "deadline_extended",
        label: "Deadline extended",
        priority: "high",
        timestamp: nowIso,
        details: diffs.deadline?.humanReadable,
      }
    } else if (importantChanges.includes("deadline_shortened")) {
      updateIndicator = {
        type: "deadline_shortened",
        label: "Deadline shortened",
        priority: "high",
        timestamp: nowIso,
        details: diffs.deadline?.humanReadable,
      }
    } else if (importantChanges.includes("opportunity_cancelled")) {
      updateIndicator = {
        type: "opportunity_cancelled",
        label: "Opportunity cancelled",
        priority: "high",
        timestamp: nowIso,
        details: diffs.status?.humanReadable,
      }
    } else if (importantChanges.includes("prize_changed")) {
      updateIndicator = {
        type: "prize_changed",
        label: "Prize updated",
        priority: "high",
        timestamp: nowIso,
        details: diffs.prize?.humanReadable,
      }
    } else if (importantChanges.includes("eligibility_changed")) {
      updateIndicator = {
        type: "eligibility_changed",
        label: "Eligibility updated",
        priority: "high",
        timestamp: nowIso,
        details: diffs.eligibility?.humanReadable,
      }
    } else if (importantChanges.includes("application_link_changed")) {
      updateIndicator = {
        type: "application_link_changed",
        label: "Application link updated",
        priority: "high",
        timestamp: nowIso,
        details: diffs.application_url?.humanReadable,
      }
    } else if (hasChanges) {
      updateIndicator = {
        type: "content_updated",
        label: "Details updated",
        priority: "normal",
        timestamp: nowIso,
        details: summary,
      }
    }

    return {
      opportunityId,
      hasChanges,
      hasImportantChanges,
      changedFields,
      importantChanges,
      diffs,
      previousVersionNumber: prevVerNum,
      newVersionNumber: hasChanges ? newVerNum : prevVerNum,
      summary,
      updateIndicator,
    }
  }
}
