"use client"

import React, { useState } from "react"
import {
  Briefcase,
  X,
  CheckCircle2,
  Clock,
  Calendar,
  AlertTriangle,
  ChevronRight,
  Sparkles,
  FileText,
  Building,
} from "lucide-react"
import type { Opportunity } from "@/types/opportunities"
import { OPPORTUNITY_APPLICATION_STATUSES, type ApplicationTrackingStatus } from "@/lib/application-tracker/types"
import { OpportunityUserActions } from "@/lib/opportunities/user-actions-store"

export interface ApplicationTrackingDrawerProps {
  opportunity: Opportunity
  isOpen: boolean
  onClose: () => void
  currentStatus?: ApplicationTrackingStatus
  onStatusUpdated?: (newStatus: ApplicationTrackingStatus) => void
}

export function ApplicationTrackingDrawer({
  opportunity,
  isOpen,
  onClose,
  currentStatus = "Applied",
  onStatusUpdated,
}: ApplicationTrackingDrawerProps) {
  const [selectedStatus, setSelectedStatus] = useState<ApplicationTrackingStatus>(currentStatus)
  const [customNotes, setCustomNotes] = useState("")
  const [isSavedToast, setIsSavedToast] = useState(false)

  if (!isOpen) return null

  const orgName = opportunity.organizer?.name || opportunity.company?.name || "Organization"

  const handleSave = () => {
    OpportunityUserActions.trackApplication(opportunity, selectedStatus, customNotes)
    if (onStatusUpdated) {
      onStatusUpdated(selectedStatus)
    }
    setIsSavedToast(true)
    setTimeout(() => {
      setIsSavedToast(false)
      onClose()
    }, 1200)
  }

  const handleWithdraw = () => {
    setSelectedStatus("Withdrawn")
    OpportunityUserActions.trackApplication(opportunity, "Withdrawn", "Application withdrawn by candidate.")
    if (onStatusUpdated) {
      onStatusUpdated("Withdrawn")
    }
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center sm:justify-end p-4 sm:p-0 bg-background/80 backdrop-blur-sm animate-in fade-in">
      <div
        data-testid="application-tracking-drawer"
        className="w-full sm:max-w-md h-full max-h-[90vh] sm:max-h-screen rounded-2xl sm:rounded-l-2xl sm:rounded-r-none border border-border bg-card shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-right duration-200"
      >
        {/* Top Header */}
        <div className="p-4 sm:p-5 border-b border-border/80 bg-secondary/30 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Briefcase className="w-5 h-5 text-primary" />
            <div>
              <h3 className="text-sm font-bold text-foreground">Application Tracking</h3>
              <p className="text-[11px] text-muted-foreground font-mono truncate max-w-[260px]">
                {opportunity.title}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg border border-border hover:bg-secondary text-muted-foreground hover:text-foreground cursor-pointer transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-5 space-y-6">
          {/* Quick Opportunity Details */}
          <div className="p-3.5 rounded-xl border border-border bg-secondary/20 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <Building className="w-4 h-4 text-primary" />
              <span className="font-semibold text-foreground">{orgName}</span>
            </div>
            <span className="text-muted-foreground font-mono capitalize">{opportunity.type}</span>
          </div>

          {/* Canonical 7 Statuses Selector */}
          <div className="space-y-2">
            <label className="text-xs font-mono uppercase text-muted-foreground font-semibold">
              Update Current Status
            </label>
            <div className="grid grid-cols-1 gap-1.5">
              {OPPORTUNITY_APPLICATION_STATUSES.map((status) => {
                const isCurrent = selectedStatus === status
                return (
                  <button
                    key={status}
                    type="button"
                    onClick={() => setSelectedStatus(status)}
                    className={`flex items-center justify-between p-3 rounded-xl border text-xs font-semibold cursor-pointer transition-all ${
                      isCurrent
                        ? "border-primary bg-primary/10 text-primary shadow-xs ring-1 ring-primary/30"
                        : "border-border/80 bg-card hover:bg-secondary/40 text-foreground"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className={`w-2 h-2 rounded-full ${
                          status === "Applied"
                            ? "bg-blue-500"
                            : status === "Assessment"
                            ? "bg-amber-500"
                            : status === "Shortlisted"
                            ? "bg-purple-500"
                            : status === "Interview"
                            ? "bg-indigo-500"
                            : status === "Selected"
                            ? "bg-primary"
                            : status === "Rejected"
                            ? "bg-rose-500"
                            : "bg-slate-400"
                        }`}
                      />
                      <span>{status}</span>
                    </div>
                    {isCurrent && <CheckCircle2 className="w-4 h-4 text-primary" />}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Custom Notes */}
          <div className="space-y-1.5">
            <label className="text-xs font-mono uppercase text-muted-foreground font-semibold">
              Interview Notes &amp; Follow-up Info
            </label>
            <textarea
              rows={3}
              value={customNotes}
              onChange={(e) => setCustomNotes(e.target.value)}
              placeholder="e.g. Assessment scheduled for Oct 12; interviewer mentioned distributed systems focus..."
              className="w-full px-3 py-2 rounded-xl border border-border bg-secondary/50 text-foreground text-xs focus:ring-1 focus:ring-primary outline-none leading-relaxed"
            />
          </div>

          {/* Quick Danger Zone: Withdraw Application */}
          <div className="pt-4 border-t border-border/80">
            <button
              type="button"
              onClick={handleWithdraw}
              className="text-xs text-rose-500 hover:underline font-mono inline-flex items-center gap-1 cursor-pointer"
            >
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>Withdraw application for this opportunity</span>
            </button>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-border/80 bg-secondary/20 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl border border-border hover:bg-secondary text-xs font-semibold text-muted-foreground hover:text-foreground cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="px-5 py-2 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-bold shadow-xs cursor-pointer transition-colors"
          >
            {isSavedToast ? "Saved ✓" : "Save Changes"}
          </button>
        </div>
      </div>
    </div>
  )
}
