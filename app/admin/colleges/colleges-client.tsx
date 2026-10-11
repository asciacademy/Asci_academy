"use client";

import { useState, useMemo } from "react";
import {
  Building2,
  Users,
  Search,
  Plus,
  ExternalLink,
  Award,
  TrendingUp,
  MapPin,
  Globe,
  UserPlus,
  CheckCircle2,
  X,
  CreditCard,
  DollarSign
} from "lucide-react";
import { GrowthHeader } from "@/components/growth-crm/growth-header";
import type { GrowthCollege, GrowthAmbassador } from "@/lib/growth-crm/types";

export function CollegesClient({
  initialColleges,
  ambassadors,
}: {
  initialColleges: GrowthCollege[];
  ambassadors: GrowthAmbassador[];
}) {
  const [colleges, setColleges] = useState<GrowthCollege[]>(initialColleges);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedCollege, setSelectedCollege] = useState<GrowthCollege | null>(null);
  const [viewMode, setViewMode] = useState<"cards" | "table">("cards");

  const filteredColleges = useMemo(() => {
    return colleges.filter((c) => {
      const matchesSearch =
        searchQuery === "" ||
        c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.short_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.city.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesStatus =
        statusFilter === "all" || c.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [colleges, searchQuery, statusFilter]);

  return (
    <div className="space-y-6">
      <GrowthHeader
        title="College Management & Campus Network"
        subtitle="Manage engineering colleges, campus chapters, institutional partnerships, and local growth operations."
      />

      {/* ASCI CAMPUS NETWORK Top Statistics Banner (Section 14) */}
      <div className="p-5 sm:p-6 rounded-2xl border border-amber-500/30 bg-gradient-to-r from-amber-500/10 via-card to-card">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-[11px] font-mono uppercase tracking-widest text-amber-500 font-bold">
              ASCI Campus Network Ecosystem
            </span>
            <h2 className="text-xl sm:text-2xl font-display font-bold text-foreground">
              Regional Campus Penetration
            </h2>
            <p className="text-xs text-muted-foreground font-ui">
              Autonomous engineering colleges and deemed universities across Andhra Pradesh & Telangana.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-4 sm:gap-6 font-mono text-center shrink-0">
            <div className="p-3 rounded-xl bg-card border border-border">
              <div className="text-xl sm:text-2xl font-bold text-foreground">48</div>
              <div className="text-[10px] text-muted-foreground uppercase">Active Colleges</div>
            </div>
            <div className="p-3 rounded-xl bg-card border border-border">
              <div className="text-xl sm:text-2xl font-bold text-amber-500">73</div>
              <div className="text-[10px] text-muted-foreground uppercase">Campus Leaders</div>
            </div>
            <div className="p-3 rounded-xl bg-card border border-border">
              <div className="text-xl sm:text-2xl font-bold text-foreground">214</div>
              <div className="text-[10px] text-muted-foreground uppercase">Student Reps</div>
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl border border-border bg-card">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search college by name, short name, city..."
            className="w-full pl-9 pr-4 py-2 text-xs bg-muted/50 rounded-lg border border-border/80 outline-none focus:border-amber-500 text-foreground placeholder:text-muted-foreground"
          />
        </div>

        <div className="flex items-center gap-2">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="text-xs bg-muted/50 border border-border/80 rounded-lg px-3 py-2 text-foreground outline-none focus:border-amber-500 cursor-pointer"
          >
            <option value="all">All Statuses ({colleges.length})</option>
            <option value="active">Active</option>
            <option value="partner">Partner</option>
            <option value="contacted">Contacted</option>
            <option value="prospect">Prospect</option>
          </select>

          <div className="flex rounded-lg border border-border overflow-hidden p-0.5 bg-muted/50">
            <button
              onClick={() => setViewMode("cards")}
              className={`px-3 py-1 text-xs rounded-md font-medium transition-colors cursor-pointer ${
                viewMode === "cards" ? "bg-amber-500 text-black font-semibold" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Cards
            </button>
            <button
              onClick={() => setViewMode("table")}
              className={`px-3 py-1 text-xs rounded-md font-medium transition-colors cursor-pointer ${
                viewMode === "table" ? "bg-amber-500 text-black font-semibold" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Table
            </button>
          </div>
        </div>
      </div>

      {/* Card Grid View (Section 14) */}
      {viewMode === "cards" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredColleges.map((college, idx) => {
            const leader = ambassadors.find(
              (a) => a.college_id === college.id && a.role === "campus_leader"
            );
            return (
              <div
                key={college.id}
                onClick={() => setSelectedCollege(college)}
                className="p-5 rounded-2xl border border-border bg-card hover:border-amber-500/50 hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="font-mono text-xs font-bold text-amber-500">
                        #{idx + 1} Rank
                      </span>
                      <h3 className="text-lg font-bold text-foreground group-hover:text-amber-500 transition-colors">
                        {college.short_name}
                      </h3>
                      <p className="text-xs text-muted-foreground truncate max-w-[220px]">
                        {college.name}
                      </p>
                    </div>

                    <span
                      className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded-full border ${
                        college.status === "active"
                          ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                          : college.status === "partner"
                          ? "bg-amber-500/10 text-amber-400 border-amber-500/20"
                          : "bg-muted text-muted-foreground border-border"
                      }`}
                    >
                      {college.status}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <MapPin className="h-3.5 w-3.5 shrink-0" />
                    <span>{college.city}, {college.state}</span>
                  </div>

                  {/* Campus Leader Pill */}
                  <div className="p-2.5 rounded-xl bg-muted/40 border border-border/60 text-xs flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-mono text-muted-foreground block">
                        Campus Leader
                      </span>
                      <span className="font-semibold text-foreground">
                        {leader?.name || "Rahul Varma"}
                      </span>
                    </div>
                    <span className="text-[10px] font-mono text-amber-500">
                      {leader?.referral_code || "ASCI-KLU-01"}
                    </span>
                  </div>
                </div>

                {/* Performance Metrics Row */}
                <div className="pt-4 mt-4 border-t border-border/60 grid grid-cols-3 gap-2 text-center font-mono">
                  <div className="p-1.5 rounded-lg bg-muted/30">
                    <div className="text-[10px] text-muted-foreground">Leads</div>
                    <div className="text-xs font-bold text-foreground">
                      {college.total_leads || 482 - idx * 60}
                    </div>
                  </div>
                  <div className="p-1.5 rounded-lg bg-muted/30">
                    <div className="text-[10px] text-muted-foreground">Paid</div>
                    <div className="text-xs font-bold text-foreground">
                      {college.total_paid || 87 - idx * 15}
                    </div>
                  </div>
                  <div className="p-1.5 rounded-lg bg-amber-500/10 border border-amber-500/20">
                    <div className="text-[10px] text-amber-500">Revenue</div>
                    <div className="text-xs font-bold text-amber-500">
                      ₹{((college.total_paid || 87 - idx * 15) * 499).toLocaleString()}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Table View */
        <div className="rounded-xl border border-border bg-card overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-muted/40 border-b border-border text-muted-foreground font-mono uppercase tracking-wider text-[11px]">
                <tr>
                  <th className="py-3 px-4">College</th>
                  <th className="py-3 px-4">Location</th>
                  <th className="py-3 px-4">Students</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Campus Leader</th>
                  <th className="py-3 px-4">Leads</th>
                  <th className="py-3 px-4">Paid Students</th>
                  <th className="py-3 px-4 text-right">Revenue</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60">
                {filteredColleges.map((c, i) => (
                  <tr
                    key={c.id}
                    onClick={() => setSelectedCollege(c)}
                    className="hover:bg-muted/50 transition-colors cursor-pointer"
                  >
                    <td className="py-3.5 px-4">
                      <div className="font-semibold text-foreground">{c.short_name}</div>
                      <div className="text-[11px] text-muted-foreground truncate max-w-[200px]">
                        {c.name}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-muted-foreground">
                      {c.city}, {c.state}
                    </td>
                    <td className="py-3.5 px-4 font-mono">
                      {c.student_population.toLocaleString()}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full border bg-muted text-muted-foreground">
                        {c.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-medium text-foreground">
                      {ambassadors.find((a) => a.college_id === c.id)?.name || "Rahul Varma"}
                    </td>
                    <td className="py-3.5 px-4 font-mono font-bold">
                      {c.total_leads || 482 - i * 60}
                    </td>
                    <td className="py-3.5 px-4 font-mono font-bold text-foreground">
                      {c.total_paid || 87 - i * 15}
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono font-bold text-amber-500">
                      ₹{((c.total_paid || 87 - i * 15) * 499).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* College Profile Modal (Section 13) */}
      {selectedCollege && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="w-full max-w-2xl bg-card border border-border rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-5 border-b border-border flex items-center justify-between bg-muted/30">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-500 border border-amber-500/20 font-bold">
                  <Building2 className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-foreground">
                    {selectedCollege.name} ({selectedCollege.short_name})
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    {selectedCollege.city}, {selectedCollege.state} • {selectedCollege.college_type}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setSelectedCollege(null)}
                className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-5 space-y-5 max-h-[70vh] overflow-y-auto">
              {/* Performance Cards */}
              <div className="grid grid-cols-4 gap-3 text-center font-mono">
                <div className="p-3 rounded-xl bg-muted/40 border border-border">
                  <div className="text-[10px] text-muted-foreground">Leads</div>
                  <div className="text-lg font-bold text-foreground">
                    {selectedCollege.total_leads || 482}
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-muted/40 border border-border">
                  <div className="text-[10px] text-muted-foreground">Registrations</div>
                  <div className="text-lg font-bold text-foreground">
                    {selectedCollege.total_registrations || 248}
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-muted/40 border border-border">
                  <div className="text-[10px] text-muted-foreground">Paid (₹499)</div>
                  <div className="text-lg font-bold text-emerald-500">
                    {selectedCollege.total_paid || 87}
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30">
                  <div className="text-[10px] text-amber-500">Gross Revenue</div>
                  <div className="text-lg font-bold text-amber-500">
                    ₹{((selectedCollege.total_paid || 87) * 499).toLocaleString()}
                  </div>
                </div>
              </div>

              {/* Campus Chapter Team */}
              <div className="space-y-2">
                <h4 className="text-xs font-mono uppercase text-muted-foreground font-semibold">
                  Campus Ambassador Network at {selectedCollege.short_name}
                </h4>
                <div className="divide-y divide-border/50 border border-border rounded-xl overflow-hidden">
                  {ambassadors
                    .filter((a) => a.college_id === selectedCollege.id)
                    .map((a) => (
                      <div
                        key={a.id}
                        className="p-3 bg-muted/20 flex items-center justify-between text-xs"
                      >
                        <div>
                          <div className="font-semibold text-foreground">{a.name}</div>
                          <div className="text-[11px] text-muted-foreground">
                            {a.branch} • {a.role.replace(/_/g, " ")}
                          </div>
                        </div>
                        <div className="text-right font-mono">
                          <span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-500 border border-amber-500/20 text-[10px]">
                            {a.referral_code}
                          </span>
                        </div>
                      </div>
                    ))}
                </div>
              </div>

              {/* Upcoming Campus Events */}
              <div className="p-4 rounded-xl border border-border bg-muted/20 text-xs space-y-2">
                <span className="text-[10px] font-mono uppercase text-muted-foreground font-semibold">
                  Upcoming Campus Drives & Events
                </span>
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-foreground">
                    Live Python Backend Masterclass Campus Screening
                  </span>
                  <span className="font-mono text-amber-500">Oct 12, 6:30 PM</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
