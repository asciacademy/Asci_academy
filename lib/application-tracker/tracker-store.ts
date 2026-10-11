/**
 * ASCI Application Tracking System - Local Storage & Lifecycle Store
 * 
 * Provides persistent storage, canonical status transitions, timeline tracking,
 * and actionable follow-up intelligence ("3 applications need follow-up this week").
 */

import type {
  ApplicationRecord,
  ApplicationTimelineEvent,
  ApplicationTrackingStatus,
  ApplicationTrackerMetrics,
  NewApplicationInput,
} from "./types"

const TRACKER_STORAGE_KEY = "asci_applications_tracker_v1"

/**
 * Realistic initial seed applications spanning the canonical lifecycle:
 * Saved, Preparing, Ready, Submitted, Under Review, Assessment, Interview, Offer, Rejected
 */
export const SEED_APPLICATION_RECORDS: ApplicationRecord[] = [
  {
    id: "app-rec-google-01",
    opportunityId: "opp-google-ai-systems",
    opportunity: {
      id: "opp-google-ai-systems",
      title: "AI Systems & Inference Engineer",
      company: "Google",
      location: "Bengaluru, India",
      applicationUrl: "https://careers.google.com/jobs/results/ai-systems-engineer",
      sourceName: "Google Careers (Greenhouse)",
      compensation: "₹32 - 45 LPA",
      roleCategory: "ai",
    },
    company: "Google",
    role: "AI Systems & Inference Engineer",
    source: "Greenhouse",
    resume_version: {
      id: "ver-ai-engineer",
      name: "AI Engineer Resume",
      match_score: 94,
    },
    cover_letter: {
      draftText: "Tailored draft highlighting 500+ PRs reviewed with autonomous AST consistency.",
      wordCount: 340,
      verifiedFactsUsed: ["500+ PRs", "IIIT Hyderabad", "Autonomous Code Reviewer"],
    },
    submitted_at: "2026-09-18T10:30:00Z",
    status: "Interview",
    notes: "Passed the take-home LLM inference optimization assessment. Technical screen scheduled with Staff Research Scientist.",
    next_action: "Prepare distributed systems architecture & vLLM memory paged attention notes",
    next_action_date: "2026-09-28",
    timeline: [
      {
        id: "evt-goog-1",
        date: "2026-09-18",
        displayDate: "Sep 18",
        title: "Applied",
        description: "Application package reviewed and submitted through Greenhouse Harvest pipeline.",
        statusSnapshot: "Submitted",
        type: "applied",
        source: "asci_assistant",
      },
      {
        id: "evt-goog-2",
        date: "2026-09-21",
        displayDate: "Sep 21",
        title: "Assessment received",
        description: "LLM Inference & KV Cache Memory Management coding assessment link received.",
        statusSnapshot: "Assessment",
        type: "assessment",
        source: "user",
      },
      {
        id: "evt-goog-3",
        date: "2026-09-24",
        displayDate: "Sep 24",
        title: "Interview scheduled",
        description: "45-min Round 1 Video Interview with Google DeepMind Systems team confirmed for Sep 28.",
        statusSnapshot: "Interview",
        type: "interview",
        source: "user",
      },
    ],
    salary_offered: undefined,
    location: "Bengaluru, India",
    created_at: "2026-09-18T10:00:00Z",
    updated_at: "2026-09-24T14:15:00Z",
    sync_integration: {
      supported: false,
      provider: "greenhouse",
    },
  },
  {
    id: "app-rec-amazon-02",
    opportunityId: "opp-amazon-ai-intern",
    opportunity: {
      id: "opp-amazon-ai-intern",
      title: "Applied AI Research Intern",
      company: "Amazon",
      location: "Hyderabad / Remote",
      applicationUrl: "https://amazon.jobs/en/jobs/applied-ai-intern",
      sourceName: "Amazon Student Opportunities (Workday)",
      compensation: "₹95,000 / mo",
      roleCategory: "ai",
    },
    company: "Amazon",
    role: "Applied AI Research Intern",
    source: "Workday",
    resume_version: {
      id: "ver-ai-engineer",
      name: "AI Engineer Resume",
      match_score: 89,
    },
    cover_letter: {
      draftText: "Emphasized multimodal voice assistant research and PyTorch audio processing pipeline.",
      wordCount: 295,
      verifiedFactsUsed: ["Whisper fine-tuning", "IIIT", "PyTorch"],
    },
    submitted_at: "2026-09-20T14:00:00Z",
    status: "Assessment",
    notes: "Amazon Online Assessment (OA2: Coding & Work Simulation) link received via email. 90-minute limit.",
    next_action: "Complete Amazon OA2 coding assessment on Hackerrank",
    next_action_date: "2026-09-27",
    timeline: [
      {
        id: "evt-amzn-1",
        date: "2026-09-20",
        displayDate: "Sep 20",
        title: "Applied",
        description: "Submitted through Amazon Student Opportunities Workday gateway.",
        statusSnapshot: "Submitted",
        type: "applied",
        source: "asci_assistant",
      },
      {
        id: "evt-amzn-2",
        date: "2026-09-23",
        displayDate: "Sep 23",
        title: "Assessment received",
        description: "Invitation for Online Assessment (OA2: Data Structures & Algorithmic Problem Solving).",
        statusSnapshot: "Assessment",
        type: "assessment",
        source: "user",
      },
    ],
    salary_offered: undefined,
    location: "Hyderabad, India",
    created_at: "2026-09-20T13:30:00Z",
    updated_at: "2026-09-23T11:00:00Z",
    sync_integration: {
      supported: false,
      provider: "none",
    },
  },
  {
    id: "app-rec-razorpay-03",
    opportunityId: "opp-razorpay-backend",
    opportunity: {
      id: "opp-razorpay-backend",
      title: "Backend Platform Engineer",
      company: "Razorpay",
      location: "Bengaluru, India",
      applicationUrl: "https://jobs.lever.co/razorpay/backend-platform-swe",
      sourceName: "Razorpay Careers (Lever)",
      compensation: "₹22 - 30 LPA",
      roleCategory: "backend",
    },
    company: "Razorpay",
    role: "Backend Platform Engineer",
    source: "Lever",
    resume_version: {
      id: "ver-backend",
      name: "Backend Systems Resume",
      match_score: 92,
    },
    cover_letter: {
      draftText: "Detailed high-throughput Go microservices and Raft consensus ledger project.",
      wordCount: 310,
      verifiedFactsUsed: ["10k ops/sec", "Raft KV Store", "PostgreSQL"],
    },
    submitted_at: "2026-09-19T09:00:00Z",
    status: "Under Review",
    notes: "Application confirmed by recruiter on Lever. Recruiter noted positive match on concurrent systems background.",
    next_action: "Send polite follow-up email if no update received by Friday",
    next_action_date: "2026-09-29",
    timeline: [
      {
        id: "evt-rzp-1",
        date: "2026-09-19",
        displayDate: "Sep 19",
        title: "Applied",
        description: "Application submitted via Lever Postings API with full verified capstone artifacts.",
        statusSnapshot: "Submitted",
        type: "applied",
        source: "asci_assistant",
      },
      {
        id: "evt-rzp-2",
        date: "2026-09-21",
        displayDate: "Sep 21",
        title: "Under Review",
        description: "Recruiter reviewed verified Go capstones and forwarded profile to Core Banking engineering team.",
        statusSnapshot: "Under Review",
        type: "status_change",
        source: "user",
      },
    ],
    salary_offered: undefined,
    location: "Bengaluru, India",
    created_at: "2026-09-19T08:45:00Z",
    updated_at: "2026-09-21T15:20:00Z",
    sync_integration: {
      supported: false,
      provider: "lever",
    },
  },
  {
    id: "app-rec-microsoft-04",
    opportunityId: "opp-microsoft-sys-intern",
    opportunity: {
      id: "opp-microsoft-sys-intern",
      title: "Backend Systems Intern",
      company: "Microsoft",
      location: "Hyderabad / Noida",
      applicationUrl: "https://careers.microsoft.com/students/backend-systems-intern",
      sourceName: "Microsoft University Recruiting",
      compensation: "₹1,10,000 / mo",
      roleCategory: "backend",
    },
    company: "Microsoft",
    role: "Backend Systems Intern",
    source: "Direct Portal",
    resume_version: {
      id: "ver-backend",
      name: "Backend Systems Resume",
      match_score: 90,
    },
    cover_letter: {
      draftText: "Focus on Azure cloud systems, low-level OS internals, and networking concurrency.",
      wordCount: 280,
      verifiedFactsUsed: ["C++", "Go", "Docker"],
    },
    submitted_at: "2026-09-14T11:00:00Z",
    status: "Submitted",
    notes: "Applied 12 days ago. No automated updates received yet. Standard Microsoft university cycle suggests checking in.",
    next_action: "Follow up with campus recruiter regarding status of backend application",
    next_action_date: "2026-09-26", // Due today! Follow-up alert item!
    timeline: [
      {
        id: "evt-msft-1",
        date: "2026-09-14",
        displayDate: "Sep 14",
        title: "Applied",
        description: "Application submitted through Microsoft Action Center portal.",
        statusSnapshot: "Submitted",
        type: "applied",
        source: "user",
      },
    ],
    salary_offered: undefined,
    location: "Hyderabad / Noida",
    created_at: "2026-09-14T10:30:00Z",
    updated_at: "2026-09-14T11:00:00Z",
    sync_integration: {
      supported: false,
      provider: "none",
    },
  },
  {
    id: "app-rec-unstop-05",
    opportunityId: "opp-unstop-ai-hackathon",
    opportunity: {
      id: "opp-unstop-ai-hackathon",
      title: "National GenAI Autonomous Agent Challenge",
      company: "Unstop & Google Cloud",
      location: "Virtual / National",
      applicationUrl: "https://unstop.com/hackathons/genai-autonomous-agents",
      sourceName: "Unstop Campus & Hiring Portal",
      compensation: "₹5,00,000 Grand Prize",
      roleCategory: "ai",
    },
    company: "Unstop & Google Cloud",
    role: "National GenAI Agent Challenge",
    source: "Unstop",
    resume_version: {
      id: "ver-ai-engineer",
      name: "AI Engineer Resume",
      match_score: 96,
    },
    cover_letter: {
      draftText: "Team capstone abstract focusing on multi-agent consensus and automated code review.",
      wordCount: 240,
      verifiedFactsUsed: ["Multi-Agent Orchestrator", "Qdrant", "FastAPI"],
    },
    submitted_at: "2026-09-22T16:00:00Z",
    status: "Under Review",
    notes: "Team registration completed. Project abstract under initial jury evaluation.",
    next_action: "Submit architecture diagram and prototype video demo",
    next_action_date: "2026-09-29",
    timeline: [
      {
        id: "evt-unst-1",
        date: "2026-09-22",
        displayDate: "Sep 22",
        title: "Applied",
        description: "Registered team on Unstop verified challenge portal with verified ASCI badges.",
        statusSnapshot: "Submitted",
        type: "applied",
        source: "asci_assistant",
      },
      {
        id: "evt-unst-2",
        date: "2026-09-24",
        displayDate: "Sep 24",
        title: "Jury Screening (Under Review)",
        description: "Synchronized with Unstop API: Preliminary screening phase active.",
        statusSnapshot: "Under Review",
        type: "sync",
        source: "source_integration",
      },
    ],
    salary_offered: undefined,
    location: "National / Remote",
    created_at: "2026-09-22T15:30:00Z",
    updated_at: "2026-09-24T18:00:00Z",
    sync_integration: {
      supported: true,
      provider: "unstop",
      last_synced: "2026-09-24T18:00:00Z",
      sync_status: "active",
    },
  },
  {
    id: "app-rec-zerodha-06",
    opportunityId: "opp-zerodha-core-infra",
    opportunity: {
      id: "opp-zerodha-core-infra",
      title: "Core Trading Infrastructure Engineer",
      company: "Zerodha",
      location: "Bengaluru, India",
      applicationUrl: "https://zerodha.com/careers/core-systems",
      sourceName: "Zerodha Careers",
      compensation: "₹28 - 36 LPA",
      roleCategory: "backend",
    },
    company: "Zerodha",
    role: "Core Trading Infrastructure Engineer",
    source: "Direct",
    resume_version: {
      id: "ver-backend",
      name: "Backend Systems Resume",
      match_score: 93,
    },
    cover_letter: {
      draftText: "Demonstrated zero-allocation parsing and low-latency network sockets.",
      wordCount: 300,
      verifiedFactsUsed: ["Go", "Zero-alloc", "Linux epoll"],
    },
    submitted_at: "2026-09-05T12:00:00Z",
    status: "Offer",
    notes: "Received formal written offer letter after 3 rounds of technical evaluation and CTO interview.",
    next_action: "Review benefits package & sign formal offer acceptance",
    next_action_date: "2026-09-30",
    timeline: [
      {
        id: "evt-zrd-1",
        date: "2026-09-05",
        displayDate: "Sep 5",
        title: "Applied",
        description: "Direct email application with technical project links and GitHub proof.",
        statusSnapshot: "Submitted",
        type: "applied",
        source: "user",
      },
      {
        id: "evt-zrd-2",
        date: "2026-09-09",
        displayDate: "Sep 9",
        title: "Assessment received",
        description: "Low-latency market order book emulator challenge.",
        statusSnapshot: "Assessment",
        type: "assessment",
        source: "user",
      },
      {
        id: "evt-zrd-3",
        date: "2026-09-16",
        displayDate: "Sep 16",
        title: "Interview scheduled",
        description: "Deep dive with senior engineering architects on database transaction isolation.",
        statusSnapshot: "Interview",
        type: "interview",
        source: "user",
      },
      {
        id: "evt-zrd-4",
        date: "2026-09-24",
        displayDate: "Sep 24",
        title: "Formal Offer Extended",
        description: "Offer for ₹28 LPA CTC with stock grant and health coverage received.",
        statusSnapshot: "Offer",
        type: "offer",
        source: "user",
      },
    ],
    salary_offered: "₹28 LPA + Equity",
    location: "Bengaluru, India",
    created_at: "2026-09-05T11:00:00Z",
    updated_at: "2026-09-24T17:00:00Z",
    sync_integration: {
      supported: false,
      provider: "none",
    },
  },
  {
    id: "app-rec-adobe-07",
    opportunityId: "opp-adobe-design-systems",
    opportunity: {
      id: "opp-adobe-design-systems",
      title: "Design Systems & Frontend Engineer",
      company: "Adobe",
      location: "Noida / Bengaluru",
      applicationUrl: "https://adobe.wd5.myworkdayjobs.com/adobe-careers/job/design-systems-engineer",
      sourceName: "Adobe Careers (Workday)",
      compensation: "₹24 - 32 LPA",
      roleCategory: "frontend",
    },
    company: "Adobe",
    role: "Design Systems & Frontend Engineer",
    source: "Workday",
    resume_version: {
      id: "ver-frontend",
      name: "Frontend Engineer Resume",
      match_score: 91,
    },
    cover_letter: {
      draftText: "Showcasing component accessibility, headless design tokens, and React 19 performance.",
      wordCount: 275,
      verifiedFactsUsed: ["React 19", "Tailwind v4", "WCAG 2.1 AA"],
    },
    submitted_at: null,
    status: "Ready",
    notes: "ASCI prepared everything. Stopped at Workday CAPTCHA barrier in adherence to security policy.",
    next_action: "Complete submission manually on Adobe Workday portal using prepared pack",
    next_action_date: "2026-09-27",
    timeline: [
      {
        id: "evt-adb-1",
        date: "2026-09-23",
        displayDate: "Sep 23",
        title: "Prepared with Assistant",
        description: "Full resume calibration and verified cover letter ready for manual submission.",
        statusSnapshot: "Ready",
        type: "status_change",
        source: "asci_assistant",
      },
    ],
    salary_offered: undefined,
    location: "Noida / Bengaluru",
    created_at: "2026-09-23T10:00:00Z",
    updated_at: "2026-09-23T10:30:00Z",
    sync_integration: {
      supported: false,
      provider: "none",
    },
  },
]

