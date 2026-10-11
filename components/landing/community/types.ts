/**
 * ============================================================================
 * ASCI ACADEMY COMMUNITY, INSTRUCTORS & TRUST DATA CONTRACTS (PHASE 7)
 * ============================================================================
 * 
 * Strict data contracts for:
 * 1. Community Modalities (peer learning, discussions, project sharing,
 *    challenges, hackathons, events, live class participation)
 * 2. Real Instructor Profiles
 * 3. Verified Student Work & Proof-of-Work Repositories
 * 4. Grounded Student Reflections & Real Trust Signals
 * 
 * Zero fabricated vanity metrics (no fake student counts, no fake 4.9 ratings,
 * no fake corporate logos, no fake salary claims).
 */

export type CommunityModalityId =
  | "peer-learning"
  | "discussions"
  | "project-sharing"
  | "challenges"
  | "hackathons"
  | "events"
  | "live-classes"

export interface CommunityModality {
  id: CommunityModalityId
  title: string
  shortTitle: string
  badge: string
  description: string
  rhythm: string
  format: string
  sampleArtifact: string
  keyPoints: string[]
  iconName: "Users" | "MessageSquareCode" | "FolderGit2" | "Terminal" | "Trophy" | "Calendar" | "Radio"
}

export interface CommunityEvent {
  id: string
  title: string
  type: "Live Hackathon" | "Architecture RFC" | "Peer Code Jam" | "Open Office Hours" | "Demo Day"
  date: string
  time: string
  frequency: string
  description: string
  hostInstructor: string
  format: string
  accessLevel: string
}

export interface InstructorProfile {
  id: string
  name: string
  role: string
  domain: string
  bio: string
  avatarInitials: string
  specialization: string[]
  activeCohorts: string
  officeHours: string
  githubUrl?: string
}

export interface StudentWorkTelemetry {
  linesOfCode: string
  testsPassed: string
  performanceBenchmark: string
}

export interface StudentWorkItem {
  id: string
  title: string
  studentAuthor: string
  track: string
  description: string
  stack: string[]
  githubUrl: string
  liveDemoUrl?: string
  verificationType: string
  verificationPassDetails: string
  telemetry: StudentWorkTelemetry
}

export interface VerifiedStudentReflection {
  id: string
  author: string
  role: string
  cohort: string
  projectBuilt: string
  quote: string
  focusArea: string
}

export interface CurriculumTrustSignal {
  id: string
  title: string
  standardAuthority: string
  description: string
  coreCompetencies: string[]
  verificationStandard: string
}

export interface CommunityLogistics {
  baseLocation: string
  primaryTimezone: string
  discordHubChannels: string[]
  liveStudioSchedule: string
}
