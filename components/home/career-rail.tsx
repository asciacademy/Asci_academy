"use client"

import React, { useMemo } from "react"
import Link from "next/link"
import {
  ArrowRight,
  MapPin,
  Clock,
  Briefcase,
  CheckCircle2,
  Sparkles,
  Shield,
  FileText,
  Code2,
  GraduationCap,
  Send,
} from "lucide-react"
import { BrandIcon } from "@/components/ui/brand-icon"
import { useAuth } from "@/context/auth-context"
import { useCareerIntelligence } from "@/lib/career-intelligence"

const PARTNER_COMPANIES = [
  { name: "Google", logo: "google" },
  { name: "Microsoft", logo: "microsoft" },
  { name: "Amazon", logo: "amazon" },
  { name: "Adobe", logo: "adobe" },
  { name: "Razorpay", logo: "razorpay" },
  { name: "Zerodha", logo: "zerodha" },
]

interface CareerOpportunity {
  id: string
  title: string
  company: string
  logo: string
  location: string
  skills: string
  deadline: string
  reward: string
  matchType?: string
  roleCategory: "ai" | "backend" | "frontend" | "general"
  href: string
}

const CAREER_OPPORTUNITIES: CareerOpportunity[] = [
  {
    id: "opp-ai-intern",
    title: "AI & Inference Engineering Intern",
    company: "Google",
    logo: "google",
    location: "Remote",
    skills: "Python · ML · PyTorch · RAG",
    deadline: "Apply by Oct 12",
    reward: "₹1,15,000 / mo",
    matchType: "Strong match",
    roleCategory: "ai",
    href: "/career",
  },
  {
    id: "opp-ai-amazon",
    title: "Applied AI Research Intern",
    company: "Amazon",
    logo: "amazon",
    location: "Hyderabad / Remote",
    skills: "Python · LLMs · Transformers",
    deadline: "Apply by Oct 18",
    reward: "₹1,10,000 / mo",
    matchType: "Strong match",
    roleCategory: "ai",
    href: "/career",
  },
  {
    id: "opp-sys-intern",
    title: "Backend Systems Intern",
    company: "Microsoft",
    logo: "microsoft",
    location: "Bengaluru",
    skills: "Go · Docker · Kubernetes",
    deadline: "Apply by Oct 15",
    reward: "₹1,00,000 / mo",
    matchType: "Good match",
    roleCategory: "backend",
    href: "/career",
  },
  {
    id: "opp-platform-swe",
    title: "Platform Software Engineer",
    company: "Razorpay",
    logo: "razorpay",
    location: "Bengaluru",
    skills: "Java · Distributed Systems · gRPC",
    deadline: "Apply by Oct 20",
    reward: "₹20 - 28 LPA",
    matchType: "Strong match",
    roleCategory: "backend",
    href: "/career",
  },
  {
    id: "opp-swe-intern",
    title: "Full-Stack Software Engineer",
    company: "Adobe",
    logo: "adobe",
    location: "Noida / Hybrid",
    skills: "React 19 · TypeScript · Node.js",
    deadline: "Apply by Oct 22",
    reward: "₹18 - 25 LPA",
    matchType: "Good match",
    roleCategory: "frontend",
    href: "/career",
  },
]

