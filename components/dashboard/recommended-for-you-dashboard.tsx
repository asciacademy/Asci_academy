"use client"

import React, { useState, useEffect, useRef } from "react"
import Link from "next/link"
import {
  Sparkles,
  Target,
  Briefcase,
  Clock,
  Code2,
  BookOpen,
  Building,
  ArrowRight,
  RefreshCw,
  Compass,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"
import type { OpportunityFeedSections } from "@/lib/intelligence/recommendation/types"
import { RecommendedOpportunityCard } from "@/components/opportunities/recommended-card"
import { OpportunityCard } from "@/components/opportunities/opportunity-card"
import { getPersonalizedOpportunityFeedAction } from "@/app/actions/recommendations"

export interface RecommendedForYouDashboardProps {
  initialFeed?: OpportunityFeedSections | null
  userName?: string
  className?: string
  limitPerSection?: number
}

type DashboardSectionTab =
  | "all"
  | "roles"
  | "internships"
  | "closing"
  | "skills"
  | "learning"
  | "companies"

interface HorizontalShelfProps {
  sectionId: string
  title: string
  subtitle: string
  icon: React.ReactNode
  iconBg?: string
  iconColor?: string
  viewAllHref: string
  children: React.ReactNode
}

function HorizontalShelf({
  sectionId,
  title,
  subtitle,
  icon,
  iconBg = "bg-secondary border border-border",
  iconColor = "text-primary",
  viewAllHref,
  children,
}: HorizontalShelfProps) {
  const scrollRef = useRef<HTMLDivElement>(null)

  const handleScroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const offset = direction === "left" ? -360 : 360
      scrollRef.current.scrollBy({ left: offset, behavior: "smooth" })
    }
  }

  return (
    <section data-testid={sectionId} className="space-y-4">
      <div className="flex items-end justify-between gap-4">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className={`p-1.5 rounded-lg ${iconBg} ${iconColor} shrink-0`}>
            {icon}
          </div>
          <div className="min-w-0">
            <h3 className="text-lg font-bold text-foreground tracking-tight truncate">
              {title}
            </h3>
            <p className="text-xs text-muted-foreground truncate">
              {subtitle}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Link
            href={viewAllHref}
            className="text-xs font-semibold text-primary hover:underline flex items-center gap-1 transition-colors mr-1"
          >
            <span>View all</span>
            <ArrowRight className="w-3 h-3" />
          </Link>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => handleScroll("left")}
              aria-label={`Scroll ${title} left`}
              className="flex h-7 w-7 items-center justify-center rounded-full border border-border bg-secondary/60 text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => handleScroll("right")}
              aria-label={`Scroll ${title} right`}
              className="flex h-7 w-7 items-center justify-center rounded-full border border-border bg-secondary/60 text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors cursor-pointer"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto pb-3 pt-1 scroll-smooth scrollbar-none snap-x snap-mandatory"
      >
        {children}
      </div>
    </section>
  )
}

