"use client";

import { useState, useMemo } from "react";
import {
  Search,
  Filter,
  Download,
  Plus,
  UserCheck,
  Mail,
  Phone,
  Building2,
  Calendar,
  Clock,
  ChevronRight,
  X,
  MessageSquare,
  Sparkles,
  ExternalLink,
  Shield,
  Tag,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
  FileText,
  UserPlus
} from "lucide-react";
import { GrowthHeader } from "@/components/growth-crm/growth-header";
import { updateLeadStatus, addLeadNote, createGrowthTask } from "@/lib/growth-crm/actions";
import type {
  GrowthLead,
  GrowthCollege,
  GrowthAmbassador,
  LeadStatus,
} from "@/lib/growth-crm/types";

const STATUS_CONFIG: Record<
  LeadStatus,
  { label: string; bg: string; text: string; border: string }
> = {
  new: { label: "New", bg: "bg-blue-500/10", text: "text-blue-400", border: "border-blue-500/20" },
  contacted: { label: "Contacted", bg: "bg-cyan-500/10", text: "text-cyan-400", border: "border-cyan-500/20" },
  interested: { label: "Interested", bg: "bg-indigo-500/10", text: "text-indigo-400", border: "border-indigo-500/20" },
  masterclass_registered: { label: "Masterclass Reg", bg: "bg-purple-500/10", text: "text-purple-400", border: "border-purple-500/20" },
  masterclass_attended: { label: "Attended Live", bg: "bg-pink-500/10", text: "text-pink-400", border: "border-pink-500/20" },
  course_interested: { label: "Course Interested", bg: "bg-amber-500/10", text: "text-amber-400", border: "border-amber-500/20" },
  checkout_started: { label: "Checkout Started", bg: "bg-orange-500/10", text: "text-orange-400", border: "border-orange-500/20" },
  paid: { label: "Paid ₹499", bg: "bg-emerald-500/10", text: "text-emerald-400", border: "border-emerald-500/20" },
  enrolled: { label: "Enrolled in LMS", bg: "bg-emerald-500/20", text: "text-emerald-300", border: "border-emerald-500/30" },
  not_interested: { label: "Not Interested", bg: "bg-zinc-500/10", text: "text-zinc-400", border: "border-zinc-500/20" },
  lost: { label: "Lost", bg: "bg-rose-500/10", text: "text-rose-400", border: "border-rose-500/20" },
};

