/**
 * ASCI Career Intelligence System - Type Definitions
 * Normalized student career profile, progressive disclosure steps,
 * and career matching preferences.
 */

export type ExperienceLevel = "fresher" | "student" | "intermediate" | "experienced"

export type WorkMode = "remote" | "hybrid" | "in-office"

export type SeekingType =
  | "internship"
  | "full-time"
  | "freelance"
  | "hackathons"
  | "competitive-programming"
  | "higher-studies"

export interface EducationData {
  college?: string
  degree?: string
  field_of_study?: string
  graduation_year?: number
  cgpa?: string
}

export interface SalaryPreferences {
  currency: string
  min_lpa?: number
  expected_lpa?: number
  stipend_min?: number
}

export interface CareerProject {
  id?: string
  title: string
  description: string
  technologies: string[]
  repo_url?: string
  demo_url?: string
  highlights?: string[]
}

export interface CareerCertification {
  id?: string
  title: string
  issuer: string
  issue_date?: string
  credential_url?: string
  verified?: boolean
}

export interface CareerProfile {
  id: string
  user_id: string
  headline?: string
  education?: EducationData
  degree?: string
  field_of_study?: string
  graduation_year?: number
  experience_level?: ExperienceLevel | string
  target_roles: string[]
  target_industries: string[]
  target_companies: string[]
  preferred_locations: string[]
  preferred_work_modes: WorkMode[] | string[]
  skills: string[]
  tools: string[]
  technologies: string[]
  career_interests?: string[]
  job_preferences?: string[]
  career_goals: string[]
  learning_goals: string[]
  salary_preferences?: SalaryPreferences
  resume_id?: string
  resume_url?: string
  resume_filename?: string
  projects?: CareerProject[]
  certifications?: CareerCertification[]
  profile_completion: number
  onboarding_completed: boolean
  created_at?: string
  updated_at?: string
}

export type ProgressiveStepId =
  | "account"
  | "basic_profile"
  | "education"
  | "skills"
  | "career_goal"
  | "resume"
  | "projects"
  | "preferences"
  | "career_profile"

export interface ProgressiveStepMeta {
  id: ProgressiveStepId
  title: string
  description: string
  weight: number // % contribution to completion
  isComplete: (profile: Partial<CareerProfile>) => boolean
}

export const PROGRESSIVE_PROFILE_STEPS: ProgressiveStepMeta[] = [
  {
    id: "account",
    title: "Account",
    description: "Registered & verified account identity",
    weight: 10,
    isComplete: (p) => Boolean(p.user_id),
  },
  {
    id: "basic_profile",
    title: "Basic Profile",
    description: "Professional headline & identity",
    weight: 10,
    isComplete: (p) => Boolean(p.headline && p.headline.length > 3),
  },
  {
    id: "education",
    title: "Education",
    description: "Degree, field of study & graduation year",
    weight: 15,
    isComplete: (p) => Boolean(p.degree || p.education?.degree || p.field_of_study),
  },
  {
    id: "skills",
    title: "Skills & Stack",
    description: "Verified programming languages, tools & frameworks",
    weight: 15,
    isComplete: (p) => Boolean(p.skills && p.skills.length >= 2),
  },
  {
    id: "career_goal",
    title: "Career Goals & Roles",
    description: "Target engineering positions & domain ambitions",
    weight: 15,
    isComplete: (p) => Boolean(p.target_roles && p.target_roles.length >= 1),
  },
  {
    id: "resume",
    title: "Resume",
    description: "Uploaded recruiter-ready ATS PDF",
    weight: 10,
    isComplete: (p) => Boolean(p.resume_url || p.resume_id || p.resume_filename),
  },
  {
    id: "projects",
    title: "Projects",
    description: "Production code capstones with repository proof",
    weight: 10,
    isComplete: (p) => Boolean(p.projects && p.projects.length >= 1),
  },
  {
    id: "preferences",
    title: "Work Preferences",
    description: "Preferred locations, work mode & salary expectation",
    weight: 15,
    isComplete: (p) => Boolean(p.preferred_locations && p.preferred_locations.length >= 1),
  },
]

/**
 * Calculates progressive completion score (0 to 100) based on completed milestones
 */
export function calculateProfileCompletion(profile: Partial<CareerProfile>): number {
  let score = 0
  for (const step of PROGRESSIVE_PROFILE_STEPS) {
    if (step.isComplete(profile)) {
      score += step.weight
    }
  }
  return Math.min(100, Math.max(10, score))
}

