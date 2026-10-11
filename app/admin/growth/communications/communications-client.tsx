"use client";

import { useState } from "react";
import {
  Send,
  MessageSquare,
  Mail,
  Copy,
  Check,
  Zap,
  Clock,
  ArrowRight,
  GitBranch,
  CheckCircle2,
  AlertTriangle
} from "lucide-react";
import { GrowthHeader } from "@/components/growth-crm/growth-header";
import type { GrowthCommunicationTemplate } from "@/lib/growth-crm/types";

export function CommunicationsClient({
  initialTemplates,
}: {
  initialTemplates: GrowthCommunicationTemplate[];
}) {
  const [templates, setTemplates] = useState<GrowthCommunicationTemplate[]>(initialTemplates);
  const [activeTab, setActiveTab] = useState<"templates" | "workflows">("workflows");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (body: string, id: string) => {
    navigator.clipboard.writeText(body);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6">
      <GrowthHeader
        title="Communications & Automation Workflows"
        subtitle="Manage communication templates across WhatsApp and Email, and configure rule-based automated event cadences."
      />

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-border pb-2">
        <button
          onClick={() => setActiveTab("workflows")}
          className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 ${
            activeTab === "workflows"
              ? "bg-amber-500 text-black shadow-xs"
              : "text-muted-foreground hover:text-foreground hover:bg-muted"
          }`}
        >
          <Zap className="h-3.5 w-3.5" />
          Automated Cadence Workflows (2 Active)
        </button>
        <button
          onClick={() => setActiveTab("templates")}
          className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 ${
            activeTab === "templates"
              ? "bg-amber-500 text-black shadow-xs"
              : "text-muted-foreground hover:text-foreground hover:bg-muted"
          }`}
        >
          <MessageSquare className="h-3.5 w-3.5" />
          Message Templates ({templates.length})
        </button>
      </div>

      {activeTab === "workflows" && (
        <div className="space-y-6">
          {/* Workflow 1: Masterclass Journey (Section 30) */}
          <div className="p-5 sm:p-6 rounded-2xl border border-border bg-card space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <h3 className="text-base font-bold text-foreground">
                  Workflow: Masterclass Registration to ₹499 Conversion
                </h3>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 uppercase font-semibold">
                Enabled
              </span>
            </div>

            {/* Visual Node Chain */}
            <div className="space-y-3 font-mono text-xs">
              {/* Trigger */}
              <div className="p-3 rounded-xl bg-muted/40 border border-border/80 flex items-center gap-3">
                <div className="p-1.5 rounded-lg bg-amber-500/10 text-amber-500 border border-amber-500/20 font-bold shrink-0">
                  WHEN
                </div>
                <div>
                  <span className="font-semibold text-foreground">
                    Student registers for live masterclass
                  </span>
                  <span className="text-muted-foreground block text-[11px]">
                    Event: masterclass_registered
                  </span>
                </div>
              </div>

              {/* Action 1 */}
              <div className="ml-6 pl-4 border-l-2 border-border/80 space-y-3">
                <div className="p-3 rounded-xl bg-card border border-border/80 flex items-center gap-3">
                  <div className="p-1 rounded bg-blue-500/10 text-blue-400 font-bold text-[10px] uppercase shrink-0">
                    THEN
                  </div>
                  <span className="text-foreground">
                    Send WhatsApp registration confirmation with meeting link & calendar invite
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-card border border-border/80 flex items-center gap-3">
                  <div className="p-1 rounded bg-zinc-500/10 text-zinc-400 font-bold text-[10px] uppercase shrink-0">
                    WAIT
                  </div>
                  <span className="text-muted-foreground">
                    Wait until 2 hours before scheduled masterclass start time
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-card border border-border/80 flex items-center gap-3">
                  <div className="p-1 rounded bg-blue-500/10 text-blue-400 font-bold text-[10px] uppercase shrink-0">
                    THEN
                  </div>
                  <span className="text-foreground">
                    Send WhatsApp urgent countdown reminder with 1-click meeting join URL
                  </span>
                </div>

                {/* Conditional Branching */}
                <div className="p-3.5 rounded-xl bg-amber-500/5 border border-amber-500/30 space-y-2">
                  <div className="flex items-center gap-2 text-amber-500 font-bold text-[11px]">
                    <GitBranch className="h-3.5 w-3.5" />
                    AFTER EVENT BRANCHING
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
                    <div className="p-2.5 rounded-lg bg-card border border-border">
                      <strong className="text-emerald-400 block mb-0.5">IF ATTENDED &gt; 30 MINS:</strong>
                      <span className="text-muted-foreground">
                        Send exclusive ₹499 founding batch discount coupon code + 24hr expiration warning.
                      </span>
                    </div>
                    <div className="p-2.5 rounded-lg bg-card border border-border">
                      <strong className="text-rose-400 block mb-0.5">IF ABSENT:</strong>
                      <span className="text-muted-foreground">
                        Send recording highlights link and offer seat in upcoming cohort.
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Workflow 2: Abandoned Checkout Follow-up (Section 30) */}
          <div className="p-5 sm:p-6 rounded-2xl border border-border bg-card space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <h3 className="text-base font-bold text-foreground">
                  Workflow: Abandoned Cart Follow-up (4-Hour Window)
                </h3>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 uppercase font-semibold">
                Enabled
              </span>
            </div>

            <div className="space-y-3 font-mono text-xs">
              <div className="p-3 rounded-xl bg-muted/40 border border-border/80 flex items-center gap-3">
                <div className="p-1.5 rounded-lg bg-amber-500/10 text-amber-500 border border-amber-500/20 font-bold shrink-0">
                  WHEN
                </div>
                <div>
                  <span className="font-semibold text-foreground">
                    Student initiates checkout (₹499)
                  </span>
                  <span className="text-muted-foreground block text-[11px]">
                    Event: checkout_started
                  </span>
                </div>
              </div>

              <div className="ml-6 pl-4 border-l-2 border-border/80 space-y-2">
                <div className="p-3 rounded-xl bg-card border border-border/80 flex items-center gap-3">
                  <div className="p-1 rounded bg-zinc-500/10 text-zinc-400 font-bold text-[10px] uppercase shrink-0">
                    WAIT
                  </div>
                  <span className="text-muted-foreground">Wait 4 hours</span>
                </div>

                <div className="p-3 rounded-xl bg-card border border-border/80 flex items-center gap-3">
                  <div className="p-1 rounded bg-amber-500/10 text-amber-500 font-bold text-[10px] uppercase shrink-0">
                    IF NOT PAID
                  </div>
                  <span className="text-foreground">
                    Automatically create Urgent Follow-up CRM task for assigned manager & send reminder WhatsApp.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === "templates" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {templates.map((tpl) => (
            <div
              key={tpl.id}
              className="p-5 rounded-2xl border border-border bg-card flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-amber-500/10 text-amber-500 border border-amber-500/30">
                      {tpl.channel}
                    </span>
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-muted text-muted-foreground border border-border">
                      {tpl.category}
                    </span>
                  </div>
                  <button
                    onClick={() => handleCopy(tpl.body, tpl.id)}
                    className="p-1 rounded text-muted-foreground hover:text-foreground cursor-pointer"
                    title="Copy message"
                  >
                    {copiedId === tpl.id ? (
                      <Check className="h-4 w-4 text-emerald-500" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>

                <h4 className="text-sm font-bold text-foreground">
                  {tpl.name}
                </h4>

                {tpl.subject && (
                  <div className="text-xs font-semibold text-muted-foreground">
                    Subject: {tpl.subject}
                  </div>
                )}

                <div className="p-3 rounded-xl bg-muted/40 border border-border/70 text-xs font-mono whitespace-pre-wrap text-foreground">
                  {tpl.body}
                </div>
              </div>

              <div className="flex flex-wrap gap-1 pt-2 border-t border-border/60">
                {tpl.variables?.map((v) => (
                  <span
                    key={v}
                    className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-muted text-muted-foreground"
                  >
                    {`{{${v}}}`}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
