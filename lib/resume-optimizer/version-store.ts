/**
 * ASCI Resume Version Store
 * Manages multiple tailored resume versions (Master, AI Engineer, Software Engineer, Frontend, Backend)
 * with persistence, cloning, and in-place suggestion application.
 */

import type { ResumeVersion } from "./types"
import type { StructuredResumeData } from "@/lib/resume-analyzer/types"

export const RESUME_VERSIONS_STORAGE_KEY = "asci_resume_tailored_versions_v1"
export const ACTIVE_RESUME_VERSION_KEY = "asci_active_resume_version_id"

/**
 * Baseline sample resume data used to seed new accounts or master profiles
 */
export const DEFAULT_MASTER_RESUME_DATA: StructuredResumeData = {
  personal: {
    name: "Alex Varma",
    email: "alex.varma@asci.academy",
    phone: "+91 98765 43210",
    location: "Bengaluru, India",
    linkedin: "linkedin.com/in/alexvarma-eng",
    github: "github.com/alexvarma",
    portfolio: "alexvarma.dev",
    headline: "Software Engineer · Systems, Web & AI Infrastructure",
  },
  education: [
    {
      institution: "Indian Institute of Information Technology",
      degree: "Bachelor of Technology",
      field: "Computer Science & Engineering",
      graduationYear: 2026,
      gpa: "8.8 / 10.0",
    },
  ],
  experience: [
    {
      company: "Aether Systems",
      role: "Software Engineering Intern",
      dates: "May 2025 – July 2025",
      responsibilities: [
        "Worked on a web application for internal team telemetry and workflow management.",
        "Created tables and optimized queries in PostgreSQL database.",
        "Helped with microservice deployment using Docker containers.",
      ],
      achievements: [
        "Built a React-based web application used by 500+ users across campus chapters.",
        "Reduced database query execution latency by 35% through indexing.",
      ],
      technologies: ["React", "TypeScript", "Node.js", "PostgreSQL", "Docker"],
    },
  ],
  projects: [
    {
      name: "Autonomous AI Code Reviewer",
      description: "Worked on an AI system that analyzes GitHub pull requests for security vulnerabilities and complexity.",
      technologies: ["Python", "FastAPI", "OpenAI", "LangChain", "Docker"],
      links: ["github.com/alexvarma/ai-code-reviewer"],
      impact: "Automated PR reviews for 12 open-source repositories with sub-2s response time.",
    },
    {
      name: "Distributed Key-Value Store",
      description: "Built linearizable distributed key-value storage engine in Go with Raft consensus protocol.",
      technologies: ["Go", "Docker", "gRPC", "Raft"],
      links: ["github.com/alexvarma/raft-kv"],
      impact: "Achieved zero data loss during simulated partitioned node failovers in cluster of 5 nodes.",
    },
    {
      name: "Full-Stack Job Portal & ATS Scanner",
      description: "Engineered multi-tenant career portal with resume parsing and application matching pipeline.",
      technologies: ["React", "Next.js", "TypeScript", "PostgreSQL"],
      links: ["github.com/alexvarma/job-portal"],
      impact: "Processed 1,200+ mock applicant resumes with 98% section extraction accuracy.",
    },
  ],
  skills: {
    languages: ["Python", "Go", "TypeScript", "JavaScript", "C++", "SQL"],
    frameworks: ["React", "Next.js", "FastAPI", "Node.js", "Tailwind CSS"],
    databases: ["PostgreSQL", "Redis", "Vector Databases (Qdrant)"],
    cloud: ["AWS (S3, EC2)", "Docker", "Vercel"],
    devops: ["Docker", "GitHub Actions", "Linux / Bash"],
    ai_ml: ["LLMs", "RAG", "PyTorch", "LangChain", "Vector Embeddings"],
    tools: ["Git", "Postman", "VS Code", "Figma"],
    soft_skills: ["Technical Writing", "Problem Solving", "System Design"],
  },
  certifications: [
    {
      certification: "ASCI Certified Software Craftsman",
      issuer: "Academy of Software Craft & Intelligence",
      date: "2025",
      credentialUrl: "https://asci.academy/verify/asci-c-2025-09",
    },
  ],
}

/**
 * Pre-seeded tailored versions
 */
