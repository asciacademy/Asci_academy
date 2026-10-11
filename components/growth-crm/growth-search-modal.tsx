"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  Search,
  X,
  UserCheck,
  Building2,
  UserPlus,
  Flame,
  CreditCard,
  Presentation,
  ArrowRight,
  Sparkles
} from "lucide-react";

interface SearchResultItem {
  id: string;
  type: "lead" | "college" | "ambassador" | "campaign" | "order" | "masterclass";
  title: string;
  subtitle: string;
  href: string;
}

const STATIC_SEARCH_DATA: SearchResultItem[] = [
  // Leads
  { id: "l1", type: "lead", title: "Kalyan Chakravarthy", subtitle: "KLU • Python Full Stack (Enrolled)", href: "/admin/leads" },
  { id: "l2", type: "lead", title: "Harshitha V", subtitle: "KLU • Paid ₹499 Early-Bird", href: "/admin/leads" },
  { id: "l3", type: "lead", title: "Manoj Kumar", subtitle: "GPREC • Checkout Started (Abandoned Cart)", href: "/admin/leads" },
  { id: "l4", type: "lead", title: "Divya Tejaswi", subtitle: "GITAM • Masterclass Attended 82m", href: "/admin/leads" },
  { id: "l5", type: "lead", title: "Bhanu Prakash", subtitle: "RVR & JC • Masterclass Registered", href: "/admin/leads" },
  // Colleges
  { id: "c1", type: "college", title: "K L Deemed to be University (KLU)", subtitle: "Vijayawada • 482 Leads • ₹43,413 Rev", href: "/admin/colleges" },
  { id: "c2", type: "college", title: "G. Pulla Reddy Engineering College (GPREC)", subtitle: "Kurnool • 394 Leads • ₹35,928 Rev", href: "/admin/colleges" },
  { id: "c3", type: "college", title: "GITAM Deemed University", subtitle: "Visakhapatnam • 345 Leads • ₹31,936 Rev", href: "/admin/colleges" },
  { id: "c4", type: "college", title: "RVR & JC College of Engineering", subtitle: "Guntur • 288 Leads • ₹25,449 Rev", href: "/admin/colleges" },
  // Ambassadors
  { id: "a1", type: "ambassador", title: "Rahul Varma (KLU-AMB-001)", subtitle: "Campus Leader • 87 Paid • ₹15,225 Commission", href: "/admin/ambassadors" },
  { id: "a2", type: "ambassador", title: "Priya Bhavani (GPREC-AMB-001)", subtitle: "Campus Leader • 72 Paid • ₹10,800 Commission", href: "/admin/ambassadors" },
  { id: "a3", type: "ambassador", title: "Arjun Reddy (GITAM-AMB-001)", subtitle: "Campus Leader • 64 Paid • ₹9,600 Commission", href: "/admin/ambassadors" },
  // Campaigns
  { id: "camp1", type: "campaign", title: "Python Full Stack Founding Batch", subtitle: "Oct 2026 • ₹499 Early-Bird • 48,500 Reach", href: "/admin/campaigns" },
  { id: "camp2", type: "campaign", title: "DSA & Problem Solving Sprint", subtitle: "Campus Drive • 32,000 Reach", href: "/admin/campaigns" },
  // Orders
  { id: "o1", type: "order", title: "ORD-2026-1001", subtitle: "₹499 Paid (Razorpay) • Kalyan Chakravarthy", href: "/admin/payments" },
  { id: "o2", type: "order", title: "ORD-2026-1002", subtitle: "₹499 Paid (UPI) • Harshitha V", href: "/admin/payments" },
  // Masterclasses
  { id: "m1", type: "masterclass", title: "Building Scalable Cloud Backends (Python)", subtitle: "Live Oct 12 • Varun Krishna • 340 Reg", href: "/admin/masterclasses" },
];

export function GrowthSearchModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");

  const filteredResults = useMemo(() => {
    if (!query.trim()) return STATIC_SEARCH_DATA.slice(0, 8);
    const q = query.toLowerCase();
    return STATIC_SEARCH_DATA.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.type.toLowerCase().includes(q)
    );
  }, [query]);

  if (!isOpen) return null;

  const getTypeIcon = (type: SearchResultItem["type"]) => {
    switch (type) {
      case "lead":
        return <UserCheck className="h-4 w-4 text-emerald-500" />;
      case "college":
        return <Building2 className="h-4 w-4 text-blue-500" />;
      case "ambassador":
        return <UserPlus className="h-4 w-4 text-amber-500" />;
      case "campaign":
        return <Flame className="h-4 w-4 text-orange-500" />;
      case "order":
        return <CreditCard className="h-4 w-4 text-purple-500" />;
      case "masterclass":
        return <Presentation className="h-4 w-4 text-cyan-500" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-150">
      <div className="w-full max-w-xl bg-card border border-border rounded-2xl shadow-2xl overflow-hidden">
        {/* Search Input Bar */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-border">
          <Search className="h-4 w-4 text-muted-foreground shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search leads, colleges, ambassadors, orders, campaigns..."
            autoFocus
            className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="text-xs text-muted-foreground hover:text-foreground"
            >
              Clear
            </button>
          )}
          <button
            onClick={onClose}
            className="p-1 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-[380px] overflow-y-auto p-2 divide-y divide-border/40">
          {filteredResults.length === 0 ? (
            <div className="py-12 text-center text-sm text-muted-foreground">
              No results found for &ldquo;{query}&rdquo;
            </div>
          ) : (
            filteredResults.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                onClick={onClose}
                className="flex items-center justify-between p-2.5 rounded-xl hover:bg-muted/80 transition-colors group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="p-2 rounded-lg bg-muted border border-border/60 shrink-0">
                    {getTypeIcon(item.type)}
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-foreground truncate group-hover:text-amber-500 transition-colors">
                      {item.title}
                    </div>
                    <div className="text-[11px] text-muted-foreground truncate">
                      {item.subtitle}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0 ml-2">
                  <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-muted text-muted-foreground border border-border/50">
                    {item.type}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-muted-foreground group-hover:translate-x-0.5 transition-transform" />
                </div>
              </Link>
            ))
          )}
        </div>

        {/* Footer shortcuts */}
        <div className="px-4 py-2.5 bg-muted/30 border-t border-border flex items-center justify-between text-[11px] text-muted-foreground font-mono">
          <span>Navigate with mouse or keyboard</span>
          <span>ESC to close</span>
        </div>
      </div>
    </div>
  );
}
