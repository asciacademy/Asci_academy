"use client"

import * as React from "react"
import { CheckCircle2, Download, Loader2, RefreshCw, XCircle } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { EmptyState } from "@/components/ui/empty-state"

interface PaymentOrderItem {
  orderId: string
  userId: string
  userEmail: string
  plan: string
  billingCycle: string
  amountINR: number
  status: "pending" | "awaiting_verification" | "verified" | "rejected"
  utrNumber?: string
  verifiedBy?: string
  verifiedAt?: string
  createdAt: string
}

function escapeCsv(v: unknown): string {
  const s = v == null ? "" : String(v)
  const safe = /^[=+\-@\t\r]/.test(s) ? `'${s}` : s
  return `"${safe.replace(/"/g, '""')}"`
}

export function UtrApprovalQueue() {
  const [orders, setOrders] = React.useState<PaymentOrderItem[]>([])
  const [filter, setFilter] = React.useState<string>("awaiting_verification")
  const [loading, setLoading] = React.useState(true)
  const [busyId, setBusyId] = React.useState<string | null>(null)
  const [error, setError] = React.useState<string | null>(null)
  const [notice, setNotice] = React.useState<string | null>(null)
  const [confirmTarget, setConfirmTarget] = React.useState<{ order: PaymentOrderItem; approved: boolean } | null>(null)
  const [note, setNote] = React.useState("")

  const loadOrders = React.useCallback(async (status: string, setLoadingState = true) => {
    if (setLoadingState) setLoading(true)
    setError(null)
    try {
      const qs = status && status !== "all" ? `?status=${encodeURIComponent(status)}` : ""
      const res = await fetch(`/api/payments/verify${qs}`, { cache: "no-store" })
      if (!res.ok) {
        const msg = await res.text()
        setError(msg || "Could not load payment orders.")
        setOrders([])
        return
      }
      const data = (await res.json()) as { orders?: PaymentOrderItem[] }
      setOrders(data.orders ?? [])
    } catch {
      setError("Network error while loading payment orders.")
    } finally {
      setLoading(false)
    }
  }, [])

  React.useEffect(() => {
    let active = true
    const qs = filter && filter !== "all" ? `?status=${encodeURIComponent(filter)}` : ""
    fetch(`/api/payments/verify${qs}`, { cache: "no-store" })
      .then(async (res) => {
        if (!active) return
        if (!res.ok) {
          const msg = await res.text()
          setError(msg || "Could not load payment orders.")
          setOrders([])
          return
        }
        const data = (await res.json()) as { orders?: PaymentOrderItem[] }
        setOrders(data.orders ?? [])
      })
      .catch(() => {
        if (active) setError("Network error while loading payment orders.")
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [filter])

  const submitDecision = async () => {
    if (!confirmTarget) return
    const { order, approved } = confirmTarget
    setBusyId(order.orderId)
    setError(null)
    setNotice(null)
    try {
      const res = await fetch("/api/payments/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          orderId: order.orderId,
          approved,
          note: note.trim() || undefined,
        }),
      })
      if (!res.ok) {
        const msg = await res.text()
        setError(msg || "Failed to update payment order.")
        return
      }
      setNotice(
        approved
          ? `Approved ${order.orderId} and logged reviewer in audit trail.`
          : `Rejected ${order.orderId} and logged reviewer in audit trail.`
      )
      setConfirmTarget(null)
      setNote("")
      await loadOrders(filter)
    } catch {
      setError("Network error submitting verification decision.")
    } finally {
      setBusyId(null)
    }
  }

  const exportCsv = () => {
    const header = ["Order ID", "User Email", "Plan", "Cycle", "Amount INR", "UTR", "Status", "Reviewed By", "Reviewed At", "Created At"].join(",")
    const lines = orders.map((o) =>
      [o.orderId, o.userEmail, o.plan, o.billingCycle, o.amountINR, o.utrNumber ?? "", o.status, o.verifiedBy ?? "", o.verifiedAt ?? "", o.createdAt]
        .map(escapeCsv)
        .join(",")
    )
    const blob = new Blob([[header, ...lines].join("\n")], { type: "text/csv;charset=utf-8;" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `utr-orders-${filter}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <section aria-labelledby="utr-queue-heading" className="space-y-4 rounded-[var(--ds-radius-lg)] border border-[var(--ds-border)] bg-[var(--ds-surface)] p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--ds-border)] pb-4">
        <div>
          <h2 id="utr-queue-heading" className="font-display text-xl font-bold text-[var(--ds-text)]">
            UTR verification queue
          </h2>
          <p className="text-xs text-[var(--ds-text-muted)]">
            Manual UPI transfers stay pending until an admin approves or rejects them. Every decision logs your admin account in the audit log.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <label htmlFor="utr-status-filter" className="sr-only">Filter by status</label>
          <select
            id="utr-status-filter"
            value={filter}
            onChange={(e) => {
              setLoading(true)
              setError(null)
              setFilter(e.target.value)
            }}
            className="min-h-9 rounded-[var(--ds-radius-md)] border border-[var(--ds-border-strong)] bg-[var(--ds-canvas)] px-3 text-xs font-medium text-[var(--ds-text)]"
          >
            <option value="awaiting_verification">Awaiting verification</option>
            <option value="pending">Pending</option>
            <option value="verified">Verified</option>
            <option value="rejected">Rejected</option>
            <option value="all">All orders</option>
          </select>
          <button
            type="button"
            onClick={() => void loadOrders(filter)}
            className="inline-flex min-h-9 cursor-pointer items-center gap-1 rounded-[var(--ds-radius-md)] border border-[var(--ds-border-strong)] bg-[var(--ds-surface)] px-3 text-xs font-medium text-[var(--ds-text)] hover:border-[var(--ds-primary)]"
          >
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            Refresh
          </button>
          <button
            type="button"
            onClick={exportCsv}
            disabled={orders.length === 0}
            className="inline-flex min-h-9 cursor-pointer items-center gap-1 rounded-[var(--ds-radius-md)] border border-[var(--ds-border-strong)] bg-[var(--ds-surface)] px-3 text-xs font-medium text-[var(--ds-text)] hover:border-[var(--ds-primary)] disabled:opacity-50"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            Export CSV
          </button>
        </div>
      </div>

      {error && (
        <div role="alert" className="rounded-[var(--ds-radius-md)] border border-[var(--ds-danger)]/30 bg-[var(--ds-danger-soft)] px-4 py-2.5 text-xs text-[var(--ds-danger)]">
          {error}
        </div>
      )}
      {notice && (
        <div role="status" className="rounded-[var(--ds-radius-md)] border border-[var(--ds-success)]/30 bg-[var(--ds-success-soft)] px-4 py-2.5 text-xs text-[var(--ds-success)]">
          {notice}
        </div>
      )}

      {loading ? (
        <div className="flex items-center justify-center gap-2 py-10 text-xs text-[var(--ds-text-muted)]">
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          Loading payment orders…
        </div>
      ) : orders.length === 0 ? (
        <EmptyState
          title="No payment orders in this queue"
          description="Submitted UTRs awaiting manual verification will appear here."
        />
      ) : (
        <div className="overflow-x-auto rounded-[var(--ds-radius-md)] border border-[var(--ds-border)]">
          <table className="w-full min-w-[720px] text-left text-xs">
            <thead className="border-b border-[var(--ds-border)] bg-[var(--ds-canvas)] font-semibold text-[var(--ds-text-muted)]">
              <tr>
                <th className="px-3.5 py-2.5">Order / UTR</th>
                <th className="px-3.5 py-2.5">User</th>
                <th className="px-3.5 py-2.5">Plan</th>
                <th className="px-3.5 py-2.5">Amount</th>
                <th className="px-3.5 py-2.5">Status</th>
                <th className="px-3.5 py-2.5">Reviewer</th>
                <th className="px-3.5 py-2.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--ds-border)]">
              {orders.map((order) => {
                const canDecide = order.status === "pending" || order.status === "awaiting_verification"
                return (
                  <tr key={order.orderId} className="hover:bg-[var(--ds-canvas)]/60">
                    <td className="px-3.5 py-3 font-mono">
                      <div className="font-semibold text-[var(--ds-text)]">{order.orderId}</div>
                      <div className="text-[11px] text-[var(--ds-text-muted)]">
                        {order.utrNumber ? `UTR: ${order.utrNumber}` : "No UTR submitted"}
                      </div>
                    </td>
                    <td className="px-3.5 py-3 text-[var(--ds-text)]">{order.userEmail}</td>
                    <td className="px-3.5 py-3 text-[var(--ds-text-muted)]">
                      {order.plan} ({order.billingCycle})
                    </td>
                    <td className="px-3.5 py-3 font-mono font-semibold text-[var(--ds-text)]">
                      ₹{order.amountINR.toLocaleString("en-IN")}
                    </td>
                    <td className="px-3.5 py-3">
                      <Badge
                        variant={
                          order.status === "verified"
                            ? "success"
                            : order.status === "rejected"
                              ? "destructive"
                              : "warning"
                        }
                      >
                        {order.status.replace("_", " ")}
                      </Badge>
                    </td>
                    <td className="px-3.5 py-3 text-[var(--ds-text-muted)]">
                      {order.verifiedBy || "—"}
                      {order.verifiedAt && (
                        <div className="font-mono text-[10px]">
                          {new Date(order.verifiedAt).toLocaleDateString("en-IN")}
                        </div>
                      )}
                    </td>
                    <td className="px-3.5 py-3 text-right">
                      {canDecide ? (
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            disabled={busyId === order.orderId}
                            onClick={() => setConfirmTarget({ order, approved: true })}
                            className="inline-flex min-h-8 cursor-pointer items-center gap-1 rounded-[var(--ds-radius-sm)] bg-[var(--ds-success)] px-2.5 text-[11px] font-semibold text-white hover:opacity-90 disabled:opacity-50"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                            Approve
                          </button>
                          <button
                            type="button"
                            disabled={busyId === order.orderId}
                            onClick={() => setConfirmTarget({ order, approved: false })}
                            className="inline-flex min-h-8 cursor-pointer items-center gap-1 rounded-[var(--ds-radius-sm)] bg-[var(--ds-danger)] px-2.5 text-[11px] font-semibold text-white hover:opacity-90 disabled:opacity-50"
                          >
                            <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                            Reject
                          </button>
                        </div>
                      ) : (
                        <span className="text-[11px] text-[var(--ds-text-muted)]">Resolved</span>
                      )}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Confirmation Dialog */}
      {confirmTarget && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="utr-confirm-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
        >
          <div className="w-full max-w-md space-y-4 rounded-[var(--ds-radius-lg)] border border-[var(--ds-border)] bg-[var(--ds-surface)] p-6 shadow-[var(--ds-shadow-lg)]">
            <h3 id="utr-confirm-title" className="font-display text-lg font-bold text-[var(--ds-text)]">
              {confirmTarget.approved ? "Approve payment order?" : "Reject payment order?"}
            </h3>
            <p className="text-xs leading-5 text-[var(--ds-text-muted)]">
              Order <strong className="font-mono text-[var(--ds-text)]">{confirmTarget.order.orderId}</strong> for{" "}
              <strong className="text-[var(--ds-text)]">{confirmTarget.order.userEmail}</strong> (₹
              {confirmTarget.order.amountINR.toLocaleString("en-IN")}
              {confirmTarget.order.utrNumber ? `, UTR ${confirmTarget.order.utrNumber}` : ""}).
              {confirmTarget.approved
                ? " This grants subscription access idempotently and logs your approval."
                : " This marks the order rejected without granting access."}
            </p>
            <div>
              <label htmlFor="utr-review-note" className="text-xs font-medium text-[var(--ds-text)]">
                Optional reviewer note
              </label>
              <input
                id="utr-review-note"
                type="text"
                maxLength={300}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="e.g. Verified in bank statement"
                className="mt-1 min-h-10 w-full rounded-[var(--ds-radius-md)] border border-[var(--ds-border-strong)] bg-[var(--ds-canvas)] px-3 text-xs text-[var(--ds-text)]"
              />
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  setConfirmTarget(null)
                  setNote("")
                }}
                className="min-h-9 cursor-pointer rounded-[var(--ds-radius-md)] border border-[var(--ds-border-strong)] px-4 text-xs font-medium text-[var(--ds-text)]"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={busyId !== null}
                onClick={() => void submitDecision()}
                className={`min-h-9 cursor-pointer rounded-[var(--ds-radius-md)] px-4 text-xs font-semibold text-white disabled:opacity-50 ${
                  confirmTarget.approved ? "bg-[var(--ds-success)]" : "bg-[var(--ds-danger)]"
                }`}
              >
                {busyId ? "Saving…" : confirmTarget.approved ? "Confirm approval" : "Confirm rejection"}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
