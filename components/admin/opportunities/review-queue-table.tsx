"use client"

import React, { useState } from "react"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  CheckCircle2,
  XCircle,
  Edit3,
  ExternalLink,
  GitMerge,
  Clock,
  Eye,
  AlertTriangle,
  Loader2,
  Calendar,
  Building2,
  Sparkles,
} from "lucide-react"
import { toast } from "sonner"
import type { Opportunity } from "@/types/opportunities"
import {
  adminApproveOpportunityAction,
  adminRejectOpportunityAction,
  adminExpireOpportunityAction,
} from "@/app/actions/admin-opportunities"
import { OpportunityInspectorModal } from "./opportunity-inspector-modal"
import { EditOpportunityModal } from "./edit-opportunity-modal"

interface ReviewQueueTableProps {
  initialOpportunities: Opportunity[]
  onRefresh?: () => void
  onOpenMergeTab?: () => void
}

export function ReviewQueueTable({
  initialOpportunities,
  onRefresh,
  onOpenMergeTab,
}: ReviewQueueTableProps) {
  const [opportunities, setOpportunities] = useState<Opportunity[]>(initialOpportunities)
  const [inspectingId, setInspectingId] = useState<string | null>(null)
  const [editingOpportunity, setEditingOpportunity] = useState<Opportunity | null>(null)
  const [rejectingId, setRejectingId] = useState<string | null>(null)
  const [rejectReason, setRejectReason] = useState("")
  const [processingId, setProcessingId] = useState<string | null>(null)

  // One-click Approve & Publish
  const handleApprove = async (id: string) => {
    setProcessingId(id)
    try {
      const res = await adminApproveOpportunityAction(id)
      if (res.success) {
        toast.success(res.message)
        setOpportunities((prev) => prev.filter((o) => o.id !== id))
        onRefresh?.()
      } else {
        toast.error(res.message)
      }
    } catch (err: any) {
      toast.error(`Approval failed: ${err.message}`)
    } finally {
      setProcessingId(null)
    }
  }

  // Reject with reason
  const handleConfirmReject = async () => {
    if (!rejectingId) return
    setProcessingId(rejectingId)
    try {
      const res = await adminRejectOpportunityAction(rejectingId, rejectReason || "Rejected by editorial admin")
      if (res.success) {
        toast.success(res.message)
        setOpportunities((prev) => prev.filter((o) => o.id !== rejectingId))
        setRejectingId(null)
        setRejectReason("")
        onRefresh?.()
      } else {
        toast.error(res.message)
      }
    } catch (err: any) {
      toast.error(`Rejection failed: ${err.message}`)
    } finally {
      setProcessingId(null)
    }
  }

  // One-click Expire
  const handleExpire = async (id: string) => {
    setProcessingId(id)
    try {
      const res = await adminExpireOpportunityAction(id)
      if (res.success) {
        toast.success(res.message)
        setOpportunities((prev) => prev.filter((o) => o.id !== id))
        onRefresh?.()
      } else {
        toast.error(res.message)
      }
    } catch (err: any) {
      toast.error(`Expire failed: ${err.message}`)
    } finally {
      setProcessingId(null)
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-card/60 backdrop-blur-xl border border-hairline p-4 rounded-2xl">
        <div>
          <h3 className="text-base font-bold font-display text-foreground flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-primary" />
            Verification Review Queue ({opportunities.length})
          </h3>
          <p className="text-xs text-muted-foreground mt-0.5">
            Opportunities with medium confidence scores or automated holds requiring manual editorial sign-off.
          </p>
        </div>
        <Badge variant="outline" className="border-amber-500/30 bg-amber-500/10 text-amber-400 font-mono text-xs w-fit">
          {opportunities.length} Items Awaiting Review
        </Badge>
      </div>

      <div className="rounded-2xl border border-hairline bg-card/40 backdrop-blur-xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader className="bg-secondary/40">
              <TableRow className="border-b border-hairline hover:bg-transparent">
                <TableHead className="w-[320px] font-semibold text-xs">Opportunity</TableHead>
                <TableHead className="font-semibold text-xs">Type</TableHead>
                <TableHead className="font-semibold text-xs">Confidence</TableHead>
                <TableHead className="font-semibold text-xs">Deadline</TableHead>
                <TableHead className="font-semibold text-xs">Source</TableHead>
                <TableHead className="font-semibold text-xs text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {opportunities.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-12 text-muted-foreground text-sm">
                    <CheckCircle2 className="w-8 h-8 text-primary mx-auto mb-2 opacity-80" />
                    Review queue is clear! All opportunities meet publication thresholds.
                  </TableCell>
                </TableRow>
              ) : (
                opportunities.map((opp) => {
                  const conf = opp.verification_confidence || 0.70
                  const isProcessing = processingId === opp.id

                  return (
                    <TableRow key={opp.id} className="border-b border-hairline/60 hover:bg-secondary/20 transition-colors">
                      {/* Opportunity Details */}
                      <TableCell>
                        <div className="space-y-1">
                          <span className="font-semibold text-foreground text-sm line-clamp-1">
                            {opp.title}
                          </span>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <Building2 className="w-3.5 h-3.5 text-primary shrink-0" />
                            <span className="truncate max-w-[180px]">
                              {opp.company?.name || opp.organizer?.name || "Host Organization"}
                            </span>
                            {opp.location && (
                              <>
                                <span>·</span>
                                <span className="truncate max-w-[120px]">{opp.location}</span>
                              </>
                            )}
                          </div>
                        </div>
                      </TableCell>

                      {/* Type */}
                      <TableCell>
                        <Badge variant="secondary" className="capitalize text-xs font-mono">
                          {opp.type}
                        </Badge>
                      </TableCell>

                      {/* Confidence Badge */}
                      <TableCell>
                        <Badge
                          variant="outline"
                          className={
                            conf >= 0.82
                              ? "border-primary/30 bg-primary/10 text-primary font-mono text-xs"
                              : conf >= 0.55
                              ? "border-amber-500/30 bg-amber-500/10 text-amber-400 font-mono text-xs"
                              : "border-red-500/30 bg-red-500/10 text-red-400 font-mono text-xs"
                          }
                        >
                          {Math.round(conf * 100)}% ({conf >= 0.82 ? "High" : conf >= 0.55 ? "Medium" : "Low"})
                        </Badge>
                      </TableCell>

                      {/* Deadline */}
                      <TableCell>
                        <div className="text-xs">
                          <span className="font-mono text-foreground">
                            {opp.registration_deadline
                              ? new Date(opp.registration_deadline).toLocaleDateString(undefined, {
                                  month: "short",
                                  day: "numeric",
                                  year: "numeric",
                                })
                              : "Rolling"}
                          </span>
                        </div>
                      </TableCell>

                      {/* Source */}
                      <TableCell>
                        <span className="text-xs font-mono text-muted-foreground">
                          {opp.source?.name || "Direct Crawl"}
                        </span>
                      </TableCell>

                      {/* 7 Required Admin Actions */}
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-1.5 flex-wrap">
                          {/* 1. Inspect */}
                          <Button
                            variant="outline"
                            size="sm"
                            className="h-7 text-xs px-2 border-hairline gap-1"
                            title="Deep Opportunity Inspector"
                            onClick={() => setInspectingId(opp.id)}
                          >
                            <Eye className="w-3.5 h-3.5 text-primary" />
                            <span>Inspect</span>
                          </Button>

                          {/* 2. Approve */}
                          <Button
                            variant="default"
                            size="sm"
                            className="h-7 text-xs px-2.5 rounded-full bg-primary hover:bg-primary-hover text-primary-foreground gap-1"
                            disabled={isProcessing}
                            onClick={() => handleApprove(opp.id)}
                            title="Approve and Publish"
                          >
                            {isProcessing ? (
                              <Loader2 className="w-3 h-3 animate-spin" />
                            ) : (
                              <CheckCircle2 className="w-3.5 h-3.5" />
                            )}
                            <span>Approve</span>
                          </Button>

                          {/* 3. Reject */}
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-7 text-xs px-2 text-red-400 hover:bg-red-500/10 hover:text-red-300"
                            disabled={isProcessing}
                            onClick={() => setRejectingId(opp.id)}
                            title="Reject Opportunity"
                          >
                            <XCircle className="w-3.5 h-3.5" />
                            <span className="hidden sm:inline">Reject</span>
                          </Button>

                          {/* 4. Edit */}
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-7 text-xs px-2 text-muted-foreground hover:text-foreground"
                            onClick={() => setEditingOpportunity(opp)}
                            title="Edit Record"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                            <span className="hidden sm:inline">Edit</span>
                          </Button>

                          {/* 5. Merge */}
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-7 text-xs px-2 text-muted-foreground hover:text-foreground"
                            onClick={() => {
                              if (onOpenMergeTab) onOpenMergeTab()
                              else setInspectingId(opp.id)
                            }}
                            title="Duplicate Resolution & Merge"
                          >
                            <GitMerge className="w-3.5 h-3.5" />
                            <span className="hidden md:inline">Merge</span>
                          </Button>

                          {/* 6. Expire */}
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-7 text-xs px-2 text-muted-foreground hover:text-foreground"
                            disabled={isProcessing}
                            onClick={() => handleExpire(opp.id)}
                            title="Mark as Expired"
                          >
                            <Clock className="w-3.5 h-3.5" />
                            <span className="hidden lg:inline">Expire</span>
                          </Button>

                          {/* 7. View Source */}
                          {opp.source_url && (
                            <Button
                              variant="ghost"
                              size="sm"
                              asChild
                              className="h-7 w-7 p-0 text-muted-foreground hover:text-foreground"
                              title="Open Original Source Website"
                            >
                              <a href={opp.source_url} target="_blank" rel="noreferrer">
                                <ExternalLink className="w-3.5 h-3.5" />
                              </a>
                            </Button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  )
                })
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* Inspector Modal */}
      <OpportunityInspectorModal
        opportunityId={inspectingId}
        open={Boolean(inspectingId)}
        onOpenChange={(open) => !open && setInspectingId(null)}
        onApprove={handleApprove}
        onReject={(id) => setRejectingId(id)}
      />

      {/* Edit Modal */}
      <EditOpportunityModal
        opportunity={editingOpportunity}
        open={Boolean(editingOpportunity)}
        onOpenChange={(open) => !open && setEditingOpportunity(null)}
        onSaved={onRefresh}
      />

      {/* Reject Reason Confirmation Dialog */}
      <Dialog open={Boolean(rejectingId)} onOpenChange={(open) => !open && setRejectingId(null)}>
        <DialogContent className="max-w-md bg-card border-hairline text-foreground p-6 rounded-2xl shadow-2xl backdrop-blur-2xl">
          <DialogHeader>
            <DialogTitle className="text-lg font-bold font-display text-red-400 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5" /> Reject Opportunity
            </DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground">
              Provide a rationale for why this opportunity is being held or rejected. This note will be recorded in the verification audit trail.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-3 py-2">
            <Label className="text-xs font-semibold">Rejection Reason</Label>
            <Input
              value={rejectReason}
              onChange={(e) => setRejectReason(e.target.value)}
              placeholder="e.g. Broken registration link, scam text, or duplicate event"
              className="bg-background/60 border-hairline text-xs"
            />
          </div>

          <DialogFooter className="flex items-center justify-end gap-2 pt-2">
            <Button variant="outline" size="sm" onClick={() => setRejectingId(null)}>
              Cancel
            </Button>
            <Button
              variant="default"
              size="sm"
              onClick={handleConfirmReject}
              disabled={Boolean(processingId)}
              className="bg-red-600 hover:bg-red-500 text-white"
            >
              {processingId ? <Loader2 className="w-3.5 h-3.5 animate-spin mr-1.5" /> : null}
              Confirm Rejection
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
