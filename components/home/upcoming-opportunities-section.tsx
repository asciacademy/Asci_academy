"use client"

import React, { useState, useMemo, useEffect, useRef } from "react"
import Link from "next/link"
import {
  ArrowRight,
  Trophy,
  Sparkles,
  Building,
  Briefcase,
  MapPin,
  Clock,
  Shield,
  CheckCircle2,
  HelpCircle,
  SlidersHorizontal,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"
import { BrandIcon } from "@/components/ui/brand-icon"
import { useAuth } from "@/context/auth-context"
import { useCareerIntelligence } from "@/lib/career-intelligence"
import {
  getPersonalizationState,
  PERSONALIZATION_EVENT_NAME,
  recordBehaviorEvent,
} from "@/lib/personalization/store"
import {
  WhySeeingThisModal,
  RecommendationFeedbackMenu,
  GoalAdaptationBanner,
  PersonalizationControlsModal,
} from "@/components/personalization"
import { buildWhySeeingThisExplanation } from "@/lib/personalization/explanation-builder"

type OpportunityCategory = "For You" | "All" | "Jobs" | "Internships" | "Hackathons" | "Competitions"

interface OpportunityData {
  id: string
  title: string
  organization: string
  logo: string
  category: "Jobs" | "Internships" | "Hackathons" | "Competitions"
  deadline: string
  location: string
  reward: string
  roleCategory: "ai" | "backend" | "frontend" | "general"
  matchTier?: "Strong match" | "Good match" | "Emerging match"
  matchReason?: string
  skills?: string[]
  href: string
}

const OPPORTUNITIES: OpportunityData[] = [
  // Jobs
  {
    id: "opp-job-1",
    title: "AI Systems & Inference Engineer",
    organization: "Google",
    logo: "google",
    category: "Jobs",
    deadline: "24 Oct 2026",
    location: "Bengaluru / Hybrid",
    reward: "₹32 - 45 LPA",
    roleCategory: "ai",
    skills: ["Python", "Machine Learning", "Inference", "Docker"],
    matchTier: "Strong match",
    matchReason: "Direct match for your AI Engineering target role",
    href: "/career",
  },
  {
    id: "opp-job-2",
    title: "Backend Platform Engineer",
    organization: "Razorpay",
    logo: "razorpay",
    category: "Jobs",
    deadline: "20 Oct 2026",
    location: "Bengaluru",
    reward: "₹22 - 30 LPA",
    roleCategory: "backend",
    skills: ["Go", "Distributed Systems", "SQL", "APIs"],
    matchTier: "Strong match",
    matchReason: "Requires Go and High-Concurrency services",
    href: "/career",
  },
  {
    id: "opp-job-3",
    title: "Full-Stack Product Engineer",
    organization: "Microsoft",
    logo: "microsoft",
    category: "Jobs",
    deadline: "28 Oct 2026",
    location: "Hyderabad",
    reward: "₹24 - 34 LPA",
    roleCategory: "frontend",
    skills: ["React", "TypeScript", "Node.js", "Azure"],
    matchTier: "Good match",
    matchReason: "Matches React 19 and cloud architecture skills",
    href: "/career",
  },

  // Internships
  {
    id: "opp-intern-1",
    title: "AI/ML Engineering Intern",
    organization: "Amazon",
    logo: "amazon",
    category: "Internships",
    deadline: "12 Oct 2026",
    location: "Hyderabad / Remote",
    reward: "₹95,000 / mo",
    roleCategory: "ai",
    skills: ["Python", "PyTorch", "LLMs", "Algorithms"],
    matchTier: "Strong match",
    matchReason: "Targets Python and LLM prompt/orchestration capabilities",
    href: "/career",
  },
  {
    id: "opp-intern-2",
    title: "Systems Infrastructure Intern",
    organization: "Zerodha",
    logo: "zerodha",
    category: "Internships",
    deadline: "18 Oct 2026",
    location: "Bangalore",
    reward: "₹1,00,000 / mo",
    roleCategory: "backend",
    skills: ["Linux", "Go", "Networking", "PostgreSQL"],
    matchTier: "Strong match",
    matchReason: "Focuses on Linux systems and scalable network protocols",
    href: "/career",
  },
  {
    id: "opp-intern-3",
    title: "Software Engineer Intern",
    organization: "Google India",
    logo: "google",
    category: "Internships",
    deadline: "15 Oct 2026",
    location: "Bengaluru",
    reward: "₹1,15,000 / mo",
    roleCategory: "general",
    skills: ["DSA", "C++", "Java", "Algorithms"],
    matchTier: "Good match",
    matchReason: "DSA & Core CS fundamentals alignment",
    href: "/career",
  },

  // Hackathons
  {
    id: "opp-hack-1",
    title: "Autonomous Agent Innovation Sprint",
    organization: "Microsoft",
    logo: "microsoft",
    category: "Hackathons",
    deadline: "Ends in 6 days",
    location: "Online",
    reward: "₹3,50,000 Prize",
    roleCategory: "ai",
    skills: ["Agentic AI", "Python", "Tool Use"],
    matchTier: "Strong match",
    matchReason: "Build multi-agent systems and verifiable tool usage",
    href: "/competitions",
  },
  {
    id: "opp-hack-2",
    title: "Cloud Native Hackathon 2026",
    organization: "Google Cloud",
    logo: "google",
    category: "Hackathons",
    deadline: "Ends in 9 days",
    location: "Online",
    reward: "₹5,00,000 Prize",
    roleCategory: "backend",
    skills: ["Kubernetes", "Cloud Native", "Docker"],
    matchTier: "Good match",
    matchReason: "Kubernetes and distributed services competition",
    href: "/competitions/google-summer-algorithm-sprint-2026",
  },

  // Competitions
  {
    id: "opp-comp-1",
    title: "National Algorithm Grand Prix",
    organization: "Zerodha",
    logo: "zerodha",
    category: "Competitions",
    deadline: "15 Oct 2026",
    location: "Online",
    reward: "₹5,00,000 Pool",
    roleCategory: "general",
    skills: ["Algorithms", "Data Structures", "Optimization"],
    matchTier: "Good match",
    matchReason: "High-speed algorithmic problem solving & runtime optimization",
    href: "/competitions/asci-national-algorithm-grand-prix-2026",
  },
  {
    id: "opp-comp-2",
    title: "LLM Eval & Reasoning Challenge",
    organization: "OpenAI Ecosystem",
    logo: "openai",
    category: "Competitions",
    deadline: "22 Oct 2026",
    location: "Online",
    reward: "₹2,50,000 Pool",
    roleCategory: "ai",
    skills: ["LLM Evals", "Python", "Reasoning Models"],
    matchTier: "Strong match",
    matchReason: "Benchmark accuracy for reasoning models",
    href: "/competitions",
  },
]

export function UpcomingOpportunitiesSection() {
  const { user, isAuthenticated } = useAuth()
  const { preferences, isOnboarded, careerProfile } = useCareerIntelligence()

  // State for Personalization Dialogs
  const [personalizationState, setPersonalizationState] = useState(getPersonalizationState())
  const [activeWhyOpportunity, setActiveWhyOpportunity] = useState<OpportunityData | null>(null)
  const [showPreferencesModal, setShowPreferencesModal] = useState(false)

  useEffect(() => {
    const handleUpdate = () => {
      setPersonalizationState(getPersonalizationState())
    }
    window.addEventListener(PERSONALIZATION_EVENT_NAME, handleUpdate)
    return () => window.removeEventListener(PERSONALIZATION_EVENT_NAME, handleUpdate)
  }, [])

  const targetRole = useMemo(() => {
    return preferences.targetRoles?.[0] || careerProfile?.target_roles?.[0] || "AI Engineer"
  }, [preferences.targetRoles, careerProfile?.target_roles])

  const [selectedTab, setSelectedTab] = useState<OpportunityCategory>(() => (isOnboarded ? "For You" : "All"))

  const tabs: OpportunityCategory[] = useMemo(() => {
    return isOnboarded
      ? ["For You", "All", "Jobs", "Internships", "Hackathons", "Competitions"]
      : ["All", "Jobs", "Internships", "Hackathons", "Competitions"]
  }, [isOnboarded])

  // Determine user category keyword (ai, backend, frontend, or general)
  const userRoleKey = useMemo(() => {
    const roleLower = targetRole.toLowerCase()
    if (roleLower.includes("ai") || roleLower.includes("ml") || roleLower.includes("data")) return "ai"
    if (roleLower.includes("back") || roleLower.includes("sys") || roleLower.includes("devops")) return "backend"
    if (roleLower.includes("front") || roleLower.includes("full") || roleLower.includes("web")) return "frontend"
    return "general"
  }, [targetRole])

  // Adaptive Ranking:
  // Combines base target role with behavioral affinities (e.g. user repeatedly engages with AI and ignores Frontend)
  const filteredOpportunities = useMemo(() => {
    const dismissedIds = new Set(personalizationState.affinities.dismissedOpportunityIds || [])
    const roleWeights = personalizationState.affinities.roleWeights || {}

    // Filter out dismissed items
    const available = OPPORTUNITIES.filter((opp) => !dismissedIds.has(opp.id))

    const scoreOpportunity = (opp: OpportunityData): number => {
      let score = 0
      // 1. Base Target Role Alignment
      if (opp.roleCategory === userRoleKey) {
        score += 25
      }

      // 2. Behavioral Adaptation (Prioritizes engaged categories and de-prioritizes ignored ones)
      const roleWeightKey =
        opp.roleCategory === "ai"
          ? "AI Engineer"
          : opp.roleCategory === "backend"
          ? "Backend Developer"
          : opp.roleCategory === "frontend"
          ? "Frontend Developer"
          : "Software Engineer"

      const learnedRoleWeight = roleWeights[roleWeightKey] || 0
      score += learnedRoleWeight * 2

      return score
    }

    if (selectedTab === "All") {
      return available
    }

    if (selectedTab === "For You") {
      return [...available].sort((a, b) => scoreOpportunity(b) - scoreOpportunity(a))
    }

    // Filter by specific category (Jobs, Internships, Hackathons, Competitions)
    const categoryMatches = available.filter((item) => item.category === selectedTab)
    if (isOnboarded) {
      return [...categoryMatches].sort((a, b) => scoreOpportunity(b) - scoreOpportunity(a))
    }
    return categoryMatches
  }, [selectedTab, userRoleKey, isOnboarded, personalizationState])

  const handleCardInteraction = (opp: OpportunityData) => {
    // Record continuous engagement event
    recordBehaviorEvent({
      type: "opportunity_bookmarked",
      entityId: opp.id,
      title: opp.title,
      category: opp.roleCategory,
      roleRelated:
        opp.roleCategory === "ai"
          ? "AI Engineer"
          : opp.roleCategory === "backend"
          ? "Backend Developer"
          : "Frontend Developer",
      skills: opp.skills,
    })
  }

  const activeWhyDetails = useMemo(() => {
    if (!activeWhyOpportunity) return null
    return buildWhySeeingThisExplanation({
      id: activeWhyOpportunity.id,
      title: activeWhyOpportunity.title,
      organization: activeWhyOpportunity.organization,
      category: activeWhyOpportunity.category,
      roleCategory: activeWhyOpportunity.roleCategory,
      skills: activeWhyOpportunity.skills,
      location: activeWhyOpportunity.location,
    })
  }, [activeWhyOpportunity])

  const scrollRef = useRef<HTMLDivElement>(null)

  const handleScroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const offset = direction === "left" ? -360 : 360
      scrollRef.current.scrollBy({ left: offset, behavior: "smooth" })
    }
  }

  return (
    <section aria-labelledby="opportunities-heading" className="space-y-4">
      {/* Header & Tabs */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border/70 pb-3">
        <div>
          <div className="flex items-center gap-2">
            <h2
              id="opportunities-heading"
              className="text-2xl sm:text-[28px] font-bold tracking-tight text-foreground"
            >
              Opportunities you can join
            </h2>
            {isOnboarded && (
              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
                Personalized Feed
              </span>
            )}
          </div>
          <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
            Participate in sponsored hackathons, algorithm sprints, verified internships, and full-time engineering roles.
          </p>
        </div>

        {/* Tab Buttons, Preferences Trigger & Horizontal Scroll Controls */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
          <div className="flex items-center gap-1.5">
            {tabs.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setSelectedTab(tab)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  selectedTab === tab
                    ? "bg-[var(--primary)] text-white shadow-xs"
                    : "bg-secondary/60 hover:bg-secondary text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab === "For You" ? `★ For You (${targetRole})` : tab}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setShowPreferencesModal(true)}
            title="Update recommendation preferences"
            className="p-1.5 rounded-full border border-border hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors cursor-pointer shrink-0"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
          </button>

          {/* Horizontal Scroll Arrows */}
          <div className="hidden sm:flex items-center gap-1 shrink-0 ml-1">
            <button
              type="button"
              onClick={() => handleScroll("left")}
              aria-label="Scroll opportunities left"
              className="flex h-7 w-7 items-center justify-center rounded-full border border-border bg-secondary/60 text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => handleScroll("right")}
              aria-label="Scroll opportunities right"
              className="flex h-7 w-7 items-center justify-center rounded-full border border-border bg-secondary/60 text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors cursor-pointer"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Goal Adaptation Banner (Shown only when behavior indicates a career goal shift) */}
      <GoalAdaptationBanner />

      {/* Empty Profile Callout if Authenticated but Not Onboarded */}
      {isAuthenticated && !isOnboarded && (
        <div className="p-4 sm:p-5 rounded-2xl border border-amber-500/30 bg-amber-500/5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-mono font-bold text-amber-600 dark:text-amber-400 uppercase">
                Unlock Opportunity Intelligence
              </span>
            </div>
            <h3 className="text-sm sm:text-base font-semibold text-foreground">
              Personalize your ASCI experience
            </h3>
            <p className="text-xs text-muted-foreground max-w-xl">
              ASCI does not show meaningless recommendations. Set up your target role and skills to unlock intelligent matching across jobs, internships, hackathons, and competitions.
            </p>
          </div>
          <Link
            href="/onboarding"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white text-xs sm:text-sm font-semibold transition-all shadow-xs shrink-0 cursor-pointer"
          >
            <span>Build my career profile</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      )}

      {/* Horizontal Scrolling Opportunities Shelf */}
      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto pb-4 pt-1 scroll-smooth scrollbar-none snap-x snap-mandatory"
      >
        {filteredOpportunities.map((opp) => (
          <div
            key={opp.id}
            className="w-[300px] sm:w-[340px] md:w-[360px] shrink-0 snap-start flex flex-col justify-between p-4 rounded-2xl border border-border bg-card hover:border-primary/50 hover:bg-secondary/20 transition-all shadow-2xs hover:shadow-xs relative"
          >
            <div className="space-y-3">
              {/* Top Row: Organizer Logo + Category Tag + Explicit Feedback Menu */}
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-secondary/80 border border-border flex items-center justify-center shrink-0">
                    <BrandIcon name={opp.logo} size={20} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-foreground truncate">
                      {opp.organization}
                    </div>
                    <div className="text-[11px] text-muted-foreground flex items-center gap-1 truncate">
                      <MapPin className="w-3 h-3 shrink-0" />
                      <span>{opp.location}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <span
                    className={`text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${
                      opp.category === "Hackathons"
                        ? "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20"
                        : opp.category === "Competitions"
                        ? "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20"
                        : opp.category === "Internships"
                        ? "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20"
                        : "bg-primary/10 text-primary border-primary/20"
                    }`}
                  >
                    {opp.category}
                  </span>

                  {/* Explicit Feedback Menu */}
                  <RecommendationFeedbackMenu
                    opportunityId={opp.id}
                    opportunityTitle={opp.title}
                    company={opp.organization}
                    role={
                      opp.roleCategory === "ai"
                        ? "AI Engineer"
                        : opp.roleCategory === "backend"
                        ? "Backend Developer"
                        : "Frontend Developer"
                    }
                    category={opp.roleCategory}
                  />
                </div>
              </div>

              {/* Title & Reward */}
              <div>
                <h3 className="font-semibold text-sm text-foreground group-hover:text-primary transition-colors line-clamp-1">
                  {opp.title}
                </h3>
                <div className="text-xs font-mono font-bold text-primary mt-1">
                  {opp.reward}
                </div>
              </div>

              {/* Personalized Explainable Match Badge with "Why am I seeing this?" */}
              {isOnboarded && opp.matchReason && (
                <div className="p-2.5 rounded-xl bg-secondary/40 border border-border/60 text-[11px] space-y-1">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5 font-semibold text-primary">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>{opp.matchTier || "Strong match"}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveWhyOpportunity(opp)}
                      className="inline-flex items-center gap-1 text-[10px] font-mono text-muted-foreground hover:text-primary cursor-pointer hover:underline"
                    >
                      <HelpCircle className="w-3 h-3" />
                      <span>Why seeing this?</span>
                    </button>
                  </div>
                  <p className="text-muted-foreground leading-tight text-[10px]">
                    {opp.matchReason}
                  </p>
                </div>
              )}
            </div>

            {/* Bottom Meta & CTA */}
            <div className="mt-3.5 pt-2.5 border-t border-border/70 flex items-center justify-between text-xs">
              <span className="text-[11px] font-mono text-muted-foreground flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {opp.deadline}
              </span>

              <Link
                href={opp.href}
                onClick={() => handleCardInteraction(opp)}
                className="inline-flex items-center gap-1 px-3.5 py-1 rounded-full bg-[var(--primary)]/10 hover:bg-[var(--primary)] text-[var(--primary)] hover:text-white font-semibold text-xs transition-all cursor-pointer"
              >
                <span>View</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Privacy Notice with Reset Option */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-1 text-[11px] text-muted-foreground">
        <div className="flex items-center gap-2">
          <Shield className="w-3.5 h-3.5 text-primary shrink-0" />
          <span>
            Personalized strictly using your career and learning preferences. We never infer sensitive personal attributes.
          </span>
        </div>

        <button
          type="button"
          onClick={() => setShowPreferencesModal(true)}
          className="text-primary hover:underline font-medium shrink-0 cursor-pointer self-start sm:self-center"
        >
          Update preferences or reset learning
        </button>
      </div>

      {/* "Why am I seeing this?" Modal */}
      {activeWhyOpportunity && activeWhyDetails && (
        <WhySeeingThisModal
          isOpen={Boolean(activeWhyOpportunity)}
          onClose={() => setActiveWhyOpportunity(null)}
          onOpenPreferences={() => {
            setActiveWhyOpportunity(null)
            setShowPreferencesModal(true)
          }}
          details={activeWhyDetails}
          opportunityTitle={activeWhyOpportunity.title}
        />
      )}

      {/* "Update my preferences" & Personalization Reset Modal */}
      <PersonalizationControlsModal
        isOpen={showPreferencesModal}
        onClose={() => setShowPreferencesModal(false)}
      />
    </section>
  )
}
