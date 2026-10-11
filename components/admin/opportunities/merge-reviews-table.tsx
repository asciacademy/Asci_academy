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
  GitMerge,
  Split,
  Clock,
  ExternalLink,
  CheckCircle2,
  AlertTriangle,
  Loader2,
  Layers,
} from "lucide-react"
import { toast } from "sonner"
import type { MergeReviewRecord } from "@/lib/intelligence/deduplication/types"
import { resolveMergeReviewAction } from "@/app/actions/deduplication"

interface MergeReviewsTableProps {
  initialReviews: MergeReviewRecord[]
  onRefresh?: () => void
}

export function MergeReviewsTable({
  initialReviews,
  onRefresh,
}: MergeReviewsTableProps) {
  const [reviews, setReviews] = useState<MergeReviewRecord[]>(initialReviews)
  const [processingId, setProcessingId] = useState<string | null>(null)

  const handleResolve = async (
    reviewId: string,
    decision: "merge" | "keep_separate" | "review_later"
  ) => {
    setProcessingId(reviewId)
    try {
      const res = await resolveMergeReviewAction(reviewId, decision)
      if (res.success) {
        toast.success(res.message)
        setReviews((prev) => prev.filter((r) => r.id !== reviewId))
        onRefresh?.()
      } else {
        toast.error(res.message)
      }
    } catch (err: any) {
      toast.error(`Resolution failed: ${err.message}`)
    } finally {
      setProcessingId(null)
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-card/60 backdrop-blur-xl border border-hairline p-4 rounded-2xl">
        <div>
          <h3 className="text-base font-bold font-display text-foreground flex items-center gap-2">
            <GitMerge className="w-4 h-4 text-primary" />
            Duplicate Resolution & Merge Queue ({reviews.length})
          </h3>
          <p className="text-xs text-muted-foreground mt-0.5">
            Possible multi-source collisions requiring human disambiguation: merge into one canonical record or keep separate.
          </p>
        </div>
        <Badge variant="outline" className="border-primary/30 text-primary font-mono text-xs">
          Multi-Signal Entity Resolution
        </Badge>
      </div>

      <div className="rounded-2xl border border-hairline bg-card/40 backdrop-blur-xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader className="bg-secondary/40">
              <TableRow className="border-b border-hairline hover:bg-transparent">
                <TableHead className="w-[300px] font-semibold text-xs">Primary Canonical Event</TableHead>
                <TableHead className="w-[300px] font-semibold text-xs">Candidate Duplicate Source</TableHead>
                <TableHead className="font-semibold text-xs text-center">Similarity Score</TableHead>
                <TableHead className="font-semibold text-xs">Match Level</TableHead>
                <TableHead className="font-semibold text-xs text-right">Resolve Decision</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {reviews.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-12 text-muted-foreground text-sm">
                    <CheckCircle2 className="w-8 h-8 text-primary mx-auto mb-2 opacity-80" />
                    No duplicate merge collisions pending. Deduplication pipeline is clean.
                  </TableCell>
                </TableRow>
              ) : (
                reviews.map((rev) => {
                  const isProcessing = processingId === rev.id
                  const scorePct = Math.round(Number(rev.similarityScore) * 100)

                  return (
                    <TableRow key={rev.id} className="border-b border-hairline/60 hover:bg-secondary/20 transition-colors">
                      {/* Primary Canonical Event */}
                      <TableCell>
                        <div className="space-y-1">
                          <span className="font-semibold text-foreground text-sm line-clamp-1">
                            {rev.primaryOpportunityTitle || "Canonical Event Record"}
                          </span>
                          <span className="text-[11px] font-mono text-muted-foreground block truncate">
                            ID: {rev.primaryOpportunityId}
                          </span>
                        </div>
                      </TableCell>

                      {/* Candidate Duplicate */}
                      <TableCell>
                        <div className="space-y-1">
                          <span className="font-medium text-foreground text-sm line-clamp-1">
                            {rev.candidateTitle}
                          </span>
                          <a
                            href={rev.candidateSourceUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="text-primary hover:underline text-[11px] font-mono truncate flex items-center gap-1"
                          >
                            <span className="truncate max-w-[240px]">{rev.candidateSourceUrl}</span>
                            <ExternalLink className="w-3 h-3 shrink-0" />
                          </a>
                        </div>
                      </TableCell>

                      {/* Similarity Score */}
                      <TableCell className="text-center">
                        <span className="font-mono text-sm font-bold text-foreground">
                          {scorePct}%
                        </span>
                      </TableCell>

                      {/* Match Level */}
                      <TableCell>
                        <Badge
                          variant="outline"
                          className={
                            rev.matchLevel === "exact"
                              ? "border-red-500/30 bg-red-500/10 text-red-400 font-mono text-xs uppercase"
                              : rev.matchLevel === "strong"
                              ? "border-amber-500/30 bg-amber-500/10 text-amber-400 font-mono text-xs uppercase"
                              : "border-hairline bg-muted/20 text-muted-foreground font-mono text-xs uppercase"
                          }
                        >
                          {rev.matchLevel}
                        </Badge>
                      </TableCell>

                      {/* Actions */}
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <Button
                            variant="default"
                            size="sm"
                            className="h-7 text-xs px-2.5 bg-primary text-primary-foreground hover:bg-primary/90 gap-1"
                            disabled={isProcessing}
                            onClick={() => handleResolve(rev.id, "merge")}
                            title="Merge into primary canonical opportunity"
                          >
                            {isProcessing ? (
                              <Loader2 className="w-3 h-3 animate-spin" />
                            ) : (
                              <GitMerge className="w-3.5 h-3.5" />
                            )}
                            <span>Merge</span>
                          </Button>

                          <Button
                            variant="outline"
                            size="sm"
                            className="h-7 text-xs px-2 border-hairline gap-1"
                            disabled={isProcessing}
                            onClick={() => handleResolve(rev.id, "keep_separate")}
                            title="Keep as separate distinct opportunity"
                          >
                            <Split className="w-3.5 h-3.5" />
                            <span>Separate</span>
                          </Button>

                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-7 text-xs px-2 text-muted-foreground hover:text-foreground"
                            disabled={isProcessing}
                            onClick={() => handleResolve(rev.id, "review_later")}
                            title="Defer review for later"
                          >
                            <Clock className="w-3.5 h-3.5" />
                            <span>Later</span>
                          </Button>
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
    </div>
  )
}
