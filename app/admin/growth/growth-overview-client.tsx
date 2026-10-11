"use client";

import { useState } from "react";
import Link from "next/link";
import {
  TrendingUp,
  Users,
  Building2,
  UserCheck,
  CreditCard,
  Gift,
  ArrowUpRight,
  ArrowDownRight,
  Sparkles,
  Flame,
  CheckCircle2,
  Clock,
  ChevronRight,
  DollarSign,
  Percent,
  AlertTriangle,
  Send,
  Download,
  Calendar,
  Layers,
  Award
} from "lucide-react";
import { GrowthHeader } from "@/components/growth-crm/growth-header";
import type {
  GrowthOverviewMetrics,
  GrowthCollege,
  GrowthAmbassador,
  GrowthTask,
  GrowthLead,
} from "@/lib/growth-crm/types";

export function GrowthOverviewClient({
  initialMetrics,
  colleges,
  ambassadors,
  tasks,
  leads,
}: {
  initialMetrics: GrowthOverviewMetrics;
  colleges: GrowthCollege[];
  ambassadors: GrowthAmbassador[];
  tasks: GrowthTask[];
  leads: GrowthLead[];
}) {
  const [selectedFunnelIndex, setSelectedFunnelIndex] = useState<number | null>(null);

  const topCampuses = colleges.slice(0, 4);
  const topAmbassadors = ambassadors.slice(0, 4);
  const urgentTasks = tasks.filter((t) => t.status !== "completed");

  const earlyBirdPercent = Math.round(
    (initialMetrics.earlyBirdSold / initialMetrics.earlyBirdTotal) * 100
  );

  return (
    <div className="space-y-6">
      {/* Unified CRM Header */}
      <GrowthHeader
        title="Good morning, Admin"
        subtitle="ASCI Growth Overview • October 2026 • Live Campus Network"
      />

      {/* Early-Bird Founding Batch Live Meter (Section 25) */}
      <div className="p-4 sm:p-5 rounded-2xl border border-amber-500/30 bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="flex h-2 w-2 rounded-full bg-amber-500 animate-pulse" />
              <span className="text-[11px] font-mono uppercase tracking-widest text-amber-500 font-bold">
                Early-Bird Founding Batch Engine
              </span>
              <span className="text-[10px] font-mono bg-amber-500/20 text-amber-500 px-2 py-0.5 rounded border border-amber-500/30">
                ₹499 Tier
              </span>
            </div>
            <h3 className="text-base sm:text-lg font-semibold text-foreground">
              Python Full Stack Founding Batch • Live Seat Meter
            </h3>
            <p className="text-xs text-muted-foreground font-ui max-w-xl">
              Automatic shutdown rule triggers when all 100 seats are sold. Transparent scarcity: 
              <span className="font-semibold text-foreground"> {initialMetrics.earlyBirdSold}</span> of 
              <span className="font-semibold text-foreground"> {initialMetrics.earlyBirdTotal}</span> founding seats filled.
            </p>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <div className="text-right">
              <div className="text-2xl font-bold font-mono text-amber-500">
                {initialMetrics.earlyBirdTotal - initialMetrics.earlyBirdSold} Left
              </div>
              <div className="text-[11px] text-muted-foreground font-mono">
                {earlyBirdPercent}% Filled ({initialMetrics.earlyBirdSold}/{initialMetrics.earlyBirdTotal})
              </div>
            </div>
            <Link
              href="/admin/payments"
              className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-black text-xs font-semibold shadow-xs transition-colors"
            >
              Configure Tier →
            </Link>
          </div>
        </div>

        {/* Progress bar */}
        <div className="mt-4 w-full bg-black/30 h-2.5 rounded-full overflow-hidden p-0.5 border border-white/5">
          <div
            className="bg-gradient-to-r from-amber-500 to-amber-400 h-full rounded-full transition-all duration-500"
            style={{ width: `${earlyBirdPercent}%` }}
          />
        </div>
      </div>

      {/* Top 8 Executive KPI Cards (Section 8) */}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {/* Total Leads */}
        <div className="p-4 rounded-xl border border-border bg-card/80 hover:bg-card transition-all">
          <div className="flex items-center justify-between text-muted-foreground mb-2">
            <span className="text-xs font-medium font-ui">Total Leads</span>
            <div className="p-1.5 rounded-lg bg-primary/10 text-primary">
              <UserCheck className="h-4 w-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-bold font-mono text-foreground">
            {initialMetrics.totalLeads.toLocaleString()}
          </div>
          <div className="flex items-center gap-1.5 mt-2 text-xs font-mono text-emerald-500">
            <ArrowUpRight className="h-3.5 w-3.5" />
            <span>+18.4%</span>
            <span className="text-muted-foreground ml-1">vs last month</span>
          </div>
        </div>

        {/* New Leads */}
        <div className="p-4 rounded-xl border border-border bg-card/80 hover:bg-card transition-all">
          <div className="flex items-center justify-between text-muted-foreground mb-2">
            <span className="text-xs font-medium font-ui">New Leads (Oct)</span>
            <div className="p-1.5 rounded-lg bg-amber-500/10 text-amber-500">
              <Flame className="h-4 w-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-bold font-mono text-foreground">
            {initialMetrics.newLeads.toLocaleString()}
          </div>
          <div className="flex items-center gap-1.5 mt-2 text-xs font-mono text-emerald-500">
            <ArrowUpRight className="h-3.5 w-3.5" />
            <span>+24.1%</span>
            <span className="text-muted-foreground ml-1">velocity</span>
          </div>
        </div>

        {/* Registered Students */}
        <div className="p-4 rounded-xl border border-border bg-card/80 hover:bg-card transition-all">
          <div className="flex items-center justify-between text-muted-foreground mb-2">
            <span className="text-xs font-medium font-ui">Masterclass Registrations</span>
            <div className="p-1.5 rounded-lg bg-blue-500/10 text-blue-500">
              <Users className="h-4 w-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-bold font-mono text-foreground">
            {initialMetrics.registeredStudents.toLocaleString()}
          </div>
          <div className="flex items-center gap-1.5 mt-2 text-xs font-mono text-muted-foreground">
            <span>51.6% lead conversion</span>
          </div>
        </div>

        {/* Paid Students */}
        <div className="p-4 rounded-xl border border-border bg-card/80 hover:bg-card transition-all">
          <div className="flex items-center justify-between text-muted-foreground mb-2">
            <span className="text-xs font-medium font-ui">Paid Students</span>
            <div className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-500">
              <CreditCard className="h-4 w-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-bold font-mono text-foreground">
            {initialMetrics.paidStudents.toLocaleString()}
          </div>
          <div className="flex items-center gap-1.5 mt-2 text-xs font-mono text-emerald-500">
            <ArrowUpRight className="h-3.5 w-3.5" />
            <span>₹499 Early-Bird</span>
          </div>
        </div>

        {/* Gross Revenue */}
        <div className="p-4 rounded-xl border border-border bg-card/80 hover:bg-card transition-all">
          <div className="flex items-center justify-between text-muted-foreground mb-2">
            <span className="text-xs font-medium font-ui">Gross Revenue</span>
            <div className="p-1.5 rounded-lg bg-amber-500/10 text-amber-500">
              <DollarSign className="h-4 w-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-bold font-mono text-amber-500">
            ₹{initialMetrics.grossRevenue.toLocaleString()}
          </div>
          <div className="flex items-center gap-1.5 mt-2 text-xs font-mono text-emerald-500">
            <ArrowUpRight className="h-3.5 w-3.5" />
            <span>+23.0%</span>
            <span className="text-muted-foreground ml-1">growth</span>
          </div>
        </div>

        {/* Conversion Rate */}
        <div className="p-4 rounded-xl border border-border bg-card/80 hover:bg-card transition-all">
          <div className="flex items-center justify-between text-muted-foreground mb-2">
            <span className="text-xs font-medium font-ui">Overall Conversion Rate</span>
            <div className="p-1.5 rounded-lg bg-purple-500/10 text-purple-500">
              <Percent className="h-4 w-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-bold font-mono text-foreground">
            {initialMetrics.conversionRate}%
          </div>
          <div className="flex items-center gap-1.5 mt-2 text-xs font-mono text-muted-foreground">
            <span>Lead to Paid Cohort</span>
          </div>
        </div>

        {/* Active Ambassadors */}
        <div className="p-4 rounded-xl border border-border bg-card/80 hover:bg-card transition-all">
          <div className="flex items-center justify-between text-muted-foreground mb-2">
            <span className="text-xs font-medium font-ui">Campus Leaders</span>
            <div className="p-1.5 rounded-lg bg-orange-500/10 text-orange-500">
              <Award className="h-4 w-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-bold font-mono text-foreground">
            {initialMetrics.activeAmbassadors}
          </div>
          <div className="flex items-center gap-1.5 mt-2 text-xs font-mono text-muted-foreground">
            <span>Across 48 colleges</span>
          </div>
        </div>

        {/* Active Colleges */}
        <div className="p-4 rounded-xl border border-border bg-card/80 hover:bg-card transition-all">
          <div className="flex items-center justify-between text-muted-foreground mb-2">
            <span className="text-xs font-medium font-ui">Active Colleges</span>
            <div className="p-1.5 rounded-lg bg-cyan-500/10 text-cyan-500">
              <Building2 className="h-4 w-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-bold font-mono text-foreground">
            {initialMetrics.activeColleges}
          </div>
          <div className="flex items-center gap-1.5 mt-2 text-xs font-mono text-emerald-500">
            <span>AP & Telangana</span>
          </div>
        </div>
      </div>

      {/* Interactive Growth Funnel (Section 9) */}
      <div className="p-5 sm:p-6 rounded-2xl border border-border bg-card space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
              <Layers className="h-4 w-4 text-amber-500" />
              Interactive Full-Lifecycle Growth Funnel
            </h2>
            <p className="text-xs text-muted-foreground">
              Click any stage to filter records and inspect conversion rates and drop-offs.
            </p>
          </div>
          <div className="flex items-center gap-3 text-xs font-mono text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-amber-500" />
              Active Volume
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-zinc-600" />
              Drop-off
            </span>
          </div>
        </div>

        {/* Funnel Visualization */}
        <div className="space-y-2.5 pt-2">
          {initialMetrics.funnel.map((item, idx) => {
            const isSelected = selectedFunnelIndex === idx;
            const widthPct = Math.max(12, Math.round((item.count / 48500) * 100));

            return (
              <div
                key={item.stage}
                onClick={() => setSelectedFunnelIndex(isSelected ? null : idx)}
                className={`p-3 rounded-xl border transition-all cursor-pointer ${
                  isSelected
                    ? "border-amber-500 bg-amber-500/10 shadow-xs"
                    : "border-border/60 bg-muted/40 hover:bg-muted/80 hover:border-border"
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-muted-foreground text-[11px] w-5">
                      #{idx + 1}
                    </span>
                    <span className="font-semibold text-foreground">
                      {item.stage}
                    </span>
                    {idx === 7 && (
                      <span className="text-[10px] font-mono px-2 py-0.2 rounded bg-amber-500/20 text-amber-500 border border-amber-500/30">
                        ₹499 Early-Bird
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-4 font-mono text-[11px]">
                    <span className="text-foreground font-bold">
                      {item.count.toLocaleString()}
                    </span>
                    {idx > 0 && (
                      <>
                        <span className="text-emerald-500">
                          {item.conversion_from_previous}% conv
                        </span>
                        <span className="text-rose-400">
                          {item.drop_off}% drop
                        </span>
                      </>
                    )}
                  </div>
                </div>

                <div className="w-full bg-black/20 h-2 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      idx === 7
                        ? "bg-amber-500"
                        : idx === 8
                        ? "bg-emerald-500"
                        : "bg-primary"
                    }`}
                    style={{ width: `${widthPct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {selectedFunnelIndex !== null && (
          <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs flex items-center justify-between">
            <span className="font-medium text-foreground">
              Filtering CRM view by stage:{" "}
              <strong>{initialMetrics.funnel[selectedFunnelIndex].stage}</strong>
            </span>
            <Link
              href="/admin/leads"
              className="text-amber-500 font-semibold hover:underline flex items-center gap-1"
            >
              View Filtered Leads in CRM →
            </Link>
          </div>
        )}
      </div>

      {/* Revenue & Ledger Summary (Section 10) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Financial Breakdown Bento */}
        <div className="p-5 sm:p-6 rounded-2xl border border-border bg-card space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-foreground flex items-center gap-2">
              <DollarSign className="h-4 w-4 text-amber-500" />
              Revenue & Margin Ledger
            </h2>
            <Link
              href="/admin/payments"
              className="text-xs text-amber-500 hover:underline font-mono"
            >
              Details →
            </Link>
          </div>

          <div className="space-y-3 font-mono text-xs">
            <div className="flex items-center justify-between py-1.5 border-b border-border/50">
              <span className="text-muted-foreground">Gross Revenue</span>
              <span className="font-bold text-foreground">
                ₹{initialMetrics.grossRevenue.toLocaleString()}
              </span>
            </div>
            <div className="flex items-center justify-between py-1.5 border-b border-border/50">
              <span className="text-muted-foreground">Refunds / Chargebacks</span>
              <span className="text-muted-foreground">
                -₹{initialMetrics.refundsAmount.toLocaleString()}
              </span>
            </div>
            <div className="flex items-center justify-between py-1.5 border-b border-border/50">
              <span className="text-muted-foreground">Ambassador Commissions</span>
              <span className="text-rose-400">
                -₹{initialMetrics.ambassadorCommissions.toLocaleString()}
              </span>
            </div>
            <div className="flex items-center justify-between py-1.5 border-b border-border/50">
              <span className="text-muted-foreground">Campus Marketing Budget</span>
              <span className="text-rose-400">
                -₹{initialMetrics.marketingCosts.toLocaleString()}
              </span>
            </div>
            <div className="flex items-center justify-between py-1.5 border-b border-border/50">
              <span className="text-muted-foreground">Student CAC</span>
              <span className="text-foreground">₹{initialMetrics.cacINR} / student</span>
            </div>
            <div className="flex items-center justify-between py-2 bg-amber-500/10 px-3 rounded-lg border border-amber-500/30 text-amber-500 font-bold">
              <span>Estimated Net Margin</span>
              <span>₹{initialMetrics.estimatedProfit.toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* Top Campuses Bento (Section 14 & 20) */}
        <div className="p-5 sm:p-6 rounded-2xl border border-border bg-card space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-foreground flex items-center gap-2">
              <Building2 className="h-4 w-4 text-blue-500" />
              Campus Challenge Top 4
            </h2>
            <Link
              href="/admin/colleges"
              className="text-xs text-amber-500 hover:underline font-mono"
            >
              All 48 →
            </Link>
          </div>

          <div className="space-y-3">
            {topCampuses.map((college, idx) => (
              <div
                key={college.id}
                className="flex items-center justify-between p-2.5 rounded-xl bg-muted/40 hover:bg-muted/80 border border-border/60 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center font-mono text-xs font-bold ${
                      idx === 0
                        ? "bg-amber-500 text-black"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    #{idx + 1}
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-foreground">
                      {college.short_name}
                    </div>
                    <div className="text-[10px] text-muted-foreground">
                      {college.city}
                    </div>
                  </div>
                </div>
                <div className="text-right font-mono">
                  <div className="text-xs font-bold text-foreground">
                    {college.total_paid || 87 - idx * 15} paid
                  </div>
                  <div className="text-[10px] text-emerald-500">
                    ₹{(college.revenue_inr || (87 - idx * 15) * 499).toLocaleString()}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Ambassadors Bento (Section 16) */}
        <div className="p-5 sm:p-6 rounded-2xl border border-border bg-card space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-foreground flex items-center gap-2">
              <Award className="h-4 w-4 text-amber-500" />
              Top Campus Leaders
            </h2>
            <Link
              href="/admin/ambassadors"
              className="text-xs text-amber-500 hover:underline font-mono"
            >
              Leaderboard →
            </Link>
          </div>

          <div className="space-y-3">
            {topAmbassadors.map((amb, idx) => (
              <div
                key={amb.id}
                className="flex items-center justify-between p-2.5 rounded-xl bg-muted/40 hover:bg-muted/80 border border-border/60 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-500 border border-amber-500/20 flex items-center justify-center font-bold text-xs shrink-0">
                    {amb.name[0]}
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-foreground">
                      {amb.name}
                    </div>
                    <div className="text-[10px] text-muted-foreground font-mono">
                      {amb.referral_code}
                    </div>
                  </div>
                </div>
                <div className="text-right font-mono">
                  <div className="text-xs font-bold text-foreground">
                    {amb.paid_students_count} sales
                  </div>
                  <div className="text-[10px] text-amber-500">
                    ₹{amb.commission_earned_inr?.toLocaleString()} comm.
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Urgent Follow-up Tasks & Recent Activity Stream */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Urgent Tasks */}
        <div className="p-5 sm:p-6 rounded-2xl border border-border bg-card space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-foreground flex items-center gap-2">
              <Clock className="h-4 w-4 text-rose-500" />
              Follow-ups Due Today
            </h2>
            <Link
              href="/admin/growth/tasks"
              className="text-xs text-amber-500 hover:underline font-mono"
            >
              All Tasks ({tasks.length}) →
            </Link>
          </div>

          <div className="space-y-2.5">
            {urgentTasks.map((task) => (
              <div
                key={task.id}
                className="p-3 rounded-xl border border-border/60 bg-muted/40 hover:bg-muted/80 flex items-start justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-[9px] font-mono uppercase px-1.5 py-0.2 rounded font-semibold ${
                        task.priority === "urgent"
                          ? "bg-rose-500/20 text-rose-400 border border-rose-500/30"
                          : "bg-amber-500/20 text-amber-400 border border-amber-500/30"
                      }`}
                    >
                      {task.priority}
                    </span>
                    <span className="text-xs font-semibold text-foreground">
                      {task.title}
                    </span>
                  </div>
                  <p className="text-[11px] text-muted-foreground">
                    Assigned: {task.assigned_to} • Due: {task.due_date}
                  </p>
                </div>
                <Link
                  href="/admin/growth/tasks"
                  className="px-2.5 py-1 rounded bg-card hover:bg-muted text-xs border border-border text-foreground shrink-0"
                >
                  Action
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Live Leads Stream */}
        <div className="p-5 sm:p-6 rounded-2xl border border-border bg-card space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-foreground flex items-center gap-2">
              <UserCheck className="h-4 w-4 text-emerald-500" />
              Recent High-Score Leads
            </h2>
            <Link
              href="/admin/leads"
              className="text-xs text-amber-500 hover:underline font-mono"
            >
              Lead Table ({leads.length}) →
            </Link>
          </div>

          <div className="space-y-2.5">
            {leads.slice(0, 4).map((lead) => (
              <div
                key={lead.id}
                className="p-3 rounded-xl border border-border/60 bg-muted/40 hover:bg-muted/80 flex items-center justify-between gap-3"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-foreground">
                      {lead.name}
                    </span>
                    <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-muted text-muted-foreground">
                      Score: {lead.lead_score}
                    </span>
                  </div>
                  <div className="text-[11px] text-muted-foreground">
                    {lead.college?.short_name || "Engineering"} • {lead.course_interest}
                  </div>
                </div>

                <span
                  className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded-full border ${
                    lead.lead_status === "paid" || lead.lead_status === "enrolled"
                      ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/30"
                      : lead.lead_status === "checkout_started"
                      ? "bg-amber-500/10 text-amber-500 border-amber-500/30"
                      : "bg-muted text-muted-foreground border-border"
                  }`}
                >
                  {lead.lead_status.replace(/_/g, " ")}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
