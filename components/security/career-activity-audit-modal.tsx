"use client"

import React, { useState, useEffect } from "react"
import {
  ShieldCheck,
  X,
  History,
  Trash2,
  Lock,
  Eye,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  FileText,
  Briefcase,
  Layers,
  FileCheck,
} from "lucide-react"
import type { CareerAuditRecord, CareerAuditEventType } from "@/lib/security/career-audit"
import { getCareerAuditRecords } from "@/lib/security/career-audit"
import {
  requestCareerDataDeletionAction,
  type DeletionTarget,
} from "@/app/actions/privacy-deletion"

export interface CareerActivityAuditModalProps {
  isOpen: boolean
  onClose: () => void
}

const ACTION_ICONS: Record<CareerAuditEventType, React.ReactNode> = {
  resume_analyzed: <FileText className="w-4 h-4 text-primary" />,
  resume_optimized: <Sparkles className="w-4 h-4 text-[#F2B705]" />,
  application_prepared: <Layers className="w-4 h-4 text-sky-500" />,
  application_authorized: <Lock className="w-4 h-4 text-primary" />,
  application_submitted: <FileCheck className="w-4 h-4 text-primary" />,
  recommendation_generated: <Briefcase className="w-4 h-4 text-violet-500" />,
}

export function CareerActivityAuditModal({
  isOpen,
  onClose,
}: CareerActivityAuditModalProps) {
  const [records, setRecords] = useState<CareerAuditRecord[]>([])
  const [activeTab, setActiveTab] = useState<"audit" | "privacy" | "deletion">("audit")
  const [deletingTarget, setDeletingTarget] = useState<DeletionTarget | null>(null)
  const [deletionStatus, setDeletionStatus] = useState<string | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)

  useEffect(() => {
    if (!isOpen) return
    let active = true
    queueMicrotask(() => {
      if (active) setRecords(getCareerAuditRecords())
    })
    return () => { active = false }
  }, [isOpen])

  if (!isOpen) return null

  const handleDelete = async (target: DeletionTarget) => {
    setIsProcessing(true)
    setDeletionStatus(null)
    const res = await requestCareerDataDeletionAction(target)
    setIsProcessing(false)
    setDeletingTarget(null)
    setDeletionStatus(res.message)
    setTimeout(() => setDeletionStatus(null), 4000)
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="career-security-audit-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-md animate-in fade-in-50"
    >
      <div className="w-full max-w-2xl bg-card border border-border rounded-3xl p-6 sm:p-7 shadow-2xl space-y-6 relative max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-start justify-between border-b border-border pb-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-primary/10 text-primary border border-primary/20">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Privacy & Security Transparency Center</span>
            </div>
            <h3 id="career-security-audit-title" className="text-xl font-sans font-bold font-normal text-foreground">
              What ASCI Did on Your Behalf
            </h3>
            <p className="text-xs text-muted-foreground">
              Audit log of automated actions, data isolation guarantees, and self-service data deletion.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl border border-border hover:bg-secondary text-muted-foreground hover:text-foreground cursor-pointer transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tab Buttons */}
        <div className="flex items-center gap-1 border-b border-border pb-2 text-xs font-semibold">
          {[
            { id: "audit", label: "Automated Action Log", count: records.length },
            { id: "privacy", label: "Security & Isolation Guarantees" },
            { id: "deletion", label: "Request Data Deletion" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
                activeTab === tab.id
                  ? "bg-foreground text-background font-bold shadow-xs"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary"
              }`}
            >
              <span>{tab.label}</span>
              {tab.count !== undefined && (
                <span className="ml-1.5 text-[10px] font-mono px-1.5 py-0.2 rounded-full bg-secondary text-muted-foreground">
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Tab 1: Automated Action Log */}
        {activeTab === "audit" && (
          <div className="space-y-3">
            <p className="text-xs text-muted-foreground">
              ASCI strictly never performs actions without your permission. Here is every automated workflow recorded:
            </p>

            <div className="space-y-2.5 max-h-[50vh] overflow-y-auto pr-1">
              {records.map((rec) => (
                <div
                  key={rec.id}
                  className="p-3.5 rounded-2xl border border-border bg-card/70 flex items-start gap-3 text-xs shadow-2xs hover:border-primary/40 transition-colors"
                >
                  <div className="p-2 rounded-xl bg-secondary shrink-0 mt-0.5">
                    {ACTION_ICONS[rec.actionType] || <History className="w-4 h-4" />}
                  </div>

                  <div className="space-y-1 flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-foreground">{rec.displayTitle}</span>
                      <span className="text-[10px] font-mono text-muted-foreground shrink-0">
                        {new Date(rec.timestamp).toLocaleDateString()}
                      </span>
                    </div>

                    <p className="text-muted-foreground text-[11px] leading-relaxed">
                      {rec.description}
                    </p>

                    <div className="flex items-center gap-2 pt-0.5 text-[10px] font-mono text-muted-foreground">
                      <span className="px-2 py-0.5 rounded-md bg-secondary/80">
                        Target: {rec.entityName}
                      </span>
                      <span>•</span>
                      <span className="text-primary font-semibold flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" />
                        Authorized by you
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 2: Security & Isolation Guarantees */}
        {activeTab === "privacy" && (
          <div className="space-y-4 text-xs">
            <div className="p-4 rounded-2xl border border-primary/30 bg-primary/5 space-y-2">
              <span className="font-semibold text-primary flex items-center gap-1.5">
                <Lock className="w-4 h-4" /> 1. Data Isolation & Tenant Boundaries
              </span>
              <p className="text-muted-foreground leading-relaxed">
                Row-Level Security (RLS) policies guarantee that you can only read, write, and modify your own resumes,
                applications, screening answers, and preferences. Other candidates or recruiters cannot view your private drafts.
              </p>
            </div>

            <div className="p-4 rounded-2xl border border-border bg-card/60 space-y-2">
              <span className="font-semibold text-foreground flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-primary" /> 2. Admin Access Minimization
              </span>
              <p className="text-muted-foreground leading-relaxed">
                Admins do NOT automatically have unrestricted access to private applicant records. Access is restricted to
                the minimum necessary for platform maintenance and strictly audited.
              </p>
            </div>

            <div className="p-4 rounded-2xl border border-border bg-card/60 space-y-2">
              <span className="font-semibold text-foreground flex items-center gap-1.5">
                <Lock className="w-4 h-4 text-primary" /> 3. Private Resume Storage & Signed URLs
              </span>
              <p className="text-muted-foreground leading-relaxed">
                Resumes are kept in encrypted private object storage. No public URLs exist. Preview and download links are
                time-limited cryptographically signed tokens valid only for 60 seconds.
              </p>
            </div>

            <div className="p-4 rounded-2xl border border-border bg-card/60 space-y-2">
              <span className="font-semibold text-foreground flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#F2B705]" /> 4. AI Processing Privacy & Sanitization
              </span>
              <p className="text-muted-foreground leading-relaxed">
                Before sending context to LLMs, personal contact details (phone numbers, addresses, government IDs) are
                automatically redacted. External job descriptions are filtered to neutralize prompt injection and SSRF.
              </p>
            </div>
          </div>
        )}

        {/* Tab 3: Request Data Deletion */}
        {activeTab === "deletion" && (
          <div className="space-y-4 text-xs">
            <p className="text-muted-foreground leading-relaxed">
              In accordance with your privacy rights, you can permanently purge any or all of your career data from ASCI
              servers at any time.
            </p>

            {deletionStatus && (
              <div className="p-3 rounded-xl bg-primary/10 border border-primary/30 text-primary font-mono text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{deletionStatus}</span>
              </div>
            )}

            <div className="space-y-2.5">
              {[
                { target: "resume" as DeletionTarget, label: "Delete Resume Files & Extracted Profiles" },
                { target: "career_profile" as DeletionTarget, label: "Delete Career Profile & Goals" },
                { target: "application_data" as DeletionTarget, label: "Delete Application History & Answers" },
                { target: "personalization_data" as DeletionTarget, label: "Delete Behavioral Personalization Weights" },
                { target: "all_career_data" as DeletionTarget, label: "Purge All Career Intelligence Data", danger: true },
              ].map((item) => (
                <div
                  key={item.target}
                  className="p-3.5 rounded-2xl border border-border bg-card flex items-center justify-between gap-3"
                >
                  <span className={`font-semibold ${item.danger ? "text-destructive" : "text-foreground"}`}>
                    {item.label}
                  </span>

                  {deletingTarget === item.target ? (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setDeletingTarget(null)}
                        className="px-2.5 py-1 rounded-lg border border-border hover:bg-secondary text-muted-foreground"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        disabled={isProcessing}
                        onClick={() => handleDelete(item.target)}
                        className="px-3 py-1 rounded-lg bg-destructive text-white font-semibold cursor-pointer shadow-xs"
                      >
                        {isProcessing ? "Deleting..." : "Confirm Delete"}
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setDeletingTarget(item.target)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold cursor-pointer transition-colors ${
                        item.danger
                          ? "border-destructive/40 text-destructive hover:bg-destructive hover:text-white"
                          : "border-border hover:bg-secondary text-foreground"
                      }`}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Request Deletion</span>
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between pt-3 border-t border-border">
          <span className="text-[11px] font-mono text-muted-foreground flex items-center gap-1">
            <Lock className="w-3 h-3 text-primary" />
            <span>End-to-end user isolation guaranteed</span>
          </span>

          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-primary text-primary-foreground text-xs font-semibold cursor-pointer shadow-xs"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}
