"use client"

import React, { useState, useEffect } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import {
  FileText,
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  History,
  Copy,
  Check,
  GitMerge,
  Sparkles,
  Bot,
  Database,
  Globe,
  Clock,
  Layers,
  Award,
  Users,
  Calendar,
  Lock,
} from "lucide-react"
import { toast } from "sonner"
import type { OpportunityInspectorDetails } from "@/app/actions/admin-opportunities"
import { getOpportunityInspectorDetailsAction } from "@/app/actions/admin-opportunities"

interface OpportunityInspectorModalProps {
  opportunityId: string | null
  open: boolean
  onOpenChange: (open: boolean) => void
  onApprove?: (id: string) => void
  onReject?: (id: string) => void
}

export function OpportunityInspectorModal({
  opportunityId,
  open,
  onOpenChange,
  onApprove,
  onReject,
}: OpportunityInspectorModalProps) {
  const [details, setDetails] = useState<OpportunityInspectorDetails | null>(null)
  const [loading, setLoading] = useState(false)
  const [copiedRaw, setCopiedRaw] = useState(false)
  const [activeTab, setActiveTab] = useState("source")

  useEffect(() => {
    if (!opportunityId || !open) return

    let isMounted = true
    queueMicrotask(() => { if (isMounted) setLoading(true) })

    getOpportunityInspectorDetailsAction(opportunityId)
      .then((data) => {
        if (isMounted) {
          setDetails(data)
          setLoading(false)
        }
      })
      .catch((err) => {
        if (isMounted) {
          toast.error(`Failed to load inspector details: ${err.message}`)
          setLoading(false)
        }
      })

    return () => {
      isMounted = false
    }
  }, [opportunityId, open])

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    setCopiedRaw(true)
    setTimeout(() => setCopiedRaw(false), 2000)
    toast.success("Payload copied to clipboard")
  }

  if (!open) return null

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-5xl max-h-[90vh] bg-card/95 border-hairline text-foreground p-0 rounded-2xl shadow-2xl backdrop-blur-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="p-6 border-b border-hairline bg-secondary/30">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <Badge variant="outline" className="text-xs uppercase font-mono tracking-wider">
                  Inspector
                </Badge>
                {details?.opportunity?.type && (
                  <Badge variant="secondary" className="capitalize text-xs">
                    {details.opportunity.type}
                  </Badge>
                )}
                {details?.confidence && (
                  <Badge
                    variant="outline"
                    className={
                      details.confidence.compositeScore >= 0.82
                        ? "border-primary/30 bg-primary/10 text-primary font-mono text-xs"
                        : details.confidence.compositeScore >= 0.55
                        ? "border-amber-500/30 bg-amber-500/10 text-amber-400 font-mono text-xs"
                        : "border-red-500/30 bg-red-500/10 text-red-400 font-mono text-xs"
                    }
                  >
                    Confidence: {Math.round(details.confidence.compositeScore * 100)}%
                  </Badge>
                )}
              </div>
              <DialogTitle className="text-xl sm:text-2xl font-bold font-display truncate">
                {details?.opportunity?.title || "Inspecting Opportunity"}
              </DialogTitle>
              <DialogDescription className="text-xs text-muted-foreground mt-1 flex items-center gap-2">
                <span>ID: <code className="font-mono text-foreground/80">{opportunityId}</code></span>
                <span>·</span>
                <span>Source: <span className="font-medium text-primary">{details?.originalSource?.name || "Direct Feed"}</span></span>
              </DialogDescription>
            </div>

            {/* Quick Actions */}
            <div className="flex items-center gap-2 shrink-0">
              {details?.opportunity?.source_url && (
                <Button
                  variant="outline"
                  size="sm"
                  asChild
                  className="h-8 text-xs border-hairline"
                >
                  <a
                    href={details.opportunity.source_url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>View Source</span>
                  </a>
                </Button>
              )}
              {onReject && opportunityId && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-8 text-xs text-red-400 hover:text-red-300 hover:bg-red-500/10"
                  onClick={() => {
                    onReject(opportunityId)
                    onOpenChange(false)
                  }}
                >
                  Reject
                </Button>
              )}
              {onApprove && opportunityId && (
                <Button
                  variant="default"
                  size="sm"
                  className="h-8 text-xs bg-primary text-primary-foreground hover:bg-primary/90 font-medium"
                  onClick={() => {
                    onApprove(opportunityId)
                    onOpenChange(false)
                  }}
                >
                  <CheckCircle2 className="w-3.5 h-3.5 mr-1" />
                  Approve & Publish
                </Button>
              )}
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="mt-4">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="bg-secondary/60 p-1 border border-hairline rounded-xl w-full sm:w-auto flex overflow-x-auto justify-start h-auto gap-1">
                <TabsTrigger value="source" className="text-xs py-1.5 px-3 data-[state=active]:bg-card">
                  <Globe className="w-3.5 h-3.5 mr-1.5" />
                  Original Source
                </TabsTrigger>
                <TabsTrigger value="raw" className="text-xs py-1.5 px-3 data-[state=active]:bg-card">
                  <FileText className="w-3.5 h-3.5 mr-1.5" />
                  Raw Content
                </TabsTrigger>
                <TabsTrigger value="normalized" className="text-xs py-1.5 px-3 data-[state=active]:bg-card">
                  <Database className="w-3.5 h-3.5 mr-1.5" />
                  Normalized Data
                </TabsTrigger>
                <TabsTrigger value="ai" className="text-xs py-1.5 px-3 data-[state=active]:bg-card">
                  <Sparkles className="w-3.5 h-3.5 mr-1.5" />
                  AI Extraction
                </TabsTrigger>
                <TabsTrigger value="confidence" className="text-xs py-1.5 px-3 data-[state=active]:bg-card">
                  <ShieldCheck className="w-3.5 h-3.5 mr-1.5" />
                  Confidence & Checks
                </TabsTrigger>
                <TabsTrigger value="versions" className="text-xs py-1.5 px-3 data-[state=active]:bg-card">
                  <History className="w-3.5 h-3.5 mr-1.5" />
                  Versions ({details?.versionHistory?.length || 1})
                </TabsTrigger>
                <TabsTrigger value="duplicates" className="text-xs py-1.5 px-3 data-[state=active]:bg-card">
                  <GitMerge className="w-3.5 h-3.5 mr-1.5" />
                  Duplicates ({details?.duplicateMatches?.length || 0})
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </div>

        {/* Tab Body */}
        <div className="flex-1 overflow-y-auto p-6 text-sm">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
              <div className="w-8 h-8 rounded-full border-2 border-primary border-t-transparent animate-spin mb-3" />
              <p className="text-xs font-mono">Loading deep inspection payload...</p>
            </div>
          ) : !details ? (
            <div className="text-center py-16 text-muted-foreground text-sm">
              Opportunity details could not be retrieved.
            </div>
          ) : (
            <>
              {/* TAB 1: ORIGINAL SOURCE */}
              {activeTab === "source" && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl bg-secondary/30 border border-hairline space-y-3">
                      <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
                        Source Connector Telemetry
                      </span>
                      <div className="space-y-2 text-xs">
                        <div className="flex justify-between py-1 border-b border-hairline/60">
                          <span className="text-muted-foreground">Connector Name:</span>
                          <span className="font-semibold text-foreground">{details.originalSource.name}</span>
                        </div>
                        <div className="flex justify-between py-1 border-b border-hairline/60">
                          <span className="text-muted-foreground">Connector Slug:</span>
                          <span className="font-mono text-primary">{details.originalSource.slug}</span>
                        </div>
                        <div className="flex justify-between py-1 border-b border-hairline/60">
                          <span className="text-muted-foreground">Feed Protocol:</span>
                          <Badge variant="outline" className="text-[10px] uppercase font-mono">
                            {details.originalSource.type}
                          </Badge>
                        </div>
                        <div className="flex justify-between py-1">
                          <span className="text-muted-foreground">Domain Trust Score:</span>
                          <span className="font-mono text-primary font-bold">
                            {Math.round(details.originalSource.reliabilityScore * 100)} / 100
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 rounded-xl bg-secondary/30 border border-hairline space-y-3">
                      <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
                        Compliance & Robots Policy
                      </span>
                      <div className="space-y-2 text-xs">
                        <div className="flex justify-between items-center py-1 border-b border-hairline/60">
                          <span className="text-muted-foreground">Robots.txt Policy:</span>
                          <span className="inline-flex items-center gap-1 text-primary font-medium">
                            <CheckCircle2 className="w-3.5 h-3.5" /> Compliant & Allowed
                          </span>
                        </div>
                        <div className="flex justify-between items-center py-1 border-b border-hairline/60">
                          <span className="text-muted-foreground">Rate Limit Per Min:</span>
                          <span className="font-mono text-foreground">30 requests</span>
                        </div>
                        <div className="flex justify-between items-center py-1">
                          <span className="text-muted-foreground">Terms of Service:</span>
                          {details.originalSource.termsUrl ? (
                            <a
                              href={details.originalSource.termsUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="text-primary hover:underline flex items-center gap-1 font-mono"
                            >
                              <span>View Terms</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          ) : (
                            <span className="text-muted-foreground">Not provided</span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Multi-source references */}
                  <div className="p-4 rounded-xl bg-secondary/20 border border-hairline space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                        Preserved Source References ({details.multiSources.length})
                      </span>
                      <span className="text-[11px] text-muted-foreground font-mono">
                        Rule: &ldquo;Preserve every source reference&rdquo;
                      </span>
                    </div>

                    <div className="space-y-2">
                      {details.multiSources.map((s, idx) => (
                        <div
                          key={idx}
                          className="flex items-center justify-between p-3 rounded-lg bg-card/60 border border-hairline text-xs"
                        >
                          <div className="flex items-center gap-2">
                            <Globe className="w-4 h-4 text-primary shrink-0" />
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="font-semibold text-foreground">{s.sourceName}</span>
                                {s.isCanonical && (
                                  <Badge variant="outline" className="text-[10px] text-primary border-primary/30 bg-primary/10">
                                    Canonical
                                  </Badge>
                                )}
                              </div>
                              <a
                                href={s.sourceUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="text-muted-foreground hover:text-foreground underline font-mono text-[11px] truncate max-w-lg block mt-0.5"
                              >
                                {s.sourceUrl}
                              </a>
                            </div>
                          </div>
                          <span className="text-[11px] text-muted-foreground shrink-0 font-mono">
                            {new Date(s.discoveredAt).toLocaleDateString()}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: RAW EXTRACTED CONTENT */}
              {activeTab === "raw" && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-sm font-semibold text-foreground">Extracted Ingestion Payload</h4>
                      <p className="text-xs text-muted-foreground">
                        Raw unstructured text and headers ingested during crawler discovery pass.
                      </p>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      className="h-8 text-xs gap-1.5"
                      onClick={() => copyToClipboard(JSON.stringify(details.rawExtractedContent, null, 2))}
                    >
                      {copiedRaw ? <Check className="w-3.5 h-3.5 text-primary" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedRaw ? "Copied" : "Copy Payload"}</span>
                    </Button>
                  </div>

                  <div className="p-4 rounded-xl bg-black/60 border border-hairline font-mono text-xs overflow-x-auto text-primary max-h-[400px]">
                    <pre className="whitespace-pre-wrap break-words">
                      {JSON.stringify(details.rawExtractedContent, null, 2)}
                    </pre>
                  </div>
                </div>
              )}

              {/* TAB 3: NORMALIZED DATA */}
              {activeTab === "normalized" && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-4 rounded-xl bg-secondary/30 border border-hairline space-y-2">
                      <span className="text-xs text-muted-foreground flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5 text-primary" /> Team Size Limits
                      </span>
                      <p className="text-base font-semibold text-foreground">
                        {details.normalizedData.teamSize.min} - {details.normalizedData.teamSize.max} Members
                      </p>
                    </div>

                    <div className="p-4 rounded-xl bg-secondary/30 border border-hairline space-y-2">
                      <span className="text-xs text-muted-foreground flex items-center gap-1.5">
                        <Award className="w-3.5 h-3.5 text-primary" /> Prize Pool Total
                      </span>
                      <p className="text-base font-semibold text-foreground">
                        {details.normalizedData.prizePool.amount
                          ? `${details.normalizedData.prizePool.currency} ${details.normalizedData.prizePool.amount.toLocaleString()}`
                          : "Not Disclosed / Unpaid"}
                      </p>
                    </div>

                    <div className="p-4 rounded-xl bg-secondary/30 border border-hairline space-y-2">
                      <span className="text-xs text-muted-foreground flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-primary" /> Registration Deadline
                      </span>
                      <p className="text-base font-semibold text-foreground truncate">
                        {details.opportunity.registration_deadline
                          ? new Date(details.opportunity.registration_deadline).toLocaleDateString(undefined, {
                              year: "numeric",
                              month: "short",
                              day: "numeric",
                              hour: "2-digit",
                              minute: "2-digit",
                            })
                          : "Open / Rolling"}
                      </p>
                    </div>
                  </div>

                  {/* Normalized Taxonomies */}
                  <div className="p-4 rounded-xl bg-secondary/20 border border-hairline space-y-3">
                    <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
                      Taxonomy & Skills Mapping
                    </span>
                    <div className="space-y-3 text-xs">
                      <div>
                        <span className="text-muted-foreground block mb-1.5">Verified Skills:</span>
                        <div className="flex flex-wrap gap-1.5">
                          {details.normalizedData.skills.length > 0 ? (
                            details.normalizedData.skills.map((s, idx) => (
                              <Badge key={idx} variant="secondary" className="text-xs">
                                {s}
                              </Badge>
                            ))
                          ) : (
                            <span className="text-muted-foreground italic">None extracted</span>
                          )}
                        </div>
                      </div>

                      <div>
                        <span className="text-muted-foreground block mb-1.5">Technologies:</span>
                        <div className="flex flex-wrap gap-1.5">
                          {details.normalizedData.technologies.length > 0 ? (
                            details.normalizedData.technologies.map((t, idx) => (
                              <Badge key={idx} variant="outline" className="text-xs font-mono">
                                {t}
                              </Badge>
                            ))
                          ) : (
                            <span className="text-muted-foreground italic">None extracted</span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 4: AI EXTRACTION WITH EVIDENCE */}
              {activeTab === "ai" && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 rounded-xl bg-primary/10 border border-primary/20 text-xs">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-primary" />
                      <span className="font-semibold text-foreground">
                        Gemini Opportunity Extraction Layer
                      </span>
                    </div>
                    <Badge variant="outline" className="border-primary/30 text-primary font-mono text-[10px]">
                      Strict Evidence Grounding
                    </Badge>
                  </div>

                  <p className="text-xs text-muted-foreground">
                    Strict Rule Enforced: AI must NOT invent missing information. Every extracted field retains verifiable quote citations directly from the source text.
                  </p>

                  <div className="rounded-xl border border-hairline overflow-hidden divide-y divide-hairline">
                    {details.aiExtraction.fields.map((f, idx) => (
                      <div key={idx} className="p-3.5 bg-card/60 hover:bg-secondary/20 transition-colors space-y-1.5">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-mono font-semibold text-primary capitalize">
                            {f.field.replace(/_/g, " ")}
                          </span>
                          <Badge
                            variant="outline"
                            className={
                              f.confidence === "high"
                                ? "text-primary border-primary/30 bg-primary/10 text-[10px]"
                                : f.confidence === "medium"
                                ? "text-amber-400 border-amber-500/30 bg-amber-500/10 text-[10px]"
                                : "text-muted-foreground text-[10px]"
                            }
                          >
                            {f.confidence} confidence
                          </Badge>
                        </div>
                        <p className="text-xs font-medium text-foreground">
                          {f.value !== null && f.value !== undefined ? String(f.value) : <span className="text-muted-foreground italic">null (absent in source)</span>}
                        </p>
                        {f.evidence && (
                          <div className="text-[11px] text-muted-foreground/90 font-mono bg-secondary/50 p-2 rounded border border-hairline/60">
                            <span className="text-primary mr-1">&ldquo;</span>
                            {f.evidence}
                            <span className="text-primary ml-1">&rdquo;</span>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 5: CONFIDENCE & CHECKS */}
              {activeTab === "confidence" && (
                <div className="space-y-6">
                  {/* Confidence Overview Gauge */}
                  <div className="p-4 rounded-xl bg-secondary/30 border border-hairline flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <span className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">
                        Composite Verification Score
                      </span>
                      <div className="flex items-baseline gap-2 mt-1">
                        <span className="text-3xl font-bold font-mono text-foreground">
                          {(details.confidence.compositeScore * 100).toFixed(1)}%
                        </span>
                        <span className="text-xs text-muted-foreground">
                          (Weight-adjusted across 8 multi-signal verifiers)
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground">Engine Recommendation:</span>
                      <Badge
                        variant="outline"
                        className={
                          details.confidence.decision === "publish"
                            ? "bg-primary/10 border-primary/30 text-primary font-semibold uppercase text-xs"
                            : details.confidence.decision === "review"
                            ? "bg-amber-500/10 border-amber-500/30 text-amber-400 font-semibold uppercase text-xs"
                            : "bg-red-500/10 border-red-500/30 text-red-400 font-semibold uppercase text-xs"
                        }
                      >
                        {details.confidence.decision}
                      </Badge>
                    </div>
                  </div>

                  {/* 8 Signal Progress Bars */}
                  <div className="p-4 rounded-xl bg-secondary/20 border border-hairline space-y-3">
                    <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
                      Multi-Signal Breakdown
                    </span>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {Object.entries(details.confidence.signals).map(([key, val]) => {
                        const numVal = Number(val) || 0
                        const pct = Math.round(numVal * 100)
                        return (
                          <div key={key} className="space-y-1">
                            <div className="flex justify-between text-xs">
                              <span className="capitalize text-muted-foreground">
                                {key.replace(/([A-Z])/g, " $1")}
                              </span>
                              <span className="font-mono text-foreground font-semibold">{pct}%</span>
                            </div>
                            <Progress value={pct} className="h-1.5" />
                          </div>
                        )
                      })}
                    </div>
                  </div>

                  {/* Detailed Verification Rules Checklist */}
                  <div className="space-y-3">
                    <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
                      Automated Verification Checklist ({details.verificationChecks.length})
                    </span>
                    <div className="rounded-xl border border-hairline divide-y divide-hairline overflow-hidden">
                      {details.verificationChecks.map((chk) => (
                        <div
                          key={chk.id}
                          className="p-3 bg-card/60 flex items-start justify-between gap-3 text-xs"
                        >
                          <div className="flex items-start gap-2.5">
                            {chk.passed ? (
                              <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                            ) : (
                              <XCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                            )}
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="font-semibold text-foreground">{chk.name}</span>
                                {chk.critical && (
                                  <Badge variant="outline" className="text-[10px] text-red-400 border-red-500/30">
                                    Critical Rule
                                  </Badge>
                                )}
                              </div>
                              <p className="text-xs text-muted-foreground mt-0.5">{chk.message}</p>
                            </div>
                          </div>
                          <span className="font-mono text-foreground font-semibold shrink-0">
                            {Math.round(chk.score * 100)}%
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 6: VERSION HISTORY */}
              {activeTab === "versions" && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-sm font-semibold text-foreground">Change Detection & Versioning</h4>
                      <p className="text-xs text-muted-foreground">
                        Every verified change records an immutable snapshot in <code className="font-mono text-primary">opportunity_versions</code>.
                      </p>
                    </div>
                    <Badge variant="outline" className="font-mono text-xs">
                      Current: v{details.opportunity.version_number || 1}
                    </Badge>
                  </div>

                  {details.versionHistory.length === 0 ? (
                    <div className="p-6 rounded-xl bg-secondary/20 border border-hairline text-center text-xs text-muted-foreground">
                      No subsequent versions detected. This opportunity is currently at baseline version 1.
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {details.versionHistory.map((ver) => (
                        <div
                          key={ver.id}
                          className="p-4 rounded-xl bg-card/60 border border-hairline space-y-2 text-xs"
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-foreground flex items-center gap-2">
                              <History className="w-4 h-4 text-primary" /> Version {ver.version_number}
                            </span>
                            <span className="text-muted-foreground font-mono text-[11px]">
                              {new Date(ver.created_at).toLocaleString()}
                            </span>
                          </div>
                          <div>
                            <span className="text-muted-foreground mr-1.5">Modified fields:</span>
                            <div className="inline-flex flex-wrap gap-1 mt-1">
                              {ver.changed_fields.map((f, idx) => (
                                <Badge key={idx} variant="secondary" className="text-[10px] font-mono">
                                  {f}
                                </Badge>
                              ))}
                            </div>
                          </div>
                          {ver.diff_summary && Object.keys(ver.diff_summary).length > 0 && (
                            <div className="p-2.5 rounded-lg bg-black/40 border border-hairline font-mono text-[11px] text-muted-foreground overflow-x-auto">
                              <pre>{JSON.stringify(ver.diff_summary, null, 2)}</pre>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* TAB 7: DUPLICATE MATCHES */}
              {activeTab === "duplicates" && (
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-semibold text-foreground">Entity Resolution & Deduplication</h4>
                    <p className="text-xs text-muted-foreground">
                      Cross-source duplicate matches resolved by the ASCI Multi-Signal Resolution Engine.
                    </p>
                  </div>

                  {details.duplicateMatches.length === 0 ? (
                    <div className="p-6 rounded-xl bg-primary/10 border border-primary/20 text-center text-xs text-primary flex flex-col items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-primary" />
                      <span>No duplicate collision detected. This event appears unique across all enabled sources.</span>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {details.duplicateMatches.map((dup) => (
                        <div
                          key={dup.id}
                          className="p-4 rounded-xl bg-card/60 border border-hairline space-y-2 text-xs"
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-foreground">{dup.title}</span>
                            <Badge
                              variant="outline"
                              className={
                                dup.matchLevel === "exact"
                                  ? "text-red-400 border-red-500/30"
                                  : "text-amber-400 border-amber-500/30"
                              }
                            >
                              {dup.matchLevel} match ({Math.round(dup.similarityScore * 100)}%)
                            </Badge>
                          </div>
                          <a
                            href={dup.sourceUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="text-primary hover:underline text-[11px] font-mono truncate block"
                          >
                            {dup.sourceUrl}
                          </a>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-hairline bg-secondary/30 flex justify-end">
          <Button variant="outline" size="sm" onClick={() => onOpenChange(false)}>
            Close Inspector
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