export const ONBOARDING_INTEREST_OPTIONS = [
  { id: "ai_ml", label: "AI / ML", icon: "Brain", desc: "LLMs, Computer Vision, Deep Learning, Agents" },
  { id: "software_dev", label: "Software Development", icon: "Code2", desc: "Data Structures, System Architecture, Core Engineering" },
  { id: "data_science", label: "Data Science", icon: "Database", desc: "Analytics, Python, Statistics, Predictive Modeling" },
  { id: "cybersecurity", label: "Cybersecurity", icon: "Shield", desc: "AppSec, Ethical Hacking, Network Security, Cryptography" },
  { id: "cloud", label: "Cloud", icon: "Cloud", desc: "AWS, Docker, Kubernetes, CI/CD, Infrastructure" },
  { id: "web_dev", label: "Web Development", icon: "Globe", desc: "React, Next.js, Node.js, Full-Stack Architecture" },
  { id: "product", label: "Product", icon: "Compass", desc: "Product Strategy, UX Metrics, Roadmapping, Growth" },
  { id: "design", label: "Design", icon: "Palette", desc: "UI/UX, Design Systems, Figma, Visual Interaction" },
]

export const ONBOARDING_LOOKING_FOR_OPTIONS = [
  { id: "internship", label: "Internship", desc: "Summer & winter industrial tech internships with mentorship" },
  { id: "full-time", label: "Full-time job", desc: "High-compensation engineering positions (Tier-1 / Product companies)" },
  { id: "freelance", label: "Freelance", desc: "High-ticket contract engineering & open source bounty projects" },
  { id: "hackathons", label: "Hackathons", desc: "National hackathons, grand cash prizes & team innovation" },
  { id: "competitive-programming", label: "Competitive programming", desc: "Algorithmic contests, Codeforces, ICPC, and rating growth" },
  { id: "higher-studies", label: "Higher studies", desc: "MS, M.Tech, GATE & research fellowships in Computer Science" },
]

export const ONBOARDING_TARGET_ROLES = [
  { id: "ai_engineer", label: "AI Engineer", category: "AI / ML", demandBadge: "High Demand" },
  { id: "ml_engineer", label: "ML Engineer", category: "AI / ML", demandBadge: "High Demand" },
  { id: "software_engineer", label: "Software Engineer", category: "Engineering", demandBadge: "Top Hiring" },
  { id: "data_scientist", label: "Data Scientist", category: "Data", demandBadge: "Growing" },
  { id: "backend_developer", label: "Backend Developer", category: "Web & Systems", demandBadge: "Top Hiring" },
  { id: "frontend_developer", label: "Frontend Developer", category: "Web & UI", demandBadge: "Top Hiring" },
  { id: "fullstack_developer", label: "Full-Stack Developer", category: "Web", demandBadge: "High Demand" },
  { id: "devops_cloud", label: "Cloud / DevOps Engineer", category: "Infrastructure", demandBadge: "High Demand" },
  { id: "cyber_analyst", label: "Cybersecurity Analyst", category: "Security", demandBadge: "High Demand" },
  { id: "product_designer", label: "UI/UX & Product Designer", category: "Design", demandBadge: "Active" },
]

export const ONBOARDING_LOCATIONS = [
  { id: "India", label: "India (Pan-India)", type: "country" },
  { id: "Remote", label: "Remote (Global / Work from anywhere)", type: "mode" },
  { id: "Bengaluru", label: "Bengaluru", type: "city" },
  { id: "Hyderabad", label: "Hyderabad", type: "city" },
  { id: "Pune", label: "Pune", type: "city" },
  { id: "Delhi NCR", label: "Delhi NCR / Gurgaon / Noida", type: "city" },
  { id: "Mumbai", label: "Mumbai", type: "city" },
  { id: "Chennai", label: "Chennai", type: "city" },
  { id: "International", label: "International (US, Europe, Singapore)", type: "global" },
]

export const POPULAR_TARGET_COMPANIES = [
  "Google",
  "Microsoft",
  "Amazon",
  "Zerodha",
  "Razorpay",
  "Cred",
  "Uber",
  "Swiggy",
  "Zomato",
  "Atlassian",
  "Adobe",
  "NVIDIA",
  "Salesforce",
  "Flipkart",
  "Groww",
]