/**
 * Retrieve current tracked applications from storage
 */
export function getStoredApplications(): ApplicationRecord[] {
  if (typeof window === "undefined") {
    return SEED_APPLICATION_RECORDS
  }
  try {
    const raw = localStorage.getItem(TRACKER_STORAGE_KEY)
    if (!raw) {
      localStorage.setItem(TRACKER_STORAGE_KEY, JSON.stringify(SEED_APPLICATION_RECORDS))
      return SEED_APPLICATION_RECORDS
    }
    return JSON.parse(raw)
  } catch (err) {
    console.error("[TrackerStore] Failed to load applications:", err)
    return SEED_APPLICATION_RECORDS
  }
}

/**
 * Save applications array to storage
 */
export function saveApplications(records: ApplicationRecord[]): void {
  if (typeof window === "undefined") return
  try {
    localStorage.setItem(TRACKER_STORAGE_KEY, JSON.stringify(records))
    window.dispatchEvent(new Event("asci_applications_tracker_updated"))
  } catch (err) {
    console.error("[TrackerStore] Failed to save applications:", err)
  }
}

/**
 * Add a new application to tracking
 */
export function addApplicationRecord(input: NewApplicationInput): ApplicationRecord {
  const now = new Date()
  const nowIso = now.toISOString()
  const dateStr = nowIso.slice(0, 10)
  const displayDate = now.toLocaleDateString("en-US", { month: "short", day: "numeric" })
  const newId = `app-rec-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`
  const initialStatus: ApplicationTrackingStatus = input.status || (input.submitted_at ? "Submitted" : "Preparing")

  const initialTimeline: ApplicationTimelineEvent[] = [
    {
      id: `evt-${Date.now()}-init`,
      date: dateStr,
      displayDate,
      title: initialStatus === "Submitted" ? "Applied" : `Application ${initialStatus}`,
      description: `Application created in ASCI Tracker with status "${initialStatus}".`,
      statusSnapshot: initialStatus,
      type: initialStatus === "Submitted" ? "applied" : "status_change",
      source: "user",
    },
  ]

  const newRecord: ApplicationRecord = {
    id: newId,
    opportunityId: input.opportunityId,
    opportunity: {
      id: input.opportunityId || newId,
      title: input.role,
      company: input.company,
      location: input.location || "Remote / India",
      sourceName: input.source,
    },
    company: input.company,
    role: input.role,
    source: input.source,
    resume_version: {
      id: "ver-selected",
      name: input.resume_version_name || "Tailored Engineering Resume",
      match_score: 90,
    },
    cover_letter: {
      draftText: input.cover_letter_text || "",
      wordCount: (input.cover_letter_text || "").split(/\s+/).filter(Boolean).length,
    },
    submitted_at: input.submitted_at || (initialStatus === "Submitted" ? nowIso : null),
    status: initialStatus,
    notes: input.notes || "Added to ASCI Application Tracker.",
    next_action: input.next_action || (initialStatus === "Submitted" ? "Wait for initial screening confirmation" : "Prepare submission materials"),
    next_action_date: input.next_action_date || null,
    timeline: initialTimeline,
    location: input.location || "Remote / India",
    created_at: nowIso,
    updated_at: nowIso,
    sync_integration: {
      supported: input.source.toLowerCase().includes("unstop"),
      provider: input.source.toLowerCase().includes("unstop") ? "unstop" : "none",
    },
  }

  const current = getStoredApplications()
  saveApplications([newRecord, ...current])
  return newRecord
}

