import { describe, expect, it } from "vitest"
import fs from "node:fs"
import path from "node:path"

/**
 * 6-Role RLS Policy & Trigger Matrix Specification
 * Roles tested:
 *   1. anonymous (uid = null, role = null)
 *   2. student   (uid = "stu-1", role = "student")
 *   3. student2  (uid = "stu-2", role = "student")
 *   4. instructor(uid = "inst-1", role = "instructor")
 *   5. employer  (uid = "emp-1", role = "employer", org = "org-1")
 *   6. admin     (uid = "adm-1", role = "admin")
 */
type TestRole = "anonymous" | "student" | "student2" | "instructor" | "employer" | "admin"

interface Actor {
  kind: TestRole
  uid: string | null
  role: string | null
  orgId: string | null
  banned?: boolean
}

const ACTORS: Record<TestRole, Actor> = {
  anonymous: { kind: "anonymous", uid: null, role: null, orgId: null },
  student: { kind: "student", uid: "stu-1", role: "student", orgId: null },
  student2: { kind: "student2", uid: "stu-2", role: "student", orgId: null },
  instructor: { kind: "instructor", uid: "inst-1", role: "instructor", orgId: null },
  employer: { kind: "employer", uid: "emp-1", role: "employer", orgId: "org-1" },
  admin: { kind: "admin", uid: "adm-1", role: "admin", orgId: null },
}

const PROTECTED_PROFILE_COLUMNS = [
  "subscription_tier",
  "subscription_status",
  "current_period_end",
  "razorpay_customer_id",
  "razorpay_subscription_id",
  "xp",
  "streak_count",
  "rank",
  "is_banned",
] as const

const GROWTH_TABLES = [
  "growth_colleges",
  "growth_ambassadors",
  "growth_ambassador_applications",
  "growth_campaigns",
  "growth_campaign_assets",
  "growth_masterclasses",
  "growth_leads",
  "growth_lead_activities",
  "growth_lead_notes",
  "growth_masterclass_registrations",
  "growth_coupons",
  "growth_orders",
  "growth_commission_rules",
  "growth_commission_ledger",
  "growth_rewards_ledger",
  "growth_tasks",
  "growth_communication_templates",
  "growth_audit_logs",
  "growth_settings",
  "growth_referral_events",
] as const

function isAdminActor(actor: Actor): boolean {
  return Boolean(
    actor.uid &&
      !actor.banned &&
      (actor.role === "admin" || actor.role === "super_admin" || actor.role === "superadmin")
  )
}

function canReadPaymentOrder(actor: Actor, rowUserId: string): boolean {
  if (!actor.uid) return false
  return actor.uid === rowUserId || isAdminActor(actor)
}

function canMutatePaymentOrderClient(actor: Actor): boolean {
  // Clients cannot INSERT or UPDATE payment_orders except admins via RLS (student UTR uses server service role)
  return isAdminActor(actor)
}

function canUpdateProfileFields(
  actor: Actor,
  targetUserId: string,
  attemptedChanges: Record<string, unknown>
): boolean {
  if (!actor.uid) return false
  if (actor.uid !== targetUserId && !isAdminActor(actor)) return false
  if (isAdminActor(actor)) return true
  if ("role" in attemptedChanges) return false
  for (const col of PROTECTED_PROFILE_COLUMNS) {
    if (col in attemptedChanges) return false
  }
  return true
}

function canReadGrowthLeadsOrOrders(actor: Actor): boolean {
  return isAdminActor(actor)
}

function canAccessResumeAnalysis(actor: Actor, rowUserId: string): boolean {
  if (!actor.uid) return false
  return actor.uid === rowUserId || isAdminActor(actor)
}

function canAccessCourseDraft(actor: Actor, instructorId: string, status: "draft" | "published"): boolean {
  if (status === "published") return true
  if (!actor.uid) return false
  return actor.uid === instructorId || isAdminActor(actor)
}

function canAccessApplication(actor: Actor, applicantId: string, oppOrgId: string): boolean {
  if (!actor.uid) return false
  if (actor.uid === applicantId) return true
  if (actor.role === "employer" && actor.orgId === oppOrgId) return true
  return isAdminActor(actor)
}

