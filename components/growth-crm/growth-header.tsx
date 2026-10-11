"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  TrendingUp,
  Search,
  Plus,
  Download,
  Bell,
  Sparkles,
  Command,
  UserCheck,
  Building2,
  UserPlus,
  Flame,
  Presentation,
  CreditCard,
  Gift,
  BarChart3,
  CheckSquare,
  Send,
  Settings,
  ShieldCheck,
  ChevronRight
} from "lucide-react";
import { GrowthSearchModal } from "./growth-search-modal";

export const GROWTH_TABS = [
  { name: "Overview", href: "/admin/growth" },
  { name: "Leads", href: "/admin/leads" },
  { name: "Colleges", href: "/admin/colleges" },
  { name: "Ambassadors", href: "/admin/ambassadors" },
  { name: "Campaigns", href: "/admin/campaigns" },
  { name: "Masterclasses", href: "/admin/masterclasses" },
  { name: "Payments & ₹499", href: "/admin/payments" },
  { name: "Rewards & Ledger", href: "/admin/rewards" },
  { name: "Product Analytics", href: "/admin/analytics-product" },
  { name: "Tasks", href: "/admin/growth/tasks" },
  { name: "Communications", href: "/admin/growth/communications" },
  { name: "Settings", href: "/admin/growth/settings" },
];

export function GrowthHeader({
  title = "ASCI Growth OS",
  subtitle = "Campus Growth • Student CRM • Course Sales • Ambassador Network",
  onNewLeadClick,
  onNewAmbassadorClick,
  onNewCampaignClick,
  onExportClick,
}: {
  title?: string;
  subtitle?: string;
  onNewLeadClick?: () => void;
  onNewAmbassadorClick?: () => void;
  onNewCampaignClick?: () => void;
  onExportClick?: () => void;
}) {
  const pathname = usePathname();
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <>
      <header className="mb-6 space-y-4">
        {/* Top bar with Breadcrumbs, Search, and Quick Actions */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-border">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground">
              <span className="text-amber-500 font-semibold flex items-center gap-1">
                <TrendingUp className="h-3.5 w-3.5" />
                ASCI Growth OS
              </span>
              <ChevronRight className="h-3 w-3 text-zinc-500" />
              <span>October 2026</span>
              <span className="ml-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono bg-amber-500/10 text-amber-500 border border-amber-500/30">
                <ShieldCheck className="h-3 w-3" />
                Live Operational DB
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-display font-semibold tracking-tight text-foreground">
              {title}
            </h1>
            <p className="text-xs sm:text-sm text-muted-foreground font-ui">
              {subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Global Search Button */}
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-border bg-card/60 hover:bg-card text-xs text-muted-foreground hover:text-foreground transition-colors cursor-pointer shadow-xs"
            >
              <Search className="h-3.5 w-3.5 text-zinc-400" />
              <span className="hidden sm:inline">Search CRM...</span>
              <span className="sm:hidden">Search</span>
              <kbd className="hidden sm:inline-flex items-center gap-0.5 text-[10px] font-mono bg-muted px-1.5 py-0.5 rounded border border-border text-zinc-400">
                <Command className="h-2.5 w-2.5" />K
              </kbd>
            </button>

            {onExportClick && (
              <button
                type="button"
                onClick={onExportClick}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border bg-card/60 hover:bg-card text-xs font-medium text-foreground transition-colors cursor-pointer"
              >
                <Download className="h-3.5 w-3.5 text-zinc-400" />
                Export
              </button>
            )}

            {onNewLeadClick && (
              <button
                type="button"
                onClick={onNewLeadClick}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-black text-xs font-semibold shadow-xs transition-colors cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5 stroke-[2.5]" />
                Add Lead
              </button>
            )}

            {onNewAmbassadorClick && (
              <button
                type="button"
                onClick={onNewAmbassadorClick}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-amber-500/40 bg-amber-500/10 hover:bg-amber-500/20 text-amber-500 text-xs font-semibold transition-colors cursor-pointer"
              >
                <UserPlus className="h-3.5 w-3.5" />
                Add Ambassador
              </button>
            )}

            {onNewCampaignClick && (
              <button
                type="button"
                onClick={onNewCampaignClick}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border bg-card hover:bg-muted text-foreground text-xs font-medium transition-colors cursor-pointer"
              >
                <Flame className="h-3.5 w-3.5 text-amber-500" />
                New Campaign
              </button>
            )}
          </div>
        </div>

        {/* Tab Navigation Pill Bar */}
        <nav className="flex items-center gap-1 overflow-x-auto pb-1 scrollbar-none">
          {GROWTH_TABS.map((tab) => {
            const active = pathname === tab.href || (tab.href !== "/admin/growth" && pathname?.startsWith(tab.href));
            return (
              <Link
                key={tab.href}
                href={tab.href}
                className={`whitespace-nowrap px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${
                  active
                    ? "bg-amber-500 text-black font-semibold shadow-xs"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/70"
                }`}
              >
                {tab.name}
              </Link>
            );
          })}
        </nav>
      </header>

      {/* Global Search Modal */}
      <GrowthSearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
