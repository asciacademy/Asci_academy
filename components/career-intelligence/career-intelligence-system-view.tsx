"use client"

import React, { useEffect } from "react"
import Link from "next/link"
import { useCareerIntelligenceStore, type CareerTabKey } from "@/lib/career-intelligence/system-store"
import { CareerNavigationBar } from "./career-navigation-bar"
import { CareerOverviewTab } from "./career-overview-tab"
import { CareerResumeModuleTab } from "./career-resume-module-tab"
import { CareerSkillGapTab } from "./career-skill-gap-tab"
import { CareerOpportunitiesTab } from "./career-opportunities-tab"
import { CareerInternshipsTab } from "./career-internships-tab"
import { CareerRecommendationsCenterTab } from "./career-recommendations-center-tab"
import { CareerProgressTab } from "./career-progress-tab"
import { CareerCompanyIntelTab } from "./career-company-intel-tab"

interface CareerIntelligenceSystemViewProps {
  initialTab?: CareerTabKey
  activeTabOverride?: CareerTabKey
}

export function CareerIntelligenceSystemView({
  initialTab,
  activeTabOverride,
}: CareerIntelligenceSystemViewProps = {}) {
  const storeTab = useCareerIntelligenceStore((s) => s.activeTab)
  const dataMode = useCareerIntelligenceStore((s) => s.dataMode)
  const setActiveTab = useCareerIntelligenceStore((s) => s.setActiveTab)

  useEffect(() => {
    if (initialTab && initialTab !== storeTab) {
      setActiveTab(initialTab)
    }
  }, [initialTab, storeTab, setActiveTab])

  const activeTab = activeTabOverride ?? (initialTab || storeTab)

  if (dataMode === "empty") {
    return (
      <section className="max-w-3xl mx-auto px-6 py-12 space-y-4">
        <h1 className="text-2xl font-bold">Career Intelligence</h1>
        <h2 className="text-lg font-semibold">Your career insights are not available yet</h2>
        <p className="text-muted-foreground">This dashboard has no connected career analysis. Readiness scores, matched opportunities and progress will appear only when supported by your data.</p>
        <Link className="inline-block underline" href="/career/resume-analyzer">Analyze your resume</Link>
        <p><Link className="underline" href="/opportunities">Browse opportunities</Link></p>
      </section>
    )
  }

  return (
    <div className="w-full min-h-screen flex flex-col bg-background text-foreground">
      <p role="status" className="border-b border-border bg-muted px-6 py-3 text-sm">Demo preview — all scores, matches, company insights and progress below are sample data, not your profile or verified vacancies. Preview actions are not saved.</p>
      {/* Top Operating System Sticky Header & Navigation */}
      <CareerNavigationBar />

      {/* Main Content Workspace */}
      <div className="flex-1 max-w-[1240px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {activeTab === "overview" && <CareerOverviewTab />}
        {activeTab === "resume" && <CareerResumeModuleTab />}
        {activeTab === "jobs" && <CareerOpportunitiesTab />}
        {activeTab === "internships" && <CareerInternshipsTab />}
        {activeTab === "recommendations" && <CareerRecommendationsCenterTab />}
        {activeTab === "progress" && <CareerProgressTab />}
        {activeTab === "gap-map" && <CareerSkillGapTab />}
        {activeTab === "company-intel" && <CareerCompanyIntelTab />}
      </div>
    </div>
  )
}
