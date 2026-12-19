"use client"

import React, { useState } from "react"
import Link from "next/link"
import {
  Sparkles,
  Flame,
  Briefcase,
  Trophy,
  RefreshCw,
  Clock,
  ExternalLink,
  ShieldCheck,
  Info,
  Calendar,
  Layers,
  ChevronRight,
  Code2,
  Building2,
  CheckCircle2,
} from "lucide-react"
import type { OpportunityPost, OpportunityPostType } from "@/types/opportunities"
import { formatConciseDate } from "@/lib/intelligence/posts/date-utils"

export interface OpportunityPostsFeedProps {
  initialPosts?: OpportunityPost[]
  isAdmin?: boolean
  className?: string
}

type FilterTab = "all" | "new" | "hackathons" | "internships" | "updates"

export function OpportunityPostsFeed({
  initialPosts = [],
  isAdmin = false,
  className = "",
}: OpportunityPostsFeedProps) {
  const [posts, setPosts] = useState<OpportunityPost[]>(initialPosts)
  const [activeTab, setActiveTab] = useState<FilterTab>("all")
  const [selectedAuditPost, setSelectedAuditPost] = useState<OpportunityPost | null>(null)

  // Filter posts based on active tab
  const filteredPosts = posts.filter((post) => {
    if (activeTab === "all") return true
    if (activeTab === "new") return post.post_type === "new_opportunity"
    if (activeTab === "hackathons") {
      return (
        post.facts_used?.type === "hackathon" ||
        post.content.toLowerCase().includes("hackathon")
      )
    }
    if (activeTab === "internships") {
      return (
        post.facts_used?.type === "internship" ||
        post.content.toLowerCase().includes("internship")
      )
    }
    if (activeTab === "updates") {
      return (
        post.post_type === "deadline_extended" ||
        post.post_type === "prize_updated" ||
        post.post_type === "update" ||
        post.post_type === "cancelled" ||
        post.post_type === "mode_updated"
      )
    }
    return true
  })

  const getPostHeaderBadge = (post: OpportunityPost) => {
    switch (post.post_type) {
      case "deadline_extended":
        return {
          icon: <RefreshCw className="w-3.5 h-3.5 text-amber-400 animate-spin-reverse" />,
          label: "Deadline Extended",
          badgeClass: "bg-amber-500/10 text-amber-300 border-amber-500/20",
        }
      case "prize_updated":
        return {
          icon: <Sparkles className="w-3.5 h-3.5 text-primary" />,
          label: "Prize Pool Updated",
          badgeClass: "bg-primary/10 text-primary border-primary/20",
        }
      case "cancelled":
        return {
          icon: <Info className="w-3.5 h-3.5 text-rose-400" />,
          label: "Cancelled",
          badgeClass: "bg-rose-500/10 text-rose-300 border-rose-500/20",
        }
      default:
        if (post.facts_used?.type === "hackathon") {
          return {
            icon: <Flame className="w-3.5 h-3.5 text-orange-400" />,
            label: "Verified Hackathon",
            badgeClass: "bg-orange-500/10 text-orange-300 border-orange-500/20",
          }
        }
        if (post.facts_used?.type === "internship") {
          return {
            icon: <Briefcase className="w-3.5 h-3.5 text-sky-400" />,
            label: "Verified Internship",
            badgeClass: "bg-sky-500/10 text-sky-300 border-sky-500/20",
          }
        }
        if (post.facts_used?.type === "competition") {
          return {
            icon: <Trophy className="w-3.5 h-3.5 text-amber-400" />,
            label: "Verified Competition",
            badgeClass: "bg-amber-500/10 text-amber-300 border-amber-500/20",
          }
        }
        return {
          icon: <Sparkles className="w-3.5 h-3.5 text-primary" />,
          label: "Verified Opportunity",
          badgeClass: "bg-primary/10 text-primary border-primary/20",
        }
    }
  }

  const [nowMs] = useState(() => Date.now())
  const formatPostTimestamp = (iso: string) => {
    try {
      const d = new Date(iso)
      const diffMinutes = Math.floor((nowMs - d.getTime()) / (1000 * 60))
      if (diffMinutes < 1) return "Just now"
      if (diffMinutes < 60) return `${diffMinutes}m ago`
      const diffHours = Math.floor(diffMinutes / 60)
      if (diffHours < 24) return `${diffHours}h ago`
      const diffDays = Math.floor(diffHours / 24)
      return `${diffDays}d ago`
    } catch {
      return "Recently"
    }
  }

  return (
    <div data-testid="opportunity-posts-feed" className={`space-y-6 ${className}`}>
      {/* Feed Filter Bar */}
      <div className="flex items-center justify-between gap-4 border-b border-border pb-4 overflow-x-auto scrollbar-none">
        <div className="flex items-center gap-1.5 shrink-0">
          {[
            { id: "all" as FilterTab, label: "All Posts", icon: <Layers className="w-3.5 h-3.5" /> },
            { id: "new" as FilterTab, label: "🔥 New Entries", icon: <Flame className="w-3.5 h-3.5" /> },
            { id: "hackathons" as FilterTab, label: "Hackathons", icon: <Code2 className="w-3.5 h-3.5" /> },
            { id: "internships" as FilterTab, label: "Internships", icon: <Briefcase className="w-3.5 h-3.5" /> },
            { id: "updates" as FilterTab, label: "🔄 Updates", icon: <RefreshCw className="w-3.5 h-3.5" /> },
          ].map((tab) => {
            const isActive = activeTab === tab.id
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  isActive
                    ? "bg-primary text-primary-foreground shadow-xs font-bold"
                    : "bg-secondary/60 text-muted-foreground hover:text-foreground hover:bg-secondary border border-border"
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            )
          })}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="inline-flex items-center gap-1 text-[11px] text-primary font-medium px-2 py-0.5 rounded-md bg-primary/10 border border-primary/20">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            Verified Facts Engine
          </span>
        </div>
      </div>

      {/* Feed Stream */}
      {filteredPosts.length === 0 ? (
        <div className="rounded-3xl border border-border bg-card p-12 text-center shadow-xs">
          <Sparkles className="w-10 h-10 text-white/20 mx-auto mb-3" />
          <h3 className="text-base font-bold text-white mb-1">No posts found in this filter</h3>
          <p className="text-xs text-white/50 max-w-sm mx-auto">
            Verified posts are automatically generated when new opportunities or significant changes enter the system.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredPosts.map((post) => {
            const badge = getPostHeaderBadge(post)
            const targetUrl = post.facts_used?.cta_href || `/opportunities/${post.source_opportunity?.slug || post.opportunity_id}`

            return (
              <article
                key={post.id}
                data-testid={`opportunity-post-${post.id}`}
                className="group relative flex flex-col justify-between rounded-2xl border border-border bg-card p-5 hover:border-primary/40 hover:bg-card/90 transition-all duration-300 shadow-xs"
              >
                <div className="space-y-4">
                  {/* Top Bar: Category Badge + Timestamp */}
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-semibold tracking-wide border ${badge.badgeClass}`}
                    >
                      {badge.icon}
                      <span>{badge.label}</span>
                    </span>

                    <span className="text-[11px] text-muted-foreground flex items-center gap-1">
                      <Clock className="w-3 h-3 text-muted-foreground/60" />
                      {formatPostTimestamp(post.published_at)}
                    </span>
                  </div>

                  {/* Main Concise Post Copy (Synthesized from Verified Facts) */}
                  <div className="space-y-2.5">
                    <h3 className="text-lg font-sans font-bold text-foreground tracking-tight leading-snug group-hover:text-primary transition-colors">
                      {post.title}
                    </h3>

                    {post.facts_used?.organizer && (
                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Building2 className="w-3.5 h-3.5 text-primary shrink-0" />
                        <span>Hosted by <strong className="text-foreground font-medium">{post.facts_used.organizer}</strong></span>
                      </div>
                    )}

                    {/* Verified Facts Highlight Strip */}
                    <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
                      {post.facts_used?.prize_or_benefit && (
                        <span className="px-2.5 py-1 rounded-md bg-amber-500/10 border border-amber-500/20 text-amber-400 font-semibold">
                          {post.facts_used.prize_or_benefit}
                        </span>
                      )}

                      {post.facts_used?.eligibility && (
                        <span className="px-2.5 py-1 rounded-md bg-secondary border border-border text-muted-foreground">
                          {post.facts_used.eligibility}
                        </span>
                      )}

                      {post.facts_used?.deadline && (
                        <span className="px-2.5 py-1 rounded-md bg-secondary border border-border text-muted-foreground flex items-center gap-1">
                          <Calendar className="w-3 h-3 text-muted-foreground/60" />
                          Closes {formatConciseDate(post.facts_used.deadline)}
                        </span>
                      )}
                    </div>

                    {/* Key Skills */}
                    {post.facts_used?.skills && post.facts_used.skills.length > 0 && (
                      <div className="pt-1">
                        <div className="text-[11px] font-semibold text-muted-foreground mb-1 tracking-wider uppercase">
                          Skills
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {post.facts_used.skills.map((skill, i) => (
                            <span
                              key={i}
                              className="px-2 py-0.5 rounded-md bg-secondary border border-border text-foreground text-[11px] font-mono"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Bottom Bar: Action CTA & Audit Button */}
                <div className="mt-5 pt-4 border-t border-border flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setSelectedAuditPost(post)}
                      className="inline-flex items-center gap-1 text-[11px] text-muted-foreground hover:text-foreground transition-colors cursor-pointer py-1 px-1.5 rounded hover:bg-secondary"
                      title="Inspect verified facts and generation audit"
                    >
                      <ShieldCheck className="w-3.5 h-3.5 text-primary" />
                      <span>Audit Facts</span>
                    </button>
                    {post.facts_used?.original_source && (
                      <span className="text-[11px] text-muted-foreground truncate max-w-[130px]">
                        • {post.facts_used.original_source}
                      </span>
                    )}
                  </div>

                  <Link
                    href={targetUrl}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-bold transition-all shadow-xs shrink-0"
                  >
                    <span>View Opportunity</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            )
          })}
        </div>
      )}

      {/* Audit Modal for Administrators & Curious Scholars */}
      {selectedAuditPost && (
        <div
          data-testid="audit-modal-backdrop"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          onClick={() => setSelectedAuditPost(null)}
        >
          <div
            data-testid="audit-modal"
            className="w-full max-w-lg rounded-3xl border border-border bg-card p-6 space-y-5 text-foreground shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Generation & Verification Audit Trail</span>
                </div>
                <h4 className="text-base font-bold text-foreground">{selectedAuditPost.title}</h4>
              </div>
              <button
                onClick={() => setSelectedAuditPost(null)}
                className="text-muted-foreground hover:text-foreground p-1 rounded-lg hover:bg-secondary"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs bg-secondary/40 border border-border rounded-2xl p-4 font-mono">
              <div className="flex justify-between py-1 border-b border-border/40">
                <span className="text-muted-foreground">Generated By:</span>
                <span className="text-primary font-semibold">{selectedAuditPost.generated_by}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-white/5">
                <span className="text-white/50">Generation Time:</span>
                <span className="text-white/80">{selectedAuditPost.generation_time}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-white/5">
                <span className="text-white/50">Post Type:</span>
                <span className="text-amber-300">{selectedAuditPost.post_type}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-white/5">
                <span className="text-white/50">Canonical ID:</span>
                <span className="text-white/80 truncate max-w-[200px]">
                  {selectedAuditPost.source_opportunity?.id || selectedAuditPost.opportunity_id}
                </span>
              </div>
              {selectedAuditPost.source_opportunity?.source_url && (
                <div className="flex justify-between py-1 border-b border-white/5">
                  <span className="text-white/50">Original Source:</span>
                  <a
                    href={selectedAuditPost.source_opportunity.source_url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-primary hover:underline flex items-center gap-1 truncate max-w-[200px]"
                  >
                    <span>{selectedAuditPost.source_opportunity.source_url}</span>
                    <ExternalLink className="w-3 h-3 shrink-0" />
                  </a>
                </div>
              )}
            </div>

            <div className="space-y-2">
              <h5 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Facts Used for Copy Synthesis
              </h5>
              <pre className="text-[11px] font-mono text-foreground bg-secondary/80 border border-border rounded-xl p-3.5 overflow-x-auto max-h-48 scrollbar-none">
                {JSON.stringify(selectedAuditPost.facts_used, null, 2)}
              </pre>
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={() => setSelectedAuditPost(null)}
                className="px-4 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold text-white transition-colors"
              >
                Close Audit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
