"use client";

import { useState } from "react";
import {
  Presentation,
  Calendar,
  Clock,
  Users,
  Video,
  Copy,
  Check,
  Percent,
  TrendingUp,
  DollarSign,
  ArrowRight,
  ExternalLink,
  Sparkles,
  Award,
  CheckCircle2
} from "lucide-react";
import { GrowthHeader } from "@/components/growth-crm/growth-header";
import type { GrowthMasterclass } from "@/lib/growth-crm/types";

export function MasterclassesClient({
  initialMasterclasses,
}: {
  initialMasterclasses: GrowthMasterclass[];
}) {
  const [masterclasses, setMasterclasses] = useState<GrowthMasterclass[]>(
    initialMasterclasses
  );
  const [copiedLink, setCopiedLink] = useState<string | null>(null);

  const handleCopy = (link: string, id: string) => {
    navigator.clipboard.writeText(link);
    setCopiedLink(id);
    setTimeout(() => setCopiedLink(null), 2000);
  };

  return (
    <div className="space-y-6">
      <GrowthHeader
        title="Masterclass Funnel & Attendance Management"
        subtitle="Manage free high-conversion live masterclasses, monitor attendee engagement, and calculate attendance-to-paid course yields."
      />

      {/* Masterclass Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {masterclasses.map((mc) => {
          const regPct = Math.round(((mc.registered_count || 0) / mc.max_seats) * 100);
          return (
            <div
              key={mc.id}
              className="p-5 sm:p-6 rounded-2xl border border-border bg-card space-y-5"
            >
              {/* Header */}
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded-full border ${
                        mc.status === "scheduled"
                          ? "bg-amber-500/10 text-amber-400 border-amber-500/20"
                          : "bg-muted text-muted-foreground border-border"
                      }`}
                    >
                      {mc.status}
                    </span>
                    <span className="text-xs font-mono text-muted-foreground">
                      {new Date(mc.scheduled_at).toLocaleDateString("en-IN", {
                        weekday: "short",
                        day: "numeric",
                        month: "short",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-foreground">
                    {mc.title}
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    Instructor: <strong className="text-foreground">{mc.instructor}</strong> • {mc.duration_minutes} mins
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-amber-500/10 text-amber-500 border border-amber-500/20 shrink-0">
                  <Presentation className="h-6 w-6" />
                </div>
              </div>

              {/* Registration & Seat Progress */}
              <div className="p-3.5 rounded-xl bg-muted/30 border border-border/80 space-y-2 font-mono text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Seat Capacity Meter:</span>
                  <span className="font-bold text-foreground">
                    {mc.registered_count} / {mc.max_seats} ({regPct}%)
                  </span>
                </div>
                <div className="w-full bg-black/20 h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-amber-500 h-full rounded-full transition-all"
                    style={{ width: `${regPct}%` }}
                  />
                </div>
              </div>

              {/* Four Calculated Conversion Metrics (Section 23) */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono text-center">
                <div className="p-2.5 rounded-xl bg-muted/40 border border-border/60">
                  <div className="text-[10px] text-muted-foreground">Reg → Attendance</div>
                  <div className="text-sm font-bold text-foreground">
                    {mc.attendance_rate}%
                  </div>
                  <div className="text-[10px] text-muted-foreground">
                    {mc.attended_count} attended
                  </div>
                </div>

                <div className="p-2.5 rounded-xl bg-muted/40 border border-border/60">
                  <div className="text-[10px] text-muted-foreground">Clicked Offer</div>
                  <div className="text-sm font-bold text-foreground">
                    {mc.clicked_offer_count}
                  </div>
                  <div className="text-[10px] text-muted-foreground">in-class CTA</div>
                </div>

                <div className="p-2.5 rounded-xl bg-muted/40 border border-border/60">
                  <div className="text-[10px] text-muted-foreground">Attended → Paid</div>
                  <div className="text-sm font-bold text-emerald-500">
                    {mc.conversion_rate}%
                  </div>
                  <div className="text-[10px] text-muted-foreground">
                    {mc.purchased_count} paid
                  </div>
                </div>

                <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30">
                  <div className="text-[10px] text-amber-500">Yield / Attendee</div>
                  <div className="text-sm font-bold text-amber-500">
                    ₹{mc.revenue_per_attendee}
                  </div>
                  <div className="text-[10px] text-muted-foreground">net value</div>
                </div>
              </div>

              {/* Actions & Links */}
              <div className="flex items-center gap-3 pt-2 border-t border-border/60">
                {mc.meeting_link && (
                  <>
                    <a
                      href={mc.meeting_link}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-black text-xs font-semibold cursor-pointer"
                    >
                      <Video className="h-3.5 w-3.5" />
                      Join Meeting Room
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(mc.meeting_link!, mc.id)}
                      className="px-3 py-2 rounded-xl border border-border bg-card hover:bg-muted text-xs font-mono text-muted-foreground cursor-pointer"
                      title="Copy meeting link"
                    >
                      {copiedLink === mc.id ? (
                        <Check className="h-4 w-4 text-emerald-500" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </button>
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
