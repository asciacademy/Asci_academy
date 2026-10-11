"use client"

import React, { useState } from "react"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Search,
  Eye,
  Edit3,
  ExternalLink,
  Clock,
  CheckCircle2,
  Building2,
  Filter,
} from "lucide-react"
import type { Opportunity, OpportunityStatus } from "@/types/opportunities"
import { OpportunityInspectorModal } from "./opportunity-inspector-modal"
import { EditOpportunityModal } from "./edit-opportunity-modal"

interface AllOpportunitiesTableProps {
  initialOpportunities: Opportunity[]
  onRefresh?: () => void
}

export function AllOpportunitiesTable({
  initialOpportunities,
  onRefresh,
}: AllOpportunitiesTableProps) {
  const [opportunities, setOpportunities] = useState<Opportunity[]>(initialOpportunities)
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [typeFilter, setTypeFilter] = useState("all")
  const [inspectingId, setInspectingId] = useState<string | null>(null)
  const [editingOpportunity, setEditingOpportunity] = useState<Opportunity | null>(null)

  const filteredOpportunities = opportunities.filter((opp) => {
    if (statusFilter !== "all" && opp.status !== statusFilter) return false
    if (typeFilter !== "all" && opp.type !== typeFilter) return false
    if (search.trim()) {
      const q = search.toLowerCase()
      const titleMatch = opp.title.toLowerCase().includes(q)
      const locMatch = opp.location?.toLowerCase().includes(q)
      const orgMatch = opp.company?.name?.toLowerCase().includes(q)
      if (!titleMatch && !locMatch && !orgMatch) return false
    }
    return true
  })

  return (
    <div className="space-y-4">
      {/* Search & Filter Toolbar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-card/60 backdrop-blur-xl border border-hairline p-4 rounded-2xl">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by title, organization, or location..."
            className="pl-9 bg-background/60 border-hairline text-xs h-9"
          />
        </div>

        <div className="flex items-center gap-2">
          {/* Status Filter */}
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[130px] h-9 text-xs bg-background/60 border-hairline">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent className="bg-card border-hairline text-xs">
              <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value="published">Published</SelectItem>
              <SelectItem value="pending_review">Pending Review</SelectItem>
              <SelectItem value="expired">Expired</SelectItem>
              <SelectItem value="rejected">Rejected</SelectItem>
            </SelectContent>
          </Select>

          {/* Type Filter */}
          <Select value={typeFilter} onValueChange={setTypeFilter}>
            <SelectTrigger className="w-[130px] h-9 text-xs bg-background/60 border-hairline">
              <SelectValue placeholder="Type" />
            </SelectTrigger>
            <SelectContent className="bg-card border-hairline text-xs">
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="hackathon">Hackathons</SelectItem>
              <SelectItem value="competition">Competitions</SelectItem>
              <SelectItem value="internship">Internships</SelectItem>
              <SelectItem value="job">Jobs</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Table */}
      <div className="rounded-2xl border border-hairline bg-card/40 backdrop-blur-xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader className="bg-secondary/40">
              <TableRow className="border-b border-hairline hover:bg-transparent">
                <TableHead className="w-[320px] font-semibold text-xs">Opportunity</TableHead>
                <TableHead className="font-semibold text-xs">Type</TableHead>
                <TableHead className="font-semibold text-xs">Status</TableHead>
                <TableHead className="font-semibold text-xs">Deadline</TableHead>
                <TableHead className="font-semibold text-xs">Version</TableHead>
                <TableHead className="font-semibold text-xs text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredOpportunities.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-12 text-muted-foreground text-sm">
                    No opportunities match the selected criteria.
                  </TableCell>
                </TableRow>
              ) : (
                filteredOpportunities.map((opp) => (
                  <TableRow key={opp.id} className="border-b border-hairline/60 hover:bg-secondary/20 transition-colors">
                    {/* Opportunity info */}
                    <TableCell>
                      <div className="space-y-1">
                        <span className="font-semibold text-foreground text-sm line-clamp-1">
                          {opp.title}
                        </span>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <Building2 className="w-3.5 h-3.5 text-primary shrink-0" />
                          <span className="truncate max-w-[180px]">
                            {opp.company?.name || opp.organizer?.name || "Host Organization"}
                          </span>
                        </div>
                      </div>
                    </TableCell>

                    {/* Type */}
                    <TableCell>
                      <Badge variant="secondary" className="capitalize text-xs font-mono">
                        {opp.type}
                      </Badge>
                    </TableCell>

                    {/* Status */}
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={
                          opp.status === "published"
                            ? "border-primary/30 bg-primary/10 text-primary capitalize text-xs"
                            : opp.status === "pending_review"
                            ? "border-amber-500/30 bg-amber-500/10 text-amber-400 capitalize text-xs"
                            : opp.status === "expired"
                            ? "border-muted-foreground/30 bg-muted/40 text-muted-foreground capitalize text-xs"
                            : "border-red-500/30 bg-red-500/10 text-red-400 capitalize text-xs"
                        }
                      >
                        {opp.status.replace(/_/g, " ")}
                      </Badge>
                    </TableCell>

                    {/* Deadline */}
                    <TableCell>
                      <span className="text-xs font-mono text-muted-foreground">
                        {opp.registration_deadline
                          ? new Date(opp.registration_deadline).toLocaleDateString()
                          : "Rolling"}
                      </span>
                    </TableCell>

                    {/* Version */}
                    <TableCell>
                      <span className="text-xs font-mono text-muted-foreground">
                        v{opp.version_number || 1}
                      </span>
                    </TableCell>

                    {/* Actions */}
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <Button
                          variant="outline"
                          size="sm"
                          className="h-7 text-xs px-2 border-hairline gap-1"
                          onClick={() => setInspectingId(opp.id)}
                        >
                          <Eye className="w-3.5 h-3.5 text-primary" />
                          <span>Inspect</span>
                        </Button>

                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-7 text-xs px-2 text-muted-foreground hover:text-foreground"
                          onClick={() => setEditingOpportunity(opp)}
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          <span>Edit</span>
                        </Button>

                        {opp.source_url && (
                          <Button
                            variant="ghost"
                            size="sm"
                            asChild
                            className="h-7 w-7 p-0 text-muted-foreground hover:text-foreground"
                          >
                            <a href={opp.source_url} target="_blank" rel="noreferrer">
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* Inspector Modal */}
      <OpportunityInspectorModal
        opportunityId={inspectingId}
        open={Boolean(inspectingId)}
        onOpenChange={(open) => !open && setInspectingId(null)}
      />

      {/* Edit Modal */}
      <EditOpportunityModal
        opportunity={editingOpportunity}
        open={Boolean(editingOpportunity)}
        onOpenChange={(open) => !open && setEditingOpportunity(null)}
        onSaved={onRefresh}
      />
    </div>
  )
}
