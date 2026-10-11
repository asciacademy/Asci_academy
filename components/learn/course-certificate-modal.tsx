"use client"

import React, { useState } from "react"
import {
  Award,
  ShieldCheck,
  Download,
  Share2,
  Check,
  Copy,
  ExternalLink,
  X,
  Sparkles,
  CheckCircle2,
} from "lucide-react"

export interface CourseCertificateModalProps {
  isOpen: boolean
  onClose: () => void
  courseTitle: string
  studentName?: string
  skills?: string[]
  certificateId?: string
  issueDate?: string
}

export function CourseCertificateModal({
  isOpen,
  onClose,
  courseTitle,
  studentName = "Alex Carter",
  skills = ["Python", "Algorithms", "System Design"],
  certificateId = "ASCI-CERT-2026-8924",
  issueDate = "September 27, 2026",
}: CourseCertificateModalProps) {
  const [copied, setCopied] = useState(false)
  const [shared, setShared] = useState<string | null>(null)

  if (!isOpen) return null

  const verifyUrl = `/verify/${certificateId}`
  const fullVerifyUrl = typeof window !== "undefined" 
    ? `${window.location.origin}${verifyUrl}`
    : `https://asci.academy${verifyUrl}`

  const handleCopyLink = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(fullVerifyUrl)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    }
  }

  const handleDownload = () => {
    if (typeof window !== "undefined") {
      window.print()
    }
  }

  const handleShareLinkedIn = () => {
    const text = encodeURIComponent(
      `I'm excited to share that I've completed ${courseTitle} and earned my verified engineering certificate on ASCI Academy!`
    )
    const url = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(fullVerifyUrl)}&summary=${text}`
    window.open(url, "_blank", "noopener,noreferrer")
    setShared("LinkedIn")
    setTimeout(() => setShared(null), 3000)
  }

  const handleShareTwitter = () => {
    const text = encodeURIComponent(
      `Earned my verified certification in ${courseTitle} on @ASCIAcademy! Check out my credential: ${fullVerifyUrl}`
    )
    const url = `https://twitter.com/intent/tweet?text=${text}`
    window.open(url, "_blank", "noopener,noreferrer")
    setShared("X (Twitter)")
    setTimeout(() => setShared(null), 3000)
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="certificate-dialog-title"
      data-testid="course-certificate-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-md animate-in fade-in duration-200"
    >
      {/* Backdrop click dismiss */}
      <div className="absolute inset-0" onClick={onClose} />

      <div className="relative w-full max-w-2xl bg-card border border-border/90 rounded-3xl shadow-2xl overflow-hidden z-10 flex flex-col max-h-[90vh]">
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border/60 bg-secondary/30 shrink-0">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-primary/10 text-primary">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h2 id="certificate-dialog-title" className="text-sm font-bold text-foreground">
                Course Completed! Verified Certificate
              </h2>
              <p className="text-[11px] text-muted-foreground font-mono">
                Credential ID: {certificateId}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close certificate dialog"
            className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Certificate Visual Preview Canvas */}
        <div className="p-6 sm:p-8 overflow-y-auto flex-1 space-y-6">
          <div
            id="printable-certificate"
            className="relative rounded-2xl border-4 border-double border-primary/30 bg-gradient-to-b from-[#FDFBF7] to-[#F5EFE6] dark:from-[#0B0E14]/40 dark:to-[#07090E]/90 p-8 sm:p-10 text-center shadow-inner space-y-6 overflow-hidden"
          >
            {/* Subtle watermark background emblem */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-5">
              <Award className="w-72 h-72 text-primary" />
            </div>

            {/* Top Seal */}
            <div className="flex flex-col items-center gap-1.5">
              <div className="w-12 h-12 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center text-primary shadow-xs">
                <Sparkles className="w-6 h-6 text-primary" />
              </div>
              <span className="font-mono text-[10px] tracking-widest uppercase font-bold text-primary">
                ASCI ACADEMY · CREDENTIAL VERIFICATION
              </span>
            </div>

            {/* Certificate Heading */}
            <div className="space-y-1">
              <h3 className="font-sans text-2xl sm:text-3xl font-bold text-foreground tracking-tight">
                Certificate of Engineering Mastery
              </h3>
              <p className="text-xs text-muted-foreground italic">
                This document certifies that
              </p>
            </div>

            {/* Recipient Name */}
            <div className="py-2 border-b-2 border-primary/20 max-w-sm mx-auto">
              <div className="font-sans text-xl sm:text-2xl font-bold text-foreground tracking-wide">
                {studentName}
              </div>
            </div>

            {/* Award Reason */}
            <div className="space-y-1 max-w-md mx-auto">
              <p className="text-xs text-muted-foreground">
                has successfully completed all modules, real-world engineering sandboxes, and capstone challenges for
              </p>
              <div className="text-base sm:text-lg font-bold text-foreground text-primary">
                {courseTitle}
              </div>
            </div>

            {/* Skills Badges */}
            {skills.length > 0 && (
              <div className="flex flex-wrap items-center justify-center gap-1.5 pt-2">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-0.5 rounded-full bg-secondary text-foreground text-[10px] font-mono border border-border/60"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            )}

            {/* Footer Signatures & Verification Details */}
            <div className="pt-6 border-t border-border/60 grid grid-cols-2 gap-4 text-left font-mono text-[10px]">
              <div>
                <div className="text-muted-foreground uppercase tracking-wider">Issued On</div>
                <div className="font-bold text-foreground">{issueDate}</div>
                <div className="text-muted-foreground mt-1">Verification Hash:</div>
                <div className="text-primary font-mono truncate">{certificateId}</div>
              </div>

              <div className="text-right flex flex-col justify-end items-end">
                <div className="flex items-center gap-1 text-primary font-bold mb-1">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Cryptographically Verified</span>
                </div>
                <div className="font-sans text-xs font-bold text-foreground">
                  ASCI Academic Standards Board
                </div>
              </div>
            </div>
          </div>

          {/* Verification Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl bg-secondary/50 border border-border/80 text-xs">
            <div className="flex items-center gap-2 min-w-0">
              <ShieldCheck className="w-4 h-4 text-primary shrink-0" />
              <div className="truncate">
                <span className="text-muted-foreground">Permanent verification link: </span>
                <span className="font-mono font-bold text-foreground truncate">{fullVerifyUrl}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-1.5 rounded-full bg-card border border-border text-foreground hover:bg-secondary text-xs font-semibold cursor-pointer shrink-0 transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-primary" />
                  <span className="text-primary font-bold">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Link</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Bottom Actions Bar: Download & Share */}
        <div className="p-4 sm:p-6 border-t border-border/60 bg-secondary/20 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleShareLinkedIn}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0077B5]/10 text-[#0077B5] hover:bg-[#0077B5]/20 text-xs font-bold transition-colors cursor-pointer border border-[#0077B5]/20"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>Share to LinkedIn</span>
            </button>

            <button
              type="button"
              onClick={handleShareTwitter}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-secondary text-foreground hover:bg-secondary/80 text-xs font-bold transition-colors cursor-pointer border border-border"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>Share on X</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-primary text-primary-foreground hover:bg-primary-hover text-xs font-bold shadow-xs transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Download PDF</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