/**
 * Update an application's status and automatically append a timeline event
 */
export function updateApplicationStatus(
  id: string,
  newStatus: ApplicationTrackingStatus,
  optionalNote?: string
): ApplicationRecord | null {
  const current = getStoredApplications()
  const targetIndex = current.findIndex((a) => a.id === id)
  if (targetIndex === -1) return null

  const target = current[targetIndex]
  if (target.status === newStatus) return target

  const now = new Date()
  const dateStr = now.toISOString().slice(0, 10)
  const displayDate = now.toLocaleDateString("en-US", { month: "short", day: "numeric" })

  const eventType: ApplicationTimelineEvent["type"] =
    newStatus === "Assessment"
      ? "assessment"
      : newStatus === "Interview"
      ? "interview"
      : newStatus === "Offer"
      ? "offer"
      : newStatus === "Submitted"
      ? "applied"
      : "status_change"

  const newEvent: ApplicationTimelineEvent = {
    id: `evt-status-${Date.now()}`,
    date: dateStr,
    displayDate,
    title: `Status changed to ${newStatus}`,
    description: optionalNote || `Application stage advanced to "${newStatus}".`,
    statusSnapshot: newStatus,
    type: eventType,
    source: "user",
  }

  const updatedRecord: ApplicationRecord = {
    ...target,
    status: newStatus,
    submitted_at: newStatus === "Submitted" && !target.submitted_at ? now.toISOString() : target.submitted_at,
    notes: optionalNote ? `${target.notes}\n[${displayDate}] ${optionalNote}` : target.notes,
    timeline: [newEvent, ...target.timeline],
    updated_at: now.toISOString(),
  }

  current[targetIndex] = updatedRecord
  saveApplications([...current])
  return updatedRecord
}

