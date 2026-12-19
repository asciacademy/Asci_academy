"use client"

import React, { useRef, useState } from "react"
import { ResumeWorkspaceView } from "@/components/resume-intelligence/resume-workspace-view"
import { useResumeIntelligenceStore } from "@/lib/resume-intelligence/store"
import { analyzeResumeFileAction } from "@/app/actions/resume-analyzer"
import { convertStructuredDataToResumeDocument } from "@/lib/resume-data/converter"
import { auditATSCompatibility } from "@/lib/ats/diagnostics"
import { analyzeJobMatch } from "@/lib/job-match/matcher"
import { evaluateMultiDimensionalQuality } from "@/lib/scoring/quality-engine"
import {
  AlertTriangle,
  CheckCircle2,
  Info,
  Trash2,
  Upload,
  X,
} from "lucide-react"

export function ResumeAnalyzerView() {
  const { document: activeDoc, activeTargetJob } = useResumeIntelligenceStore()
  const [isUploading, setIsUploading] = useState(false)
  const [uploadError, setUploadError] = useState<string | null>(null)
  const [uploadSuccess, setUploadSuccess] = useState<string | null>(null)
  const [showScoreHelp, setShowScoreHelp] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const isSampleActive =
    activeDoc.versionId.includes("sample") ||
    activeDoc.contact.email.endsWith("example.com") ||
    activeDoc.id === "doc-sample"

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setIsUploading(true)
    setUploadError(null)
    setUploadSuccess(null)

    try {
      const formData = new FormData()
      formData.append("file", file)

      const res = await analyzeResumeFileAction(formData)
      if (res.success && res.result?.extractedProfile) {
        const converted = convertStructuredDataToResumeDocument(
          res.result.extractedProfile,
          file.name
        )

        const atsReport = auditATSCompatibility(converted)
        const matchReport = analyzeJobMatch(converted, activeTargetJob)
        const qualityReport = evaluateMultiDimensionalQuality(converted, atsReport, matchReport)

        useResumeIntelligenceStore.setState((state) => ({
          document: converted,
          activeVersionId: converted.versionId,
          versions: [
            {
              id: converted.versionId,
              versionTag: "v1.0 (Uploaded)",
              name: file.name.replace(/\.[^/.]+$/, ""),
              targetCompany: converted.targetCompany,
              targetRole: converted.targetRole,
              updatedAt: "Just now",
              atsScore: atsReport.score,
              jobMatchScore: matchReport.matchScore,
              impactScore: qualityReport.overallScore,
              changesSummary: [`Parsed from ${file.name} and scored deterministically`],
              document: converted,
            },
            ...state.versions,
          ],
        }))
        setUploadSuccess(`Parsed ${file.name}. Scores below are computed from the extracted text.`)
      } else {
        setUploadError(res.error || "Failed to parse resume document.")
      }
    } catch (err: unknown) {
      setUploadError(
        err instanceof Error ? err.message : "An unexpected error occurred during document parsing."
      )
    } finally {
      setIsUploading(false)
      if (fileInputRef.current) fileInputRef.current.value = ""
    }
  }

  const handleDeleteCareerData = () => {
    if (
      !window.confirm(
        "Delete all saved resume drafts, versions, and local analysis data from this browser?"
      )
    ) {
      return
    }
    try {
      Object.keys(window.localStorage)
        .filter((k) => k.startsWith("asci_resume") || k.startsWith("resume_"))
        .forEach((k) => window.localStorage.removeItem(k))
    } catch {
      // Ignore storage access errors in restricted modes.
    }
    const blankDoc = {
      ...activeDoc,
      id: "doc-empty",
      versionId: "v-empty",
      targetCompany: "",
      targetRole: "",
      contact: {
        ...activeDoc.contact,
        fullName: "",
        email: "",
        phone: "",
        location: "",
        linkedin: "",
        github: "",
        portfolio: "",
      },
      summary: "",
      experience: [],
      projects: [],
      education: [],
      skills: [],
    }
    useResumeIntelligenceStore.setState({
      document: blankDoc,
      activeVersionId: "v-empty",
      versions: [],
    })
    setUploadError(null)
    setUploadSuccess("Saved resume data cleared from this workspace.")
  }

  return (
    <div className="relative flex min-h-[700px] w-full flex-col bg-[var(--ds-canvas)] text-[var(--ds-text)]">
      {/* Honest Data Banner + Controls */}
      <div className="border-b border-[var(--ds-border)] bg-[var(--ds-surface)] px-4 py-3 text-xs sm:px-6">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {isSampleActive && (
              <span className="rounded-[var(--ds-radius-sm)] bg-[#F59E0B] px-2 py-0.5 font-semibold text-[#0F172A]">
                Sample preview — not your real score
              </span>
            )}
            <button
              type="button"
              onClick={() => setShowScoreHelp((v) => !v)}
              className="inline-flex min-h-8 cursor-pointer items-center gap-1 font-medium text-[var(--ds-primary)] hover:underline"
            >
              <Info className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{showScoreHelp ? "Hide score explanation" : "What do scores mean?"}</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={isUploading}
              className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-[var(--ds-radius-md)] bg-[var(--ds-primary)] px-3 text-xs font-semibold text-[var(--ds-primary-fg)] hover:bg-[var(--ds-primary-hover)] disabled:opacity-60"
            >
              <Upload className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isUploading ? "Parsing…" : "Upload resume"}</span>
            </button>
            <button
              type="button"
              onClick={handleDeleteCareerData}
              className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-[var(--ds-radius-md)] border border-[var(--ds-danger)]/40 bg-[var(--ds-danger-soft)] px-3 text-xs font-semibold text-[var(--ds-danger)] hover:opacity-90"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Delete my data</span>
            </button>
          </div>
        </div>

        {showScoreHelp && (
          <div className="mx-auto mt-3 max-w-[1440px] rounded-[var(--ds-radius-md)] border border-[var(--ds-border)] bg-[var(--ds-canvas)] p-3 text-xs leading-5 text-[var(--ds-text-muted)]">
            <strong className="text-[var(--ds-text)]">ATS Compatibility</strong> checks formatting, section headings, contact fields, and parseable structure.{" "}
            <strong className="text-[var(--ds-text)]">Job Match</strong> compares extracted keywords against your selected target role.{" "}
            <strong className="text-[var(--ds-text)]">Impact / Quality</strong> checks quantified outcomes and action verbs. These are heuristic indicators — not hiring guarantees.
          </div>
        )}
      </div>

      {/* Upload Status Banner */}
      {(uploadSuccess || uploadError || isUploading) && (
        <div
          role={uploadError ? "alert" : "status"}
          className={`z-50 flex items-center justify-between border-b px-4 py-2 text-xs ${
            uploadError
              ? "border-[var(--ds-danger)]/30 bg-[var(--ds-danger-soft)] text-[var(--ds-danger)]"
              : "border-[var(--ds-border)] bg-[var(--ds-primary-soft)] text-[var(--ds-primary)]"
          }`}
        >
          <div className="flex items-center gap-2">
            {uploadError ? (
              <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
            ) : isUploading ? (
              <div className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent shrink-0" />
            ) : (
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            )}
            <span>
              {isUploading ? "Extracting text and computing scores…" : uploadError || uploadSuccess}
            </span>
          </div>
          <button
            type="button"
            aria-label="Dismiss notification"
            onClick={() => {
              setUploadError(null)
              setUploadSuccess(null)
            }}
            className="cursor-pointer p-1 hover:opacity-75"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf,.docx,.txt"
        onChange={handleFileUpload}
        className="hidden"
      />

      <div className="flex-1 overflow-auto">
        <ResumeWorkspaceView />
      </div>
    </div>
  )
}
