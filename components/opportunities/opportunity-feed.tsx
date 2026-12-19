"use client"

import React, { useState } from "react"
import Link from "next/link"
import {
  Sparkles,
  Clock,
  Flame,
  BookOpen,
  Compass,
  ArrowRight,
} from "lucide-react"
import type { OpportunityFeedSections } from "@/lib/intelligence/recommendation/types"
import { RecommendedOpportunityCard } from "./recommended-card"
import { OpportunityCard } from "./opportunity-card"
import { OpportunityRail } from "./opportunity-rail"

export interface OpportunityFeedProps {
  feed: OpportunityFeedSections
  userName?: string
  className?: string
}

type FeedTab =
  | "all"
  | "recommended"
  | "roles"
  | "internships"
  | "closing_soon"
  | "skills"
  | "learning"
  | "companies"
  | "popular"
  | "new"

export function OpportunityFeed({
  feed,
  userName = "Scholar",
  className = "",
}: OpportunityFeedProps) {
  const [activeTab, setActiveTab] = useState<FeedTab>("all")

  const {
    recommendedForYou = [],
    bestRoleMatches = [],
    internships = [],
    closingSoon = [],
    basedOnYourSkills = [],
    basedOnYourLearning = [],
    companiesOfInterest = [],
    newOpportunities = [],
    popular = [],
  } = feed

  const hasAnyOpportunities =
    recommendedForYou.length > 0 ||
    bestRoleMatches.length > 0 ||
    internships.length > 0 ||
    closingSoon.length > 0 ||
    basedOnYourSkills.length > 0 ||
    basedOnYourLearning.length > 0 ||
    companiesOfInterest.length > 0 ||
    newOpportunities.length > 0 ||
    popular.length > 0

  if (!hasAnyOpportunities) {
    return (
      <div
        data-testid="opportunity-feed-empty"
        className="rounded-3xl border border-border bg-card p-12 text-center shadow-xs"
      >
        <Compass className="w-12 h-12 text-muted-foreground/40 mx-auto mb-4" />
        <h3 className="text-lg font-bold text-foreground mb-2">No verified opportunities found</h3>
        <p className="text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">
          No verified opportunity currently matches these criteria. ASCI never fabricates jobs, companies, or listings. Check back as our official connector pipelines poll new verified openings.
        </p>
      </div>
    )
  }

  const tabs: Array<{ id: FeedTab; label: string; count: number; icon: React.ReactNode }> = [
    { id: "all", label: "All Highlights", count: recommendedForYou.length + closingSoon.length, icon: <Compass className="w-3.5 h-3.5" /> },
    { id: "recommended", label: "Recommended for you", count: recommendedForYou.length, icon: <Sparkles className="w-3.5 h-3.5" /> },
    { id: "roles", label: "Best role matches", count: bestRoleMatches.length, icon: <Sparkles className="w-3.5 h-3.5" /> },
    { id: "internships", label: "Internships", count: internships.length, icon: <Sparkles className="w-3.5 h-3.5" /> },
    { id: "skills", label: "Based on your skills", count: basedOnYourSkills.length, icon: <Sparkles className="w-3.5 h-3.5" /> },
    { id: "learning", label: "Based on your learning", count: basedOnYourLearning.length, icon: <BookOpen className="w-3.5 h-3.5" /> },
    { id: "closing_soon", label: "Closing soon", count: closingSoon.length, icon: <Clock className="w-3.5 h-3.5" /> },
    { id: "companies", label: "Target companies", count: companiesOfInterest.length, icon: <Sparkles className="w-3.5 h-3.5" /> },
    { id: "popular", label: "Popular", count: popular.length, icon: <Flame className="w-3.5 h-3.5" /> },
  ]

  return (
    <div data-testid="opportunity-feed" className={`space-y-12 ${className}`}>
      {/* Feed Filter Strip */}
      <div className="flex items-center justify-between gap-4 border-b border-border pb-4 overflow-x-auto scrollbar-none">
        <div className="flex items-center gap-1.5 shrink-0">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold tracking-wide transition-all ${
                  isActive
                    ? "bg-primary text-primary-foreground shadow-xs font-bold"
                    : "bg-secondary/60 text-muted-foreground hover:text-foreground hover:bg-secondary border border-border"
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
                {tab.count > 0 && (
                  <span
                    className={`ml-0.5 px-1.5 py-0.2 rounded-full text-[10px] ${
                      isActive ? "bg-black/20 text-white font-extrabold" : "bg-secondary text-muted-foreground"
                    }`}
                  >
                    {tab.count}
                  </span>
                )}
              </button>
            )
          })}
        </div>

        <Link
          href="/opportunities"
          className="hidden sm:inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline transition-colors shrink-0"
        >
          <span>Explore Catalog</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* ------------------------------------------------------------------- */}
      {/* SECTION 1: RECOMMENDED FOR YOU                                      */}
      {/* ------------------------------------------------------------------- */}
      {(activeTab === "all" || activeTab === "recommended") && (
        <section data-testid="section-recommended-for-you" className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span className="p-1.5 rounded-lg bg-primary/10 border border-primary/20 text-primary">
                  <Sparkles className="w-4 h-4" />
                </span>
                <h2 className="text-xl font-bold text-white tracking-tight">Recommended for you</h2>
              </div>
              <p className="text-xs text-white/60 mt-1">
                Hand-matched to your technical skills, course milestones, and engineering career track
              </p>
            </div>
          </div>

          {recommendedForYou.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recommendedForYou.map((rec) => (
                <RecommendedOpportunityCard
                  key={`rec-${rec.opportunity.id}`}
                  recommendation={rec}
                />
              ))}
            </div>
          ) : (
            <div className="p-8 rounded-2xl border border-white/5 bg-white/[0.02] text-center text-sm text-white/50">
              No personalized recommendations found yet. Complete a course lesson to calibrate matches.
            </div>
          )}
        </section>
      )}

      {/* ------------------------------------------------------------------- */}
      {/* SECTION: BEST ROLE MATCHES                                          */}
      {/* ------------------------------------------------------------------- */}
      {(activeTab === "all" || activeTab === "roles") && bestRoleMatches.length > 0 && (
        <section data-testid="section-best-role-matches" className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span className="p-1.5 rounded-lg bg-primary/10 border border-primary/20 text-primary">
                  <Sparkles className="w-4 h-4" />
                </span>
                <h2 className="text-xl font-bold text-white tracking-tight">Best role matches</h2>
              </div>
              <p className="text-xs text-white/60 mt-1">
                Directly aligns with your targeted roles and career objectives
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {bestRoleMatches.map((rec) => (
              <RecommendedOpportunityCard
                key={`role-${rec.opportunity.id}`}
                recommendation={rec}
              />
            ))}
          </div>
        </section>
      )}

      {/* ------------------------------------------------------------------- */}
      {/* SECTION: INTERNSHIPS                                                */}
      {/* ------------------------------------------------------------------- */}
      {(activeTab === "all" || activeTab === "internships") && internships.length > 0 && (
        <section data-testid="section-internships" className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span className="p-1.5 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400">
                  <Sparkles className="w-4 h-4" />
                </span>
                <h2 className="text-xl font-bold text-white tracking-tight">Internships</h2>
              </div>
              <p className="text-xs text-white/60 mt-1">
                Verified developer and engineering internships curated for students
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {internships.map((rec) => (
              <RecommendedOpportunityCard
                key={`internship-${rec.opportunity.id}`}
                recommendation={rec}
              />
            ))}
          </div>
        </section>
      )}

      {/* ------------------------------------------------------------------- */}
      {/* SECTION: BASED ON YOUR SKILLS                                       */}
      {/* ------------------------------------------------------------------- */}
      {(activeTab === "all" || activeTab === "skills") && basedOnYourSkills.length > 0 && (
        <section data-testid="section-based-on-skills" className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span className="p-1.5 rounded-lg bg-teal-500/10 border border-teal-500/20 text-teal-400">
                  <Sparkles className="w-4 h-4" />
                </span>
                <h2 className="text-xl font-bold text-white tracking-tight">Based on your skills</h2>
              </div>
              <p className="text-xs text-white/60 mt-1">
                Matched against your core programming languages, frameworks, and verified tools
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {basedOnYourSkills.map((rec) => (
              <RecommendedOpportunityCard
                key={`skills-${rec.opportunity.id}`}
                recommendation={rec}
              />
            ))}
          </div>
        </section>
      )}

      {/* ------------------------------------------------------------------- */}
      {/* SECTION 2: BASED ON YOUR LEARNING                                   */}
      {/* ------------------------------------------------------------------- */}
      {(activeTab === "all" || activeTab === "learning") && (
        <section data-testid="section-based-on-learning" className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span className="p-1.5 rounded-lg bg-sky-500/10 border border-sky-500/20 text-sky-400">
                  <BookOpen className="w-4 h-4" />
                </span>
                <h2 className="text-xl font-bold text-white tracking-tight">Based on your learning</h2>
              </div>
              <p className="text-xs text-white/60 mt-1">
                Opportunities directly aligned with courses and capstones you are currently working on
              </p>
            </div>
          </div>

          {basedOnYourLearning.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {basedOnYourLearning.map((rec) => (
                <RecommendedOpportunityCard
                  key={`learning-${rec.opportunity.id}`}
                  recommendation={rec}
                />
              ))}
            </div>
          ) : (
            <div className="p-8 rounded-2xl border border-white/5 bg-white/[0.02] text-center text-sm text-white/50">
              No learning-specific opportunities currently indexed.
            </div>
          )}
        </section>
      )}

      {/* ------------------------------------------------------------------- */}
      {/* SECTION 3: CLOSING SOON (Deadlines approaching)                     */}
      {/* ------------------------------------------------------------------- */}
      {(activeTab === "all" || activeTab === "closing_soon") && (
        <section data-testid="section-closing-soon" className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span className="p-1.5 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-400">
                  <Clock className="w-4 h-4" />
                </span>
                <h2 className="text-xl font-bold text-white tracking-tight">Closing soon</h2>
              </div>
              <p className="text-xs text-white/60 mt-1">
                Registrations closing in the next few days — don&apos;t miss the deadline
              </p>
            </div>
          </div>

          {closingSoon.length > 0 ? (
            <OpportunityRail
              title=""
              opportunities={closingSoon}
              viewAllHref="/opportunities?sort=deadline"
            />
          ) : (
            <div className="p-8 rounded-2xl border border-white/5 bg-white/[0.02] text-center text-sm text-white/50">
              No opportunities closing in the next 7 days.
            </div>
          )}
        </section>
      )}

      {/* ------------------------------------------------------------------- */}
      {/* SECTION: COMPANIES YOU MAY BE INTERESTED IN                         */}
      {/* ------------------------------------------------------------------- */}
      {(activeTab === "all" || activeTab === "companies") && companiesOfInterest.length > 0 && (
        <section data-testid="section-companies-of-interest" className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span className="p-1.5 rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-400">
                  <Sparkles className="w-4 h-4" />
                </span>
                <h2 className="text-xl font-bold text-white tracking-tight">Companies you may be interested in</h2>
              </div>
              <p className="text-xs text-white/60 mt-1">
                Roles and initiatives from organizations and companies in your career target wishlist
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {companiesOfInterest.map((rec) => (
              <RecommendedOpportunityCard
                key={`company-${rec.opportunity.id}`}
                recommendation={rec}
              />
            ))}
          </div>
        </section>
      )}

      {/* ------------------------------------------------------------------- */}
      {/* SECTION 4: POPULAR & COMMUNITY FAVORITES                            */}
      {/* ------------------------------------------------------------------- */}
      {(activeTab === "all" || activeTab === "popular") && (
        <section data-testid="section-popular" className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span className="p-1.5 rounded-lg bg-[#0D6EFD]/15 border border-[#0D6EFD]/30 text-[#0D6EFD]">
                  <Flame className="w-4 h-4" />
                </span>
                <h2 className="text-xl font-bold text-white tracking-tight">Popular</h2>
              </div>
              <p className="text-xs text-white/60 mt-1">
                Most saved and highly anticipated tech opportunities across the student community
              </p>
            </div>
          </div>

          {popular.length > 0 ? (
            <OpportunityRail
              title=""
              opportunities={popular}
              viewAllHref="/opportunities?sort=popular"
            />
          ) : (
            <div className="p-8 rounded-2xl border border-white/5 bg-white/[0.02] text-center text-sm text-white/50">
              No popular opportunities to display.
            </div>
          )}
        </section>
      )}

      {/* ------------------------------------------------------------------- */}
      {/* SECTION 5: NEW OPPORTUNITIES                                        */}
      {/* ------------------------------------------------------------------- */}
      {(activeTab === "all" || activeTab === "new") && (
        <section data-testid="section-new-opportunities" className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span className="p-1.5 rounded-lg bg-primary/10 border border-primary/20 text-primary">
                  <Compass className="w-4 h-4" />
                </span>
                <h2 className="text-xl font-bold text-white tracking-tight">New opportunities</h2>
              </div>
              <p className="text-xs text-white/60 mt-1">
                Freshly verified and published tech events, internships, and developer roles
              </p>
            </div>
          </div>

          {newOpportunities.length > 0 ? (
            <OpportunityRail
              title=""
              opportunities={newOpportunities}
              viewAllHref="/opportunities?sort=newest"
            />
          ) : (
            <div className="p-8 rounded-2xl border border-white/5 bg-white/[0.02] text-center text-sm text-white/50">
              No new opportunities published today.
            </div>
          )}
        </section>
      )}
    </div>
  )
}