/**
 * Update notes and next action schedule
 */
export function updateApplicationNotesAndAction(
  id: string,
  notes: string,
  next_action: string,
  next_action_date: string | null
): ApplicationRecord | null {
  const current = getStoredApplications()
  const targetIndex = current.findIndex((a) => a.id === id)
  if (targetIndex === -1) return null

  const target = current[targetIndex]
  const updatedRecord: ApplicationRecord = {
    ...target,
    notes,
    next_action,
    next_action_date,
    updated_at: new Date().toISOString(),
  }

  current[targetIndex] = updatedRecord
  saveApplications([...current])
  return updatedRecord
}

/**
 * Add a manual timeline event to an application
 */
export function addTimelineEvent(
  id: string,
  title: string,
  description?: string,
  eventDate?: string
): ApplicationRecord | null {
  const current = getStoredApplications()
  const targetIndex = current.findIndex((a) => a.id === id)
  if (targetIndex === -1) return null

  const target = current[targetIndex]
  const eventDateObj = eventDate ? new Date(eventDate) : new Date()
  const dateStr = eventDateObj.toISOString().slice(0, 10)
  const displayDate = eventDateObj.toLocaleDateString("en-US", { month: "short", day: "numeric" })

  const newEvent: ApplicationTimelineEvent = {
    id: `evt-manual-${Date.now()}`,
    date: dateStr,
    displayDate,
    title,
    description,
    type: "note",
    source: "user",
  }

  const updatedRecord: ApplicationRecord = {
    ...target,
    timeline: [newEvent, ...target.timeline],
    updated_at: new Date().toISOString(),
  }

  current[targetIndex] = updatedRecord
  saveApplications([...current])
  return updatedRecord
}

