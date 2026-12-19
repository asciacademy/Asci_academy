"use client"

import React, { useState, useEffect, useTransition } from "react"
import {
  Globe,
  Briefcase,
  Sparkles,
  ShieldCheck,
  RefreshCw,
  Clock,
  AlertTriangle,
  History,
  GitMerge,
  Layers,
  CheckCircle2,
  Calendar,
  Compass,
  ArrowUpRight,
  Filter,
  Play,
  RotateCw,
} from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"

import type {
  AdminOpportunitiesOverview,
  AdminSourceItem,
} from "@/app/actions/admin-opportunities"
import type { Opportunity } from "@/types/opportunities"
import type { MergeReviewRecord } from "@/lib/intelligence/deduplication/types"

import {
  getAdminIntelligenceOverviewAction,
  getSourceHealthListAction,
  getAdminReviewQueueAction,
  getAdminAllOpportunitiesAction,
} from "@/app/actions/admin-opportunities"
import { triggerManualDiscoveryAction } from "@/app/actions/discovery"
import { runExpiredOpportunitiesSweepAction } from "@/app/actions/verification"
import { getPendingMergeReviewsAction } from "@/app/actions/deduplication"

import { SourceHealthTable } from "@/components/admin/opportunities/source-health-table"
import { ReviewQueueTable } from "@/components/admin/opportunities/review-queue-table"
import { AllOpportunitiesTable } from "@/components/admin/opportunities/all-opportunities-table"
import { MergeReviewsTable } from "@/components/admin/opportunities/merge-reviews-table"