export function RecommendedForYouDashboard({
  initialFeed,
  userName = "Scholar",
  className = "",
  limitPerSection = 6,
}: RecommendedForYouDashboardProps) {
  const [feed, setFeed] = useState<OpportunityFeedSections | null>(initialFeed || null)
  const [loading, setLoading] = useState<boolean>(!initialFeed)
  const [activeTab, setActiveTab] = useState<DashboardSectionTab>("all")

  const loadFeed = async () => {
    setLoading(true)
    try {
      const res = await getPersonalizedOpportunityFeedAction()
      if (res.success && res.feed) {
        setFeed(res.feed)
      }
    } catch (err) {
      console.error("Failed to load recommended feed:", err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (initialFeed) return
    let active = true
    queueMicrotask(() => { if (active) void loadFeed() })
    return () => { active = false }
  }, [initialFeed])

  const bestRoleMatches = (feed?.bestRoleMatches || feed?.recommendedForYou || []).slice(0, limitPerSection)
  const internships = (feed?.internships || []).slice(0, limitPerSection)
  const closingSoon = (feed?.closingSoon || []).slice(0, limitPerSection)
  const basedOnYourSkills = (feed?.basedOnYourSkills || []).slice(0, limitPerSection)
  const basedOnYourLearning = (feed?.basedOnYourLearning || []).slice(0, limitPerSection)
  const companiesOfInterest = (feed?.companiesOfInterest || []).slice(0, limitPerSection)

  const hasAnyData =
    bestRoleMatches.length > 0 ||
    internships.length > 0 ||
    closingSoon.length > 0 ||
    basedOnYourSkills.length > 0 ||
    basedOnYourLearning.length > 0 ||
    companiesOfInterest.length > 0

  const tabs: Array<{ id: DashboardSectionTab; label: string; count: number; icon: React.ReactNode }> = [
    { id: "all", label: "All Curated", count: bestRoleMatches.length + internships.length + closingSoon.length, icon: <Sparkles className="w-3.5 h-3.5 text-primary" /> },
    { id: "roles", label: "Best role matches", count: bestRoleMatches.length, icon: <Target className="w-3.5 h-3.5 text-primary" /> },
    { id: "internships", label: "Internships", count: internships.length, icon: <Briefcase className="w-3.5 h-3.5 text-blue-500" /> },
    { id: "closing", label: "Closing soon", count: closingSoon.length, icon: <Clock className="w-3.5 h-3.5 text-amber-500" /> },
    { id: "skills", label: "Based on your skills", count: basedOnYourSkills.length, icon: <Code2 className="w-3.5 h-3.5 text-indigo-500" /> },
    { id: "learning", label: "Based on your learning", count: basedOnYourLearning.length, icon: <BookOpen className="w-3.5 h-3.5 text-sky-500" /> },
    { id: "companies", label: "Companies of interest", count: companiesOfInterest.length, icon: <Building className="w-3.5 h-3.5 text-purple-500" /> },
  ]

  return (
    <div
      data-testid="recommended-for-you-dashboard"
      className={`space-y-6 sm:space-y-8 rounded-2xl border border-border bg-card p-5 sm:p-7 shadow-2xs ${className}`}
    >
      {/* ────────────────────────────────────────────────────────
          1. HEADER: Title & Explainable Intelligence Badge
      ──────────────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/70 pb-5">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="p-1 rounded-full bg-primary/10 text-primary border border-primary/20">
              <Sparkles className="w-3.5 h-3.5" />
            </span>
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-primary">
              Opportunity Intelligence Engine
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold font-sans text-foreground tracking-tight">
            Recommended for you
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground mt-1 max-w-2xl leading-relaxed">
            Personalized using your target role, verified skills, learning progress, resume evidence, and work preferences.
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0 self-start sm:self-center">
          <button
            onClick={loadFeed}
            disabled={loading}
            aria-label="Refresh recommendations"
            className="p-2 rounded-full border border-border bg-secondary/60 hover:bg-secondary text-muted-foreground hover:text-foreground transition-all disabled:opacity-50 cursor-pointer"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
          </button>

          <Link
            href="/opportunities?view=feed"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary hover:bg-primary-hover text-primary-foreground text-xs font-semibold tracking-wide transition-all shadow-xs"
          >
            <span>Full Feed</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* ────────────────────────────────────────────────────────
          2. SECTION FILTER PILLS
      ──────────────────────────────────────────────────────── */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                isActive
                  ? "bg-foreground text-background shadow-xs font-bold"
                  : "bg-secondary/60 text-muted-foreground hover:text-foreground hover:bg-secondary border border-border/50"
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
              {tab.count > 0 && (
                <span
                  className={`px-1.5 py-0.5 rounded-full text-[10px] font-mono ${
                    isActive ? "bg-background/25 text-background font-extrabold" : "bg-muted-foreground/15 text-foreground"
                  }`}
                >
                  {tab.count}
                </span>
              )}
            </button>
          )
        })}
      </div>

      {/* ────────────────────────────────────────────────────────
          3. CONTENT SECTIONS (Horizontal Scroll Shelves)
      ──────────────────────────────────────────────────────── */}
      {loading ? (
        <div className="py-16 text-center text-muted-foreground space-y-3">
          <RefreshCw className="w-6 h-6 animate-spin mx-auto text-primary" />
          <p className="text-sm">Calculating personalized matches...</p>
        </div>
      ) : !hasAnyData ? (
        <div className="p-12 rounded-2xl border border-border bg-secondary/20 text-center space-y-3">
          <Compass className="w-10 h-10 text-muted-foreground/40 mx-auto" />
          <h3 className="text-base font-semibold text-foreground">No active matches found</h3>
          <p className="text-xs text-muted-foreground max-w-md mx-auto">
            Add target roles or complete a learning unit to unlock high-confidence opportunity recommendations.
          </p>
        </div>
      ) : (
        <div className="space-y-8">
          {/* SECTION 1: BEST ROLE MATCHES */}
          {(activeTab === "all" || activeTab === "roles") && bestRoleMatches.length > 0 && (
            <HorizontalShelf
              sectionId="dashboard-section-best-role-matches"
              title="Best role matches"
              subtitle="Opportunities directly targeting your career goals and demonstrated competencies"
              icon={<Target className="w-4 h-4" />}
              iconBg="bg-primary/10 border border-primary/20"
              iconColor="text-primary"
              viewAllHref="/opportunities?sort=recommended"
            >
              {bestRoleMatches.map((rec) => (
                <div
                  key={`role-${rec.opportunity.id}`}
                  className="w-[300px] sm:w-[340px] md:w-[360px] shrink-0 snap-start flex flex-col"
                >
                  <RecommendedOpportunityCard recommendation={rec} />
                </div>
              ))}
            </HorizontalShelf>
          )}

          {/* SECTION 2: INTERNSHIPS */}
          {(activeTab === "all" || activeTab === "internships") && internships.length > 0 && (
            <HorizontalShelf
              sectionId="dashboard-section-internships"
              title="Internships"
              subtitle="Hand-picked engineering and development internships matching your graduation timeline"
              icon={<Briefcase className="w-4 h-4" />}
              iconBg="bg-blue-500/10 border border-blue-500/20"
              iconColor="text-blue-500"
              viewAllHref="/opportunities?type=internship"
            >
              {internships.map((rec) => (
                <div
                  key={`internship-${rec.opportunity.id}`}
                  className="w-[300px] sm:w-[340px] md:w-[360px] shrink-0 snap-start flex flex-col"
                >
                  <RecommendedOpportunityCard recommendation={rec} />
                </div>
              ))}
            </HorizontalShelf>
          )}

          {/* SECTION 3: CLOSING SOON */}
          {(activeTab === "all" || activeTab === "closing") && closingSoon.length > 0 && (
            <HorizontalShelf
              sectionId="dashboard-section-closing-soon"
              title="Closing soon"
              subtitle="Applications closing in the next few days — prioritized to ensure you don't miss out"
              icon={<Clock className="w-4 h-4" />}
              iconBg="bg-amber-500/10 border border-amber-500/20"
              iconColor="text-amber-500"
              viewAllHref="/opportunities?sort=deadline"
            >
              {closingSoon.map((opp) => (
                <div
                  key={`closing-${opp.id}`}
                  className="w-[300px] sm:w-[340px] md:w-[360px] shrink-0 snap-start flex flex-col"
                >
                  <OpportunityCard opportunity={opp} variant="card" />
                </div>
              ))}
            </HorizontalShelf>
          )}

          {/* SECTION 4: BASED ON YOUR SKILLS */}
          {(activeTab === "all" || activeTab === "skills") && basedOnYourSkills.length > 0 && (
            <HorizontalShelf
              sectionId="dashboard-section-based-on-skills"
              title="Based on your skills"
              subtitle="Matched to your core programming languages, frameworks, and verified technical proficiencies"
              icon={<Code2 className="w-4 h-4" />}
              iconBg="bg-indigo-500/10 border border-indigo-500/20"
              iconColor="text-indigo-500"
              viewAllHref="/opportunities?sort=recommended"
            >
              {basedOnYourSkills.map((rec) => (
                <div
                  key={`skill-${rec.opportunity.id}`}
                  className="w-[300px] sm:w-[340px] md:w-[360px] shrink-0 snap-start flex flex-col"
                >
                  <RecommendedOpportunityCard recommendation={rec} />
                </div>
              ))}
            </HorizontalShelf>
          )}

          {/* SECTION 5: BASED ON YOUR LEARNING */}
          {(activeTab === "all" || activeTab === "learning") && basedOnYourLearning.length > 0 && (
            <HorizontalShelf
              sectionId="dashboard-section-based-on-learning"
              title="Based on your learning"
              subtitle="Directly connected to coursework, capstone sprints, and algorithmic modules you are pursuing"
              icon={<BookOpen className="w-4 h-4" />}
              iconBg="bg-sky-500/10 border border-sky-500/20"
              iconColor="text-sky-500"
              viewAllHref="/courses"
            >
              {basedOnYourLearning.map((rec) => (
                <div
                  key={`learning-${rec.opportunity.id}`}
                  className="w-[300px] sm:w-[340px] md:w-[360px] shrink-0 snap-start flex flex-col"
                >
                  <RecommendedOpportunityCard recommendation={rec} />
                </div>
              ))}
            </HorizontalShelf>
          )}

          {/* SECTION 6: COMPANIES YOU MAY BE INTERESTED IN */}
          {(activeTab === "all" || activeTab === "companies") && companiesOfInterest.length > 0 && (
            <HorizontalShelf
              sectionId="dashboard-section-companies-of-interest"
              title="Companies you may be interested in"
              subtitle="Top-tier tech teams, startups, and product companies matching your target company wishlist"
              icon={<Building className="w-4 h-4" />}
              iconBg="bg-purple-500/10 border border-purple-500/20"
              iconColor="text-purple-500"
              viewAllHref="/career"
            >
              {companiesOfInterest.map((rec) => (
                <div
                  key={`company-${rec.opportunity.id}`}
                  className="w-[300px] sm:w-[340px] md:w-[360px] shrink-0 snap-start flex flex-col"
                >
                  <RecommendedOpportunityCard recommendation={rec} />
                </div>
              ))}
            </HorizontalShelf>
          )}
        </div>
      )}
    </div>
  )
}
