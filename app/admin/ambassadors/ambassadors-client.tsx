"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  UserPlus,
  Search,
  Copy,
  Check,
  Award,
  TrendingUp,
  DollarSign,
  Building2,
  Mail,
  Phone,
  ExternalLink,
  Shield,
  CreditCard,
  X,
  Filter,
  CheckCircle2,
  Clock,
  QrCode
} from "lucide-react";
import { GrowthHeader } from "@/components/growth-crm/growth-header";
import type { GrowthAmbassador, GrowthCollege } from "@/lib/growth-crm/types";

export function AmbassadorsClient({
  initialAmbassadors,
  colleges,
}: {
  initialAmbassadors: GrowthAmbassador[];
  colleges: GrowthCollege[];
}) {
  const [ambassadors, setAmbassadors] = useState<GrowthAmbassador[]>(initialAmbassadors);
  const [searchQuery, setSearchQuery] = useState("");
  const [tierFilter, setTierFilter] = useState("all");
  const [selectedAmbassador, setSelectedAmbassador] = useState<GrowthAmbassador | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredAmbassadors = useMemo(() => {
    return ambassadors.filter((a) => {
      const matchesSearch =
        searchQuery === "" ||
        a.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        a.ambassador_id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        a.referral_code.toLowerCase().includes(searchQuery.toLowerCase()) ||
        a.email.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesTier = tierFilter === "all" || a.commission_tier === tierFilter;
      return matchesSearch && matchesTier;
    });
  }, [ambassadors, searchQuery, tierFilter]);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6">
      <GrowthHeader
        title="Campus Ambassador CRM & Commission Engine"
        subtitle="Manage campus leaders, student representatives, unique referral codes, and automated tiered commission payouts."
      />

      {/* Multi-Tier Commission Engine Explainer Card (Section 18) */}
      <div className="p-5 sm:p-6 rounded-2xl border border-border bg-card space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-amber-500 font-bold">
              Configurable Incentive Engine
            </span>
            <h3 className="text-base font-semibold text-foreground">
              Ambassador Commission Tiers (Per ₹499 Early-Bird Sale)
            </h3>
          </div>
          <span className="text-xs font-mono text-muted-foreground">
            Server-Side Immutable Ledger
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-xs">
          <div className="p-3 rounded-xl border border-border/60 bg-muted/30">
            <div className="text-[10px] text-muted-foreground uppercase">Tier 1: Bronze</div>
            <div className="text-lg font-bold text-foreground">₹100 / sale</div>
            <div className="text-[11px] text-muted-foreground">1–10 sales</div>
          </div>
          <div className="p-3 rounded-xl border border-border/60 bg-muted/30">
            <div className="text-[10px] text-muted-foreground uppercase">Tier 2: Silver</div>
            <div className="text-lg font-bold text-foreground">₹125 / sale</div>
            <div className="text-[11px] text-muted-foreground">11–25 sales</div>
          </div>
          <div className="p-3 rounded-xl border border-border/60 bg-muted/30">
            <div className="text-[10px] text-muted-foreground uppercase">Tier 3: Gold Leader</div>
            <div className="text-lg font-bold text-amber-500">₹150 / sale</div>
            <div className="text-[11px] text-muted-foreground">26–50 sales</div>
          </div>
          <div className="p-3 rounded-xl border border-amber-500/40 bg-amber-500/10">
            <div className="text-[10px] text-amber-500 uppercase font-bold">Tier 4: Platinum</div>
            <div className="text-lg font-bold text-amber-500">₹175 / sale</div>
            <div className="text-[11px] text-muted-foreground">50+ sales milestone</div>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl border border-border bg-card">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name, ambassador ID, referral code..."
            className="w-full pl-9 pr-4 py-2 text-xs bg-muted/50 rounded-lg border border-border/80 outline-none focus:border-amber-500 text-foreground placeholder:text-muted-foreground"
          />
        </div>

        <div className="flex items-center gap-2">
          <select
            value={tierFilter}
            onChange={(e) => setTierFilter(e.target.value)}
            className="text-xs bg-muted/50 border border-border/80 rounded-lg px-3 py-2 text-foreground outline-none focus:border-amber-500 cursor-pointer"
          >
            <option value="all">All Tiers ({ambassadors.length})</option>
            <option value="tier_1">Bronze (Tier 1)</option>
            <option value="tier_2">Silver (Tier 2)</option>
            <option value="tier_3">Gold (Tier 3)</option>
            <option value="tier_4">Platinum (Tier 4)</option>
          </select>
        </div>
      </div>

      {/* Ambassadors Data Grid */}
      <div className="rounded-xl border border-border bg-card overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-muted/40 border-b border-border text-muted-foreground font-mono uppercase tracking-wider text-[11px]">
              <tr>
                <th className="py-3 px-4">Ambassador</th>
                <th className="py-3 px-4">College</th>
                <th className="py-3 px-4">Role & ID</th>
                <th className="py-3 px-4">Referral Code & Link</th>
                <th className="py-3 px-4">Tier</th>
                <th className="py-3 px-4">Paid Sales</th>
                <th className="py-3 px-4">Commission</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              {filteredAmbassadors.map((amb) => (
                <tr
                  key={amb.id}
                  onClick={() => setSelectedAmbassador(amb)}
                  className="hover:bg-muted/50 transition-colors cursor-pointer group"
                >
                  <td className="py-3.5 px-4">
                    <div className="font-semibold text-foreground group-hover:text-amber-500 transition-colors">
                      {amb.name}
                    </div>
                    <div className="text-[11px] text-muted-foreground font-mono">
                      {amb.phone}
                    </div>
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="font-medium text-foreground">
                      {amb.college?.short_name || "KLU"}
                    </div>
                    <div className="text-[11px] text-muted-foreground">
                      {amb.branch}
                    </div>
                  </td>
                  <td className="py-3.5 px-4 font-mono">
                    <div className="font-semibold text-foreground">
                      {amb.ambassador_id}
                    </div>
                    <span className="text-[10px] text-amber-500 uppercase">
                      {amb.role.replace(/_/g, " ")}
                    </span>
                  </td>
                  <td
                    className="py-3.5 px-4 font-mono text-[11px]"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="flex items-center gap-1.5">
                      <span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-500 border border-amber-500/30 font-bold">
                        {amb.referral_code}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopy(amb.referral_url, amb.id)}
                        className="p-1 rounded bg-muted hover:bg-border text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                        title="Copy referral link"
                      >
                        {copiedId === amb.id ? (
                          <Check className="h-3 w-3 text-emerald-500" />
                        ) : (
                          <Copy className="h-3 w-3" />
                        )}
                      </button>
                    </div>
                  </td>
                  <td className="py-3.5 px-4">
                    <span
                      className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded-full border ${
                        amb.commission_tier === "tier_4"
                          ? "bg-amber-500/20 text-amber-400 border-amber-500/40 font-bold"
                          : "bg-muted text-muted-foreground border-border"
                      }`}
                    >
                      {amb.commission_tier}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 font-mono font-bold text-foreground">
                    {amb.paid_students_count}
                  </td>
                  <td className="py-3.5 px-4 font-mono">
                    <div className="font-bold text-amber-500">
                      ₹{amb.commission_earned_inr?.toLocaleString()}
                    </div>
                    <div className="text-[10px] text-muted-foreground">
                      ₹{amb.commission_pending_inr?.toLocaleString()} pending
                    </div>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <button
                      type="button"
                      className="px-2.5 py-1 rounded bg-muted hover:bg-amber-500 hover:text-black text-muted-foreground font-medium transition-colors"
                    >
                      Inspect →
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Ambassador Profile Drawer (Section 16) */}
      {selectedAmbassador && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="w-full max-w-xl bg-card border-l border-border h-full flex flex-col shadow-2xl overflow-hidden animate-in slide-in-from-right duration-300">
            {/* Header */}
            <div className="p-5 border-b border-border flex items-center justify-between bg-muted/30">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-500 border border-amber-500/20 flex items-center justify-center font-bold text-base">
                  {selectedAmbassador.name[0]}
                </div>
                <div>
                  <h3 className="text-base font-semibold text-foreground">
                    {selectedAmbassador.name}
                  </h3>
                  <p className="text-xs text-muted-foreground font-mono">
                    {selectedAmbassador.ambassador_id} • {selectedAmbassador.college?.short_name} • Rank #{selectedAmbassador.campus_rank || 1}
                  </p>
                </div>
              </div>

              <button
                onClick={() => setSelectedAmbassador(null)}
                className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto p-5 space-y-6">
              {/* Referral Tooling */}
              <div className="p-4 rounded-xl border border-amber-500/30 bg-amber-500/5 space-y-3">
                <span className="text-[10px] font-mono uppercase tracking-widest text-amber-500 font-bold block">
                  Unique Attribution Artifacts
                </span>
                <div className="space-y-2">
                  <label className="text-[11px] text-muted-foreground block">
                    Campus Referral URL
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      readOnly
                      value={selectedAmbassador.referral_url}
                      className="flex-1 text-xs font-mono p-2 bg-card rounded-lg border border-border text-foreground outline-none"
                    />
                    <button
                      onClick={() => handleCopy(selectedAmbassador.referral_url, "url")}
                      className="px-3 py-2 rounded-lg bg-amber-500 text-black text-xs font-semibold cursor-pointer shrink-0"
                    >
                      {copiedId === "url" ? "Copied!" : "Copy URL"}
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs pt-1">
                  <span className="text-muted-foreground">Coupled Promo Code:</span>
                  <span className="font-mono font-bold text-amber-500 px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/20">
                    {selectedAmbassador.referral_code}
                  </span>
                </div>
              </div>

              {/* Performance Metrics (Section 16) */}
              <div className="space-y-3">
                <h4 className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                  Performance Ledger
                </h4>
                <div className="grid grid-cols-3 gap-3 text-center font-mono">
                  <div className="p-3 rounded-xl bg-muted/40 border border-border">
                    <div className="text-[10px] text-muted-foreground">Leads</div>
                    <div className="text-base font-bold text-foreground">
                      {selectedAmbassador.leads_count}
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-muted/40 border border-border">
                    <div className="text-[10px] text-muted-foreground">Registrations</div>
                    <div className="text-base font-bold text-foreground">
                      {selectedAmbassador.registrations_count}
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-muted/40 border border-border">
                    <div className="text-[10px] text-muted-foreground">Paid Students</div>
                    <div className="text-base font-bold text-emerald-500">
                      {selectedAmbassador.paid_students_count}
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-muted/40 border border-border">
                    <div className="text-[10px] text-muted-foreground">Conversion %</div>
                    <div className="text-base font-bold text-foreground">
                      {selectedAmbassador.conversion_rate}%
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-muted/40 border border-border">
                    <div className="text-[10px] text-muted-foreground">Gross Rev</div>
                    <div className="text-base font-bold text-foreground">
                      ₹{selectedAmbassador.total_revenue_inr?.toLocaleString()}
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30">
                    <div className="text-[10px] text-amber-500">Commission</div>
                    <div className="text-base font-bold text-amber-500">
                      ₹{selectedAmbassador.commission_earned_inr?.toLocaleString()}
                    </div>
                  </div>
                </div>
              </div>

              {/* Payout & Banking Ledger */}
              <div className="p-4 rounded-xl border border-border bg-muted/20 space-y-3">
                <h4 className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                  Disbursement & Banking Details
                </h4>
                <div className="space-y-1.5 text-xs font-mono">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">UPI ID:</span>
                    <span className="text-foreground font-semibold">
                      {selectedAmbassador.payment_details.upi_id || "rahul.varma@oksbi"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Account Holder:</span>
                    <span className="text-foreground">
                      {selectedAmbassador.payment_details.account_holder || selectedAmbassador.name}
                    </span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-border">
                    <span className="text-muted-foreground">Total Paid Out:</span>
                    <span className="text-emerald-500 font-bold">
                      ₹{selectedAmbassador.commission_paid_inr?.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Pending Payout:</span>
                    <span className="text-amber-500 font-bold">
                      ₹{selectedAmbassador.commission_pending_inr?.toLocaleString()}
                    </span>
                  </div>
                </div>

                <Link
                  href="/admin/rewards"
                  className="block text-center w-full py-2 rounded-lg bg-amber-500 hover:bg-amber-600 text-black text-xs font-semibold cursor-pointer"
                >
                  Manage Payout in Rewards Ledger →
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
