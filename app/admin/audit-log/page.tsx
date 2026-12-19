import { requireRole } from "@/lib/auth"
import { PageHeader } from "@/components/ui/page-header"
import { ServerDataTable, type ServerTableColumn } from "@/components/ui/server-data-table"

export const metadata = {
  title: "Audit Log — Admin",
  description: "Paginated audit trail of sensitive admin actions, payment approvals, and commission payouts.",
}

interface AuditLogRow {
  id: string
  actor_email: string | null
  actor_id: string | null
  action: string
  target_type: string
  target_id: string
  metadata: Record<string, unknown>
  created_at: string
}

const PAGE_SIZE = 20

export default async function AdminAuditLogPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; action?: string; sort?: string; dir?: string; page?: string }>
}) {
  const auth = await requireRole("admin", {
    mode: "redirect",
    loginPath: "/auth/login",
    next: "/admin/audit-log",
    forbiddenRedirect: "/",
  })

  const params = await searchParams
  const search = (params.q ?? "").trim().slice(0, 80)
  const actionFilter = (params.action ?? "").trim()
  const sortKey = params.sort === "action" ? "action" : "created_at"
  const dir: "asc" | "desc" = params.dir === "asc" ? "asc" : "desc"
  const page = Math.max(1, parseInt(params.page || "1", 10) || 1)
  const from = (page - 1) * PAGE_SIZE
  const to = from + PAGE_SIZE - 1

  let rows: AuditLogRow[] = []
  let totalCount = 0
  let unavailable = false

  try {
    let query = auth.supabase
      .from("admin_audit_logs")
      .select("id, actor_email, actor_id, action, target_type, target_id, metadata, created_at", {
        count: "exact",
      })
      .order(sortKey, { ascending: dir === "asc" })
      .range(from, to)

    if (actionFilter) query = query.eq("action", actionFilter)
    if (search) query = query.or(`actor_email.ilike.%${search}%,target_id.ilike.%${search}%,action.ilike.%${search}%`)

    const { data, count, error } = await query
    if (error) unavailable = true
    else {
      rows = (data ?? []) as AuditLogRow[]
      totalCount = count ?? rows.length
    }
  } catch {
    unavailable = true
  }

  const columns: ServerTableColumn<AuditLogRow>[] = [
    {
      key: "created_at",
      header: "Timestamp",
      sortable: true,
      csvValue: (r) => r.created_at,
      render: (r) => (
        <span className="font-mono text-xs text-[var(--ds-text-muted)]">
          {new Date(r.created_at).toLocaleString("en-IN")}
        </span>
      ),
    },
    {
      key: "action",
      header: "Action",
      sortable: true,
      csvValue: (r) => r.action,
      render: (r) => <span className="font-mono text-xs font-semibold text-[var(--ds-text)]">{r.action}</span>,
    },
    {
      key: "actor_email",
      header: "Actor",
      csvValue: (r) => r.actor_email ?? r.actor_id ?? "",
      render: (r) => <span className="text-xs text-[var(--ds-text)]">{r.actor_email || r.actor_id || "—"}</span>,
    },
    {
      key: "target_id",
      header: "Target",
      csvValue: (r) => `${r.target_type}:${r.target_id}`,
      render: (r) => (
        <div className="text-xs">
          <div className="text-[var(--ds-text-muted)]">{r.target_type}</div>
          <div className="font-mono text-[11px] text-[var(--ds-text)]">{r.target_id}</div>
        </div>
      ),
    },
    {
      key: "metadata",
      header: "Details",
      csvValue: (r) => JSON.stringify(r.metadata ?? {}),
      render: (r) => (
        <pre className="max-w-[260px] overflow-x-auto font-mono text-[10px] text-[var(--ds-text-muted)]">
          {JSON.stringify(r.metadata ?? {})}
        </pre>
      ),
    },
  ]

  return (
    <div className="space-y-6">
      <PageHeader
        title="Admin audit log"
        description="Read-only record of privileged actions, UTR approvals/rejections, and payout updates."
      />

      {unavailable ? (
        <div className="rounded-[var(--ds-radius-lg)] border border-[#F59E0B] bg-[#F59E0B]/10 p-5 text-sm text-[var(--ds-text)]">
          The <code>admin_audit_logs</code> table is not available yet in this database. Apply the Phase 1 migration (<code>supabase/migrations/20261218000000_phase1_security_and_payments.sql</code>) to enable audit logging.
        </div>
      ) : (
        <ServerDataTable
          rows={rows}
          columns={columns}
          totalCount={totalCount}
          page={page}
          pageSize={PAGE_SIZE}
          basePath="/admin/audit-log"
          search={search}
          sort={sortKey}
          dir={dir}
          filterParam="action"
          filterLabel="Action"
          filterValue={actionFilter}
          filterOptions={[
            { label: "UTR Approved", value: "payment_utr_approved" },
            { label: "UTR Rejected", value: "payment_utr_rejected" },
            { label: "Commission Paid", value: "ambassador_commission_paid" },
          ]}
          exportFilename="admin-audit-log.csv"
          emptyTitle="No audit events recorded yet"
          emptyDescription="Privileged actions such as UTR approvals and payouts will appear here."
        />
      )}
    </div>
  )
}
