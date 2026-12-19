import React from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it } from "vitest"
import { ROLE_SIDEBAR_NAV, ROLE_BADGE } from "@/lib/navigation"
import { ServerDataTable } from "@/components/ui/server-data-table"
import { GROWTH_NAV_LINKS } from "@/components/admin/admin-sidebar"

describe("Phase 8 unified role shells & navigation", () => {
  it("defines menus for student, instructor, employer, and admin with canonical routes", () => {
    const allHrefs = (role: keyof typeof ROLE_SIDEBAR_NAV) =>
      ROLE_SIDEBAR_NAV[role].flatMap((g) => g.items.map((i) => i.href))

    // Student prioritizes continue learning, practice, deadlines, certificates, billing, settings
    const studentHrefs = allHrefs("student")
    expect(studentHrefs).toContain("/dashboard/learning")
    expect(studentHrefs).toContain("/dashboard/practice")
    expect(studentHrefs).toContain("/dashboard/opportunities")
    expect(studentHrefs).toContain("/dashboard/certificates")
    expect(studentHrefs).toContain("/dashboard/purchases")
    expect(studentHrefs).toContain("/dashboard/profile")

    // Instructor points to canonical /studio routes
    expect(allHrefs("instructor")).toContain("/studio")
    expect(allHrefs("instructor")).toContain("/studio/courses/new")
    expect(allHrefs("instructor")).toContain("/studio/live")

    // Employer points to canonical /employer routes
    const empHrefs = allHrefs("employer")
    expect(empHrefs).toContain("/employer/listings")
    expect(empHrefs).toContain("/employer/applicants")
    expect(empHrefs).toContain("/employer/interviews")
    expect(empHrefs).toContain("/employer/organization")

    // Admin points to payments/UTR queue, audit log, and canonical /admin/growth/*
    const adminHrefs = allHrefs("admin")
    expect(adminHrefs).toContain("/admin/users")
    expect(adminHrefs).toContain("/admin/payments")
    expect(adminHrefs).toContain("/admin/audit-log")
    expect(adminHrefs).toContain("/admin/growth/colleges")
    expect(adminHrefs).toContain("/admin/growth/leads")
    expect(adminHrefs).toContain("/admin/growth/ambassadors")
    expect(adminHrefs).toContain("/admin/growth/campaigns")
    expect(adminHrefs).toContain("/admin/growth/masterclasses")
    expect(adminHrefs).toContain("/admin/growth/rewards")
    expect(adminHrefs).toContain("/admin/growth/tasks")

    for (const legacy of ["/admin/leads", "/admin/colleges", "/admin/ambassadors", "/admin/campaigns", "/admin/masterclasses", "/admin/rewards"]) {
      expect(adminHrefs).not.toContain(legacy)
      expect(GROWTH_NAV_LINKS.map((l) => l.href)).not.toContain(legacy)
    }

    expect(ROLE_BADGE.student.label).toBe("Student")
    expect(ROLE_BADGE.instructor.label).toBe("Instructor")
    expect(ROLE_BADGE.employer.label).toBe("Employer")
    expect(ROLE_BADGE.admin.label).toBe("Admin")
  })

  it("renders ServerDataTable rows, sort link, pagination, CSV export, and empty state", () => {
    const htmlWithRows = renderToStaticMarkup(
      <ServerDataTable
        rows={[{ id: "1", name: "Ada" }]}
        columns={[{ key: "name", header: "Name", sortable: true, render: (r) => r.name }]}
        totalCount={40}
        page={2}
        pageSize={20}
        basePath="/admin/audit-log"
        sort="name"
        dir="asc"
      />
    )
    expect(htmlWithRows).toContain("Ada")
    expect(htmlWithRows).toContain("Export CSV")
    expect(htmlWithRows).toContain("page=1")
    expect(htmlWithRows).toContain("dir=desc")

    const htmlEmpty = renderToStaticMarkup(
      <ServerDataTable
        rows={[]}
        columns={[{ key: "name", header: "Name", render: (r: { id: string; name: string }) => r.name }]}
        totalCount={0}
        page={1}
        pageSize={20}
        basePath="/admin/audit-log"
        emptyTitle="Nothing here yet"
      />
    )
    expect(htmlEmpty).toContain("Nothing here yet")
  })
})
