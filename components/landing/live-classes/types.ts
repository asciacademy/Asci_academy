/**
 * ============================================================================
 * ASCI ACADEMY LIVE CLASSES DATA ARCHITECTURE
 * ============================================================================
 * 
 * Strict data-driven contract prepared for direct Supabase PostgreSQL integration.
 * Zero fabricated vanity metrics (no fake viewer counts, fake stars, fake ratings).
 */

export type LiveClassStatus = "live" | "starting_soon" | "today" | "upcoming" | "completed"
export type LiveClassLevel = "Beginner" | "Intermediate" | "Advanced" | "All Levels"

export interface LiveClassInstructor {
  name: string
  role: string
  avatar?: string
  company?: string
}

export interface LiveStudioSession {
  id: string
  title: string
  slug: string
  topic: string
  sessionType: string // e.g., "Live Architecture Lab", "System Design Clinic", "Code Review & PR Sprint", "Interactive Workshop"
  level: LiveClassLevel
  status: LiveClassStatus
  startsAt: string // ISO-8601 string
  durationMinutes: number
  description: string
  instructor: LiveClassInstructor
  agenda: string[]
  prerequisites?: string[]
  codePreview?: {
    filename: string
    language: string
    code: string
  }
  meetingUrl?: string
  recordingUrl?: string
  isFeatured?: boolean
}

export interface LiveClassFilterState {
  topic: string
  status: "all" | "live_today" | "upcoming"
  level: string
}
