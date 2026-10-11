"use client"

import React, { useRef, useState } from "react"
import { ResumeWorkspaceView } from "@/components/resume-intelligence/resume-workspace-view"
import { useResumeIntelligenceStore } from "@/lib/resume-intelligence/store"
import { analyzeResumeFileAction } from "@/app/actions/resume-analyzer"
import { convertStructuredDataToResumeDocument } from "@/lib/resume-data/converter"
import {
  Upload,
  Sparkles,
  FileText,
  AlertTriangle,
  CheckCircle2,
  X,
} from "lucide-react"

export function ResumeAnalyzerView() {
  const { loadSampleResume } = useResumeIntelligenceStore()
  const [isUploading, setIsUploading] = useState(false)
  const [uploadError, setUploadError] = useState<string | null>(null)
  const [uploadSuccess, setUploadSuccess] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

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
              atsScore: 92,
              jobMatchScore: 88,
              impactScore: 82,
              changesSummary: [`Imported directly from ${file.name} document parse`],
              document: converted,
            },
            ...state.versions,
          ],
        }))
        setUploadSuccess(`Successfully parsed ${file.name} and loaded into workspace.`)
      } else {
        setUploadError(res.error || "Failed to parse resume document.")
      }
    } catch (err: any) {
      setUploadError(err.message || "An unexpected error occurred during document parsing.")
    } finally {
      setIsUploading(false)
      if (fileInputRef.current) fileInputRef.current.value = ""
    }
  }

  return (
    <div className="relative flex h-[calc(100svh-4rem)] min-h-[700px] w-full flex-col bg-background text-foreground overflow-hidden">
      {/* Upload Status Notification Banner */}
      {(uploadSuccess || uploadError || isUploading) && (
        <div
          className={`px-4 py-2 text-xs flex items-center justify-between z-50 border-b transition-all ${
            uploadError
              ? "bg-rose-500/10 border-rose-500/30 text-rose-600 dark:text-rose-400"
              : isUploading
              ? "bg-primary/10 border-primary/30 text-primary"
              : "bg-primary/10 border-primary/30 text-primary"
          }`}
        >
          <div className="flex items-center gap-2">
            {uploadError ? (
              <AlertTriangle className="size-4 shrink-0" />
            ) : isUploading ? (
              <div className="size-3.5 rounded-full border-2 border-primary border-t-transparent animate-spin shrink-0" />
            ) : (
              <CheckCircle2 className="size-4 shrink-0" />
            )}
            <span>
              {isUploading
                ? "Extracting credentials and parsing resume document..."
                : uploadError || uploadSuccess}
            </span>
          </div>

          <button
            onClick={() => {
              setUploadError(null)
              setUploadSuccess(null)
            }}
            className="p-1 hover:opacity-75"
          >
            <X className="size-3.5" />
          </button>
        </div>
      )}

      {/* Hidden File Input */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf,.docx,.txt"
        onChange={handleFileUpload}
        className="hidden"
      />

      {/* The Master Linear/Notion/Stripe Grade Resume Workspace */}
      <ResumeWorkspaceView />
    </div>
  )
}
