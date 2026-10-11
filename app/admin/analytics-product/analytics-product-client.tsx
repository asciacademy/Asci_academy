"use client";

import { useState } from "react";
import {
  BarChart3,
  TrendingUp,
  PieChart,
  Users,
  DollarSign,
  Layers,
  ArrowUpRight,
  Code,
  Sparkles,
  Building2,
  Award
} from "lucide-react";
import { GrowthHeader } from "@/components/growth-crm/growth-header";
import type {
  GrowthOverviewMetrics,
  GrowthCollege,
  GrowthAmbassador,
  GrowthCampaign,
} from "@/lib/growth-crm/types";

export function AnalyticsProductClient({
  metrics,
  colleges,
  ambassadors,
  campaigns,
}: {
  metrics: GrowthOverviewMetrics;
  colleges: GrowthCollege[];
  ambassadors: GrowthAmbassador[];
  campaigns: GrowthCampaign[];
}) {
  const [activeTab, setActiveTab] = useState<"acquisition" | "conversion" | "revenue" | "events">("acquisition");

  const channelData = [
    { name: "Campus Drives & QR", percentage: 42, count: 5240, color: "bg-amber-500" },
    { name: "WhatsApp Broadcasts", percentage: 26, count: 3244, color: "bg-emerald-500" },
    { name: "Peer Referrals", percentage: 18, count: 2246, color: "bg-blue-500" },
    { name: "Instagram & Stories", percentage: 14, count: 1750, color: "bg-purple-500" },
  ];

  return (
    <div className="space-y-6">
      <GrowthHeader
        title="Product & Growth Analytics"
        subtitle="End-to-end telemetry: event taxonomy, channel CAC, campus conversion velocity, and ambassador revenue yields."
      />

      {/* Analytics Tabs */}
      <div className="flex items-center gap-2 border-b border-border pb-2">
        <button
          onClick={() => setActiveTab("acquisition")}
          className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
            activeTab === "acquisition"
              ? "bg-amber-500 text-black shadow-xs"
              : "text-muted-foreground hover:text-foreground hover:bg-muted"
          }`}
        >
          Acquisition Channels
        </button>
        <button
          onClick={() => setActiveTab("conversion")}
          className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
            activeTab === "conversion"
              ? "bg-amber-500 text-black shadow-xs"
              : "text-muted-foreground hover:text-foreground hover:bg-muted"
          }`}
        >
          Funnel Drop-off Analysis
        </button>
        <button
          onClick={() => setActiveTab("revenue")}
          className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
            activeTab === "revenue"
              ? "bg-amber-500 text-black shadow-xs"
              : "text-muted-foreground hover:text-foreground hover:bg-muted"
          }`}
        >
          Campus Yield & Revenue
        </button>
        <button
          onClick={() => setActiveTab("events")}
          className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 ${
            activeTab === "events"
              ? "bg-amber-500 text-black shadow-xs"
              : "text-muted-foreground hover:text-foreground hover:bg-muted"
          }`}
        >
          <Code className="h-3.5 w-3.5" />
          Event Taxonomy
        </button>
      </div>

      {activeTab === "acquisition" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-5 sm:p-6 rounded-2xl border border-border bg-card space-y-4">
            <h3 className="text-base font-bold text-foreground">
              Lead Acquisition Channels
            </h3>
            <p className="text-xs text-muted-foreground">
              Where new ASCI Academy students are discovering founding cohorts and free masterclasses.
            </p>

            <div className="space-y-4 pt-2">
              {channelData.map((ch) => (
                <div key={ch.name} className="space-y-1.5 text-xs">
                  <div className="flex items-center justify-between font-mono">
                    <span className="font-semibold text-foreground">{ch.name}</span>
                    <span>
                      {ch.count.toLocaleString()} leads ({ch.percentage}%)
                    </span>
                  </div>
                  <div className="w-full bg-black/20 h-2 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${ch.color}`}
                      style={{ width: `${ch.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-5 sm:p-6 rounded-2xl border border-border bg-card space-y-4 font-mono text-xs">
            <h3 className="text-base font-bold text-foreground font-sans">
              Unit Economics & Efficiency
            </h3>
            <p className="text-xs text-muted-foreground font-sans">
              Blended student customer acquisition cost vs. ambassador referral payout efficiency.
            </p>

            <div className="space-y-3 pt-2">
              <div className="p-3 rounded-xl bg-muted/40 border border-border flex justify-between">
                <span className="text-muted-foreground">Blended CAC:</span>
                <span className="font-bold text-foreground">₹250 / student</span>
              </div>
              <div className="p-3 rounded-xl bg-muted/40 border border-border flex justify-between">
                <span className="text-muted-foreground">Ambassador Payout Ratio:</span>
                <span className="font-bold text-amber-500">28.4% of ₹499</span>
              </div>
              <div className="p-3 rounded-xl bg-muted/40 border border-border flex justify-between">
                <span className="text-muted-foreground">Organic Viral Coefficient:</span>
                <span className="font-bold text-emerald-500">1.38 K-Factor</span>
              </div>
              <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 flex justify-between text-amber-500 font-bold">
                <span>Net Contribution Margin:</span>
                <span>₹249 / student</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === "conversion" && (
        <div className="p-5 sm:p-6 rounded-2xl border border-border bg-card space-y-4">
          <h3 className="text-base font-bold text-foreground">
            Funnel Stage Retention & Drop-off Rates
          </h3>
          <div className="space-y-3">
            {metrics.funnel.map((f, i) => (
              <div
                key={f.stage}
                className="p-3.5 rounded-xl border border-border/80 bg-muted/30 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
              >
                <div>
                  <span className="font-mono text-muted-foreground mr-2">#{i + 1}</span>
                  <span className="font-bold text-foreground">{f.stage}</span>
                </div>
                <div className="flex items-center gap-6 font-mono">
                  <span className="font-bold text-foreground">
                    {f.count.toLocaleString()} users
                  </span>
                  {i > 0 && (
                    <span className="text-rose-400">
                      {f.drop_off}% drop-off
                    </span>
                  )}
                  {i > 0 && (
                    <span className="text-emerald-500">
                      {f.conversion_from_previous}% conv
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === "revenue" && (
        <div className="p-5 sm:p-6 rounded-2xl border border-border bg-card space-y-4">
          <h3 className="text-base font-bold text-foreground">
            Top Performing Colleges by Revenue Generated
          </h3>
          <div className="divide-y divide-border/60">
            {colleges.slice(0, 6).map((c, idx) => (
              <div
                key={c.id}
                className="py-3 flex items-center justify-between text-xs"
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono text-amber-500 font-bold w-6">
                    #{idx + 1}
                  </span>
                  <div>
                    <span className="font-bold text-foreground">{c.name}</span>
                    <span className="text-muted-foreground block text-[11px]">
                      {c.city} • {c.student_population.toLocaleString()} students
                    </span>
                  </div>
                </div>

                <div className="text-right font-mono">
                  <div className="font-bold text-amber-500">
                    ₹{((c.total_paid || 87 - idx * 15) * 499).toLocaleString()}
                  </div>
                  <div className="text-[10px] text-muted-foreground">
                    {c.total_paid || 87 - idx * 15} paid students
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === "events" && (
        <div className="p-5 sm:p-6 rounded-2xl border border-border bg-card space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-foreground">
                ASCI Telemetry Taxonomy (Standard: [objeto]_[verbo_passado])
              </h3>
              <p className="text-xs text-muted-foreground">
                Canonical product events tracked across web client, server actions, and payment webhooks.
              </p>
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              Active Taxonomy
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 font-mono text-xs">
            <div className="p-3 rounded-xl bg-muted/40 border border-border/70 space-y-1">
              <span className="text-amber-500 font-bold">lead_captured</span>
              <p className="text-[11px] text-muted-foreground font-sans">
                Triggered when a student registers interest via ambassador link or QR code.
              </p>
            </div>
            <div className="p-3 rounded-xl bg-muted/40 border border-border/70 space-y-1">
              <span className="text-amber-500 font-bold">masterclass_registered</span>
              <p className="text-[11px] text-muted-foreground font-sans">
                Triggered upon free masterclass seat booking.
              </p>
            </div>
            <div className="p-3 rounded-xl bg-muted/40 border border-border/70 space-y-1">
              <span className="text-amber-500 font-bold">masterclass_attended</span>
              <p className="text-[11px] text-muted-foreground font-sans">
                Triggered when student stays &gt; 30 minutes in the live stream.
              </p>
            </div>
            <div className="p-3 rounded-xl bg-muted/40 border border-border/70 space-y-1">
              <span className="text-amber-500 font-bold">checkout_started</span>
              <p className="text-[11px] text-muted-foreground font-sans">
                Triggered when student opens ₹499 early-bird checkout with coupon.
              </p>
            </div>
            <div className="p-3 rounded-xl bg-muted/40 border border-border/70 space-y-1">
              <span className="text-emerald-500 font-bold">payment_completed</span>
              <p className="text-[11px] text-muted-foreground font-sans">
                Verified payment callback; unlocks course enrollment & credits ambassador.
              </p>
            </div>
            <div className="p-3 rounded-xl bg-muted/40 border border-border/70 space-y-1">
              <span className="text-emerald-500 font-bold">course_enrolled</span>
              <p className="text-[11px] text-muted-foreground font-sans">
                Automated LMS cohort assignment and credential generation.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