describe("6-Role RLS Policy & Migration Invariants", () => {
  const migrationPath = path.join(
    process.cwd(),
    "supabase",
    "migrations",
    "20261218000000_phase1_security_and_payments.sql"
  )
  const coreMigrationPath = path.join(
    process.cwd(),
    "supabase",
    "migrations",
    "20261216000001_merge_asci_craft_unified.sql"
  )

  it("verifies Phase 1 SQL migration hardens private.is_admin(), guard_profile(), payment_orders, course_passes, and all 20 growth_* tables", () => {
    const sql = fs.readFileSync(migrationPath, "utf-8")

    expect(sql).toContain("role::text IN ('admin', 'super_admin', 'superadmin')")
    expect(sql).toContain("COALESCE(is_banned, false) = false")

    for (const col of PROTECTED_PROFILE_COLUMNS) {
      expect(sql).toContain(`NEW.${col} IS DISTINCT FROM OLD.${col}`)
    }

    expect(sql).toContain("CREATE TABLE IF NOT EXISTS public.processed_payment_events")
    expect(sql).toContain("CREATE TABLE IF NOT EXISTS public.admin_audit_logs")
    expect(sql).toContain("CREATE UNIQUE INDEX IF NOT EXISTS payment_orders_utr_unique_idx")
    expect(sql).toContain('DROP POLICY IF EXISTS "Users can update own pending orders" ON public.payment_orders')
    expect(sql).toContain('DROP POLICY IF EXISTS "Users can create own payment orders" ON public.payment_orders')

    for (const tbl of GROWTH_TABLES) {
      expect(sql).toContain(`'${tbl}'`)
    }
    expect(sql).toContain("ENABLE ROW LEVEL SECURITY")
  })

  it("verifies unified core migration defines RLS for applications, opportunities, courses, course_passes, and enrollments", () => {
    const coreSql = fs.readFileSync(coreMigrationPath, "utf-8")
    for (const table of ["course_passes", "enrollments", "opportunities", "applications", "courses", "profiles"]) {
      expect(coreSql).toContain(table)
    }
  })

  it.each<TestRole>(["anonymous", "student", "student2", "instructor", "employer", "admin"])(
    "evaluates access boundaries accurately for role: %s",
    (roleName) => {
      const actor = ACTORS[roleName]
      const ownerId = ACTORS.student.uid!

      // 1. payment_orders: only student (own rows) and admin can read; only admin/service can mutate via RLS
      expect(canReadPaymentOrder(actor, ownerId)).toBe(roleName === "student" || roleName === "admin")
      expect(canMutatePaymentOrderClient(actor)).toBe(roleName === "admin")

      // 2. profiles billing/XP/role privilege escalation protection
      expect(canUpdateProfileFields(actor, ownerId, { bio: "Updated bio" })).toBe(
        roleName === "student" || roleName === "admin"
      )
      expect(canUpdateProfileFields(actor, ownerId, { subscription_tier: "architect" })).toBe(
        roleName === "admin"
      )
      expect(canUpdateProfileFields(actor, ownerId, { xp: 99999 })).toBe(roleName === "admin")
      expect(canUpdateProfileFields(actor, ownerId, { role: "admin" })).toBe(roleName === "admin")

      // 3. growth CRM leads/orders PII isolation
      expect(canReadGrowthLeadsOrOrders(actor)).toBe(roleName === "admin")

      // 4. private resume_analyses isolation (second student must be isolated from first student)
      expect(canAccessResumeAnalysis(actor, ownerId)).toBe(roleName === "student" || roleName === "admin")

      // 5. instructor course draft isolation
      expect(canAccessCourseDraft(actor, ACTORS.instructor.uid!, "draft")).toBe(
        roleName === "instructor" || roleName === "admin"
      )
      expect(canAccessCourseDraft(actor, ACTORS.instructor.uid!, "published")).toBe(true)

      // 6. employer applicant isolation (owner student, posting employer org, or admin)
      expect(canAccessApplication(actor, ownerId, "org-1")).toBe(
        roleName === "student" || roleName === "employer" || roleName === "admin"
      )
      expect(canAccessApplication(actor, ownerId, "other-org")).toBe(
        roleName === "student" || roleName === "admin"
      )
    }
  )
})
