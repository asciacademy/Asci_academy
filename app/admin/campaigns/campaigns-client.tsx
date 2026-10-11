"use client";

import { useState } from "react";
import {
  Flame,
  Search,
  Plus,
  Copy,
  Check,
  Download,
  Share2,
  Calendar,
  Users,
  Eye,
  MousePointerClick,
  TrendingUp,
  FileText,
  MessageSquare,
  QrCode,
  Image as ImageIcon,
  Video,
  DollarSign,
  ChevronRight
} from "lucide-react";
import { GrowthHeader } from "@/components/growth-crm/growth-header";
import type { GrowthCampaign, GrowthCampaignAsset } from "@/lib/growth-crm/types";

export function CampaignsClient({
  initialCampaigns,
}: {
  initialCampaigns: GrowthCampaign[];
}) {
  const [campaigns, setCampaigns] = useState<GrowthCampaign[]>(initialCampaigns);
  const [selectedCampaign, setSelectedCampaign] = useState<GrowthCampaign>(
    initialCampaigns[0] || null
  );
  const [copiedAssetId, setCopiedAssetId] = useState<string | null>(null);

  const handleCopyText = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedAssetId(id);
    setTimeout(() => setCopiedAssetId(null), 2000);
  };

  const getAssetIcon = (type: string) => {
    switch (type) {
      case "poster":
      case "story":
        return <ImageIcon className="h-4 w-4 text-amber-500" />;
      case "reel":
        return <Video className="h-4 w-4 text-purple-500" />;
      case "whatsapp":
        return <MessageSquare className="h-4 w-4 text-emerald-500" />;
      case "qr_code":
        return <QrCode className="h-4 w-4 text-blue-500" />;
      default:
        return <FileText className="h-4 w-4 text-zinc-400" />;
    }
  };

  return (
    <div className="space-y-6">
      <GrowthHeader
        title="Campaigns & Marketing Asset Library"
        subtitle="Manage acquisition campaigns, track marketing CAC & ROI, and distribute approved creatives to campus ambassadors."
      />

      {/* Campaign Selector / Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {campaigns.map((camp) => {
          const isSelected = selectedCampaign?.id === camp.id;
          return (
            <div
              key={camp.id}
              onClick={() => setSelectedCampaign(camp)}
              className={`p-5 rounded-2xl border transition-all cursor-pointer ${
                isSelected
                  ? "border-amber-500 bg-amber-500/10 shadow-sm"
                  : "border-border bg-card hover:border-border/80"
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <span
                  className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded-full border ${
                    camp.status === "active"
                      ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                      : "bg-muted text-muted-foreground border-border"
                  }`}
                >
                  {camp.status}
                </span>
                <span className="text-xs font-mono text-muted-foreground">
                  {camp.start_date}
                </span>
              </div>

              <h3 className="text-base font-bold text-foreground mb-1">
                {camp.name}
              </h3>

              <div className="pt-3 mt-3 border-t border-border/60 grid grid-cols-3 gap-2 font-mono text-center">
                <div className="p-1 rounded bg-card/60">
                  <div className="text-[10px] text-muted-foreground">Leads</div>
                  <div className="text-xs font-bold text-foreground">
                    {camp.leads_count || 840}
                  </div>
                </div>
                <div className="p-1 rounded bg-card/60">
                  <div className="text-[10px] text-muted-foreground">Paid</div>
                  <div className="text-xs font-bold text-emerald-500">
                    {camp.paid_count || 87}
                  </div>
                </div>
                <div className="p-1 rounded bg-card/60">
                  <div className="text-[10px] text-muted-foreground">ROI</div>
                  <div className="text-xs font-bold text-amber-500">
                    +{camp.roi_percent || 73.6}%
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {selectedCampaign && (
        <div className="space-y-6">
          {/* Detailed Campaign Metrics (Section 21) */}
          <div className="p-5 sm:p-6 rounded-2xl border border-border bg-card space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-amber-500 font-bold">
                  Campaign ROI Analytics
                </span>
                <h3 className="text-lg font-bold text-foreground">
                  {selectedCampaign.name}
                </h3>
              </div>
              <div className="flex items-center gap-2 text-xs font-mono">
                <span className="text-muted-foreground">Budget:</span>
                <span className="font-bold text-foreground">
                  ₹{selectedCampaign.budget.toLocaleString()}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3 font-mono text-center">
              <div className="p-3 rounded-xl bg-muted/30 border border-border/60">
                <div className="text-[10px] text-muted-foreground">Impressions</div>
                <div className="text-base font-bold text-foreground">
                  {selectedCampaign.impressions.toLocaleString()}
                </div>
              </div>
              <div className="p-3 rounded-xl bg-muted/30 border border-border/60">
                <div className="text-[10px] text-muted-foreground">Clicks</div>
                <div className="text-base font-bold text-foreground">
                  {selectedCampaign.clicks.toLocaleString()}
                </div>
              </div>
              <div className="p-3 rounded-xl bg-muted/30 border border-border/60">
                <div className="text-[10px] text-muted-foreground">Leads Generated</div>
                <div className="text-base font-bold text-foreground">
                  {selectedCampaign.leads_count}
                </div>
              </div>
              <div className="p-3 rounded-xl bg-muted/30 border border-border/60">
                <div className="text-[10px] text-muted-foreground">Paid Students</div>
                <div className="text-base font-bold text-emerald-500">
                  {selectedCampaign.paid_count}
                </div>
              </div>
              <div className="p-3 rounded-xl bg-muted/30 border border-border/60">
                <div className="text-[10px] text-muted-foreground">Student CAC</div>
                <div className="text-base font-bold text-foreground">
                  ₹{selectedCampaign.cac_inr}
                </div>
              </div>
              <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30">
                <div className="text-[10px] text-amber-500 font-bold">Revenue</div>
                <div className="text-base font-bold text-amber-500">
                  ₹{selectedCampaign.revenue_inr?.toLocaleString()}
                </div>
              </div>
            </div>
          </div>

          {/* Marketing Asset Library (Section 22) */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-foreground">
                  Marketing Asset Library
                </h3>
                <p className="text-xs text-muted-foreground">
                  Pre-approved posters, WhatsApp scripts, reels, and brochures ready for campus ambassadors to share.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {selectedCampaign.assets?.map((asset) => (
                <div
                  key={asset.id}
                  className="p-5 rounded-2xl border border-border bg-card flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="p-1.5 rounded-lg bg-muted border border-border">
                          {getAssetIcon(asset.asset_type)}
                        </div>
                        <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-muted text-muted-foreground border border-border/60">
                          {asset.asset_type}
                        </span>
                      </div>
                      {asset.dimensions && (
                        <span className="text-[10px] font-mono text-muted-foreground">
                          {asset.dimensions}
                        </span>
                      )}
                    </div>

                    <h4 className="text-sm font-semibold text-foreground">
                      {asset.title}
                    </h4>
                    {asset.description && (
                      <p className="text-xs text-muted-foreground">
                        {asset.description}
                      </p>
                    )}

                    {asset.copy_text && (
                      <div className="p-3 rounded-xl bg-muted/40 border border-border/80 text-xs text-foreground font-mono max-h-32 overflow-y-auto whitespace-pre-wrap">
                        {asset.copy_text}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-2 pt-2 border-t border-border/60">
                    {asset.copy_text && (
                      <button
                        onClick={() => handleCopyText(asset.copy_text!, asset.id)}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-black text-xs font-semibold cursor-pointer"
                      >
                        {copiedAssetId === asset.id ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            Copied!
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            Copy Script
                          </>
                        )}
                      </button>
                    )}

                    {asset.file_url && (
                      <a
                        href={asset.file_url}
                        target="_blank"
                        rel="noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-1.5 py-1.5 rounded-lg bg-muted hover:bg-border text-foreground text-xs font-semibold cursor-pointer"
                      >
                        <Download className="h-3.5 w-3.5" />
                        Download
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
