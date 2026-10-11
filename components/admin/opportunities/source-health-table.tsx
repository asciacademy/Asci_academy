"use client"

import React, { useState, useEffect } from "react"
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
import { Switch } from "@/components/ui/switch"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Globe,
  RefreshCw,
  AlertTriangle,
  CheckCircle2,
  Clock,
  ExternalLink,
  ShieldAlert,
  Loader2,
  Info,
} from "lucide-react"
import { toast } from "sonner"
import type { AdminSourceItem, SourceHealthStatus } from "@/app/actions/admin-opportunities"
import {
  updateSourceManagementAction,
  triggerSourceManualSyncAction,
} from "@/app/actions/admin-opportunities"
import { SourceDiagnosticsModal } from "./source-diagnostics-modal"

interface SourceHealthTableProps {
  initialSources: AdminSourceItem[]
  onRefreshOverview?: () => void
}

function formatRelativeTime(isoString?: string | null): string {
  if (!isoString) return "Never"
  const date = new Date(isoString)
  const diffSec = Math.floor((Date.now() - date.getTime()) / 1000)

  if (diffSec < 60) return "Just now"
  const diffMin = Math.floor(diffSec / 60)
  if (diffMin < 60) return `${diffMin} min ago`
  const diffHours = Math.floor(diffMin / 60)
  if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? "s" : ""} ago`
  const diffDays = Math.floor(diffHours / 24)
  return `${diffDays} day${diffDays > 1 ? "s" : ""} ago`
}

function getStatusBadge(status: SourceHealthStatus) {
  switch (status) {
    case "Healthy":
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">
          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
          Healthy
        </span>
      )
    case "Degraded":
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-amber-500/10 text-amber-400 border border-amber-500/20">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
          Degraded
        </span>
      )
    case "Error":
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-red-500/10 text-red-400 border border-red-500/20">
          <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
          Error
        </span>
      )
    case "Disabled":
    default:
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-muted/40 text-muted-foreground border border-hairline">
          <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/60" />
          Disabled
        </span>
      )
  }
}

export function SourceHealthTable({
  initialSources,
  onRefreshOverview,
}: SourceHealthTableProps) {
  const [sources, setSources] = useState<AdminSourceItem[]>(initialSources)
  const [syncingMap, setSyncingMap] = useState<Record<string, boolean>>({})
  const [cooldownMap, setCooldownMap] = useState<Record<string, number>>({})
  const [selectedSourceForDiag, setSelectedSourceForDiag] = useState<AdminSourceItem | null>(null)

  // Sync cooldown interval countdown
  useEffect(() => {
    const timer = setInterval(() => {
      setCooldownMap((prev) => {
        const next: Record<string, number> = {}
        let changed = false
        for (const [slug, count] of Object.entries(prev)) {
          if (count > 1) {
            next[slug] = count - 1
            changed = true
          } else {
            changed = true
          }
        }
        return changed ? next : prev
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  // Handle Enable/Disable Toggle
  const handleToggleEnable = async (slug: string, currentEnabled: boolean) => {
    const nextState = !currentEnabled
    // Optimistic update
    setSources((prev) =>
      prev.map((s) => (s.slug === slug ? { ...s, enabled: nextState, status: nextState ? "Healthy" : "Disabled" } : s))
    )

    try {
      const res = await updateSourceManagementAction(slug, { enabled: nextState })
      if (res.success) {
        toast.success(nextState ? `Source "${slug}" enabled` : `Source "${slug}" disabled`)
        onRefreshOverview?.()
      } else {
        toast.error(res.message)
        // Revert
        setSources((prev) =>
          prev.map((s) => (s.slug === slug ? { ...s, enabled: currentEnabled } : s))
        )
      }
    } catch (err: any) {
      toast.error(`Failed to update source state: ${err.message}`)
    }
  }

  // Handle Sync Frequency Change
  const handleFrequencyChange = async (slug: string, newFrequency: string) => {
    setSources((prev) =>
      prev.map((s) => (s.slug === slug ? { ...s, crawlFrequency: newFrequency } : s))
    )

    try {
      const res = await updateSourceManagementAction(slug, { crawlFrequency: newFrequency })
      if (res.success) {
        toast.success(`Frequency updated to ${newFrequency} for "${slug}"`)
        onRefreshOverview?.()
      } else {
        toast.error(res.message)
      }
    } catch (err: any) {
      toast.error(`Failed to update crawl frequency: ${err.message}`)
    }
  }

  // Handle Manual "Sync Now" with 30s Cooldown
  const handleManualSync = async (slug: string) => {
    if (cooldownMap[slug] && cooldownMap[slug] > 0) {
      toast.warning(`Please wait ${cooldownMap[slug]}s before syncing "${slug}" again`)
      return
    }

    setSyncingMap((prev) => ({ ...prev, [slug]: true }))
    try {
      const res = await triggerSourceManualSyncAction(slug)
      if (res.success) {
        toast.success(res.message)
        // Start 30-second cooldown
        setCooldownMap((prev) => ({ ...prev, [slug]: 30 }))
        // Update local item discovered count and last synced time
        setSources((prev) =>
          prev.map((s) =>
            s.slug === slug
              ? {
                  ...s,
                  lastSyncedAt: new Date().toISOString(),
                  lastRun: new Date().toISOString(),
                  itemsDiscovered: s.itemsDiscovered + (res.itemsDiscovered || 0),
                  status: "Healthy",
                }
              : s
          )
        )
        onRefreshOverview?.()
      } else {
        if (res.cooldownRemaining) {
          setCooldownMap((prev) => ({ ...prev, [slug]: res.cooldownRemaining! }))
        }
        toast.error(res.message)
      }
    } catch (err: any) {
      toast.error(`Manual sync failed: ${err.message}`)
    } finally {
      setSyncingMap((prev) => ({ ...prev, [slug]: false }))
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-card/60 backdrop-blur-xl border border-hairline p-4 rounded-2xl">
        <div>
          <h3 className="text-base font-bold font-display text-foreground flex items-center gap-2">
            <Globe className="w-4 h-4 text-primary" />
            Connected Opportunity Sources ({sources.length})
          </h3>
          <p className="text-xs text-muted-foreground mt-0.5">
            Monitor real-time connector health, crawl frequencies, error telemetry, and manual synchronizations.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-primary" />
            {sources.filter((s) => s.status === "Healthy").length} Healthy
          </span>
          <span className="text-hairline">·</span>
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-amber-400" />
            {sources.filter((s) => s.status === "Degraded").length} Degraded
          </span>
          <span className="text-hairline">·</span>
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-red-400" />
            {sources.filter((s) => s.status === "Error").length} Error
          </span>
        </div>
      </div>

      <div className="rounded-2xl border border-hairline bg-card/40 backdrop-blur-xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader className="bg-secondary/40">
              <TableRow className="border-b border-hairline hover:bg-transparent">
                <TableHead className="w-[280px] font-semibold text-xs">Source</TableHead>
                <TableHead className="font-semibold text-xs">Status</TableHead>
                <TableHead className="font-semibold text-xs">Last Sync</TableHead>
                <TableHead className="font-semibold text-xs text-center">Items Discovered</TableHead>
                <TableHead className="font-semibold text-xs text-center">Errors</TableHead>
                <TableHead className="font-semibold text-xs">Next Sync</TableHead>
                <TableHead className="font-semibold text-xs">Frequency</TableHead>
                <TableHead className="font-semibold text-xs text-center">Enabled</TableHead>
                <TableHead className="font-semibold text-xs text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sources.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={9} className="text-center py-10 text-muted-foreground text-sm">
                    No discovery sources registered yet.
                  </TableCell>
                </TableRow>
              ) : (
                sources.map((source) => {
                  const isSyncing = syncingMap[source.slug]
                  const cooldown = cooldownMap[source.slug] || 0

                  return (
                    <TableRow key={source.slug} className="border-b border-hairline/60 hover:bg-secondary/20 transition-colors">
                      {/* Source Info */}
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary font-bold shrink-0">
                            {source.slug === "devpost" ? "DP" : source.slug === "unstop" ? "UN" : "MC"}
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="font-semibold text-foreground text-sm truncate">
                                {source.name}
                              </span>
                              <Badge variant="secondary" className="text-[10px] uppercase font-mono px-1.5 py-0">
                                {source.type}
                              </Badge>
                            </div>
                            <div className="flex items-center gap-2 mt-0.5">
                              <span className="text-xs text-muted-foreground font-mono truncate max-w-[140px]">
                                {source.baseUrl.replace(/^https?:\/\//, "")}
                              </span>
                              <a
                                href={source.baseUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="text-muted-foreground hover:text-foreground transition-colors"
                                title="Open provider website"
                              >
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            </div>
                          </div>
                        </div>
                      </TableCell>

                      {/* Status */}
                      <TableCell>{getStatusBadge(source.status)}</TableCell>

                      {/* Last Sync */}
                      <TableCell>
                        <div className="text-xs">
                          <span className="font-medium text-foreground">
                            {formatRelativeTime(source.lastSyncedAt || source.lastRun)}
                          </span>
                          {source.lastSyncedAt && (
                            <span className="block text-[11px] text-muted-foreground mt-0.5 font-mono">
                              {new Date(source.lastSyncedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                          )}
                        </div>
                      </TableCell>

                      {/* Items Discovered */}
                      <TableCell className="text-center">
                        <span className="font-semibold text-foreground text-sm">
                          {source.itemsDiscovered}
                        </span>
                      </TableCell>

                      {/* Errors Column */}
                      <TableCell className="text-center">
                        {source.errorsCount > 0 || source.lastErrorMessage ? (
                          <button
                            onClick={() => setSelectedSourceForDiag(source)}
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500/20 transition-colors"
                          >
                            <ShieldAlert className="w-3 h-3 text-red-400" />
                            <span>1 Error</span>
                          </button>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                            <CheckCircle2 className="w-3.5 h-3.5 text-primary/80" />
                            0
                          </span>
                        )}
                      </TableCell>

                      {/* Next Sync */}
                      <TableCell>
                        <span className="text-xs font-mono text-muted-foreground">
                          {source.enabled ? `In ~${source.crawlFrequency}` : "Paused"}
                        </span>
                      </TableCell>

                      {/* Frequency Selector */}
                      <TableCell>
                        <Select
                          value={source.crawlFrequency}
                          onValueChange={(val) => handleFrequencyChange(source.slug, val)}
                          disabled={!source.enabled}
                        >
                          <SelectTrigger className="w-[125px] h-8 text-xs bg-background/60 border-hairline">
                            <SelectValue placeholder="Frequency" />
                          </SelectTrigger>
                          <SelectContent className="bg-card border-hairline text-foreground text-xs">
                            <SelectItem value="15 minutes">15 minutes</SelectItem>
                            <SelectItem value="30 minutes">30 minutes</SelectItem>
                            <SelectItem value="1 hour">1 hour</SelectItem>
                            <SelectItem value="6 hours">6 hours</SelectItem>
                            <SelectItem value="12 hours">12 hours</SelectItem>
                            <SelectItem value="24 hours">24 hours</SelectItem>
                          </SelectContent>
                        </Select>
                      </TableCell>

                      {/* Enabled Toggle */}
                      <TableCell className="text-center">
                        <Switch
                          checked={source.enabled}
                          onCheckedChange={() => handleToggleEnable(source.slug, source.enabled)}
                          className="data-[state=checked]:bg-primary"
                        />
                      </TableCell>

                      {/* Actions */}
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            className="h-8 text-xs gap-1.5 border-hairline"
                            disabled={!source.enabled || isSyncing || cooldown > 0}
                            onClick={() => handleManualSync(source.slug)}
                          >
                            {isSyncing ? (
                              <>
                                <Loader2 className="w-3 h-3 animate-spin text-primary" />
                                <span>Syncing</span>
                              </>
                            ) : cooldown > 0 ? (
                              <>
                                <Clock className="w-3 h-3 text-muted-foreground" />
                                <span>Wait {cooldown}s</span>
                              </>
                            ) : (
                              <>
                                <RefreshCw className="w-3 h-3 text-primary" />
                                <span>Sync now</span>
                              </>
                            )}
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 w-8 p-0 text-muted-foreground hover:text-foreground"
                            title="Inspect source telemetry & errors"
                            onClick={() => setSelectedSourceForDiag(source)}
                          >
                            <Info className="w-4 h-4" />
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

      {/* Diagnostics Modal */}
      <SourceDiagnosticsModal
        source={selectedSourceForDiag}
        open={Boolean(selectedSourceForDiag)}
        onOpenChange={(open) => !open && setSelectedSourceForDiag(null)}
      />
    </div>
  )
}
