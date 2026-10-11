"use client";

import { useState } from "react";
import {
  Settings,
  Shield,
  Save,
  Check,
  Clock,
  DollarSign,
  AlertTriangle,
  Sparkles
} from "lucide-react";
import { GrowthHeader } from "@/components/growth-crm/growth-header";

export function SettingsClient() {
  const [attributionDays, setAttributionDays] = useState(30);
  const [earlyBirdSeats, setEarlyBirdSeats] = useState(100);
  const [tier1Comm, setTier1Comm] = useState(100);
  const [tier2Comm, setTier2Comm] = useState(125);
  const [tier3Comm, setTier3Comm] = useState(150);
  const [tier4Comm, setTier4Comm] = useState(175);
  const [blockSelfReferral, setBlockSelfReferral] = useState(true);
  const [blockDuplicatePhone, setBlockDuplicatePhone] = useState(true);
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="space-y-6">
      <GrowthHeader
        title="Growth OS Settings & Engine Rules"
        subtitle="Configure attribution persistence windows, commission brackets, early-bird limits, and fraud thresholds."
      />

      <form onSubmit={handleSave} className="space-y-6 max-w-3xl">
        {/* Attribution Engine (Section 17) */}
        <div className="p-5 sm:p-6 rounded-2xl border border-border bg-card space-y-4">
          <div className="flex items-center gap-2">
            <Clock className="h-5 w-5 text-amber-500" />
            <h3 className="text-base font-bold text-foreground">
              Referral Attribution Persistence Window
            </h3>
          </div>
          <p className="text-xs text-muted-foreground">
            Configure how long peer and campus ambassador referrals persist in student sessions before expiring. Default is 30 days.
          </p>

          <div className="flex items-center gap-3">
            <input
              type="number"
              min={1}
              max={180}
              value={attributionDays}
              onChange={(e) => setAttributionDays(Number(e.target.value))}
              className="w-24 p-2 text-xs font-mono rounded-lg border border-border bg-muted/40 text-foreground outline-none focus:border-amber-500"
            />
            <span className="text-xs text-muted-foreground font-mono">
              Days (Cookie & LocalStorage Attribution Expiry)
            </span>
          </div>
        </div>

        {/* Early-Bird Founding Batch Engine (Section 25) */}
        <div className="p-5 sm:p-6 rounded-2xl border border-border bg-card space-y-4">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-amber-500" />
            <h3 className="text-base font-bold text-foreground">
              Early-Bird Founding Batch Seat Limit
            </h3>
          </div>
          <p className="text-xs text-muted-foreground">
            Once total sales reach this quota, the ₹499 price tier automatically locks and returns to the standard ₹999 fee.
          </p>

          <div className="flex items-center gap-3">
            <input
              type="number"
              min={10}
              max={1000}
              value={earlyBirdSeats}
              onChange={(e) => setEarlyBirdSeats(Number(e.target.value))}
              className="w-24 p-2 text-xs font-mono rounded-lg border border-border bg-muted/40 text-foreground outline-none focus:border-amber-500"
            />
            <span className="text-xs text-muted-foreground font-mono">
              Maximum Founding Seats (Current Sold: 67)
            </span>
          </div>
        </div>

        {/* Commission Brackets (Section 18) */}
        <div className="p-5 sm:p-6 rounded-2xl border border-border bg-card space-y-4">
          <div className="flex items-center gap-2">
            <DollarSign className="h-5 w-5 text-amber-500" />
            <h3 className="text-base font-bold text-foreground">
              Ambassador Commission Amounts (INR per Sale)
            </h3>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
            <div>
              <label className="text-muted-foreground block mb-1">Tier 1: 1–10 sales</label>
              <div className="flex items-center gap-1">
                <span className="text-muted-foreground">₹</span>
                <input
                  type="number"
                  value={tier1Comm}
                  onChange={(e) => setTier1Comm(Number(e.target.value))}
                  className="w-full p-2 rounded-lg border border-border bg-muted/40 text-foreground outline-none"
                />
              </div>
            </div>

            <div>
              <label className="text-muted-foreground block mb-1">Tier 2: 11–25 sales</label>
              <div className="flex items-center gap-1">
                <span className="text-muted-foreground">₹</span>
                <input
                  type="number"
                  value={tier2Comm}
                  onChange={(e) => setTier2Comm(Number(e.target.value))}
                  className="w-full p-2 rounded-lg border border-border bg-muted/40 text-foreground outline-none"
                />
              </div>
            </div>

            <div>
              <label className="text-muted-foreground block mb-1">Tier 3: 26–50 sales</label>
              <div className="flex items-center gap-1">
                <span className="text-muted-foreground">₹</span>
                <input
                  type="number"
                  value={tier3Comm}
                  onChange={(e) => setTier3Comm(Number(e.target.value))}
                  className="w-full p-2 rounded-lg border border-border bg-muted/40 text-foreground outline-none"
                />
              </div>
            </div>

            <div>
              <label className="text-muted-foreground block mb-1">Tier 4: 50+ sales</label>
              <div className="flex items-center gap-1">
                <span className="text-amber-500 font-bold">₹</span>
                <input
                  type="number"
                  value={tier4Comm}
                  onChange={(e) => setTier4Comm(Number(e.target.value))}
                  className="w-full p-2 rounded-lg border border-amber-500/40 bg-amber-500/10 text-amber-500 font-bold outline-none"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Anti-Fraud Rules (Section 40) */}
        <div className="p-5 sm:p-6 rounded-2xl border border-border bg-card space-y-4">
          <div className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-amber-500" />
            <h3 className="text-base font-bold text-foreground">
              Anti-Fraud & Integrity Verification Rules
            </h3>
          </div>

          <div className="space-y-3 text-xs">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={blockSelfReferral}
                onChange={(e) => setBlockSelfReferral(e.target.checked)}
                className="w-4 h-4 rounded text-amber-500 accent-amber-500"
              />
              <span className="text-foreground">
                Block Self-Referrals (Flag orders where student email or phone matches ambassador records)
              </span>
            </label>

            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={blockDuplicatePhone}
                onChange={(e) => setBlockDuplicatePhone(e.target.checked)}
                className="w-4 h-4 rounded text-amber-500 accent-amber-500"
              />
              <span className="text-foreground">
                Detect Duplicate Student Phones across multiple coupon codes
              </span>
            </label>
          </div>
        </div>

        {/* Submit */}
        <div className="flex items-center gap-3">
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-black text-xs font-semibold shadow-xs cursor-pointer transition-colors"
          >
            <Save className="h-4 w-4" />
            Save Growth OS Configuration
          </button>
          {saved && (
            <span className="text-xs text-emerald-500 font-mono flex items-center gap-1">
              <Check className="h-4 w-4" />
              Settings updated successfully!
            </span>
          )}
        </div>
      </form>
    </div>
  );
}