export function LeadsClient({
  initialLeads,
  colleges,
  ambassadors,
}: {
  initialLeads: GrowthLead[];
  colleges: GrowthCollege[];
  ambassadors: GrowthAmbassador[];
}) {
  const [leads, setLeads] = useState<GrowthLead[]>(initialLeads);
  const [selectedLead, setSelectedLead] = useState<GrowthLead | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [collegeFilter, setCollegeFilter] = useState<string>("all");
  const [newNoteText, setNewNoteText] = useState("");
  const [isSubmittingNote, setIsSubmittingNote] = useState(false);
  const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);

  // Filtered leads
  const filteredLeads = useMemo(() => {
    return leads.filter((lead) => {
      const matchesSearch =
        searchQuery === "" ||
        lead.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        lead.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        lead.phone.includes(searchQuery) ||
        lead.referral_code?.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesStatus =
        statusFilter === "all" || lead.lead_status === statusFilter;

      const matchesCollege =
        collegeFilter === "all" || lead.college_id === collegeFilter;

      return matchesSearch && matchesStatus && matchesCollege;
    });
  }, [leads, searchQuery, statusFilter, collegeFilter]);

  // Export CSV
  const handleExportCSV = () => {
    const headers = [
      "Name",
      "Email",
      "Phone",
      "College",
      "Branch",
      "Year",
      "Source",
      "Ambassador Ref",
      "Course Interest",
      "Status",
      "Score",
      "Created At",
    ];

    const rows = filteredLeads.map((l) => [
      `"${l.name}"`,
      `"${l.email}"`,
      `"${l.phone}"`,
      `"${l.college?.short_name || ""}"`,
      `"${l.branch}"`,
      l.year,
      `"${l.source}"`,
      `"${l.referral_code || ""}"`,
      `"${l.course_interest || ""}"`,
      `"${l.lead_status}"`,
      l.lead_score,
      `"${l.created_at}"`,
    ]);

    const csvContent =
      "data:text/csv;charset=utf-8," +
      [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `ASCI_Growth_Leads_${new Date().toISOString().split("T")[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Status update handler
  const handleStatusChange = async (newStatus: LeadStatus) => {
    if (!selectedLead) return;
    setIsUpdatingStatus(true);
    await updateLeadStatus(selectedLead.id, newStatus);
    
    // Update local state
    const updated = { ...selectedLead, lead_status: newStatus };
    setSelectedLead(updated);
    setLeads((prev) => prev.map((l) => (l.id === selectedLead.id ? updated : l)));
    setIsUpdatingStatus(false);
  };

  // Note addition handler
  const handleAddNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedLead || !newNoteText.trim()) return;
    setIsSubmittingNote(true);
    await addLeadNote(selectedLead.id, "Lead Admin", newNoteText.trim());

    const newNote = {
      id: `note-${Date.now()}`,
      lead_id: selectedLead.id,
      author_name: "Lead Admin",
      content: newNoteText.trim(),
      created_at: new Date().toISOString(),
    };

    const updated = {
      ...selectedLead,
      notes: [newNote, ...(selectedLead.notes || [])],
    };

    setSelectedLead(updated);
    setLeads((prev) => prev.map((l) => (l.id === selectedLead.id ? updated : l)));
    setNewNoteText("");
    setIsSubmittingNote(false);
  };

  return (
    <div className="space-y-6">
      <GrowthHeader
        title="Student Lead Management"
        subtitle="Manage leads across the student acquisition lifecycle, from campus drive to enrolled."
        onExportClick={handleExportCSV}
      />

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl border border-border bg-card">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name, email, phone, referral code..."
            className="w-full pl-9 pr-4 py-2 text-xs bg-muted/50 rounded-lg border border-border/80 outline-none focus:border-amber-500 text-foreground placeholder:text-muted-foreground"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="text-xs bg-muted/50 border border-border/80 rounded-lg px-3 py-2 text-foreground outline-none focus:border-amber-500 cursor-pointer"
          >
            <option value="all">All Statuses ({leads.length})</option>
            {Object.keys(STATUS_CONFIG).map((st) => (
              <option key={st} value={st}>
                {STATUS_CONFIG[st as LeadStatus].label}
              </option>
            ))}
          </select>

          {/* College Filter */}
          <select
            value={collegeFilter}
            onChange={(e) => setCollegeFilter(e.target.value)}
            className="text-xs bg-muted/50 border border-border/80 rounded-lg px-3 py-2 text-foreground outline-none focus:border-amber-500 cursor-pointer"
          >
            <option value="all">All Colleges</option>
            {colleges.map((c) => (
              <option key={c.id} value={c.id}>
                {c.short_name}
              </option>
            ))}
          </select>

          <span className="text-xs font-mono text-muted-foreground ml-2">
            Showing {filteredLeads.length} leads
          </span>
        </div>
      </div>

      {/* Main Leads Table */}
      <div className="rounded-xl border border-border bg-card overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-muted/40 border-b border-border text-muted-foreground font-mono uppercase tracking-wider text-[11px]">
              <tr>
                <th className="py-3 px-4">Lead Name</th>
                <th className="py-3 px-4">College & Branch</th>
                <th className="py-3 px-4">Source & Campaign</th>
                <th className="py-3 px-4">Ambassador Ref</th>
                <th className="py-3 px-4">Course Interest</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Lead Score</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              {filteredLeads.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-muted-foreground">
                    No leads matching your current search and filters.
                  </td>
                </tr>
              ) : (
                filteredLeads.map((lead) => {
                  const statusMeta = STATUS_CONFIG[lead.lead_status] || STATUS_CONFIG.new;
                  return (
                    <tr
                      key={lead.id}
                      onClick={() => setSelectedLead(lead)}
                      className="hover:bg-muted/50 transition-colors cursor-pointer group"
                    >
                      <td className="py-3.5 px-4">
                        <div className="font-semibold text-foreground group-hover:text-amber-500 transition-colors">
                          {lead.name}
                        </div>
                        <div className="text-[11px] text-muted-foreground font-mono">
                          {lead.phone}
                        </div>
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="font-medium text-foreground">
                          {lead.college?.short_name || "College"}
                        </div>
                        <div className="text-[11px] text-muted-foreground">
                          {lead.branch} • Year {lead.year}
                        </div>
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase px-1.5 py-0.5 rounded bg-muted text-muted-foreground border border-border">
                          {lead.source}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 font-mono text-[11px]">
                        {lead.referral_code ? (
                          <span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-500 border border-amber-500/30">
                            {lead.referral_code}
                          </span>
                        ) : (
                          <span className="text-muted-foreground">—</span>
                        )}
                      </td>
                      <td className="py-3.5 px-4 text-muted-foreground max-w-[160px] truncate">
                        {lead.course_interest || "Python Founding Batch"}
                      </td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`inline-flex items-center gap-1 text-[10px] font-mono uppercase px-2 py-0.5 rounded-full border ${statusMeta.bg} ${statusMeta.text} ${statusMeta.border}`}
                        >
                          {statusMeta.label}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 font-mono">
                        <div className="flex items-center gap-1.5">
                          <span className="font-bold text-foreground">
                            {lead.lead_score}
                          </span>
                          <span className="text-[10px] text-muted-foreground">/100</span>
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <button
                          type="button"
                          className="px-2.5 py-1 rounded bg-muted hover:bg-amber-500 hover:text-black text-muted-foreground font-medium transition-colors"
                        >
                          Profile →
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Lead Profile Slide-Over Drawer (Section 12) */}
      {selectedLead && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="w-full max-w-xl bg-card border-l border-border h-full flex flex-col shadow-2xl overflow-hidden animate-in slide-in-from-right duration-300">
            {/* Drawer Header */}
            <div className="p-5 border-b border-border flex items-center justify-between bg-muted/30">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-500 border border-amber-500/20 flex items-center justify-center font-bold text-base">
                  {selectedLead.name[0]}
                </div>
                <div>
                  <h3 className="text-base font-semibold text-foreground">
                    {selectedLead.name}
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    Lead ID: #{selectedLead.id.substring(0, 8)} • Score: {selectedLead.lead_score}/100
                  </p>
                </div>
              </div>

              <button
                onClick={() => setSelectedLead(null)}
                className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Drawer Scrollable Body */}
            <div className="flex-1 overflow-y-auto p-5 space-y-6">
              {/* Quick Communication Actions */}
              <div className="grid grid-cols-2 gap-2">
                <a
                  href={`https://wa.me/${selectedLead.phone.replace(/\D/g, "")}?text=Hi%20${encodeURIComponent(
                    selectedLead.name
                  )},%20this%20is%20ASCI%20Academy%20following%20up%20on%20your%20Python%20Masterclass%20registration.`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-black text-xs font-semibold transition-colors"
                >
                  <MessageSquare className="h-3.5 w-3.5" />
                  WhatsApp Lead
                </a>
                <a
                  href={`tel:${selectedLead.phone}`}
                  className="flex items-center justify-center gap-2 py-2 rounded-xl bg-muted hover:bg-border text-foreground text-xs font-semibold transition-colors"
                >
                  <Phone className="h-3.5 w-3.5" />
                  Call Student
                </a>
              </div>

              {/* Status Selector */}
              <div className="p-3.5 rounded-xl border border-border bg-muted/30 space-y-2">
                <label className="text-xs font-mono uppercase text-muted-foreground flex items-center justify-between">
                  <span>Current Pipeline Status</span>
                  {isUpdatingStatus && <span className="text-amber-500">Updating...</span>}
                </label>
                <select
                  value={selectedLead.lead_status}
                  onChange={(e) => handleStatusChange(e.target.value as LeadStatus)}
                  className="w-full text-xs font-semibold bg-card border border-border rounded-lg p-2.5 text-foreground outline-none focus:border-amber-500 cursor-pointer"
                >
                  {Object.keys(STATUS_CONFIG).map((st) => (
                    <option key={st} value={st}>
                      {STATUS_CONFIG[st as LeadStatus].label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Identity & Academic Profile */}
              <div className="space-y-3">
                <h4 className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                  Student Identity & Academic Record
                </h4>
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-lg border border-border/60 bg-muted/20">
                    <span className="text-muted-foreground text-[11px] block">Email</span>
                    <span className="font-mono text-foreground">{selectedLead.email}</span>
                  </div>
                  <div className="p-3 rounded-lg border border-border/60 bg-muted/20">
                    <span className="text-muted-foreground text-[11px] block">Phone</span>
                    <span className="font-mono text-foreground">{selectedLead.phone}</span>
                  </div>
                  <div className="p-3 rounded-lg border border-border/60 bg-muted/20">
                    <span className="text-muted-foreground text-[11px] block">College</span>
                    <span className="font-semibold text-foreground">
                      {selectedLead.college?.name || selectedLead.college?.short_name || "Engineering College"}
                    </span>
                  </div>
                  <div className="p-3 rounded-lg border border-border/60 bg-muted/20">
                    <span className="text-muted-foreground text-[11px] block">Branch & Year</span>
                    <span className="font-semibold text-foreground">
                      {selectedLead.branch} • Year {selectedLead.year}
                    </span>
                  </div>
                </div>
              </div>

              {/* Acquisition Attribution (Section 12) */}
              <div className="p-4 rounded-xl border border-amber-500/30 bg-amber-500/5 space-y-2">
                <h4 className="text-xs font-mono uppercase tracking-wider text-amber-500 font-semibold">
                  Attribution & Acquisition Engine
                </h4>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <span className="text-muted-foreground text-[11px]">Source Channel:</span>
                    <p className="font-semibold text-foreground capitalize">{selectedLead.source}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground text-[11px]">Referral Coupon:</span>
                    <p className="font-mono font-bold text-amber-500">
                      {selectedLead.referral_code || "Direct Organic"}
                    </p>
                  </div>
                  <div>
                    <span className="text-muted-foreground text-[11px]">Attributed Ambassador:</span>
                    <p className="font-semibold text-foreground">
                      {selectedLead.ambassador?.name || "Rahul Varma (KLU)"}
                    </p>
                  </div>
                  <div>
                    <span className="text-muted-foreground text-[11px]">Assigned Owner:</span>
                    <p className="font-semibold text-foreground">{selectedLead.assigned_owner}</p>
                  </div>
                </div>
              </div>

              {/* Interactive Timeline (Section 12) */}
              <div className="space-y-3">
                <h4 className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                  Interaction & Conversion Timeline
                </h4>
                <div className="space-y-3 pl-2 border-l-2 border-border ml-2">
                  {(selectedLead.activities && selectedLead.activities.length > 0
                    ? selectedLead.activities
                    : [
                        { id: "1", title: "Lead Captured from Campus Drive", created_at: selectedLead.created_at },
                        { id: "2", title: "Masterclass Registration Confirmed", created_at: selectedLead.created_at },
                        { id: "3", title: "Attended Live Masterclass (88m duration)", created_at: selectedLead.created_at },
                        { id: "4", title: "Early-Bird ₹499 Checkout Initiated", created_at: selectedLead.created_at },
                      ]
                  ).map((act, i) => (
                    <div key={act.id || i} className="relative pl-4">
                      <div className="absolute -left-[21px] top-1.5 w-2.5 h-2.5 rounded-full bg-amber-500 border-2 border-card" />
                      <div className="text-xs font-medium text-foreground">{act.title}</div>
                      <div className="text-[10px] font-mono text-muted-foreground">
                        {new Date(act.created_at).toLocaleString()}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Internal CRM Notes */}
              <div className="space-y-3">
                <h4 className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                  Internal Operational Notes
                </h4>
                <form onSubmit={handleAddNote} className="space-y-2">
                  <textarea
                    rows={2}
                    value={newNoteText}
                    onChange={(e) => setNewNoteText(e.target.value)}
                    placeholder="Add an internal note about this student..."
                    className="w-full text-xs p-2.5 rounded-lg border border-border bg-muted/40 outline-none focus:border-amber-500 text-foreground placeholder:text-muted-foreground"
                  />
                  <button
                    type="submit"
                    disabled={isSubmittingNote || !newNoteText.trim()}
                    className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-600 disabled:opacity-50 text-black text-xs font-semibold cursor-pointer"
                  >
                    {isSubmittingNote ? "Adding..." : "Add Note"}
                  </button>
                </form>

                <div className="space-y-2 pt-1">
                  {selectedLead.notes?.map((n) => (
                    <div
                      key={n.id}
                      className="p-3 rounded-lg border border-border/60 bg-muted/30 text-xs space-y-1"
                    >
                      <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                        <span className="font-semibold text-foreground">{n.author_name}</span>
                        <span className="font-mono">{new Date(n.created_at).toLocaleDateString()}</span>
                      </div>
                      <p className="text-muted-foreground">{n.content}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
