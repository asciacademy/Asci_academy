"use client"

import * as React from "react"
import Link from "next/link"
import { ArrowDown, ArrowUp, ChevronLeft, ChevronRight, Download, Search } from "lucide-react"
import { EmptyState } from "@/components/ui/empty-state"

export interface ServerTableColumn<T> {
  key: string
  header: string
  sortable?: boolean
  className?: string
  render: (row: T) => React.ReactNode
  csvValue?: (row: T) => string | number | null | undefined
}

export interface ServerDataTableProps<T extends { id: string }> {
  rows: T[]
  columns: ServerTableColumn<T>[]
  totalCount: number
  page: number
  pageSize: number
  basePath: string
  search?: string
  sort?: string
  dir?: "asc" | "desc"
  filterValue?: string
  filterOptions?: { label: string; value: string }[]
  filterParam?: string
  filterLabel?: string
  exportFilename?: string
  emptyTitle?: string
  emptyDescription?: string
}

function escapeCsvCell(raw: unknown): string {
  const s = raw == null ? "" : String(raw)
  // Guard spreadsheet formula injection (=, +, -, @)
  const neutralized = /^[=+\-@\t\r]/.test(s) ? `'${s}` : s
  return `"${neutralized.replace(/"/g, '""')}"`
}

export function ServerDataTable<T extends { id: string }>({
  rows,
  columns,
  totalCount,
  page,
  pageSize,
  basePath,
  search = "",
  sort = "",
  dir = "desc",
  filterValue = "",
  filterOptions,
  filterParam = "status",
  filterLabel = "Status",
  exportFilename = "export.csv",
  emptyTitle = "No records found",
  emptyDescription = "Try adjusting your search or filters.",
}: ServerDataTableProps<T>) {
  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize))

  const buildHref = (patch: Record<string, string | number | undefined>) => {
    const params = new URLSearchParams()
    if (search) params.set("q", search)
    if (sort) params.set("sort", sort)
    if (dir) params.set("dir", dir)
    if (filterValue) params.set(filterParam, filterValue)
    params.set("page", String(page))
    Object.entries(patch).forEach(([k, v]) => {
      if (v === undefined || v === "") params.delete(k)
      else params.set(k, String(v))
    })
    const qs = params.toString()
    return qs ? `${basePath}?${qs}` : basePath
  }

  const handleExportCsv = () => {
    const header = columns.map((c) => escapeCsvCell(c.header)).join(",")
    const body = rows.map((row) =>
      columns
        .map((c) => {
          if (c.csvValue) return escapeCsvCell(c.csvValue(row))
          const fallback = (row as Record<string, unknown>)[c.key]
          return escapeCsvCell(typeof fallback === "object" ? JSON.stringify(fallback) : fallback)
        })
        .join(",")
    )
    const blob = new Blob([[header, ...body].join("\n")], { type: "text/csv;charset=utf-8;" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = exportFilename
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 rounded-[var(--ds-radius-lg)] border border-[var(--ds-border)] bg-[var(--ds-surface)] p-3.5 sm:flex-row sm:items-center sm:justify-between">
        <form action={basePath} method="get" className="flex flex-1 flex-wrap items-center gap-2">
          <div className="relative min-w-[200px] flex-1">
            <Search className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-[var(--ds-text-muted)]" aria-hidden="true" />
            <label htmlFor={`table-search-${basePath}`} className="sr-only">
              Search records
            </label>
            <input
              id={`table-search-${basePath}`}
              name="q"
              type="search"
              defaultValue={search}
              placeholder="Search…"
              className="min-h-10 w-full rounded-[var(--ds-radius-md)] border border-[var(--ds-border-strong)] bg-[var(--ds-canvas)] pl-9 pr-3 text-sm text-[var(--ds-text)] focus:border-[var(--ds-primary)] focus:outline-none"
            />
          </div>
          {filterOptions && filterOptions.length > 0 && (
            <>
              <label htmlFor={`table-filter-${basePath}`} className="sr-only">
                {filterLabel}
              </label>
              <select
                id={`table-filter-${basePath}`}
                name={filterParam}
                defaultValue={filterValue}
                className="min-h-10 rounded-[var(--ds-radius-md)] border border-[var(--ds-border-strong)] bg-[var(--ds-canvas)] px-3 text-xs font-medium text-[var(--ds-text)]"
              >
                <option value="">All {filterLabel.toLowerCase()}</option>
                {filterOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </>
          )}
          {sort && <input type="hidden" name="sort" value={sort} />}
          {dir && <input type="hidden" name="dir" value={dir} />}
          <button
            type="submit"
            className="inline-flex min-h-10 cursor-pointer items-center rounded-[var(--ds-radius-md)] bg-[var(--ds-primary)] px-4 text-xs font-semibold text-[var(--ds-primary-fg)] hover:bg-[var(--ds-primary-hover)]"
          >
            Apply
          </button>
        </form>

        <button
          type="button"
          onClick={handleExportCsv}
          disabled={rows.length === 0}
          className="inline-flex min-h-10 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-[var(--ds-radius-md)] border border-[var(--ds-border-strong)] bg-[var(--ds-surface)] px-3.5 text-xs font-semibold text-[var(--ds-text)] hover:border-[var(--ds-primary)] disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Download className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Export CSV</span>
        </button>
      </div>

      {rows.length === 0 ? (
        <EmptyState
          title={emptyTitle}
          description={emptyDescription}
          action={{ label: "Reset filters", href: basePath }}
        />
      ) : (
        <div className="overflow-x-auto rounded-[var(--ds-radius-lg)] border border-[var(--ds-border)] bg-[var(--ds-surface)]">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead className="border-b border-[var(--ds-border)] bg-[var(--ds-canvas)] text-xs font-semibold text-[var(--ds-text-muted)]">
              <tr>
                {columns.map((col) => {
                  const isSorted = sort === col.key
                  const nextDir = isSorted && dir === "asc" ? "desc" : "asc"
                  return (
                    <th key={col.key} className={`px-4 py-3 ${col.className ?? ""}`}>
                      {col.sortable ? (
                        <Link
                          href={buildHref({ sort: col.key, dir: nextDir, page: 1 })}
                          className="inline-flex items-center gap-1 hover:text-[var(--ds-text)]"
                        >
                          <span>{col.header}</span>
                          {isSorted &&
                            (dir === "asc" ? (
                              <ArrowUp className="h-3 w-3" aria-hidden="true" />
                            ) : (
                              <ArrowDown className="h-3 w-3" aria-hidden="true" />
                            ))}
                        </Link>
                      ) : (
                        col.header
                      )}
                    </th>
                  )
                })}
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--ds-border)]">
              {rows.map((row) => (
                <tr key={row.id} className="hover:bg-[var(--ds-canvas)]/60">
                  {columns.map((col) => (
                    <td key={col.key} className={`px-4 py-3 align-middle ${col.className ?? ""}`}>
                      {col.render(row)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--ds-text-muted)]">
        <span>
          Showing page <strong className="text-[var(--ds-text)]">{page}</strong> of{" "}
          <strong className="text-[var(--ds-text)]">{totalPages}</strong> ({totalCount} total)
        </span>
        <div className="flex items-center gap-2">
          <Link
            href={buildHref({ page: Math.max(1, page - 1) })}
            aria-disabled={page <= 1}
            className={`inline-flex min-h-9 items-center gap-1 rounded-[var(--ds-radius-md)] border border-[var(--ds-border)] bg-[var(--ds-surface)] px-3 font-medium ${
              page <= 1 ? "pointer-events-none opacity-40" : "hover:border-[var(--ds-primary)] text-[var(--ds-text)]"
            }`}
          >
            <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Previous
          </Link>
          <Link
            href={buildHref({ page: Math.min(totalPages, page + 1) })}
            aria-disabled={page >= totalPages}
            className={`inline-flex min-h-9 items-center gap-1 rounded-[var(--ds-radius-md)] border border-[var(--ds-border)] bg-[var(--ds-surface)] px-3 font-medium ${
              page >= totalPages ? "pointer-events-none opacity-40" : "hover:border-[var(--ds-primary)] text-[var(--ds-text)]"
            }`}
          >
            Next
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  )
}
