"use client"

import React, { useRef, useState } from "react"
import { WorkspaceHeader } from "./workspace-header"
import { SectionNavigator } from "./section-navigator"
import { DocumentPaperPreview } from "./document-paper-preview"
import { IntelligencePanel } from "./intelligence-panel"
import { BulletEditorPopover } from "./bullet-editor-popover"
import { ScoreBreakdownModal } from "./score-breakdown-modal"
import { ExportPreflightModal } from "./export-preflight-modal"
import { JobMatchView } from "./job-match-view"
import { RecommendationsView } from "./recommendations-view"
import { RoleBenchmarkView } from "./role-benchmark-view"
import { VersionManagementView } from "./version-management-view"
import { TemplateLibraryView } from "./template-library-view"
import { AdminConsoleModal } from "./admin-console-modal"

import { useResumeIntelligenceStore } from "@/lib/resume-intelligence/store"
import {
  Upload,
  Sparkles,
  FileText,
  ShieldCheck,
  Target,
  ArrowRight,
  CheckCircle2,
} from "lucide-react"

export function ResumeWorkspaceView() {
  const {
    activeView,
    loadSampleResume,
    importRawResumeText,
    document,
    isBulletEditorOpen,
  } = useResumeIntelligenceStore()

  const [isUploading, setIsUploading] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setIsUploading(true)
    try {
      const text = await file.text()
      importRawResumeText(text, file.name)
    } catch (err) {
      console.error("Failed to read file", err)
    } finally {
      setIsUploading(false)
    }
  }

  return (
    <div className="flex flex-col h-screen w-full bg-background text-foreground overflow-hidden">
      {/* 1. TOP LINEAR WORKSPACE HEADER */}
      <WorkspaceHeader />

      {/* Hidden File Input for Resume Upload */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".txt,.pdf,.docx"
        onChange={handleFileUpload}
        className="hidden"
      />

      {/* 2. MAIN ACTIVE VIEW ROUTER */}
      <div className="flex-1 flex overflow-hidden relative">
        {activeView === "workspace" && (
          <div className="flex-1 flex flex-col lg:flex-row h-full w-full overflow-hidden">
            {/* LEFT COLUMN: RESUME STRUCTURE (280px) */}
            <div className="hidden lg:block w-72 shrink-0 h-full">
              <SectionNavigator />
            </div>

            {/* CENTER COLUMN: ACTUAL RESUME TYPESET PREVIEW (LARGEST VISUAL AREA, FLEX-1) */}
            <div className="flex-1 h-full min-w-0">
              <DocumentPaperPreview />
            </div>

            {/* RIGHT COLUMN: INTELLIGENCE PANEL (360px) */}
            <div className="hidden xl:block w-88 shrink-0 h-full">
              <IntelligencePanel />
            </div>
          </div>
        )}

        {activeView === "job-match" && <JobMatchView />}
        {activeView === "recommendations" && <RecommendationsView />}
        {activeView === "benchmark" && <RoleBenchmarkView />}
        {activeView === "versions" && <VersionManagementView />}
        {activeView === "templates" && <TemplateLibraryView />}
        {activeView === "admin" && <AdminConsoleModal />}
      </div>

      {/* 3. MODALS & INLINE INSPECTORS */}
      {isBulletEditorOpen && <BulletEditorPopover />}
      <ScoreBreakdownModal />
      <ExportPreflightModal />
    </div>
  )
}