/**
 * Delete an application from the tracker
 */
export function deleteApplicationRecord(id: string): void {
  const current = getStoredApplications()
  saveApplications(current.filter((a) => a.id !== id))
}

/**
 * Calculate tracker metrics focusing strictly on useful actions
 * Avoids vanity analytics.
 */
export function calculateTrackerMetrics(records: ApplicationRecord[]): ApplicationTrackerMetrics {
  const activeRecords = records.filter((r) => r.status !== "Saved" && r.status !== "Withdrawn")
  const totalApplications = activeRecords.length

  const interviewsCount = records.filter((r) => r.status === "Interview" || r.status === "Offer").length
  const assessmentsCount = records.filter((r) => r.status === "Assessment").length
  const offersCount = records.filter((r) => r.status === "Offer").length

  // Response rate: percentage of submitted applications that received a definitive response
  // (Interview, Assessment, Offer, or Rejected) vs ghosted/silent
  const submittedRecords = records.filter(
    (r) => r.status !== "Saved" && r.status !== "Preparing" && r.status !== "Ready"
  )
  const respondedRecords = submittedRecords.filter((r) =>
    ["Assessment", "Interview", "Offer", "Rejected"].includes(r.status)
  )

  const responseRatePercent =
    submittedRecords.length > 0
      ? Math.round((respondedRecords.length / submittedRecords.length) * 100)
      : 0

  // Actionable follow-up items
  // An item needs action if:
  // 1. next_action_date is set and is <= 7 days from now (or overdue)
  // 2. Or status === "Submitted" and submitted_at was > 7 days ago with no updates
  const now = new Date()
  const todayStr = now.toISOString().slice(0, 10)
  const oneWeekLater = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10)

  const actionItems: ApplicationTrackerMetrics["actionItems"] = []

  records.forEach((r) => {
    // Only non-closed applications need action
    if (["Offer", "Rejected", "Withdrawn", "Closed"].includes(r.status)) return

    let needsAction = false
    let isOverdue = false
    let actionText = r.next_action || "Check application status"

    if (r.next_action_date) {
      if (r.next_action_date <= todayStr) {
        needsAction = true
        isOverdue = r.next_action_date < todayStr
      } else if (r.next_action_date <= oneWeekLater) {
        needsAction = true
      }
    } else if (r.status === "Submitted" && r.submitted_at) {
      // If submitted > 7 days ago and no action scheduled
      const submittedDate = new Date(r.submitted_at).getTime()
      const daysSince = Math.floor((now.getTime() - submittedDate) / (1000 * 60 * 60 * 24))
      if (daysSince >= 7) {
        needsAction = true
        actionText = `Submitted ${daysSince} days ago: Send polite follow-up inquiry`
      }
    }

    if (needsAction) {
      actionItems.push({
        applicationId: r.id,
        company: r.company,
        role: r.role,
        status: r.status,
        action: actionText,
        dueDate: r.next_action_date,
        isOverdue,
      })
    }
  })

  return {
    totalApplications,
    interviewsCount,
    assessmentsCount,
    offersCount,
    responseRatePercent,
    pendingActionCount: actionItems.length,
    actionItems,
  }
}
