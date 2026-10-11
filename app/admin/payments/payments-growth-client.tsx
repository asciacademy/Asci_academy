"use client";

import { useState, useMemo } from "react";
import {
  CreditCard,
  Search,
  Plus,
  Download,
  Filter,
  CheckCircle2,
  Clock,
  XCircle,
  Tag,
  DollarSign,
  TrendingUp,
  Shield,
  UserCheck,
  AlertCircle,
  X
} from "lucide-react";
import { GrowthHeader } from "@/components/growth-crm/growth-header";
import { createGrowthCoupon } from "@/lib/growth-crm/actions";
import type {
  GrowthOrder,
  GrowthCoupon,
  GrowthOverviewMetrics,
  GrowthAmbassador,
  PaymentStatus,
} from "@/lib/growth-crm/types";

export function PaymentsGrowthClient({
  initialOrders,
  initialCoupons,
  metrics,
  ambassadors,
}: {
  initialOrders: GrowthOrder[];
  initialCoupons: GrowthCoupon[];
  metrics: GrowthOverviewMetrics;
  ambassadors: GrowthAmbassador[];
}) {
  const [orders, setOrders] = useState<GrowthOrder[]>(initialOrders);
  const [coupons, setCoupons] = useState<GrowthCoupon[]>(initialCoupons);
  const [activeTab, setActiveTab] = useState<"orders" | "coupons">("orders");
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [showCouponModal, setShowCouponModal] = useState(false);

  // New coupon form state
  const [newCouponCode, setNewCouponCode] = useState("");
  const [newDiscountType, setNewDiscountType] = useState<"flat" | "percentage">("flat");
  const [newDiscountValue, setNewDiscountValue] = useState(500);
  const [newMaxUses, setNewMaxUses] = useState(100);
  const [newAmbassadorId, setNewAmbassadorId] = useState("");

  const filteredOrders = useMemo(() => {
    return orders.filter((o) => {
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        searchQuery === "" ||
        o.order_id.toLowerCase().includes(q) ||
        o.student_name.toLowerCase().includes(q) ||
        o.student_email.toLowerCase().includes(q) ||
        o.student_phone.includes(q) ||
        o.coupon_code?.toLowerCase().includes(q) ||
        o.utr_number?.toLowerCase().includes(q);

      const matchesStatus =
        statusFilter === "all" || o.payment_status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [orders, searchQuery, statusFilter]);

  const handleCreateCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCouponCode.trim()) return;

    await createGrowthCoupon({
      code: newCouponCode,
      discountType: newDiscountType,
      discountValue: Number(newDiscountValue),
      maxUses: Number(newMaxUses),
      perUserLimit: 1,
      ambassadorId: newAmbassadorId || undefined,
    });

    const newC: GrowthCoupon = {
      id: `c-${Date.now()}`,
      code: newCouponCode.toUpperCase().trim(),
      discount_type: newDiscountType,
      discount_value: Number(newDiscountValue),
      max_uses: Number(newMaxUses),
      uses_count: 0,
      per_user_limit: 1,
      is_active: true,
      start_date: new Date().toISOString().split("T")[0],
      created_at: new Date().toISOString(),
    };

    setCoupons([newC, ...coupons]);
    setShowCouponModal(false);
    setNewCouponCode("");
  };

  const earlyBirdPercent = Math.round(
    (metrics.earlyBirdSold / metrics.earlyBirdTotal) * 100
  );

  return (
    <div className="space-y-6">
      <GrowthHeader
        title="Payment Orders, Early-Bird & Coupons"
        subtitle="Server-side order tracking, ₹499 early-bird campaign engine, promo coupons, and LMS enrollment triggers."
      />

      {/* Early-Bird Founding Batch Engine Banner (Section 25) */}
      <div className="p-5 sm:p-6 rounded-2xl border border-amber-500/30 bg-gradient-to-r from-amber-500/10 via-card to-card space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono uppercase tracking-widest text-amber-500 font-bold">
                Automated Early-Bird Scarcity Engine
              </span>
              <span className="text-[10px] font-mono bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded">
                Active Offer
              </span>
            </div>
            <h3 className="text-xl font-bold text-foreground">
              Python Full Stack Founding Batch • ₹499 Offer
            </h3>
            <p className="text-xs text-muted-foreground max-w-xl">
              Regular Price: <del>₹999</del> → Early Bird: <strong>₹499</strong>. The system will
              automatically close enrollment when 100 seats are reached.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 font-mono text-center shrink-0">
            <div className="p-2.5 rounded-xl bg-card border border-border">
              <div className="text-[10px] text-muted-foreground uppercase">Target Seats</div>
              <div className="text-base font-bold text-foreground">{metrics.earlyBirdTotal}</div>
            </div>
            <div className="p-2.5 rounded-xl bg-card border border-border">
              <div className="text-[10px] text-muted-foreground uppercase">Sold</div>
              <div className="text-base font-bold text-amber-500">{metrics.earlyBirdSold}</div>
            </div>
            <div className="p-2.5 rounded-xl bg-card border border-border">
              <div className="text-[10px] text-muted-foreground uppercase">Remaining</div>
              <div className="text-base font-bold text-emerald-500">
                {metrics.earlyBirdTotal - metrics.earlyBirdSold}
              </div>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-black/20 h-2 rounded-full overflow-hidden">
          <div
            className="bg-amber-500 h-full rounded-full transition-all"
            style={{ width: `${earlyBirdPercent}%` }}
          />
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center justify-between border-b border-border pb-2">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab("orders")}
            className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
              activeTab === "orders"
                ? "bg-amber-500 text-black shadow-xs"
                : "text-muted-foreground hover:text-foreground hover:bg-muted"
            }`}
          >
            Orders Ledger ({orders.length})
          </button>
          <button
            onClick={() => setActiveTab("coupons")}
            className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
              activeTab === "coupons"
                ? "bg-amber-500 text-black shadow-xs"
                : "text-muted-foreground hover:text-foreground hover:bg-muted"
            }`}
          >
            Coupons & Promos ({coupons.length})
          </button>
        </div>

        {activeTab === "coupons" && (
          <button
            onClick={() => setShowCouponModal(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-black text-xs font-semibold cursor-pointer shadow-xs"
          >
            <Plus className="h-3.5 w-3.5" />
            Create Coupon
          </button>
        )}
      </div>

      {activeTab === "orders" ? (
        <div className="space-y-4">
          {/* Filters */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl border border-border bg-card">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by order ID, student, UTR number..."
                className="w-full pl-9 pr-4 py-2 text-xs bg-muted/50 rounded-lg border border-border/80 outline-none focus:border-amber-500 text-foreground placeholder:text-muted-foreground"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="text-xs bg-muted/50 border border-border/80 rounded-lg px-3 py-2 text-foreground outline-none focus:border-amber-500 cursor-pointer"
            >
              <option value="all">All Payment Statuses</option>
              <option value="paid">Paid</option>
              <option value="pending">Pending</option>
              <option value="failed">Failed</option>
              <option value="refunded">Refunded</option>
            </select>
          </div>

          {/* Orders Table */}
          <div className="rounded-xl border border-border bg-card overflow-hidden shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-muted/40 border-b border-border text-muted-foreground font-mono uppercase tracking-wider text-[11px]">
                  <tr>
                    <th className="py-3 px-4">Order ID & Date</th>
                    <th className="py-3 px-4">Student</th>
                    <th className="py-3 px-4">Course</th>
                    <th className="py-3 px-4">Amount Paid</th>
                    <th className="py-3 px-4">Coupon Applied</th>
                    <th className="py-3 px-4">Gateway & UTR</th>
                    <th className="py-3 px-4 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/60">
                  {filteredOrders.map((ord) => (
                    <tr key={ord.id} className="hover:bg-muted/50 transition-colors">
                      <td className="py-3.5 px-4 font-mono">
                        <div className="font-bold text-foreground">{ord.order_id}</div>
                        <div className="text-[10px] text-muted-foreground">
                          {new Date(ord.paid_at || ord.created_at).toLocaleDateString()}
                        </div>
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="font-semibold text-foreground">
                          {ord.student_name}
                        </div>
                        <div className="text-[11px] text-muted-foreground font-mono">
                          {ord.student_phone}
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-muted-foreground">
                        {ord.course_title}
                      </td>
                      <td className="py-3.5 px-4 font-mono font-bold text-amber-500">
                        ₹{ord.amount_inr}
                        {ord.is_early_bird && (
                          <span className="block text-[10px] text-emerald-500 font-normal">
                            Early-Bird Tier
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 px-4 font-mono text-[11px]">
                        {ord.coupon_code ? (
                          <span className="px-2 py-0.5 rounded bg-muted text-foreground border border-border">
                            {ord.coupon_code}
                          </span>
                        ) : (
                          <span className="text-muted-foreground">—</span>
                        )}
                      </td>
                      <td className="py-3.5 px-4 font-mono text-[11px]">
                        <span className="text-foreground uppercase">{ord.payment_gateway}</span>
                        {ord.utr_number && (
                          <span className="block text-[10px] text-muted-foreground">
                            {ord.utr_number}
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <span
                          className={`inline-flex items-center gap-1 text-[10px] font-mono uppercase px-2 py-0.5 rounded-full border ${
                            ord.payment_status === "paid"
                              ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                              : "bg-muted text-muted-foreground border-border"
                          }`}
                        >
                          <CheckCircle2 className="h-3 w-3" />
                          {ord.payment_status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : (
        /* Coupons List */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {coupons.map((c) => (
            <div
              key={c.id}
              className="p-5 rounded-2xl border border-border bg-card space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono font-bold text-base text-amber-500 px-2.5 py-1 rounded bg-amber-500/10 border border-amber-500/30">
                  {c.code}
                </span>
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  Active
                </span>
              </div>

              <div className="text-xs text-muted-foreground space-y-1">
                <div>
                  Discount:{" "}
                  <strong className="text-foreground font-mono">
                    {c.discount_type === "flat" ? `₹${c.discount_value} OFF` : `${c.discount_value}% OFF`}
                  </strong>
                </div>
                <div>
                  Redemptions:{" "}
                  <strong className="text-foreground font-mono">
                    {c.uses_count} / {c.max_uses} uses
                  </strong>
                </div>
              </div>

              <div className="w-full bg-black/20 h-1.5 rounded-full overflow-hidden">
                <div
                  className="bg-amber-500 h-full rounded-full"
                  style={{ width: `${Math.min(100, Math.round((c.uses_count / c.max_uses) * 100))}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Create Coupon Modal */}
      {showCouponModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="w-full max-w-md bg-card border border-border rounded-2xl shadow-2xl p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <h3 className="text-base font-bold text-foreground">
                Create Promotional Coupon
              </h3>
              <button
                onClick={() => setShowCouponModal(false)}
                className="p-1 rounded-md text-muted-foreground hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleCreateCoupon} className="space-y-3 text-xs">
              <div>
                <label className="text-muted-foreground block mb-1">Coupon Code</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. ASCI-KLU-NEW"
                  value={newCouponCode}
                  onChange={(e) => setNewCouponCode(e.target.value)}
                  className="w-full p-2.5 rounded-lg border border-border bg-muted/40 font-mono text-foreground uppercase outline-none focus:border-amber-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-muted-foreground block mb-1">Discount Type</label>
                  <select
                    value={newDiscountType}
                    onChange={(e) => setNewDiscountType(e.target.value as any)}
                    className="w-full p-2.5 rounded-lg border border-border bg-muted/40 text-foreground outline-none focus:border-amber-500"
                  >
                    <option value="flat">Flat (₹)</option>
                    <option value="percentage">Percentage (%)</option>
                  </select>
                </div>
                <div>
                  <label className="text-muted-foreground block mb-1">Value</label>
                  <input
                    type="number"
                    value={newDiscountValue}
                    onChange={(e) => setNewDiscountValue(Number(e.target.value))}
                    className="w-full p-2.5 rounded-lg border border-border bg-muted/40 text-foreground outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div>
                <label className="text-muted-foreground block mb-1">Max Uses</label>
                <input
                  type="number"
                  value={newMaxUses}
                  onChange={(e) => setNewMaxUses(Number(e.target.value))}
                  className="w-full p-2.5 rounded-lg border border-border bg-muted/40 text-foreground outline-none focus:border-amber-500"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowCouponModal(false)}
                  className="px-3 py-2 rounded-lg bg-muted text-muted-foreground hover:text-foreground"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-600 text-black font-semibold cursor-pointer"
                >
                  Create Coupon
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
