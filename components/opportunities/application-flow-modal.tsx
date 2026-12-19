"use client"

import React, { useState, useEffect } from "react"
import Link from "next/link"
import {
  CheckCircle2,
  X,
  ArrowRight,
  ArrowLeft,
  FileText,
  User,
  HelpCircle,
  ShieldCheck,
  Sparkles,
  ExternalLink,
  Upload,
  Calendar,
  Clock,
  Briefcase,
  AlertCircle,
  Save,
} from "lucide-react"
import type { Opportunity } from "@/types/opportunities"
import { OpportunityUserActions } from "@/lib/opportunities/user-actions-store"
import type { ApplicationTrackingStatus } from "@/lib/application-tracker/types"

export interface ApplicationFlowModalProps {
  opportunity: Opportunity
  isOpen: boolean
  onClose: () => void
  onApplicationComplete?: (applicationId: string) => void
  studentProfile?: {
    name?: string
    email?: string
    phone?: string
    degree?: string
    skills?: string[]
  }
}

interface ApplicationDraftData {
  step: number
  eligibilityConfirmed: boolean
  fullName: string
  email: string
  phone: string
  location: string
  portfolioUrl: string
  githubUrl: string
  linkedinUrl: string
  selectedResume: string
  motivation: string
  portfolioProjectUrl: string
  teamDetails?: string
  lastSavedAt: string
}

const DEFAULT_DRAFT = (opp: Opportunity, profile?: any): ApplicationDraftData => ({
  step: 1,
  eligibilityConfirmed: false,
  fullName: profile?.name || "Theja M",
  email: profile?.email || "theja@asci.academy",
  phone: profile?.phone || "+91 98765 43210",
  location: "Bengaluru, India",
  portfolioUrl: "https://theja.dev",
  githubUrl: "https://github.com/theja",
  linkedinUrl: "https://linkedin.com/in/theja",
  selectedResume: "AI_Engineer_Resume_2026.pdf",
  motivation: "",
  portfolioProjectUrl: "",
  teamDetails: opp.type === "hackathon" ? "Team Nexus (3 members)" : "",
  lastSavedAt: new Date().toISOString(),
})

