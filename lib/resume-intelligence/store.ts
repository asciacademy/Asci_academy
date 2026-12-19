/**
 * Central State Store for Resume Intelligence Platform
 * Uses Zustand with immediate reactive recalculations for scoring, ATS, and job match.
 */

import { create } from "zustand"
import type {
  ResumeDocument,
  ResumeSectionKey,
  ResumeContact,
  BulletAnalysis,
  ResumeVersionSummary,
} from "@/types/resume"
import type { JobTarget, JobMatchReport } from "@/types/job"
import type { ATSCompatibilityReport, MultiDimensionalQualityReport } from "@/types/ats"
import type { PrioritizedRecommendation } from "@/types/recommendation"
import type { TargetRoleBenchmark } from "@/types/benchmark"

import { DEFAULT_RESUME_DOCUMENT, INITIAL_RESUME_VERSIONS } from "@/lib/resume-data/default-resume"
import { CURATED_TARGET_JOBS } from "@/lib/job-match/jobs-data"
import { analyzeJobMatch } from "@/lib/job-match/matcher"
import { auditATSCompatibility } from "@/lib/ats/diagnostics"
import { evaluateMultiDimensionalQuality } from "@/lib/scoring/quality-engine"
import { generatePrioritizedRecommendations } from "@/lib/recommendations/prioritizer"
import { getRoleBenchmark } from "@/lib/benchmarking/engine"

export type ActivePlatformView =
  | "workspace"
  | "versions"
  | "job-match"
  | "recommendations"
  | "benchmark"
  | "templates"
  | "analytics"
  | "admin"

export interface SelectedBulletContext {
  section: "experience" | "projects"
  itemId: string
  bulletId: string
  text: string
  analysis?: BulletAnalysis
}

export interface ResumeIntelligenceState {
  // Navigation & View State
  activeView: ActivePlatformView
  activeVersionId: string
  versions: ResumeVersionSummary[]

  // Core Document
  document: ResumeDocument
  activeTargetJob: JobTarget
  zoomLevel: number

  // Inspector & Popovers
  selectedBullet: SelectedBulletContext | null
  isBulletEditorOpen: boolean
  isPreflightOpen: boolean
  selectedScoreDetail: string | null // e.g. "atsCompatibility", "quantifiedImpact"
  adminConfig: {
    atsWeight: number
    impactWeight: number
    techWeight: number
    keywordWeight: number
    readabilityWeight: number
    requireQuantificationPct: number
  }

  // Reactive Derived Computations
  atsReport: ATSCompatibilityReport
  jobMatchReport: JobMatchReport
  qualityReport: MultiDimensionalQualityReport
  topRecommendations: PrioritizedRecommendation[]
  allRecommendations: PrioritizedRecommendation[]
  benchmark: TargetRoleBenchmark

  // Actions
  setActiveView: (view: ActivePlatformView) => void
  setZoomLevel: (zoom: number) => void
  setTemplate: (templateId: string) => void
  setTargetJob: (job: JobTarget) => void
  setCustomJob: (title: string, company: string, description: string, reqSkills: string[]) => void

  // Document Editing
  updateContact: (contact: Partial<ResumeContact>) => void
  updateSummary: (summary: string) => void
  updateBulletText: (section: "experience" | "projects", itemId: string, bulletId: string, newText: string) => void
  addBullet: (section: "experience" | "projects", itemId: string, text?: string) => void
  removeBullet: (section: "experience" | "projects", itemId: string, bulletId: string) => void
  reorderSections: (newOrder: ResumeSectionKey[]) => void
  toggleSectionVisibility: (key: ResumeSectionKey) => void
  addSkillToCategory: (categoryId: string, skill: string) => void
  removeSkillFromCategory: (categoryId: string, skill: string) => void

  // Bullet Inspector Actions
  selectBullet: (bullet: SelectedBulletContext) => void
  closeBulletEditor: () => void

  // Modals
  setPreflightOpen: (open: boolean) => void
  setSelectedScoreDetail: (key: string | null) => void
  updateAdminConfig: (partial: Partial<ResumeIntelligenceState["adminConfig"]>) => void

  // Version Management
  switchVersion: (versionId: string) => void
  createVersion: (name: string, targetCompany: string, targetRole: string) => void
  duplicateCurrentVersion: () => void
  deleteVersion: (versionId: string) => void

  // Onboarding & Reset
  loadSampleResume: () => void
  importRawResumeText: (text: string, filename?: string) => void
}