export default function AdminOpportunitiesIntelligencePage() {
  const [activeTab, setActiveTab] = useState("review-queue")
  const [isPending, startTransition] = useTransition()
  const [runningDiscovery, setRunningDiscovery] = useState(false)
  const [runningSweep, setRunningSweep] = useState(false)

  // State
  const [overview, setOverview] = useState<AdminOpportunitiesOverview>({
    sourcesCount: 3,
    activeOpportunities: 0,
    newToday: 0,
    pendingVerification: 0,
    updatedToday: 0,
    expiringSoon: 0,
    expired: 0,
    failedSyncs: 0,
  })
  const [sources, setSources] = useState<AdminSourceItem[]>([])
  const [reviewQueue, setReviewQueue] = useState<Opportunity[]>([])
  const [allOpportunities, setAllOpportunities] = useState<Opportunity[]>([])
  const [mergeReviews, setMergeReviews] = useState<MergeReviewRecord[]>([])
  const [loading, setLoading] = useState(true)

  const loadDashboardData = async () => {
    try {
      const [ovData, srcData, rqData, allData, mrData] = await Promise.all([
        getAdminIntelligenceOverviewAction(),
        getSourceHealthListAction(),
        getAdminReviewQueueAction(),
        getAdminAllOpportunitiesAction(),
        getPendingMergeReviewsAction(),
      ])

      setOverview(ovData)
      setSources(srcData)
      setReviewQueue(rqData.opportunities)
      setAllOpportunities(allData.opportunities)
      setMergeReviews(mrData)
    } catch (err: any) {
      console.warn("Could not load full admin telemetry:", err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    let active = true
    queueMicrotask(() => {
      if (active) void loadDashboardData()
    })
    return () => { active = false }
  }, [])

  // Manual Full Discovery trigger
  const handleTriggerDiscovery = async () => {
    setRunningDiscovery(true)
    try {
      const res = await triggerManualDiscoveryAction({ forceAll: true })
      if (res.success) {
        toast.success(res.message)
        await loadDashboardData()
      } else {
        toast.error(res.message)
      }
    } catch (err: any) {
      toast.error(`Discovery failed: ${err.message}`)
    } finally {
      setRunningDiscovery(false)
    }
  }

  // Expiration Sweep trigger
  const handleTriggerSweep = async () => {
    setRunningSweep(true)
    try {
      const res = await runExpiredOpportunitiesSweepAction()
      if (res.success) {
        toast.success(`Expiration sweep completed: ${res.result?.expiredCount || 0} opportunities expired.`)
        await loadDashboardData()
      } else {
        toast.error(res.error || "Failed to run expiration sweep")
      }
    } catch (err: any) {
      toast.error(`Sweep failed: ${err.message}`)
    } finally {
      setRunningSweep(false)
    }
  }

  return (
    <div className="space-y-8 pb-16">
      {/* Top Banner & Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-hairline pb-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium bg-primary/10 text-primary border border-primary/20">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              Intelligence Engine Live
            </span>
            <span className="text-xs text-muted-foreground font-mono">ASCI Core Portal v4.2</span>
          </div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-display tracking-tight text-foreground">
            Opportunity Intelligence
          </h1>
          <p className="text-sm text-muted-foreground mt-1 max-w-3xl">
            Autonomous opportunity discovery engine, automated multi-signal verification, deduplication entity resolution, and continuous change detection.
          </p>
        </div>

        {/* Global Pipeline Actions */}
        <div className="flex items-center gap-2.5 flex-wrap">
          <Button
            variant="outline"
            size="sm"
            onClick={handleTriggerSweep}
            disabled={runningSweep}
            className="h-9 text-xs border-hairline gap-1.5"
            title="Scan active opportunities and mark expired records"
          >
            <Clock className={`w-3.5 h-3.5 text-muted-foreground ${runningSweep ? "animate-spin" : ""}`} />
            <span>{runningSweep ? "Sweeping..." : "Run Expiration Sweep"}</span>
          </Button>

          <Button
            variant="default"
            size="sm"
            onClick={handleTriggerDiscovery}
            disabled={runningDiscovery}
            className="h-9 text-xs bg-primary text-primary-foreground hover:bg-primary/90 font-medium gap-1.5 shadow-sm"
            title="Trigger discovery cycle across all enabled source connectors"
          >
            <Play className={`w-3.5 h-3.5 ${runningDiscovery ? "animate-spin" : ""}`} />
            <span>{runningDiscovery ? "Running Discovery..." : "Run Discovery Cycle"}</span>
          </Button>

          <Button
            variant="ghost"
            size="sm"
            onClick={loadDashboardData}
            disabled={loading}
            className="h-9 w-9 p-0 text-muted-foreground hover:text-foreground border border-hairline"
            title="Refresh Dashboard Metrics"
          >
            <RotateCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
          </Button>
        </div>
      </div>

      {/* 8 KPI OVERVIEW CARDS */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
        {/* 1. Sources */}
        <div className="p-3.5 rounded-2xl bg-card/60 backdrop-blur-xl border border-hairline hover:border-primary/30 transition-colors shadow-2xs">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-[11px] font-semibold uppercase tracking-wider">Sources</span>
            <Globe className="w-3.5 h-3.5 text-primary" />
          </div>
          <p className="text-2xl font-bold font-display text-foreground mt-2">
            {overview.sourcesCount}
          </p>
          <span className="text-[10px] text-muted-foreground block mt-1 truncate">
            Connectors active
          </span>
        </div>

        {/* 2. Active Opportunities */}
        <div className="p-3.5 rounded-2xl bg-card/60 backdrop-blur-xl border border-hairline hover:border-primary/30 transition-colors shadow-2xs">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-[11px] font-semibold uppercase tracking-wider">Active</span>
            <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
          </div>
          <p className="text-2xl font-bold font-display text-primary mt-2">
            {overview.activeOpportunities}
          </p>
          <span className="text-[10px] text-muted-foreground block mt-1 truncate">
            Published catalog
          </span>
        </div>

        {/* 3. New Today */}
        <div className="p-3.5 rounded-2xl bg-card/60 backdrop-blur-xl border border-hairline hover:border-primary/30 transition-colors shadow-2xs">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-[11px] font-semibold uppercase tracking-wider">New Today</span>
            <Sparkles className="w-3.5 h-3.5 text-primary" />
          </div>
          <p className="text-2xl font-bold font-display text-foreground mt-2">
            +{overview.newToday}
          </p>
          <span className="text-[10px] text-primary/80 block mt-1 truncate font-mono">
            Past 24 hours
          </span>
        </div>

        {/* 4. Pending Verification */}
        <div className="p-3.5 rounded-2xl bg-card/60 backdrop-blur-xl border border-amber-500/30 bg-amber-500/5 hover:border-amber-500/50 transition-colors shadow-2xs">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-amber-400">Pending</span>
            <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
          </div>
          <p className="text-2xl font-bold font-display text-amber-400 mt-2">
            {overview.pendingVerification}
          </p>
          <span className="text-[10px] text-amber-400/80 block mt-1 truncate font-medium">
            Requires review
          </span>
        </div>

        {/* 5. Updated Today */}
        <div className="p-3.5 rounded-2xl bg-card/60 backdrop-blur-xl border border-hairline hover:border-primary/30 transition-colors shadow-2xs">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-[11px] font-semibold uppercase tracking-wider">Updated</span>
            <History className="w-3.5 h-3.5 text-primary" />
          </div>
          <p className="text-2xl font-bold font-display text-foreground mt-2">
            {overview.updatedToday}
          </p>
          <span className="text-[10px] text-muted-foreground block mt-1 truncate">
            Change detection
          </span>
        </div>

        {/* 6. Expiring Soon */}
        <div className="p-3.5 rounded-2xl bg-card/60 backdrop-blur-xl border border-hairline hover:border-amber-500/30 transition-colors shadow-2xs">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-[11px] font-semibold uppercase tracking-wider">Expiring</span>
            <Clock className="w-3.5 h-3.5 text-amber-400" />
          </div>
          <p className="text-2xl font-bold font-display text-foreground mt-2">
            {overview.expiringSoon}
          </p>
          <span className="text-[10px] text-muted-foreground block mt-1 truncate">
            Within 72h
          </span>
        </div>

        {/* 7. Expired */}
        <div className="p-3.5 rounded-2xl bg-card/60 backdrop-blur-xl border border-hairline hover:border-muted-foreground/30 transition-colors shadow-2xs">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-[11px] font-semibold uppercase tracking-wider">Expired</span>
            <Calendar className="w-3.5 h-3.5 text-muted-foreground" />
          </div>
          <p className="text-2xl font-bold font-display text-muted-foreground mt-2">
            {overview.expired}
          </p>
          <span className="text-[10px] text-muted-foreground block mt-1 truncate">
            Archived logs
          </span>
        </div>

        {/* 8. Failed Syncs */}
        <div className={`p-3.5 rounded-2xl bg-card/60 backdrop-blur-xl border transition-colors shadow-2xs ${
          overview.failedSyncs > 0 ? "border-red-500/30 bg-red-500/5 hover:border-red-500/50" : "border-hairline"
        }`}>
          <div className="flex items-center justify-between text-muted-foreground">
            <span className={`text-[11px] font-semibold uppercase tracking-wider ${overview.failedSyncs > 0 ? "text-red-400" : ""}`}>
              Failed
            </span>
            <AlertTriangle className={`w-3.5 h-3.5 ${overview.failedSyncs > 0 ? "text-red-400" : "text-muted-foreground"}`} />
          </div>
          <p className={`text-2xl font-bold font-display mt-2 ${overview.failedSyncs > 0 ? "text-red-400" : "text-foreground"}`}>
            {overview.failedSyncs}
          </p>
          <span className="text-[10px] text-muted-foreground block mt-1 truncate">
            Sync errors
          </span>
        </div>
      </div>

      {/* TABS WORKSPACE */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="bg-secondary/40 p-1 border border-hairline rounded-2xl flex overflow-x-auto justify-start h-auto gap-1">
          <TabsTrigger
            value="review-queue"
            className="text-xs sm:text-sm py-2 px-4 rounded-xl data-[state=active]:bg-card data-[state=active]:shadow-xs flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-primary" />
            <span>Review Queue</span>
            {reviewQueue.length > 0 && (
              <Badge variant="secondary" className="px-1.5 py-0 text-[10px] font-mono bg-amber-500/20 text-amber-400 border border-amber-500/30">
                {reviewQueue.length}
              </Badge>
            )}
          </TabsTrigger>

          <TabsTrigger
            value="source-health"
            className="text-xs sm:text-sm py-2 px-4 rounded-xl data-[state=active]:bg-card data-[state=active]:shadow-xs flex items-center gap-2"
          >
            <Globe className="w-4 h-4 text-primary" />
            <span>Source Health & Management</span>
            <Badge variant="outline" className="px-1.5 py-0 text-[10px] font-mono">
              {sources.length}
            </Badge>
          </TabsTrigger>

          <TabsTrigger
            value="all-opportunities"
            className="text-xs sm:text-sm py-2 px-4 rounded-xl data-[state=active]:bg-card data-[state=active]:shadow-xs flex items-center gap-2"
          >
            <Briefcase className="w-4 h-4 text-primary" />
            <span>All Opportunities Catalog</span>
            <Badge variant="outline" className="px-1.5 py-0 text-[10px] font-mono">
              {allOpportunities.length}
            </Badge>
          </TabsTrigger>

          <TabsTrigger
            value="duplicate-merges"
            className="text-xs sm:text-sm py-2 px-4 rounded-xl data-[state=active]:bg-card data-[state=active]:shadow-xs flex items-center gap-2"
          >
            <GitMerge className="w-4 h-4 text-primary" />
            <span>Duplicate Merges</span>
            {mergeReviews.length > 0 && (
              <Badge variant="secondary" className="px-1.5 py-0 text-[10px] font-mono bg-primary/20 text-primary border border-primary/30">
                {mergeReviews.length}
              </Badge>
            )}
          </TabsTrigger>
        </TabsList>

        {/* Tab 1: Review Queue */}
        <TabsContent value="review-queue" className="mt-0 focus-visible:outline-none">
          <ReviewQueueTable
            initialOpportunities={reviewQueue}
            onRefresh={loadDashboardData}
            onOpenMergeTab={() => setActiveTab("duplicate-merges")}
          />
        </TabsContent>

        {/* Tab 2: Source Health & Management */}
        <TabsContent value="source-health" className="mt-0 focus-visible:outline-none">
          <SourceHealthTable
            initialSources={sources}
            onRefreshOverview={loadDashboardData}
          />
        </TabsContent>

        {/* Tab 3: All Opportunities Catalog */}
        <TabsContent value="all-opportunities" className="mt-0 focus-visible:outline-none">
          <AllOpportunitiesTable
            initialOpportunities={allOpportunities}
            onRefresh={loadDashboardData}
          />
        </TabsContent>

        {/* Tab 4: Duplicate Merges */}
        <TabsContent value="duplicate-merges" className="mt-0 focus-visible:outline-none">
          <MergeReviewsTable
            initialReviews={mergeReviews}
            onRefresh={loadDashboardData}
          />
        </TabsContent>
      </Tabs>
    </div>
  )
}