export function ApplicationFlowModal({
  opportunity,
  isOpen,
  onClose,
  onApplicationComplete,
  studentProfile,
}: ApplicationFlowModalProps) {
  const draftKey = `asci_app_draft_${opportunity.id}`

  const [formData, setFormData] = useState<ApplicationDraftData>(() =>
    DEFAULT_DRAFT(opportunity, studentProfile)
  )
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [submittedAppId, setSubmittedAppId] = useState<string | null>(null)
  const [saveStatus, setSaveStatus] = useState<string>("Draft auto-saved")

  // Load draft on mount
  useEffect(() => {
    if (typeof window === "undefined") return
    try {
      const saved = localStorage.getItem(draftKey)
      if (saved) {
        const parsed = JSON.parse(saved)
        queueMicrotask(() => setFormData((prev) => ({ ...prev, ...parsed })))
      }
    } catch {
      // ignore
    }
  }, [draftKey])

  // Save draft on state changes
  const updateData = (updates: Partial<ApplicationDraftData>) => {
    setFormData((prev) => {
      const next = { ...prev, ...updates, lastSavedAt: new Date().toISOString() }
      if (typeof window !== "undefined") {
        try {
          localStorage.setItem(draftKey, JSON.stringify(next))
          setSaveStatus("Saved just now")
        } catch {
          // ignore
        }
      }
      return next
    })
  }

  if (!isOpen) return null

  const { title, organizer, company, type, eligibility, registration_deadline } = opportunity
  const orgName = organizer?.name || company?.name || "ASCI Partner"

  const STEPS = [
    { number: 1, label: "Eligibility" },
    { number: 2, label: "Profile" },
    { number: 3, label: "Resume" },
    { number: 4, label: "Questions" },
    { number: 5, label: "Review" },
    { number: 6, label: "Submit" },
  ]

  const handleNext = () => {
    if (formData.step < 6) {
      updateData({ step: formData.step + 1 })
    }
  }

  const handleBack = () => {
    if (formData.step > 1) {
      updateData({ step: formData.step - 1 })
    }
  }

  const handleSubmit = async () => {
    setIsSubmitting(true)

    // Simulate fast reliable submission
    await new Promise((resolve) => setTimeout(resolve, 600))

    // Record apply and track application as Applied
    OpportunityUserActions.recordApply(opportunity)
    const newAppId = OpportunityUserActions.trackApplication(
      opportunity,
      "Applied",
      `Applied via ASCI Verified Direct Pipeline on ${new Date().toLocaleDateString()}. Selected resume: ${formData.selectedResume}.`
    )

    // Clear draft
    if (typeof window !== "undefined") {
      try {
        localStorage.removeItem(draftKey)
      } catch {
        // ignore
      }
    }

    setSubmittedAppId(newAppId)
    setIsSubmitting(false)
    setIsSubmitted(true)

    if (onApplicationComplete) {
      onApplicationComplete(newAppId)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-md animate-in fade-in">
      <div
        data-testid="application-flow-modal"
        className="relative w-full max-w-2xl rounded-2xl border border-border bg-card shadow-2xl overflow-hidden flex flex-col max-h-[92vh]"
      >
        {/* Modal Top Header */}
        <div className="p-4 sm:p-5 border-b border-border/80 bg-secondary/30 flex items-center justify-between gap-4">
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono uppercase text-primary font-bold">
                {orgName}
              </span>
              <span className="text-muted-foreground text-xs">•</span>
              <span className="text-xs text-muted-foreground capitalize font-medium">{type}</span>
            </div>
            <h2 className="text-base sm:text-lg font-bold text-foreground truncate max-w-md">
              {title}
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-mono text-muted-foreground">
              <Save className="w-3 h-3 text-primary" />
              <span>{saveStatus}</span>
            </span>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg border border-border hover:bg-secondary text-muted-foreground hover:text-foreground cursor-pointer transition-colors"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Stepper Bar (if not submitted) */}
        {!isSubmitted && (
          <div className="px-4 sm:px-6 pt-3 pb-2 border-b border-border/40 bg-card">
            <div className="flex items-center justify-between">
              {STEPS.map((s) => (
                <div
                  key={s.number}
                  className={`flex items-center gap-1.5 text-xs font-mono transition-colors ${
                    s.number === formData.step
                      ? "text-primary font-bold"
                      : s.number < formData.step
                      ? "text-primary font-medium"
                      : "text-muted-foreground"
                  }`}
                >
                  <span
                    className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] border ${
                      s.number === formData.step
                        ? "bg-primary text-primary-foreground border-primary"
                        : s.number < formData.step
                        ? "bg-primary text-white border-primary"
                        : "border-border text-muted-foreground"
                    }`}
                  >
                    {s.number < formData.step ? "✓" : s.number}
                  </span>
                  <span className="hidden sm:inline">{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
          {/* SUCCESS / AFTER APPLICATION STATE */}
          {isSubmitted ? (
            <div
              data-testid="after-application-screen"
              className="py-4 space-y-6 animate-in zoom-in-95 duration-200"
            >
              <div className="flex flex-col items-center text-center space-y-2">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/30 flex items-center justify-center text-primary shadow-sm">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-foreground">
                  Application Submitted! 🎉
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground max-w-md">
                  Your application package for <strong className="text-foreground">{title}</strong> has been transmitted directly to <strong className="text-foreground">{orgName}</strong>.
                </p>
              </div>

              {/* Status and Expected Next Steps Card */}
              <div className="rounded-xl border border-border bg-secondary/30 p-4 sm:p-5 space-y-3.5">
                <div className="flex items-center justify-between pb-3 border-b border-border/60">
                  <span className="text-xs font-mono uppercase text-muted-foreground">Current Status</span>
                  <span className="px-2.5 py-1 rounded-full bg-primary/10 text-primary dark:text-sky-400 font-mono text-xs font-bold border border-primary/20">
                    Applied
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="space-y-1">
                    <span className="font-mono uppercase text-muted-foreground text-[10px]">Application ID</span>
                    <div className="font-mono font-bold text-foreground">{submittedAppId || "ASCI-APP-2026-9812"}</div>
                  </div>
                  <div className="space-y-1">
                    <span className="font-mono uppercase text-muted-foreground text-[10px]">Timestamp</span>
                    <div className="font-mono text-foreground">{new Date().toLocaleString("en-IN")}</div>
                  </div>
                </div>

                {/* Timeline & Expected Next Step */}
                <div className="p-3.5 rounded-lg bg-card border border-border/80 space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-foreground">
                    <Clock className="w-3.5 h-3.5 text-primary" />
                    <span>Expected Next Step & Timeline</span>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Review Turnaround: <strong>3–5 business days</strong>. Qualified candidates will receive an automated invitation to Round 1 Technical Screening.
                  </p>
                  <div className="flex items-center gap-2 pt-1 text-[11px] font-mono text-primary">
                    <span>Next Action:</span>
                    <span className="text-foreground font-medium">Keep email and notifications active for assessment credentials.</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl border border-border hover:bg-secondary text-xs font-semibold text-foreground cursor-pointer transition-colors"
                >
                  Close &amp; Back to Details
                </button>
                <Link
                  href="/applications"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-6 py-2.5 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-bold shadow-xs transition-colors"
                >
                  <span>View in Applications Tracker</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ) : (
            <>
              {/* STEP 1: ELIGIBILITY */}
              {formData.step === 1 && (
                <div className="space-y-4 animate-in fade-in">
                  <div className="space-y-1">
                    <h3 className="text-base font-bold text-foreground">
                      Step 1: Verify Eligibility
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      Ensure you meet the target criteria before proceeding with your application.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl border border-border bg-secondary/30 space-y-2.5 text-xs">
                    <div className="font-semibold text-foreground">Requirement Summary:</div>
                    <p className="text-muted-foreground leading-relaxed">
                      {eligibility || "Open to all enrolled students and recent graduates in Computer Science, AI, or related quantitative disciplines."}
                    </p>
                    <div className="pt-2 flex items-center gap-2 text-primary dark:text-sky-400 font-medium">
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      <span>Your profile satisfies degree, location, and graduation requirements.</span>
                    </div>
                  </div>

                  <label className="flex items-start gap-3 p-3.5 rounded-xl border border-border/80 bg-card hover:bg-secondary/40 cursor-pointer transition-colors">
                    <input
                      type="checkbox"
                      checked={formData.eligibilityConfirmed}
                      onChange={(e) => updateData({ eligibilityConfirmed: e.target.checked })}
                      className="mt-0.5 rounded text-primary focus:ring-primary accent-primary"
                    />
                    <div className="text-xs text-foreground space-y-0.5">
                      <span className="font-semibold block">I confirm that I satisfy all stated eligibility criteria</span>
                      <span className="text-[11px] text-muted-foreground block">
                        False statements can disqualify application review per ASCI verified standards.
                      </span>
                    </div>
                  </label>
                </div>
              )}

              {/* STEP 2: PROFILE */}
              {formData.step === 2 && (
                <div className="space-y-4 animate-in fade-in">
                  <div className="space-y-1">
                    <h3 className="text-base font-bold text-foreground">Step 2: Candidate Profile</h3>
                    <p className="text-xs text-muted-foreground">
                      Pre-filled from your verified student intelligence account.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div className="space-y-1">
                      <label className="text-xs font-mono uppercase text-muted-foreground">Full Name</label>
                      <input
                        type="text"
                        value={formData.fullName}
                        onChange={(e) => updateData({ fullName: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-border bg-secondary/50 text-foreground text-xs focus:ring-1 focus:ring-primary outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-mono uppercase text-muted-foreground">Email</label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => updateData({ email: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-border bg-secondary/50 text-foreground text-xs focus:ring-1 focus:ring-primary outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-mono uppercase text-muted-foreground">Phone</label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => updateData({ phone: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-border bg-secondary/50 text-foreground text-xs focus:ring-1 focus:ring-primary outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-mono uppercase text-muted-foreground">Current City</label>
                      <input
                        type="text"
                        value={formData.location}
                        onChange={(e) => updateData({ location: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-border bg-secondary/50 text-foreground text-xs focus:ring-1 focus:ring-primary outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-mono uppercase text-muted-foreground">GitHub Profile</label>
                    <input
                      type="url"
                      value={formData.githubUrl}
                      onChange={(e) => updateData({ githubUrl: e.target.value })}
                      placeholder="https://github.com/..."
                      className="w-full px-3 py-2 rounded-xl border border-border bg-secondary/50 text-foreground text-xs focus:ring-1 focus:ring-primary outline-none"
                    />
                  </div>
                </div>
              )}

              {/* STEP 3: RESUME */}
              {formData.step === 3 && (
                <div className="space-y-4 animate-in fade-in">
                  <div className="space-y-1">
                    <h3 className="text-base font-bold text-foreground">Step 3: Select Resume</h3>
                    <p className="text-xs text-muted-foreground">
                      Choose an ATS-optimized resume version from your workspace.
                    </p>
                  </div>

                  <div className="space-y-2.5">
                    {["AI_Engineer_Resume_2026.pdf", "FullStack_General_Resume.pdf"].map((res) => (
                      <label
                        key={res}
                        className={`flex items-center justify-between p-3.5 rounded-xl border cursor-pointer transition-all ${
                          formData.selectedResume === res
                            ? "border-primary bg-primary/5 ring-1 ring-primary"
                            : "border-border bg-card hover:bg-secondary/40"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <input
                            type="radio"
                            name="selectedResume"
                            value={res}
                            checked={formData.selectedResume === res}
                            onChange={(e) => updateData({ selectedResume: e.target.value })}
                            className="text-primary accent-primary"
                          />
                          <div>
                            <div className="text-xs font-bold text-foreground">{res}</div>
                            <div className="text-[11px] text-muted-foreground">
                              Parsed and verified with ASCI ATS Engine
                            </div>
                          </div>
                        </div>
                        <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary dark:text-sky-400 text-[10px] font-mono font-bold">
                          94% Match
                        </span>
                      </label>
                    ))}
                  </div>

                  <div className="p-3 rounded-xl border border-dashed border-border bg-secondary/20 flex items-center justify-center gap-2 text-xs text-muted-foreground hover:text-foreground cursor-pointer">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload a new resume PDF (Max 5MB)</span>
                  </div>
                </div>
              )}

              {/* STEP 4: QUESTIONS */}
              {formData.step === 4 && (
                <div className="space-y-4 animate-in fade-in">
                  <div className="space-y-1">
                    <h3 className="text-base font-bold text-foreground">Step 4: Targeted Questions</h3>
                    <p className="text-xs text-muted-foreground">
                      Short answers help recruiters fast-track your review.
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-foreground">
                      Why are you interested in this {type}? (Max 200 words)
                    </label>
                    <textarea
                      rows={3}
                      value={formData.motivation}
                      onChange={(e) => updateData({ motivation: e.target.value })}
                      placeholder="Share what makes you excited about this opportunity and relevant projects..."
                      className="w-full px-3 py-2 rounded-xl border border-border bg-secondary/50 text-foreground text-xs focus:ring-1 focus:ring-primary outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-foreground">
                      Best Project Link (GitHub or Live Demo)
                    </label>
                    <input
                      type="url"
                      value={formData.portfolioProjectUrl}
                      onChange={(e) => updateData({ portfolioProjectUrl: e.target.value })}
                      placeholder="https://github.com/username/project"
                      className="w-full px-3 py-2 rounded-xl border border-border bg-secondary/50 text-foreground text-xs focus:ring-1 focus:ring-primary outline-none"
                    />
                  </div>

                  {type === "hackathon" && (
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-foreground">
                        Team Details (Team Name or &apos;Solo&apos;)
                      </label>
                      <input
                        type="text"
                        value={formData.teamDetails}
                        onChange={(e) => updateData({ teamDetails: e.target.value })}
                        placeholder="e.g. Team Nexus (3 members)"
                        className="w-full px-3 py-2 rounded-xl border border-border bg-secondary/50 text-foreground text-xs focus:ring-1 focus:ring-primary outline-none"
                      />
                    </div>
                  )}
                </div>
              )}

              {/* STEP 5: REVIEW */}
              {formData.step === 5 && (
                <div className="space-y-4 animate-in fade-in">
                  <div className="space-y-1">
                    <h3 className="text-base font-bold text-foreground">Step 5: Review Package</h3>
                    <p className="text-xs text-muted-foreground">
                      Verify all information before final submission.
                    </p>
                  </div>

                  <div className="rounded-xl border border-border bg-secondary/30 divide-y divide-border/60 text-xs">
                    <div className="p-3 flex items-center justify-between">
                      <span className="text-muted-foreground font-mono">Eligibility</span>
                      <span className="text-primary font-bold">Confirmed ✓</span>
                    </div>
                    <div className="p-3 flex items-center justify-between">
                      <span className="text-muted-foreground font-mono">Candidate</span>
                      <span className="font-semibold text-foreground">{formData.fullName} ({formData.email})</span>
                    </div>
                    <div className="p-3 flex items-center justify-between">
                      <span className="text-muted-foreground font-mono">Resume</span>
                      <span className="font-semibold text-primary">{formData.selectedResume}</span>
                    </div>
                    <div className="p-3 flex items-center justify-between">
                      <span className="text-muted-foreground font-mono">Project Link</span>
                      <span className="font-mono text-muted-foreground truncate max-w-xs">
                        {formData.portfolioProjectUrl || "Not provided"}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 6: SUBMIT */}
              {formData.step === 6 && (
                <div className="space-y-4 animate-in fade-in text-center py-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 border border-primary/20 mx-auto flex items-center justify-center text-primary">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <div className="space-y-1 max-w-md mx-auto">
                    <h3 className="text-base font-bold text-foreground">Ready to Submit</h3>
                    <p className="text-xs text-muted-foreground">
                      Clicking submit will finalize your application and transmit your verified profile to <strong className="text-foreground">{orgName}</strong>.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl border border-border bg-secondary/40 text-xs text-muted-foreground max-w-md mx-auto text-left space-y-1 font-mono">
                    <div>✓ Automated status tracking enabled</div>
                    <div>✓ Recruiter notification dispatched</div>
                    <div>✓ Direct confirmation sent to {formData.email}</div>
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* Modal Bottom Actions */}
        {!isSubmitted && (
          <div className="p-4 sm:p-5 border-t border-border/80 bg-secondary/20 flex items-center justify-between gap-3">
            {formData.step > 1 ? (
              <button
                type="button"
                onClick={handleBack}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-border hover:bg-secondary text-xs font-semibold text-muted-foreground hover:text-foreground cursor-pointer transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back</span>
              </button>
            ) : (
              <div />
            )}

            {formData.step < 6 ? (
              <button
                type="button"
                onClick={handleNext}
                disabled={formData.step === 1 && !formData.eligibilityConfirmed}
                className={`inline-flex items-center gap-1.5 px-5 py-2 rounded-xl text-xs font-bold transition-all shadow-xs cursor-pointer ${
                  formData.step === 1 && !formData.eligibilityConfirmed
                    ? "bg-secondary text-muted-foreground border border-border cursor-not-allowed opacity-60"
                    : "bg-primary hover:bg-primary/90 text-primary-foreground"
                }`}
              >
                <span>Continue</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="inline-flex items-center gap-2 px-6 py-2 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-bold shadow-md transition-all cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <span className="animate-spin w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full" />
                    <span>Transmitting...</span>
                  </>
                ) : (
                  <>
                    <span>Submit Application</span>
                    <Sparkles className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