export function CareerRail() {
  const { user, isAuthenticated } = useAuth()
  const { preferences, isOnboarded, careerProfile } = useCareerIntelligence()

  const targetRole = useMemo(() => {
    return preferences.targetRoles?.[0] || careerProfile?.target_roles?.[0] || "AI Engineering"
  }, [preferences.targetRoles, careerProfile?.target_roles])

  const userRoleKey = useMemo(() => {
    const r = targetRole.toLowerCase()
    if (r.includes("ai") || r.includes("ml") || r.includes("data")) return "ai"
    if (r.includes("back") || r.includes("sys") || r.includes("devops")) return "backend"
    if (r.includes("front") || r.includes("full") || r.includes("web")) return "frontend"
    return "general"
  }, [targetRole])

  // Dynamic 4-step Next Career Steps based on target role
  const nextSteps = useMemo(() => {
    if (userRoleKey === "ai") {
      return [
        {
          num: 1,
          title: "Complete ML & Foundation Models",
          desc: "Master prompt engineering, embeddings, and vector databases in the AI track.",
          actionText: "Resume Course",
          actionHref: "/courses",
          status: "In Progress",
          icon: GraduationCap,
        },
        {
          num: 2,
          title: "Build one ML project",
          desc: "Ship the Autonomous AI Code Reviewer or Production RAG Pipeline capstone.",
          actionText: "View Capstones",
          actionHref: "/projects",
          status: "Up Next",
          icon: Code2,
        },
        {
          num: 3,
          title: "Improve resume project section",
          desc: "Highlight quantifiable metrics, tool-calling APIs, and ATS keyword relevance.",
          actionText: "Optimize Resume",
          actionHref: "/resume/optimizer",
          status: "Recommended",
          icon: FileText,
        },
        {
          num: 4,
          title: "Apply to matched internships",
          desc: "Submit your verified ASCI credentials to Google, Amazon, and frontier AI teams.",
          actionText: "View Roles",
          actionHref: "/career",
          status: "Ready",
          icon: Send,
        },
      ]
    }

    if (userRoleKey === "backend") {
      return [
        {
          num: 1,
          title: "Complete Distributed Systems in Go",
          desc: "Master concurrency, gRPC, and high-throughput network service protocols.",
          actionText: "Resume Course",
          actionHref: "/courses",
          status: "In Progress",
          icon: GraduationCap,
        },
        {
          num: 2,
          title: "Build one Systems project",
          desc: "Implement the Raft-based Distributed Key-Value Store or Rate Limiter.",
          actionText: "View Capstones",
          actionHref: "/projects",
          status: "Up Next",
          icon: Code2,
        },
        {
          num: 3,
          title: "Improve resume project section",
          desc: "Add benchmarks (req/sec, p99 latency) and system architecture diagrams.",
          actionText: "Optimize Resume",
          actionHref: "/resume/optimizer",
          status: "Recommended",
          icon: FileText,
        },
        {
          num: 4,
          title: "Apply to matched internships",
          desc: "Apply to Razorpay, Microsoft, and Zerodha infrastructure engineering pipelines.",
          actionText: "View Roles",
          actionHref: "/career",
          status: "Ready",
          icon: Send,
        },
      ]
    }

    // Default / Full-Stack
    return [
      {
        num: 1,
        title: "Complete Core Curriculum",
        desc: `Master full-stack architecture and foundational data structures.`,
        actionText: "Resume Course",
        actionHref: "/courses",
        status: "In Progress",
        icon: GraduationCap,
      },
      {
        num: 2,
        title: `Build one ${targetRole.split(" ")[0]} project`,
        desc: "Deploy a production-grade multi-tenant web application with verified proof.",
        actionText: "View Capstones",
        actionHref: "/projects",
        status: "Up Next",
        icon: Code2,
      },
      {
        num: 3,
        title: "Improve resume project section",
        desc: "Align technical stack keywords and measurable user impact with target roles.",
        actionText: "Optimize Resume",
        actionHref: "/resume/optimizer",
        status: "Recommended",
        icon: FileText,
      },
      {
        num: 4,
        title: "Apply to matched internships",
        desc: "Send tailored applications to verified employers actively hiring from ASCI.",
        actionText: "View Roles",
        actionHref: "/career",
        status: "Ready",
        icon: Send,
      },
    ]
  }, [userRoleKey, targetRole])

  // Filter matched career roles
  const filteredRoles = useMemo(() => {
    if (!isOnboarded) return CAREER_OPPORTUNITIES.slice(0, 4)
    const matching = CAREER_OPPORTUNITIES.filter((opp) => opp.roleCategory === userRoleKey)
    if (matching.length >= 4) return matching.slice(0, 4)
    const others = CAREER_OPPORTUNITIES.filter((opp) => opp.roleCategory !== userRoleKey)
    return [...matching, ...others].slice(0, 4)
  }, [isOnboarded, userRoleKey])

  return (
    <section aria-labelledby="career-heading" className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-border/70 pb-3">
        <div>
          <div className="flex items-center gap-2">
            <h2
              id="career-heading"
              className="font-sans text-2xl sm:text-[28px] font-bold tracking-tight text-foreground"
            >
              Your skills should lead somewhere.
            </h2>
            {isOnboarded && (
              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
                {targetRole} Track
              </span>
            )}
          </div>
          <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
            Discover verified internships and full-time roles from engineering teams seeking demonstrable skill.
          </p>
        </div>
        <Link
          href="/career"
          className="text-xs font-semibold text-primary hover:underline flex items-center gap-1"
        >
          <span>All Career Roles</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Empty Profile Callout if Authenticated but Not Onboarded */}
      {isAuthenticated && !isOnboarded ? (
        <div className="p-5 rounded-2xl border border-amber-500/30 bg-amber-500/5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-mono font-bold text-amber-600 dark:text-amber-400 uppercase">
                Actionable Career Roadmap
              </span>
            </div>
            <h3 className="text-base font-semibold text-foreground">
              Personalize your ASCI experience
            </h3>
            <p className="text-xs text-muted-foreground max-w-xl">
              We do not show meaningless or disconnected career steps. Complete your career profile so we can generate your custom step-by-step roadmap and match verified roles.
            </p>
          </div>
          <Link
            href="/onboarding"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary hover:bg-primary-hover text-primary-foreground text-xs sm:text-sm font-semibold transition-all shadow-xs shrink-0 cursor-pointer"
          >
            <span>Build my career profile</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      ) : (
        /* ==============================================================
           "YOUR NEXT CAREER STEPS" 4-STEP ACTION ROADMAP
        ============================================================== */
        <div className="p-5 sm:p-6 rounded-2xl border border-primary/25 bg-gradient-to-br from-primary/5 via-card to-secondary/30 space-y-4 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border/60 pb-3">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-primary text-primary-foreground uppercase tracking-wider">
                  Target Roadmap
                </span>
                <span className="text-xs text-muted-foreground font-mono">
                  Curated for {targetRole}
                </span>
              </div>
              <h3 className="font-sans text-lg sm:text-xl font-bold text-foreground mt-1">
                Your next career steps
              </h3>
            </div>
            <div className="text-xs text-muted-foreground font-mono">
              Step 1 of 4 in progress
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {nextSteps.map((step) => {
              const Icon = step.icon
              return (
                <div
                  key={step.num}
                  className="flex flex-col justify-between p-4 rounded-2xl border border-border/80 bg-card hover:border-primary/40 hover:bg-secondary/20 transition-all shadow-2xs space-y-3"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <div className="w-7 h-7 rounded-lg bg-primary/10 text-primary border border-primary/20 flex items-center justify-center font-mono font-bold text-xs">
                        {step.num}
                      </div>
                      <span
                        className={`text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full border ${
                          step.num === 1
                            ? "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20"
                            : step.num === 2
                            ? "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20"
                            : step.num === 3
                            ? "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20"
                            : "bg-primary/10 text-primary border-primary/20"
                        }`}
                      >
                        {step.status}
                      </span>
                    </div>

                    <div>
                      <h4 className="text-xs sm:text-sm font-semibold text-foreground line-clamp-1">
                        {step.title}
                      </h4>
                      <p className="text-[11px] text-muted-foreground mt-1 leading-snug line-clamp-2">
                        {step.desc}
                      </p>
                    </div>
                  </div>

                  <Link
                    href={step.actionHref}
                    className="inline-flex items-center justify-between text-xs font-semibold text-primary pt-2 border-t border-border/60 hover:underline"
                  >
                    <span>{step.actionText}</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* Company Logos Strip */}
      <div className="flex items-center gap-4 sm:gap-6 overflow-x-auto py-2 border-b border-border/50 scrollbar-none">
        <span className="text-[11px] font-mono text-muted-foreground uppercase tracking-wider shrink-0">
          Opportunities from:
        </span>
        {PARTNER_COMPANIES.map((comp) => (
          <div
            key={comp.name}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-secondary/40 border border-border shrink-0 hover:bg-secondary transition-colors"
          >
            <BrandIcon name={comp.logo} size={16} />
            <span className="text-xs font-medium text-foreground">{comp.name}</span>
          </div>
        ))}
      </div>

      {/* Opportunity Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
        {filteredRoles.map((opp) => (
          <div
            key={opp.id}
            className="group flex flex-col justify-between p-4 rounded-2xl border border-border bg-card hover:border-primary/50 hover:bg-secondary/30 transition-all shadow-xs"
          >
            <div className="space-y-3">
              {/* Company Logo & Location */}
              <div className="flex items-center justify-between gap-2">
                <div className="w-9 h-9 rounded-xl bg-secondary/80 border border-border flex items-center justify-center shrink-0">
                  <BrandIcon name={opp.logo} size={18} />
                </div>
                <span className="text-[11px] font-mono text-muted-foreground flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  {opp.location}
                </span>
              </div>

              {/* Title & Skills */}
              <div>
                <h3 className="font-semibold text-sm font-sans text-foreground group-hover:text-primary transition-colors line-clamp-1">
                  {opp.title}
                </h3>
                <div className="text-xs text-muted-foreground mt-0.5">{opp.company}</div>
                <div className="mt-2 text-[11px] font-mono text-primary font-semibold truncate">
                  {opp.skills}
                </div>
              </div>

              {/* Match tag for onboarded */}
              {isOnboarded && opp.matchType && (
                <div className="flex items-center gap-1.5 text-[10px] font-mono font-semibold text-primary">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>{opp.matchType} for {targetRole}</span>
                </div>
              )}
            </div>

            {/* Compensation & CTA */}
            <div className="mt-3.5 pt-2.5 border-t border-border/70 flex items-center justify-between text-xs">
              <span className="text-[11px] font-mono text-muted-foreground">
                {opp.deadline}
              </span>

              <Link
                href={opp.href}
                className="inline-flex items-center gap-1 px-3.5 py-1 rounded-full bg-primary/10 hover:bg-primary text-primary hover:text-primary-foreground font-semibold text-xs transition-all cursor-pointer"
              >
                <span>View</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Privacy Notice */}
      <div className="flex items-center gap-2 pt-1 text-[11px] text-muted-foreground">
        <Shield className="w-3 h-3 text-primary shrink-0" />
        <span>
          Career roadmap steps and role recommendations are derived solely from information you provided in your career profile.
        </span>
      </div>
    </section>
  )
}
