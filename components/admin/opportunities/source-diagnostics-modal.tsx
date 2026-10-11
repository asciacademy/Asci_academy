"use client"

import React from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AlertCircle, CheckCircle2, Clock, Globe, ShieldAlert, Cpu } from "lucide-react"
import type { AdminSourceItem } from "@/app/actions/admin-opportunities"

interface SourceDiagnosticsModalProps {
  source: AdminSourceItem | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function SourceDiagnosticsModal({
  source,
  open,
  onOpenChange,
}: SourceDiagnosticsModalProps) {
  if (!source) return null

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl bg-card border-hairline text-foreground p-6 rounded-2xl shadow-2xl backdrop-blur-2xl">
        <DialogHeader className="border-b border-hairline pb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary font-bold">
                <Globe className="w-5 h-5" />
              </div>
              <div>
                <DialogTitle className="text-xl font-bold font-display">
                  {source.name}
                </DialogTitle>
                <DialogDescription className="text-xs text-muted-foreground mt-0.5">
                  Slug: <code className="text-primary font-mono">{source.slug}</code> · Connector Type: {source.connectorType}
                </DialogDescription>
              </div>
            </div>
            <Badge
              variant="outline"
              className={
                source.status === "Healthy"
                  ? "border-primary/30 bg-primary/10 text-primary"
                  : source.status === "Error"
                  ? "border-red-500/30 bg-red-500/10 text-red-400"
                  : source.status === "Degraded"
                  ? "border-amber-500/30 bg-amber-500/10 text-amber-400"
                  : "border-hairline bg-muted/20 text-muted-foreground"
              }
            >
              {source.status}
            </Badge>
          </div>
        </DialogHeader>

        <div className="space-y-6 pt-4 text-sm">
          {/* Diagnostic Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3 rounded-xl bg-secondary/50 border border-hairline">
              <span className="text-xs text-muted-foreground">Priority</span>
              <p className="text-base font-semibold mt-1">Level {source.priority}</p>
            </div>
            <div className="p-3 rounded-xl bg-secondary/50 border border-hairline">
              <span className="text-xs text-muted-foreground">Frequency</span>
              <p className="text-base font-semibold mt-1">{source.crawlFrequency}</p>
            </div>
            <div className="p-3 rounded-xl bg-secondary/50 border border-hairline">
              <span className="text-xs text-muted-foreground">Rate Limit</span>
              <p className="text-base font-semibold mt-1">{source.rateLimitPerMinute} req/min</p>
            </div>
            <div className="p-3 rounded-xl bg-secondary/50 border border-hairline">
              <span className="text-xs text-muted-foreground">Discovered</span>
              <p className="text-base font-semibold mt-1">{source.itemsDiscovered} items</p>
            </div>
          </div>

          {/* Error Details */}
          {source.lastErrorMessage ? (
            <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 space-y-2">
              <div className="flex items-center gap-2 font-semibold">
                <ShieldAlert className="w-4 h-4 text-red-400 shrink-0" />
                <span>Last Error Recorded</span>
                {source.lastErrorAt && (
                  <span className="text-xs text-red-400/80 ml-auto">
                    {new Date(source.lastErrorAt).toLocaleString()}
                  </span>
                )}
              </div>
              <p className="font-mono text-xs bg-black/40 p-3 rounded-lg border border-red-500/20 break-words whitespace-pre-wrap">
                {source.lastErrorMessage}
              </p>
            </div>
          ) : (
            <div className="p-4 rounded-xl bg-primary/10 border border-primary/20 text-primary flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
              <div>
                <p className="font-semibold text-sm">No Active Sync Errors</p>
                <p className="text-xs text-primary/80 mt-0.5">
                  Source telemetry is currently clean. Last sync succeeded without unhandled exceptions.
                </p>
              </div>
            </div>
          )}

          {/* Sync Chronology */}
          <div className="rounded-xl border border-hairline divide-y divide-hairline overflow-hidden bg-secondary/20">
            <div className="flex justify-between items-center px-4 py-2.5 text-xs">
              <span className="text-muted-foreground flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" /> Last Execution Run:
              </span>
              <span className="font-mono text-foreground">
                {source.lastRun ? new Date(source.lastRun).toLocaleString() : "Never run yet"}
              </span>
            </div>
            <div className="flex justify-between items-center px-4 py-2.5 text-xs">
              <span className="text-muted-foreground flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-primary" /> Last Successful Sync:
              </span>
              <span className="font-mono text-foreground">
                {source.lastSuccessAt ? new Date(source.lastSuccessAt).toLocaleString() : "Pending"}
              </span>
            </div>
            <div className="flex justify-between items-center px-4 py-2.5 text-xs">
              <span className="text-muted-foreground flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5" /> Next Scheduled Crawl:
              </span>
              <span className="font-mono text-foreground">
                {source.nextRun ? new Date(source.nextRun).toLocaleString() : `Approx in ${source.crawlFrequency}`}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
