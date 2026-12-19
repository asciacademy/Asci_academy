"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Award,
  DollarSign,
  TrendingUp,
  Copy,
  Check,
  Share2,
  Users,
  MessageSquare,
  Download,
  QrCode,
  Sparkles,
  ExternalLink,
  ChevronRight,
  ShieldCheck,
  Building2,
  FileText
} from "lucide-react";
import type {
  GrowthAmbassador,
  GrowthLead,
  GrowthCampaign,
} from "@/lib/growth-crm/types";

export function AmbassadorPortalClient({
  ambassadors,
  allLeads,
  campaigns,
}: {
  ambassadors: GrowthAmbassador[];
  allLeads: GrowthLead[];
  campaigns: GrowthCampaign[];
}) {
  // Current active ambassador (defaults to Rahul Varma, KLU)
  const [currentAmbassadorId, setCurrentAmbassadorId] = useState(
    ambassadors[0]?.id || ""
  );
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedPitch, setCopiedPitch] = useState(false);
  const [activeTab, setActiveTab] = useState<"overview" | "assets" | "leads">("overview");

  const amb = ambassadors.find((a) => a.id === currentAmbassadorId) || ambassadors[0];

  // Isolated leads: Ambassador can ONLY see their attributed leads (Section 6 & 38)
  const myLeads = allLeads.filter(
    (l) => l.ambassador_id === amb?.id || l.referral_code === amb?.referral_code
  );

  const handleCopy = (text: string, type: "link" | "code" | "pitch") => {
    navigator.clipboard.writeText(text);
    if (type === "link") {
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } else if (type === "code") {
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    } else {
      setCopiedPitch(true);
      setTimeout(() => setCopiedPitch(false), 2000);
    }
  };

  if (!amb) return null;

  const whatsappPitchText = `🚀 Hey friends! ASCI Academy is organizing a FREE Live Python Full-Stack & System Design Masterclass this Saturday.\n\n✨ Register free and get exclusive ₹499 Founding Batch early-bird access using my campus link:\n${amb.referral_url}\nCoupon Code: ${amb.referral_code}`;

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#151515] pb-20 font-sans">
      {/* Top Mobile Bar */}
      <header className="border-b border-[#E7E7E3] bg-white sticky top-0 z-40 px-4 py-3">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <div>
            <span className="text-[10px] font-mono uppercase text-amber-600 font-bold block">
              Ambassador Mobile OS
            </span>
            <h1 className="text-sm font-bold text-[#151515]">
              {amb.name} ({amb.college?.short_name || "Campus"})
            </h1>
          </div>

          {/* Quick Ambassador Switcher for pair-programming / testing demo */}
          <select
            value={currentAmbassadorId}
            onChange={(e) => setCurrentAmbassadorId(e.target.value)}
            className="text-xs bg-[#F7F7F5] border border-[#D8D8D3] rounded-lg px-2 py-1 text-[#151515] outline-none"
          >
            {ambassadors.map((a) => (
              <option key={a.id} value={a.id}>
                {a.name} ({a.college?.short_name})
              </option>
            ))}
          </select>
        </div>
      </header>

      <main className="max-w-2xl mx-auto p-4 sm:p-6 space-y-5">
        {/* Campus Rank & Tier Banner */}
        <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-500/10 via-[#F7F7F5] to-white border border-amber-500/30 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500 text-black font-bold font-mono flex items-center justify-center text-sm shadow-xs">
              #{amb.campus_rank || 1}
            </div>
            <div>
              <div className="text-xs font-bold text-[#151515]">
                {amb.college?.short_name} Campus Leader
              </div>
              <div className="text-[11px] text-[#666666] font-mono">
                Tier: {amb.commission_tier.replace(/_/g, " ").toUpperCase()} (₹175 / sale)
              </div>
            </div>
          </div>

          <span className="text-[10px] font-mono px-2 py-1 rounded bg-amber-500/20 text-amber-700 font-bold border border-amber-500/30">
            Leaderboard #1
          </span>
        </div>

        {/* Unique Referral Card (Section 17) */}
        <div className="p-5 rounded-2xl bg-white border border-[#E7E7E3] shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono uppercase text-[#666666] font-semibold">
              Your Referral Attribution Link
            </span>
            <span className="text-[10px] font-mono text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
              30-Day Window Active
            </span>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="text"
              readOnly
              value={amb.referral_url}
              className="flex-1 text-xs font-mono p-2.5 rounded-xl bg-[#F7F7F5] border border-[#E7E7E3] text-[#151515] outline-none"
            />
            <button
              onClick={() => handleCopy(amb.referral_url, "link")}
              className="px-3.5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-black text-xs font-semibold shrink-0 cursor-pointer shadow-xs transition-colors"
            >
              {copiedLink ? "Copied!" : "Copy"}
            </button>
          </div>

          <div className="flex items-center justify-between pt-1 text-xs">
            <span className="text-[#666666]">Unique Promo Coupon:</span>
            <button
              onClick={() => handleCopy(amb.referral_code, "code")}
              className="font-mono font-bold text-amber-700 px-2 py-0.5 rounded bg-amber-50 border border-amber-200 hover:bg-amber-100 transition-colors"
            >
              {copiedCode ? "Copied Code!" : amb.referral_code}
            </button>
          </div>
        </div>

        {/* Personal Performance Metrics (Section 16) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-center">
          <div className="p-3.5 rounded-xl bg-white border border-[#E7E7E3]">
            <span className="text-[10px] text-[#666666] uppercase block">Leads</span>
            <span className="text-xl font-bold text-[#151515]">{amb.leads_count}</span>
          </div>
          <div className="p-3.5 rounded-xl bg-white border border-[#E7E7E3]">
            <span className="text-[10px] text-[#666666] uppercase block">Paid Students</span>
            <span className="text-xl font-bold text-emerald-600">
              {amb.paid_students_count}
            </span>
          </div>
          <div className="p-3.5 rounded-xl bg-white border border-[#E7E7E3]">
            <span className="text-[10px] text-[#666666] uppercase block">Total Earned</span>
            <span className="text-xl font-bold text-amber-600">
              ₹{amb.commission_earned_inr?.toLocaleString()}
            </span>
          </div>
          <div className="p-3.5 rounded-xl bg-white border border-[#E7E7E3]">
            <span className="text-[10px] text-[#666666] uppercase block">Pending Payout</span>
            <span className="text-xl font-bold text-[#151515]">
              ₹{amb.commission_pending_inr?.toLocaleString()}
            </span>
          </div>
        </div>

        {/* 1-Click WhatsApp Share Pitch */}
        <div className="p-5 rounded-2xl bg-emerald-50/50 border border-emerald-200 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MessageSquare className="h-4 w-4 text-emerald-600" />
              <h3 className="text-xs font-bold text-[#151515] uppercase tracking-wider font-mono">
                Ready-to-Post WhatsApp Pitch
              </h3>
            </div>
            <button
              onClick={() => handleCopy(whatsappPitchText, "pitch")}
              className="text-[11px] font-mono text-emerald-700 hover:underline"
            >
              {copiedPitch ? "Copied!" : "Copy Text"}
            </button>
          </div>

          <div className="p-3 rounded-xl bg-white border border-emerald-100 text-xs text-[#151515] whitespace-pre-wrap font-sans leading-relaxed">
            {whatsappPitchText}
          </div>

          <a
            href={`https://api.whatsapp.com/send?text=${encodeURIComponent(whatsappPitchText)}`}
            target="_blank"
            rel="noreferrer"
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-xs transition-colors"
          >
            <Share2 className="h-4 w-4" />
            Share Direct to Campus WhatsApp Groups
          </a>
        </div>

        {/* Tabs for My Leads vs Marketing Assets */}
        <div className="flex items-center gap-2 border-b border-[#E7E7E3] pb-2">
          <button
            onClick={() => setActiveTab("overview")}
            className={`px-4 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
              activeTab === "overview"
                ? "bg-amber-500 text-black shadow-xs"
                : "text-[#666666] hover:text-[#151515] hover:bg-[#F7F7F5]"
            }`}
          >
            My Attributed Leads ({myLeads.length})
          </button>
          <button
            onClick={() => setActiveTab("assets")}
            className={`px-4 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
              activeTab === "assets"
                ? "bg-amber-500 text-black shadow-xs"
                : "text-[#666666] hover:text-[#151515] hover:bg-[#F7F7F5]"
            }`}
          >
            Approved Campaign Assets (3)
          </button>
        </div>

        {activeTab === "overview" && (
          <div className="space-y-3">
            {myLeads.length === 0 ? (
              <div className="py-8 text-center text-xs text-[#666666] bg-white rounded-xl border border-[#E7E7E3]">
                Share your referral link on campus to generate your first lead!
              </div>
            ) : (
              myLeads.map((lead) => (
                <div
                  key={lead.id}
                  className="p-4 rounded-xl bg-white border border-[#E7E7E3] flex items-center justify-between text-xs"
                >
                  <div>
                    <span className="font-bold text-[#151515] block">
                      {lead.name}
                    </span>
                    <span className="text-[11px] text-[#666666]">
                      {lead.branch} • {lead.course_interest}
                    </span>
                  </div>

                  <span
                    className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded-full border ${
                      lead.lead_status === "paid" || lead.lead_status === "enrolled"
                        ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                        : "bg-zinc-50 text-zinc-600 border-zinc-200"
                    }`}
                  >
                    {lead.lead_status.replace(/_/g, " ")}
                  </span>
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === "assets" && (
          <div className="space-y-3">
            <div className="p-4 rounded-xl bg-white border border-[#E7E7E3] flex items-center justify-between text-xs">
              <div>
                <span className="font-bold text-[#151515] block">
                  Official A4 Campus Noticeboard Poster
                </span>
                <span className="text-[11px] text-[#666666]">
                  Print ready PDF (2480x3508 HD)
                </span>
              </div>
              <a
                href="/assets/campaigns/python-poster.png"
                download
                className="px-3 py-1.5 rounded-lg bg-amber-500 text-black font-semibold text-xs flex items-center gap-1.5"
              >
                <Download className="h-3.5 w-3.5" />
                Download
              </a>
            </div>

            <div className="p-4 rounded-xl bg-white border border-[#E7E7E3] flex items-center justify-between text-xs">
              <div>
                <span className="font-bold text-[#151515] block">
                  Instagram 9:16 Story Creative
                </span>
                <span className="text-[11px] text-[#666666]">
                  With tap-link sticker space
                </span>
              </div>
              <a
                href="/assets/campaigns/python-story.png"
                download
                className="px-3 py-1.5 rounded-lg bg-amber-500 text-black font-semibold text-xs flex items-center gap-1.5"
              >
                <Download className="h-3.5 w-3.5" />
                Download
              </a>
            </div>

            <div className="p-4 rounded-xl bg-white border border-[#E7E7E3] flex items-center justify-between text-xs">
              <div>
                <span className="font-bold text-[#151515] block">
                  Full 12-Week Curriculum Syllabus PDF
                </span>
                <span className="text-[11px] text-[#666666]">
                  To share with batchmates
                </span>
              </div>
              <a
                href="/assets/campaigns/python-curriculum.pdf"
                download
                className="px-3 py-1.5 rounded-lg bg-amber-500 text-black font-semibold text-xs flex items-center gap-1.5"
              >
                <Download className="h-3.5 w-3.5" />
                Download
              </a>
            </div>
          </div>
        )}
      </main>

      {/* Sticky Bottom Mobile Ergonomic Bar (Section 36) */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-[#E7E7E3] px-4 py-2.5 z-40 flex items-center justify-around text-center text-[10px] font-mono">
        <Link href="/campus" className="text-[#666666] hover:text-[#151515]">
          <Building2 className="h-4 w-4 mx-auto mb-0.5" />
          Leaderboard
        </Link>
        <button
          onClick={() => setActiveTab("overview")}
          className={`${activeTab === "overview" ? "text-amber-600 font-bold" : "text-[#666666]"}`}
        >
          <Users className="h-4 w-4 mx-auto mb-0.5" />
          My Leads
        </button>
        <button
          onClick={() => setActiveTab("assets")}
          className={`${activeTab === "assets" ? "text-amber-600 font-bold" : "text-[#666666]"}`}
        >
          <Download className="h-4 w-4 mx-auto mb-0.5" />
          Creatives
        </button>
        <Link href="/admin/growth" className="text-amber-600 font-bold">
          <TrendingUp className="h-4 w-4 mx-auto mb-0.5" />
          Growth OS
        </Link>
      </nav>
    </div>
  );
}
