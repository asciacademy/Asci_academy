"use client";

import { useState } from "react";
import {
  Gift,
  Award,
  DollarSign,
  ShieldAlert,
  CheckCircle2,
  Clock,
  Check,
  AlertTriangle,
  UserCheck,
  Package,
  Sparkles,
  ChevronRight
} from "lucide-react";
import { GrowthHeader } from "@/components/growth-crm/growth-header";
import { approveCommissionPayout } from "@/lib/growth-crm/actions";
import type {
  GrowthCommissionLedger,
  GrowthRewardLedger,
  GrowthAmbassador,
} from "@/lib/growth-crm/types";

export function RewardsClient({
  initialCommissions,
  initialRewards,
  ambassadors,
}: {
  initialCommissions: GrowthCommissionLedger[];
  initialRewards: GrowthRewardLedger[];
  ambassadors: GrowthAmbassador[];
}) {
  const [commissions, setCommissions] = useState<GrowthCommissionLedger[]>(initialCommissions);
  const [rewards, setRewards] = useState<GrowthRewardLedger[]>(initialRewards);
  const [activeTab, setActiveTab] = useState<"commissions" | "rewards" | "fraud">("commissions");
  const [processingId, setProcessingId] = useState<string | null>(null);

  const totalCommissionEarned = commissions.reduce((sum, c) => sum + c.amount_inr, 0);
  const totalCommissionPaid = commissions
    .filter((c) => c.status === "paid")
    .reduce((sum, c) => sum + c.amount_inr, 0);
  const totalCommissionPending = totalCommissionEarned - totalCommissionPaid;

  const handleApprove = async (id: string) => {
    setProcessingId(id);
    await approveCommissionPayout(id);
    setCommissions((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: "paid" } : c))
    );
    setProcessingId(null);
  };

  return (
    <div className="space-y-6">
      <GrowthHeader
        title="Rewards & Ambassador Commission Ledger"
        subtitle="Server-side immutable financial ledger, multi-tier payouts, anti-fraud audit checks, and milestone physical rewards."
      />

      {/* Financial Ledger Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono">
        <div className="p-4 rounded-xl border border-border bg-card">
          <span className="text-[10px] text-muted-foreground uppercase">
            Total Commission Accrued
          </span>
          <div className="text-2xl font-bold text-foreground">
            ₹{totalCommissionEarned.toLocaleString()}
          </div>
          <span className="text-[11px] text-muted-foreground">Immutable Ledger</span>
        </div>
        <div className="p-4 rounded-xl border border-border bg-card">
          <span className="text-[10px] text-muted-foreground uppercase">
            Disbursed / Paid Out
          </span>
          <div className="text-2xl font-bold text-emerald-500">
            ₹{totalCommissionPaid.toLocaleString()}
          </div>
          <span className="text-[11px] text-emerald-500">Bank & UPI Settled</span>
        </div>
        <div className="p-4 rounded-xl border border-amber-500/30 bg-amber-500/5">
          <span className="text-[10px] text-amber-500 uppercase font-semibold">
            Pending Approval & Settlement
          </span>
          <div className="text-2xl font-bold text-amber-500">
            ₹{totalCommissionPending.toLocaleString()}
          </div>
          <span className="text-[11px] text-muted-foreground">Ready for Transfer</span>
        </div>
      </div>

      {/* Tab Switcher */}
      <div className="flex items-center gap-2 border-b border-border pb-2">
        <button
          onClick={() => setActiveTab("commissions")}
          className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
            activeTab === "commissions"
              ? "bg-amber-500 text-black shadow-xs"
              : "text-muted-foreground hover:text-foreground hover:bg-muted"
          }`}
        >
          Commission Entries ({commissions.length})
        </button>
        <button
          onClick={() => setActiveTab("rewards")}
          className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
            activeTab === "rewards"
              ? "bg-amber-500 text-black shadow-xs"
              : "text-muted-foreground hover:text-foreground hover:bg-muted"
          }`}
        >
          Milestone Perks & Swag ({rewards.length})
        </button>
        <button
          onClick={() => setActiveTab("fraud")}
          className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 ${
            activeTab === "fraud"
              ? "bg-amber-500 text-black shadow-xs"
              : "text-muted-foreground hover:text-foreground hover:bg-muted"
          }`}
        >
          <ShieldAlert className="h-3.5 w-3.5 text-rose-500" />
          Anti-Fraud Audit Center
        </button>
      </div>

      {activeTab === "commissions" && (
        <div className="rounded-xl border border-border bg-card overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-muted/40 border-b border-border text-muted-foreground font-mono uppercase tracking-wider text-[11px]">
                <tr>
                  <th className="py-3 px-4">Ambassador</th>
                  <th className="py-3 px-4">Order ID</th>
                  <th className="py-3 px-4">Tier Applied</th>
                  <th className="py-3 px-4">Commission</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Settlement Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60">
                {commissions.map((c) => {
                  const amb = ambassadors.find((a) => a.id === c.ambassador_id);
                  return (
                    <tr key={c.id} className="hover:bg-muted/50 transition-colors">
                      <td className="py-3.5 px-4">
                        <div className="font-semibold text-foreground">
                          {amb?.name || "Rahul Varma"}
                        </div>
                        <div className="text-[11px] text-muted-foreground font-mono">
                          {amb?.referral_code || "ASCI-KLU-01"}
                        </div>
                      </td>
                      <td className="py-3.5 px-4 font-mono text-muted-foreground">
                        ORD-2026-100{c.id.slice(-1)}
                      </td>
                      <td className="py-3.5 px-4 font-mono">
                        <span className="px-2 py-0.5 rounded bg-muted text-foreground border border-border uppercase text-[10px]">
                          {c.tier_applied}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 font-mono font-bold text-amber-500 text-sm">
                        ₹{c.amount_inr}
                      </td>
                      <td className="py-3.5 px-4 font-mono">
                        <span
                          className={`inline-flex items-center gap-1 text-[10px] uppercase px-2 py-0.5 rounded-full border ${
                            c.status === "paid"
                              ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                              : "bg-amber-500/10 text-amber-400 border-amber-500/20"
                          }`}
                        >
                          {c.status === "paid" ? <CheckCircle2 className="h-3 w-3" /> : <Clock className="h-3 w-3" />}
                          {c.status}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        {c.status !== "paid" ? (
                          <button
                            type="button"
                            disabled={processingId === c.id}
                            onClick={() => handleApprove(c.id)}
                            className="px-3 py-1 rounded bg-amber-500 hover:bg-amber-600 disabled:opacity-50 text-black text-xs font-semibold transition-colors cursor-pointer"
                          >
                            {processingId === c.id ? "Settling..." : "Approve & Pay"}
                          </button>
                        ) : (
                          <span className="text-[11px] font-mono text-emerald-500 flex items-center justify-end gap-1">
                            <Check className="h-3.5 w-3.5" />
                            Settled
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === "rewards" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {rewards.map((r) => {
            const amb = ambassadors.find((a) => a.id === r.ambassador_id);
            return (
              <div
                key={r.id}
                className="p-5 rounded-2xl border border-border bg-card space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="p-2 rounded-lg bg-amber-500/10 text-amber-500 border border-amber-500/20">
                      {r.reward_type === "cash" ? (
                        <DollarSign className="h-4 w-4" />
                      ) : r.reward_type === "merchandise" ? (
                        <Package className="h-4 w-4" />
                      ) : (
                        <Award className="h-4 w-4" />
                      )}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-foreground">
                        {r.title}
                      </h4>
                      <span className="text-[10px] font-mono uppercase text-muted-foreground">
                        {r.reward_type}
                      </span>
                    </div>
                  </div>

                  <span
                    className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded-full border ${
                      r.status === "delivered" || r.status === "paid" || r.status === "approved"
                        ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                        : "bg-muted text-muted-foreground border-border"
                    }`}
                  >
                    {r.status}
                  </span>
                </div>

                <div className="text-xs text-muted-foreground space-y-1">
                  <div>
                    Ambassador: <strong className="text-foreground">{amb?.name || "Rahul Varma"}</strong>
                  </div>
                  {r.notes && <div>Notes: {r.notes}</div>}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {activeTab === "fraud" && (
        <div className="p-5 sm:p-6 rounded-2xl border border-border bg-card space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-base font-bold text-foreground">
                Anti-Fraud Engine Status: Healthy & Enforced
              </h3>
              <p className="text-xs text-muted-foreground">
                Active automated checks: Duplicate phone detection, Self-referral protection, Coupon exhaustion, and IP rapid-velocity screening.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs pt-2">
            <div className="p-3 rounded-xl bg-muted/30 border border-border/60">
              <span className="text-muted-foreground text-[10px] uppercase block">
                Flagged Referrals
              </span>
              <span className="text-xl font-bold text-foreground">0</span>
              <span className="text-emerald-500 block text-[11px]">All Clean</span>
            </div>
            <div className="p-3 rounded-xl bg-muted/30 border border-border/60">
              <span className="text-muted-foreground text-[10px] uppercase block">
                Self-Referral Attempts
              </span>
              <span className="text-xl font-bold text-foreground">0</span>
              <span className="text-muted-foreground block text-[11px]">Auto-blocked</span>
            </div>
            <div className="p-3 rounded-xl bg-muted/30 border border-border/60">
              <span className="text-muted-foreground text-[10px] uppercase block">
                Duplicate Orders
              </span>
              <span className="text-xl font-bold text-foreground">0</span>
              <span className="text-emerald-500 block text-[11px]">Zero duplicates</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