export function getInitialVersions(): ResumeVersion[] {
  const now = new Date().toISOString()
  return [
    {
      id: "version-master",
      name: "Master Resume",
      type: "master",
      targetRole: "Software Engineer",
      isMaster: true,
      createdAt: now,
      updatedAt: now,
      data: DEFAULT_MASTER_RESUME_DATA,
    },
    {
      id: "version-ai",
      name: "AI Engineer Resume",
      type: "ai_engineer",
      targetRole: "AI Systems & Inference Engineer",
      targetCompany: "Google",
      isMaster: false,
      createdAt: now,
      updatedAt: now,
      data: {
        ...DEFAULT_MASTER_RESUME_DATA,
        personal: {
          ...DEFAULT_MASTER_RESUME_DATA.personal,
          headline: "AI Systems Engineer · LLM Architectures, RAG & Inference Optimization",
        },
      },
    },
    {
      id: "version-swe",
      name: "Software Engineer Resume",
      type: "software_engineer",
      targetRole: "Core Software Engineer",
      targetCompany: "Zerodha",
      isMaster: false,
      createdAt: now,
      updatedAt: now,
      data: {
        ...DEFAULT_MASTER_RESUME_DATA,
        personal: {
          ...DEFAULT_MASTER_RESUME_DATA.personal,
          headline: "Software Engineer · High-Performance Algorithms & Scalable Systems",
        },
      },
    },
    {
      id: "version-frontend",
      name: "Frontend Resume",
      type: "frontend",
      targetRole: "Full-Stack Software Engineer",
      targetCompany: "Adobe",
      isMaster: false,
      createdAt: now,
      updatedAt: now,
      data: {
        ...DEFAULT_MASTER_RESUME_DATA,
        personal: {
          ...DEFAULT_MASTER_RESUME_DATA.personal,
          headline: "Frontend & Full-Stack Engineer · React 19, TypeScript & UI Architecture",
        },
      },
    },
    {
      id: "version-backend",
      name: "Backend Resume",
      type: "backend",
      targetRole: "Backend Platform Engineer",
      targetCompany: "Razorpay",
      isMaster: false,
      createdAt: now,
      updatedAt: now,
      data: {
        ...DEFAULT_MASTER_RESUME_DATA,
        personal: {
          ...DEFAULT_MASTER_RESUME_DATA.personal,
          headline: "Backend Platform Engineer · Go, Distributed Systems & Database Internals",
        },
      },
    },
  ]
}

/**
 * Retrieves all resume versions from storage
 */
export function getStoredResumeVersions(): ResumeVersion[] {
  if (typeof window === "undefined") {
    return getInitialVersions()
  }
  try {
    const raw = localStorage.getItem(RESUME_VERSIONS_STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed
      }
    }
  } catch (e) {
    console.warn("Could not read stored resume versions:", e)
  }
  const initial = getInitialVersions()
  saveStoredResumeVersions(initial)
  return initial
}

/**
 * Saves all resume versions to storage
 */
export function saveStoredResumeVersions(versions: ResumeVersion[]): void {
  if (typeof window === "undefined") return
  try {
    localStorage.setItem(RESUME_VERSIONS_STORAGE_KEY, JSON.stringify(versions))
    window.dispatchEvent(new Event("asci-resume-versions-updated"))
  } catch (e) {
    console.warn("Could not persist resume versions:", e)
  }
}

/**
 * Gets currently active version ID
 */
export function getActiveVersionId(): string {
  if (typeof window === "undefined") return "version-master"
  try {
    return localStorage.getItem(ACTIVE_RESUME_VERSION_KEY) || "version-master"
  } catch {
    return "version-master"
  }
}

/**
 * Sets active version ID
 */
export function setActiveVersionId(id: string): void {
  if (typeof window === "undefined") return
  try {
    localStorage.setItem(ACTIVE_RESUME_VERSION_KEY, id)
    window.dispatchEvent(new Event("asci-resume-active-version-changed"))
  } catch (e) {
    console.warn("Could not set active version ID:", e)
  }
}

/**
 * Saves an individual updated version
 */
export function updateResumeVersion(updated: ResumeVersion): void {
  const versions = getStoredResumeVersions()
  const idx = versions.findIndex((v) => v.id === updated.id)
  const now = new Date().toISOString()
  const payload = { ...updated, updatedAt: now }

  if (idx >= 0) {
    versions[idx] = payload
  } else {
    versions.push(payload)
  }
  saveStoredResumeVersions(versions)
}

/**
 * Clones an existing version into a new tailored version
 */
export function cloneResumeVersion(sourceId: string, newName: string, targetRole: string): ResumeVersion {
  const versions = getStoredResumeVersions()
  const source = versions.find((v) => v.id === sourceId) || versions[0]
  const now = new Date().toISOString()

  const newVersion: ResumeVersion = {
    id: `version-custom-${Date.now()}`,
    name: newName,
    type: "custom",
    targetRole,
    isMaster: false,
    createdAt: now,
    updatedAt: now,
    data: JSON.parse(JSON.stringify(source.data)),
  }

  versions.push(newVersion)
  saveStoredResumeVersions(versions)
  setActiveVersionId(newVersion.id)
  return newVersion
}

/**
 * Deletes a version (cannot delete master)
 */
export function deleteResumeVersion(id: string): boolean {
  const versions = getStoredResumeVersions()
  const toDelete = versions.find((v) => v.id === id)
  if (!toDelete || toDelete.isMaster) return false

  const filtered = versions.filter((v) => v.id !== id)
  saveStoredResumeVersions(filtered)

  if (getActiveVersionId() === id) {
    setActiveVersionId("version-master")
  }
  return true
}

/**
 * Applies an accepted suggestion into the target resume version
 */
export function applySuggestionToVersion(
  version: ResumeVersion,
  suggestionId: string,
  newText: string,
  section: "experience" | "projects",
  itemIndex: number,
  bulletIndex?: number
): ResumeVersion {
  const cloned = JSON.parse(JSON.stringify(version)) as ResumeVersion

  if (section === "experience" && cloned.data.experience?.[itemIndex]) {
    const exp = cloned.data.experience[itemIndex]
    if (typeof bulletIndex === "number" && exp.responsibilities?.[bulletIndex] !== undefined) {
      exp.responsibilities[bulletIndex] = newText
    }
  } else if (section === "projects" && cloned.data.projects?.[itemIndex]) {
    cloned.data.projects[itemIndex].description = newText
  }

  cloned.updatedAt = new Date().toISOString()
  updateResumeVersion(cloned)
  return cloned
}
