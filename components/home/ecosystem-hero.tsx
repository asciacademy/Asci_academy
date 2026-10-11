"use client"

import React from "react"
import Link from "next/link"
import {
  ArrowRight,
  Sparkles,
  Trophy,
  Briefcase,
  CheckCircle2,
  Clock,
  Award,
  ShieldCheck,
  Shield,
  Compass,
} from "lucide-react"
import { BrandIcon } from "@/components/ui/brand-icon"
import { useAuth } from "@/context/auth-context"
import { useCareerIntelligence } from "@/lib/career-intelligence"

const TRUSTED_TECHNOLOGIES: { name: string; brand: string }[] = [
  { name: "Python", brand: "python" },
  { name: "JavaScript", brand: "javascript" },
  { name: "React", brand: "react" },
  { name: "Next.js", brand: "nextjs" },
  { name: "Java", brand: "java" },
  { name: "Docker", brand: "docker" },
  { name: "AWS", brand: "aws" },
  { name: "GitHub", brand: "github" },
  { name: "PostgreSQL", brand: "postgresql" },
  { name: "AI & ML", brand: "openai" },
]

export function EcosystemHero() {
  const { user, isAuthenticated } = useAuth()
  const { preferences, isOnboarded, careerProfile } = useCareerIntelligence()

  // Target role from preferences or career profile
  const targetRole =
    preferences.targetRoles?.[0] || careerProfile?.target_roles?.[0] || "AI Engineering"

  return (
    <section className="relative overflow-hidden bg-white lg:bg-[#DEEDFC] dark:bg-[#0c120e] border-b border-border/70 transition-colors">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 lg:pt-16 pb-8 sm:pb-12">
        {/* Two-Part Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* ==============================================================
              LEFT COLUMN: High-Impact Typography & Action CTAs
          ============================================================== */}
          <div className="lg:col-span-6 space-y-5">
            {/* Context Eyebrow */}
            {isAuthenticated && isOnboarded ? (
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/25 text-[11px] sm:text-xs font-mono font-semibold text-primary tracking-wider uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                <span>PERSONALIZED TRACK · {targetRole.toUpperCase()}</span>
              </div>
            ) : isAuthenticated && !isOnboarded ? (
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/25 text-[11px] sm:text-xs font-mono font-semibold text-amber-600 dark:text-amber-400 tracking-wider uppercase">
                <Sparkles className="w-3.5 h-3.5" />
                <span>CAREER INTELLIGENCE SETUP</span>
              </div>
            ) : (
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-[11px] sm:text-xs font-mono font-semibold text-primary tracking-wider uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                <span>ACADEMY OF SOFTWARE CRAFT &amp; INTELLIGENCE</span>
              </div>
            )}

            {/* Dynamic Large Headline */}
            {isAuthenticated && isOnboarded ? (
              <h1 className="text-[34px] sm:text-[44px] lg:text-[54px] font-bold leading-[1.08] tracking-tight text-foreground">
                Build toward your{" "}
                <span className="text-primary font-semibold">{targetRole}</span>{" "}
                career.
              </h1>
            ) : isAuthenticated && !isOnboarded ? (
              <h1 className="text-[34px] sm:text-[44px] lg:text-[54px] font-bold leading-[1.08] tracking-tight text-foreground">
                Personalize your{" "}
                <span className="text-primary font-semibold">ASCI experience</span>
              </h1>
            ) : (
              <h1 className="text-[34px] sm:text-[44px] lg:text-[54px] font-bold leading-[1.08] tracking-tight text-foreground">
                Build skills.<br />
                <span className="text-primary font-semibold">Build proof.</span><br />
                Build your career.
              </h1>
            )}

            {/* Supporting Text */}
            {isAuthenticated && isOnboarded ? (
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-xl font-sans">
                Curriculum milestones, verified portfolio capstones, and recruitment opportunities calibrated directly to your <strong className="text-foreground font-semibold">{targetRole}</strong> goals.
              </p>
            ) : isAuthenticated && !isOnboarded ? (
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-xl font-sans">
                Tell us your target role and skills to unlock intelligent opportunity matching, customized learning roadmaps, and verified proof-of-work capstones.
              </p>
            ) : (
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-xl font-sans">
                Learn from structured courses, practice with real challenges, build projects, and discover career opportunities.
              </p>
            )}

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {isAuthenticated && isOnboarded ? (
                <>
                  <Link
                    href="/courses"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[var(--primary)] text-white hover:bg-[var(--primary-hover)] text-sm font-semibold transition-all shadow-sm active:scale-[0.98] cursor-pointer"
                  >
                    <span>Continue Learning</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>

                  <Link
                    href="/opportunities?view=feed"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border border-border bg-card hover:bg-secondary text-foreground text-sm font-medium transition-colors cursor-pointer"
                  >
                    <span>Matched Opportunities</span>
                  </Link>
                </>
              ) : isAuthenticated && !isOnboarded ? (
                <>
                  <Link
                    href="/onboarding"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[var(--primary)] text-white hover:bg-[var(--primary-hover)] text-sm font-semibold transition-all shadow-sm active:scale-[0.98] cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Build my career profile</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>

                  <Link
                    href="/courses"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border border-border bg-card hover:bg-secondary text-foreground text-sm font-medium transition-colors cursor-pointer"
                  >
                    <span>Explore Catalog</span>
                  </Link>
                </>
              ) : (
                <>
                  <Link
                    href="/courses"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[var(--primary)] text-white hover:bg-[var(--primary-hover)] text-sm font-semibold transition-all shadow-sm active:scale-[0.98] cursor-pointer"
                  >
                    <span>Explore Learning</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>

                  <Link
                    href="/career"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border border-border bg-card hover:bg-secondary text-foreground text-sm font-medium transition-colors cursor-pointer"
                  >
                    <span>Explore Opportunities</span>
                  </Link>
                </>
              )}
            </div>

            {/* Privacy and Transparency Communication */}
            <div className="pt-2 flex items-center gap-2 text-xs text-muted-foreground font-sans">
              <Shield className="w-3.5 h-3.5 text-primary shrink-0" />
              <span>
                Personalization uses information you provide in your career profile. You control your preferences.
              </span>
            </div>
          </div>

          {/* ==============================================================
              RIGHT COLUMN: Visual Ecosystem Composition (No 3D illustration)
              Arranged real UI cards, recognizable logos, and proof badges
          ============================================================== */}
          <div className="lg:col-span-6 relative">
            {isAuthenticated && !isOnboarded ? (
              // Empty Profile State: Progressive Onboarding Roadmap Card
              <div
                data-testid="hero-empty-profile-card"
                className="w-full max-w-[500px] mx-auto p-6 sm:p-7 rounded-3xl border border-amber-500/30 bg-card/95 backdrop-blur-xl shadow-xl space-y-5"
              >
                <div className="flex items-center justify-between border-b border-border/70 pb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-500 border border-amber-500/20 flex items-center justify-center font-bold">
                      <Sparkles className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-base text-foreground">
                        Career Profile Required
                      </h3>
                      <p className="text-xs text-muted-foreground">
                        2-minute progressive setup
                      </p>
                    </div>
                  </div>
                  <span className="text-[11px] font-mono font-semibold px-2.5 py-1 rounded-full bg-secondary text-foreground border border-border">
                    Step 1 of 4
                  </span>
                </div>

                <div className="space-y-3">
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    ASCI does not show generic or meaningless recommendations. Complete your career profile so our Opportunity Intelligence Engine can match real opportunities:
                  </p>

                  <div className="space-y-2 text-xs font-mono">
                    <div className="flex items-center gap-2.5 p-2 rounded-xl bg-secondary/40 border border-border/60">
                      <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                      <span className="text-foreground font-medium">1. Account &amp; Verification</span>
                    </div>
                    <div className="flex items-center gap-2.5 p-2 rounded-xl bg-primary/10 border border-primary/20 text-primary font-semibold">
                      <span className="w-4 h-4 rounded-full border-2 border-primary flex items-center justify-center text-[10px]">
                        2
                      </span>
                      <span>2. Skills &amp; Technical Stack</span>
                    </div>
                    <div className="flex items-center gap-2.5 p-2 rounded-xl bg-secondary/30 border border-border/40 text-muted-foreground">
                      <span className="w-4 h-4 rounded-full border border-muted-foreground/40 flex items-center justify-center text-[10px]">
                        3
                      </span>
                      <span>3. Target Role &amp; Preferred Locations</span>
                    </div>
                    <div className="flex items-center gap-2.5 p-2 rounded-xl bg-secondary/30 border border-border/40 text-muted-foreground">
                      <span className="w-4 h-4 rounded-full border border-muted-foreground/40 flex items-center justify-center text-[10px]">
                        4
                      </span>
                      <span>4. Personalized Feed &amp; Next Career Steps</span>
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <Link
                    href="/onboarding"
                    className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-primary hover:bg-primary-hover text-primary-foreground font-semibold text-sm transition-all shadow-md active:scale-[0.99] cursor-pointer"
                  >
                    <span>Build my career profile</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ) : (
              <div className="relative w-full max-w-[540px] mx-auto min-h-[380px] sm:min-h-[420px] flex items-center justify-center p-2">
                {/* Card 1: Main Course Spotlight (Top-Left anchored) */}
                <div className="absolute top-0 left-0 w-[270px] sm:w-[310px] p-3.5 sm:p-4 rounded-2xl border border-border bg-card shadow-lg hover:border-primary/40 transition-all z-20 group">
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center shrink-0">
                      <BrandIcon name={targetRole.toLowerCase().includes("ai") ? "openai" : "python"} size={20} />
                    </div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-secondary border border-border text-muted-foreground">
                      {targetRole} Track
                    </span>
                  </div>
                  <h3 className="font-semibold text-xs sm:text-sm text-foreground line-clamp-1 group-hover:text-primary transition-colors">
                    {targetRole.toLowerCase().includes("ai")
                      ? "Agentic AI & Foundation Models"
                      : `${targetRole} Production Systems`}
                  </h3>
                  <p className="text-[11px] text-muted-foreground mt-0.5">
                    {targetRole.toLowerCase().includes("ai")
                      ? "Autonomous agents · LangGraph · RAG"
                      : "Core architecture & interactive challenges"}
                  </p>
                  <div className="mt-3 pt-2.5 border-t border-border/70 flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <div className="w-16 h-1.5 rounded-full bg-secondary overflow-hidden">
                        <div className="w-[65%] h-full bg-primary rounded-full" />
                      </div>
                      <span className="text-[10px] font-mono text-muted-foreground">Active</span>
                    </div>
                    <span className="text-[11px] font-semibold text-primary">Explore →</span>
                  </div>
                </div>

                {/* Card 2: Live Hackathon Card (Top-Right / Overlapping) */}
                <div className="absolute top-6 right-0 sm:-right-2 w-[240px] sm:w-[270px] p-3 sm:p-3.5 rounded-2xl border border-border bg-card/95 backdrop-blur-xs shadow-md hover:border-primary/40 transition-all z-10">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center shrink-0">
                      <BrandIcon name="google" size={16} />
                    </div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/20">
                      Hackathon
                    </span>
                  </div>
                  <h4 className="font-semibold text-xs text-foreground line-clamp-1">
                    {targetRole.toLowerCase().includes("ai") ? "Generative AI Hackathon 2026" : "Algorithm Grand Prix"}
                  </h4>
                  <div className="mt-1 flex items-center justify-between text-[11px] font-mono text-muted-foreground">
                    <span className="text-foreground font-bold">₹2,50,000 Pool</span>
                    <span className="flex items-center gap-1 text-primary">
                      <Clock className="w-3 h-3" /> 8 days left
                    </span>
                  </div>
                </div>

                {/* Card 3: Career Internship Opportunity (Bottom-Right / Overlapping) */}
                <div className="absolute bottom-2 sm:bottom-0 right-1 sm:right-2 w-[260px] sm:w-[290px] p-3.5 rounded-2xl border border-border bg-card shadow-lg hover:border-primary/40 transition-all z-30">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-secondary border border-border flex items-center justify-center shrink-0">
                        <BrandIcon name="google" size={16} />
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-foreground">Google India</div>
                        <div className="text-[10px] text-muted-foreground">Bangalore / Remote</div>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
                      Internship
                    </span>
                  </div>
                  <div className="text-xs font-bold text-foreground">
                    {targetRole} Intern
                  </div>
                  <div className="mt-1.5 pt-2 border-t border-border/70 flex items-center justify-between text-[11px] font-mono">
                    <span className="text-primary font-bold">₹1,15,000 / mo</span>
                    <span className="text-muted-foreground">Apply by Oct 12</span>
                  </div>
                </div>

                {/* Card 4: Real Capstone Project Pill (Bottom-Left / Overlapping) */}
                <div className="absolute bottom-8 left-0 sm:left-2 w-[220px] sm:w-[250px] p-3 rounded-2xl border border-border bg-card/95 backdrop-blur-xs shadow-md z-20">
                  <div className="flex items-center gap-2 mb-1.5">
                    <div className="flex -space-x-1.5">
                      <div className="w-6 h-6 rounded-md bg-secondary border border-border flex items-center justify-center shadow-xs">
                        <BrandIcon name="python" size={12} />
                      </div>
                      <div className="w-6 h-6 rounded-md bg-secondary border border-border flex items-center justify-center shadow-xs">
                        <BrandIcon name="openai" size={12} />
                      </div>
                    </div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-muted-foreground">
                      Project
                    </span>
                  </div>
                  <div className="text-xs font-semibold text-foreground truncate">
                    {targetRole.toLowerCase().includes("ai") ? "Production RAG Pipeline" : "Distributed Key-Value Engine"}
                  </div>
                  <div className="text-[10px] font-mono text-muted-foreground mt-0.5">
                    Strengthens your profile
                  </div>
                </div>

                {/* Card 5: Cryptographic Certificate Verified Pill (Center floating) */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 px-3 py-1.5 rounded-xl border border-amber-500/30 bg-[#FFFDF9]/95 dark:bg-[#141413]/95 shadow-xl z-30 flex items-center gap-2 whitespace-nowrap">
                  <div className="w-6 h-6 rounded-lg bg-amber-500/10 text-amber-500 flex items-center justify-center shrink-0">
                    <Award className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-bold text-foreground flex items-center gap-1">
                      <span>Verified Credential</span>
                      <CheckCircle2 className="w-3 h-3 text-primary" />
                    </div>
                    <div className="text-[9px] font-mono text-muted-foreground">
                      Ed25519 Cryptographic Proof
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* ==============================================================
            SECTION 07: TRUST / ECOSYSTEM STRIP
            "Learn the technologies used across modern engineering."
        ============================================================== */}
        <div className="mt-8 pt-6 border-t border-border/60">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-muted-foreground shrink-0">
              Learn the technologies used across modern engineering:
            </span>

            {/* Horizontal Tech Logo Strip */}
            <div className="flex items-center gap-4 sm:gap-6 overflow-x-auto pb-1 scrollbar-none">
              {TRUSTED_TECHNOLOGIES.map((tech) => (
                <div
                  key={tech.name}
                  className="flex items-center gap-1.5 shrink-0 opacity-85 hover:opacity-100 transition-opacity"
                  title={tech.name}
                >
                  <div className="w-6 h-6 rounded-md bg-secondary/80 border border-border/80 flex items-center justify-center shrink-0">
                    <BrandIcon name={tech.brand} size={14} />
                  </div>
                  <span className="text-xs font-mono font-medium text-foreground whitespace-nowrap">
                    {tech.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