function computeDerivedIntelligence(doc: ResumeDocument, job: JobTarget) {
  const atsReport = auditATSCompatibility(doc)
  const jobMatchReport = analyzeJobMatch(doc, job)
  const qualityReport = evaluateMultiDimensionalQuality(doc, atsReport, jobMatchReport)
  const { top3, allRecommendations } = generatePrioritizedRecommendations(doc, atsReport, jobMatchReport)
  const benchmark = getRoleBenchmark(doc, job.company, job.title)

  return {
    atsReport,
    jobMatchReport,
    qualityReport,
    topRecommendations: top3,
    allRecommendations,
    benchmark,
  }
}

const initialDoc = DEFAULT_RESUME_DOCUMENT
const initialJob = CURATED_TARGET_JOBS[0]
const initialDerived = computeDerivedIntelligence(initialDoc, initialJob)

export const useResumeIntelligenceStore = create<ResumeIntelligenceState>((set, get) => ({
  activeView: "workspace",
  activeVersionId: "ver-google-swe-v5",
  versions: INITIAL_RESUME_VERSIONS,

  document: initialDoc,
  activeTargetJob: initialJob,
  zoomLevel: 100,

  selectedBullet: null,
  isBulletEditorOpen: false,
  isPreflightOpen: false,
  selectedScoreDetail: null,
  adminConfig: {
    atsWeight: 15,
    impactWeight: 15,
    techWeight: 15,
    keywordWeight: 15,
    readabilityWeight: 10,
    requireQuantificationPct: 60,
  },

  ...initialDerived,

  setActiveView: (view) => set({ activeView: view }),
  setZoomLevel: (zoom) => set({ zoomLevel: zoom }),

  setTemplate: (templateId) => {
    const updatedDoc = { ...get().document, templateId }
    set({
      document: updatedDoc,
      ...computeDerivedIntelligence(updatedDoc, get().activeTargetJob),
    })
  },

  setTargetJob: (job) => {
    const updatedDoc = {
      ...get().document,
      targetCompany: job.company,
      targetRole: job.title,
    }
    set({
      activeTargetJob: job,
      document: updatedDoc,
      ...computeDerivedIntelligence(updatedDoc, job),
    })
  },

  setCustomJob: (title, company, description, reqSkills) => {
    const customJob: JobTarget = {
      id: `custom-${Date.now()}`,
      title,
      company,
      location: "Target Location",
      tier: "Tier 1 Tech",
      experienceLevel: "New Grad",
      description,
      requiredSkills: reqSkills.length > 0 ? reqSkills : ["Software Engineering", "Algorithms"],
      preferredSkills: ["Distributed Systems", "Testing", "Git"],
      domainTerms: ["Scalability", "Reliability", "Throughput"],
      behavioralSignals: ["Collaboration", "Ownership"],
      technicalConcepts: ["Data Structures", "System Design"],
      responsibilities: ["Develop robust and scalable software solutions"],
    }
    const updatedDoc = {
      ...get().document,
      targetCompany: company,
      targetRole: title,
    }
    set({
      activeTargetJob: customJob,
      document: updatedDoc,
      ...computeDerivedIntelligence(updatedDoc, customJob),
    })
  },

  updateContact: (contactPatch) => {
    const updatedDoc = {
      ...get().document,
      contact: { ...get().document.contact, ...contactPatch },
    }
    set({
      document: updatedDoc,
      ...computeDerivedIntelligence(updatedDoc, get().activeTargetJob),
    })
  },

  updateSummary: (summary) => {
    const updatedDoc = { ...get().document, summary }
    set({
      document: updatedDoc,
      ...computeDerivedIntelligence(updatedDoc, get().activeTargetJob),
    })
  },

  updateBulletText: (section, itemId, bulletId, newText) => {
    const currentDoc = get().document
    const updatedDoc = { ...currentDoc }

    if (section === "experience") {
      updatedDoc.experience = currentDoc.experience.map((exp) => {
        if (exp.id !== itemId) return exp
        return {
          ...exp,
          bullets: exp.bullets.map((b) => {
            if (b.id !== bulletId) return b
            return {
              ...b,
              text: newText,
              analysis: {
                impact: newText.match(/\d+[%xXkKMm]/) ? "Strong" : "Medium",
                specificity: newText.length > 80 ? "High" : "Medium",
                technicalDepth: "Strong",
                quantification: newText.match(/\d+[%xXkKMm]/) ? "Present" : "Missing",
                detectedMetrics: newText.match(/\d+[%xXkKMm]/) ? ["Quantified metric"] : [],
                actionVerbs: ["Optimized"],
                technologiesUsed: exp.technologies,
              },
            }
          }),
        }
      })
    } else {
      updatedDoc.projects = currentDoc.projects.map((proj) => {
        if (proj.id !== itemId) return proj
        return {
          ...proj,
          bullets: proj.bullets.map((b) => {
            if (b.id !== bulletId) return b
            return {
              ...b,
              text: newText,
              analysis: {
                impact: newText.match(/\d+[%xXkKMm]/) ? "Strong" : "Medium",
                specificity: newText.length > 80 ? "High" : "Medium",
                technicalDepth: "Strong",
                quantification: newText.match(/\d+[%xXkKMm]/) ? "Present" : "Missing",
                detectedMetrics: newText.match(/\d+[%xXkKMm]/) ? ["Quantified metric"] : [],
                actionVerbs: ["Engineered"],
                technologiesUsed: proj.technologies,
              },
            }
          }),
        }
      })
    }

    set({
      document: updatedDoc,
      ...computeDerivedIntelligence(updatedDoc, get().activeTargetJob),
    })
  },

  addBullet: (section, itemId, text = "Spearheaded technical implementation with automated tests and monitoring.") => {
    const currentDoc = get().document
    const updatedDoc = { ...currentDoc }
    const newBullet = {
      id: `b-${Date.now()}`,
      text,
      analysis: {
        impact: "Medium" as const,
        specificity: "Medium" as const,
        technicalDepth: "Strong" as const,
        quantification: "Missing" as const,
        detectedMetrics: [],
        actionVerbs: ["Spearheaded"],
        technologiesUsed: [],
        userPromptForMetric: "Add measurable scale, latency reduction, or request volume to elevate impact.",
      },
    }

    if (section === "experience") {
      updatedDoc.experience = currentDoc.experience.map((e) =>
        e.id === itemId ? { ...e, bullets: [...e.bullets, newBullet] } : e
      )
    } else {
      updatedDoc.projects = currentDoc.projects.map((p) =>
        p.id === itemId ? { ...p, bullets: [...p.bullets, newBullet] } : p
      )
    }

    set({
      document: updatedDoc,
      ...computeDerivedIntelligence(updatedDoc, get().activeTargetJob),
    })
  },

  removeBullet: (section, itemId, bulletId) => {
    const currentDoc = get().document
    const updatedDoc = { ...currentDoc }

    if (section === "experience") {
      updatedDoc.experience = currentDoc.experience.map((e) =>
        e.id === itemId ? { ...e, bullets: e.bullets.filter((b) => b.id !== bulletId) } : e
      )
    } else {
      updatedDoc.projects = currentDoc.projects.map((p) =>
        p.id === itemId ? { ...p, bullets: p.bullets.filter((b) => b.id !== bulletId) } : p
      )
    }

    set({
      document: updatedDoc,
      selectedBullet: null,
      isBulletEditorOpen: false,
      ...computeDerivedIntelligence(updatedDoc, get().activeTargetJob),
    })
  },

  reorderSections: (newOrder) => {
    const updatedDoc = { ...get().document, sectionOrder: newOrder }
    set({
      document: updatedDoc,
      ...computeDerivedIntelligence(updatedDoc, get().activeTargetJob),
    })
  },

  toggleSectionVisibility: (key) => {
    const currentVisibility = get().document.sectionVisibility
    const updatedVisibility = {
      ...currentVisibility,
      [key]: !currentVisibility[key],
    }
    const updatedDoc = { ...get().document, sectionVisibility: updatedVisibility }
    set({
      document: updatedDoc,
      ...computeDerivedIntelligence(updatedDoc, get().activeTargetJob),
    })
  },

  addSkillToCategory: (categoryId, skill) => {
    const updatedDoc = {
      ...get().document,
      skills: get().document.skills.map((c) =>
        c.id === categoryId && !c.skills.includes(skill)
          ? { ...c, skills: [...c.skills, skill] }
          : c
      ),
    }
    set({
      document: updatedDoc,
      ...computeDerivedIntelligence(updatedDoc, get().activeTargetJob),
    })
  },

  removeSkillFromCategory: (categoryId, skill) => {
    const updatedDoc = {
      ...get().document,
      skills: get().document.skills.map((c) =>
        c.id === categoryId ? { ...c, skills: c.skills.filter((s) => s !== skill) } : c
      ),
    }
    set({
      document: updatedDoc,
      ...computeDerivedIntelligence(updatedDoc, get().activeTargetJob),
    })
  },

  selectBullet: (bullet) => {
    set({
      selectedBullet: bullet,
      isBulletEditorOpen: true,
    })
  },

  closeBulletEditor: () => {
    set({
      selectedBullet: null,
      isBulletEditorOpen: false,
    })
  },

  setPreflightOpen: (open) => set({ isPreflightOpen: open }),
  setSelectedScoreDetail: (key) => set({ selectedScoreDetail: key }),
  updateAdminConfig: (partial) => {
    set((state) => ({
      adminConfig: { ...state.adminConfig, ...partial },
    }))
  },

  switchVersion: (versionId) => {
    const targetVer = get().versions.find((v) => v.id === versionId)
    if (!targetVer) return

    set({
      activeVersionId: versionId,
      document: targetVer.document,
      ...computeDerivedIntelligence(targetVer.document, get().activeTargetJob),
    })
  },

  createVersion: (name, targetCompany, targetRole) => {
    const newVerId = `ver-${Date.now()}`
    const newDoc: ResumeDocument = {
      ...get().document,
      id: `res-${Date.now()}`,
      versionId: newVerId,
      name,
      targetCompany,
      targetRole,
      versionTag: `v${get().versions.length + 1}.0`,
      updatedAt: "Just now",
    }
    const newVerSummary: ResumeVersionSummary = {
      id: newVerId,
      versionTag: newDoc.versionTag,
      name,
      targetCompany,
      targetRole,
      updatedAt: "Just now",
      atsScore: 92,
      jobMatchScore: 89,
      impactScore: 85,
      changesSummary: [`Created dedicated version calibrated for ${targetCompany} (${targetRole})`],
      document: newDoc,
    }
    set((state) => ({
      versions: [newVerSummary, ...state.versions],
      activeVersionId: newVerId,
      document: newDoc,
      ...computeDerivedIntelligence(newDoc, state.activeTargetJob),
    }))
  },

  duplicateCurrentVersion: () => {
    const current = get().document
    const newVerId = `ver-${Date.now()}`
    const newDoc: ResumeDocument = {
      ...current,
      id: `res-${Date.now()}`,
      versionId: newVerId,
      name: `${current.name} (Copy)`,
      versionTag: `v${get().versions.length + 1}.0`,
      updatedAt: "Just now",
    }
    const newVerSummary: ResumeVersionSummary = {
      id: newVerId,
      versionTag: newDoc.versionTag,
      name: newDoc.name,
      targetCompany: current.targetCompany,
      targetRole: current.targetRole,
      updatedAt: "Just now",
      atsScore: get().atsReport.score,
      jobMatchScore: get().jobMatchReport.matchScore,
      impactScore: get().qualityReport.quantifiedImpact.score,
      changesSummary: ["Duplicated from active working document"],
      document: newDoc,
    }
    set((state) => ({
      versions: [newVerSummary, ...state.versions],
      activeVersionId: newVerId,
      document: newDoc,
    }))
  },

  deleteVersion: (versionId) => {
    const remaining = get().versions.filter((v) => v.id !== versionId)
    if (remaining.length === 0) return
    const nextVer = remaining[0]
    set({
      versions: remaining,
      activeVersionId: nextVer.id,
      document: nextVer.document,
      ...computeDerivedIntelligence(nextVer.document, get().activeTargetJob),
    })
  },

  loadSampleResume: () => {
    set({
      document: DEFAULT_RESUME_DOCUMENT,
      activeTargetJob: CURATED_TARGET_JOBS[0],
      ...computeDerivedIntelligence(DEFAULT_RESUME_DOCUMENT, CURATED_TARGET_JOBS[0]),
    })
  },

  importRawResumeText: (text, filename) => {
    // Basic parser mapping if raw text is uploaded
    const lines = text.split("\n").map((l) => l.trim()).filter(Boolean)
    const fullName = lines[0] || "Engineering Candidate"
    const updatedDoc: ResumeDocument = {
      ...DEFAULT_RESUME_DOCUMENT,
      id: `res-upload-${Date.now()}`,
      name: filename ? filename.replace(/\.[^/.]+$/, "") : "Imported Resume",
      updatedAt: "Just now",
      contact: {
        ...DEFAULT_RESUME_DOCUMENT.contact,
        fullName,
      },
    }
    set({
      document: updatedDoc,
      ...computeDerivedIntelligence(updatedDoc, get().activeTargetJob),
    })
  },
}))
