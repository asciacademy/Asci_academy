"use client"

import React, { useState, useEffect } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Loader2 } from "lucide-react"
import { toast } from "sonner"
import type { Opportunity, OpportunityType, OpportunityMode } from "@/types/opportunities"
import { adminEditOpportunityAction } from "@/app/actions/admin-opportunities"

interface EditOpportunityModalProps {
  opportunity: Opportunity | null
  open: boolean
  onOpenChange: (open: boolean) => void
  onSaved?: () => void
}

export function EditOpportunityModal({
  opportunity,
  open,
  onOpenChange,
  onSaved,
}: EditOpportunityModalProps) {
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState<{
    title: string
    type: OpportunityType
    mode: OpportunityMode
    location: string
    registrationDeadline: string
    prizePool: string
    eligibility: string
    skills: string
    description: string
  }>({
    title: "",
    type: "hackathon",
    mode: "online",
    location: "",
    registrationDeadline: "",
    prizePool: "",
    eligibility: "",
    skills: "",
    description: "",
  })

  useEffect(() => {
    if (!opportunity) return
    let active = true
    queueMicrotask(() => {
      if (!active) return
      setFormData({
        title: opportunity.title || "",
        type: opportunity.type || "hackathon",
        mode: opportunity.mode || "online",
        location: opportunity.location || "",
        registrationDeadline: opportunity.registration_deadline
          ? new Date(opportunity.registration_deadline).toISOString().substring(0, 16)
          : "",
        prizePool: opportunity.prize_pool ? String(opportunity.prize_pool) : "",
        eligibility: opportunity.eligibility || "",
        skills: (opportunity.skills || []).join(", "),
        description: opportunity.description || "",
      })
    })
    return () => { active = false }
  }, [opportunity])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!opportunity) return

    setLoading(true)
    try {
      const skillsArr = formData.skills
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean)

      const payload: Partial<Opportunity> = {
        title: formData.title,
        type: formData.type,
        mode: formData.mode,
        location: formData.location || null,
        registration_deadline: formData.registrationDeadline
          ? new Date(formData.registrationDeadline).toISOString()
          : null,
        prize_pool: formData.prizePool ? parseFloat(formData.prizePool) : null,
        eligibility: formData.eligibility || null,
        skills: skillsArr,
        description: formData.description || null,
      }

      const res = await adminEditOpportunityAction(opportunity.id, payload)
      if (res.success) {
        toast.success(res.message)
        onOpenChange(false)
        onSaved?.()
      } else {
        toast.error(res.message)
      }
    } catch (err: any) {
      toast.error(`Edit failed: ${err.message}`)
    } finally {
      setLoading(false)
    }
  }

  if (!opportunity) return null

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl bg-card border-hairline text-foreground p-6 rounded-2xl shadow-2xl backdrop-blur-2xl">
        <form onSubmit={handleSubmit} className="space-y-4">
          <DialogHeader className="border-b border-hairline pb-3">
            <DialogTitle className="text-xl font-bold font-display">
              Edit Opportunity Record
            </DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground">
              Modifications will create a new immutable version in <code className="font-mono text-primary">opportunity_versions</code> with change tracking.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-3 text-sm">
            <div>
              <Label className="text-xs font-semibold">Title</Label>
              <Input
                value={formData.title}
                onChange={(e) => setFormData((p) => ({ ...p, title: e.target.value }))}
                required
                className="mt-1 bg-background/60 border-hairline text-sm"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label className="text-xs font-semibold">Opportunity Type</Label>
                <Select
                  value={formData.type}
                  onValueChange={(val: OpportunityType) => setFormData((p) => ({ ...p, type: val }))}
                >
                  <SelectTrigger className="mt-1 bg-background/60 border-hairline text-xs">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-hairline text-xs">
                    <SelectItem value="hackathon">Hackathon</SelectItem>
                    <SelectItem value="competition">Competition</SelectItem>
                    <SelectItem value="internship">Internship</SelectItem>
                    <SelectItem value="job">Job</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-xs font-semibold">Mode</Label>
                <Select
                  value={formData.mode}
                  onValueChange={(val: OpportunityMode) => setFormData((p) => ({ ...p, mode: val }))}
                >
                  <SelectTrigger className="mt-1 bg-background/60 border-hairline text-xs">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-hairline text-xs">
                    <SelectItem value="online">Online / Virtual</SelectItem>
                    <SelectItem value="hybrid">Hybrid</SelectItem>
                    <SelectItem value="in-person">In-Person</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label className="text-xs font-semibold">Location / City</Label>
                <Input
                  value={formData.location}
                  onChange={(e) => setFormData((p) => ({ ...p, location: e.target.value }))}
                  placeholder="e.g. Bengaluru, India"
                  className="mt-1 bg-background/60 border-hairline text-xs"
                />
              </div>

              <div>
                <Label className="text-xs font-semibold">Registration Deadline</Label>
                <Input
                  type="datetime-local"
                  value={formData.registrationDeadline}
                  onChange={(e) => setFormData((p) => ({ ...p, registrationDeadline: e.target.value }))}
                  className="mt-1 bg-background/60 border-hairline text-xs"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label className="text-xs font-semibold">Prize Pool / Stipend Amount (INR)</Label>
                <Input
                  type="number"
                  value={formData.prizePool}
                  onChange={(e) => setFormData((p) => ({ ...p, prizePool: e.target.value }))}
                  placeholder="e.g. 250000"
                  className="mt-1 bg-background/60 border-hairline text-xs"
                />
              </div>

              <div>
                <Label className="text-xs font-semibold">Skills (Comma-separated)</Label>
                <Input
                  value={formData.skills}
                  onChange={(e) => setFormData((p) => ({ ...p, skills: e.target.value }))}
                  placeholder="e.g. Python, AI, React"
                  className="mt-1 bg-background/60 border-hairline text-xs"
                />
              </div>
            </div>

            <div>
              <Label className="text-xs font-semibold">Eligibility Requirements</Label>
              <Input
                value={formData.eligibility}
                onChange={(e) => setFormData((p) => ({ ...p, eligibility: e.target.value }))}
                placeholder="e.g. College students and working professionals"
                className="mt-1 bg-background/60 border-hairline text-xs"
              />
            </div>

            <div>
              <Label className="text-xs font-semibold">Description</Label>
              <Textarea
                rows={3}
                value={formData.description}
                onChange={(e) => setFormData((p) => ({ ...p, description: e.target.value }))}
                className="mt-1 bg-background/60 border-hairline text-xs"
              />
            </div>
          </div>

          <DialogFooter className="pt-3 border-t border-hairline flex items-center justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => onOpenChange(false)}
              disabled={loading}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              size="sm"
              disabled={loading}
              className="bg-primary text-primary-foreground font-medium"
            >
              {loading ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 mr-1.5 animate-spin" />
                  Saving Version...
                </>
              ) : (
                "Save Changes & Increment Version"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
