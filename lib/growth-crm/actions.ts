"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { z } from "zod";
import { requireRole } from "@/lib/auth";
import { checkRateLimit } from "@/lib/rate-limit";
import { createServiceRoleClient, isServiceRoleConfigured } from "@/lib/supabase/service";
import { createClient } from "@/utils/supabase/server";
import type { LeadStatus, TaskStatus, TaskPriority, TaskType } from "./types";

const LeadStatusSchema = z.object({
  leadId: z.string().trim().min(1).max(120),
  newStatus: z.string().trim().min(1).max(60),
  note: z.string().trim().max(1000).optional(),
});

const LeadNoteSchema = z.object({
  leadId: z.string().trim().min(1).max(120),
  authorName: z.string().trim().min(1).max(120),
  content: z.string().trim().min(1).max(2000),
});

const CreateGrowthTaskSchema = z.object({
  title: z.string().trim().min(1).max(200),
  leadId: z.string().trim().max(120).optional(),
  collegeId: z.string().trim().max(120).optional(),
  ambassadorId: z.string().trim().max(120).optional(),
  taskType: z.string().trim().min(1).max(60),
  priority: z.string().trim().min(1).max(40),
  dueDate: z.string().trim().min(1).max(80),
  assignedTo: z.string().trim().min(1).max(120),
  notes: z.string().trim().max(2000).optional(),
});

const UpdateGrowthTaskSchema = z.object({
  taskId: z.string().trim().min(1).max(120),
  status: z.string().trim().min(1).max(60),
});

const AmbassadorApplicationSchema = z.object({
  name: z.string().trim().min(2, "Name is required").max(120),
  email: z.string().trim().email("Valid email is required").max(160),
  phone: z.string().trim().min(7, "Phone number is required").max(30),
  collegeName: z.string().trim().min(2, "College name is required").max(200),
  branch: z.string().trim().min(2, "Branch is required").max(120),
  year: z.number().int().min(1).max(6),
  whyJoin: z.string().trim().min(10, "Please share why you want to join").max(2000),
  linkedinUrl: z.string().trim().max(300).optional(),
  instagramHandle: z.string().trim().max(120).optional(),
});

const CommissionPayoutSchema = z.object({
  commissionId: z.string().trim().min(1).max(120),
});

const CreateCouponSchema = z.object({
  code: z.string().trim().min(2).max(40),
  discountType: z.enum(["flat", "percentage"]),
  discountValue: z.number().positive().max(100000),
  maxUses: z.number().int().min(1).max(100000),
  perUserLimit: z.number().int().min(1).max(100),
  campaignId: z.string().trim().max(120).optional(),
  ambassadorId: z.string().trim().max(120).optional(),
  expiryDate: z.string().trim().max(80).optional(),
});

function getErrorMessage(err: unknown, fallback = "Unauthorized"): string {
  return err instanceof Error ? err.message : fallback;
}

async function requireAdminDb() {
  const auth = await requireRole("admin", { mode: "throw" });
  const db = isServiceRoleConfigured() ? createServiceRoleClient() : auth.supabase;
  return { auth, db };
}

/**
 * Updates a lead's status and automatically logs an activity record (Admin only)
 */
export async function updateLeadStatus(leadId: string, newStatus: LeadStatus, note?: string) {
  try {
    const parsed = LeadStatusSchema.parse({ leadId, newStatus, note });
    const { db } = await requireAdminDb();

    const { error } = await db
      .from("growth_leads")
      .update({
        lead_status: parsed.newStatus,
        last_activity_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      })
      .eq("id", parsed.leadId);

    if (error) {
      throw new Error(error.message);
    }

    await db.from("growth_lead_activities").insert({
      lead_id: parsed.leadId,
      activity_type: "status_changed",
      title: `Status changed to ${parsed.newStatus.replace(/_/g, " ").toUpperCase()}`,
      details: { previous: "updated", current: parsed.newStatus, note: parsed.note },
    });

    if (parsed.note) {
      await db.from("growth_lead_notes").insert({
        lead_id: parsed.leadId,
        author_name: "Admin",
        content: parsed.note,
      });
    }

    revalidatePath("/admin/leads");
    revalidatePath("/admin/growth");
    return { success: true };
  } catch (err: unknown) {
    return { success: false, error: getErrorMessage(err) };
  }
}

/**
 * Adds an internal CRM note to a lead (Admin only)
 */
export async function addLeadNote(leadId: string, authorName: string, content: string) {
  try {
    const parsed = LeadNoteSchema.parse({ leadId, authorName, content });
    const { db } = await requireAdminDb();

    const { error } = await db.from("growth_lead_notes").insert({
      lead_id: parsed.leadId,
      author_name: parsed.authorName,
      content: parsed.content,
    });

    if (error) throw error;

    await db.from("growth_lead_activities").insert({
      lead_id: parsed.leadId,
      activity_type: "note_added",
      title: `Note added by ${parsed.authorName}`,
      details: { excerpt: parsed.content.substring(0, 80) },
    });

    revalidatePath("/admin/leads");
    return { success: true };
  } catch (err: unknown) {
    return { success: false, error: getErrorMessage(err) };
  }
}

/**
 * Creates or updates a follow-up CRM task (Admin only)
 */
export async function createGrowthTask(params: {
  title: string;
  leadId?: string;
  collegeId?: string;
  ambassadorId?: string;
  taskType: TaskType;
  priority: TaskPriority;
  dueDate: string;
  assignedTo: string;
  notes?: string;
}) {
  try {
    const parsed = CreateGrowthTaskSchema.parse(params);
    const { db } = await requireAdminDb();

    const { error } = await db.from("growth_tasks").insert({
      title: parsed.title,
      lead_id: parsed.leadId || null,
      college_id: parsed.collegeId || null,
      ambassador_id: parsed.ambassadorId || null,
      task_type: parsed.taskType,
      priority: parsed.priority,
      status: "todo",
      due_date: parsed.dueDate,
      assigned_to: parsed.assignedTo,
      notes: parsed.notes,
    });

    if (error) throw error;
    revalidatePath("/admin/leads");
    revalidatePath("/admin/growth");
    revalidatePath("/admin/growth/tasks");
    return { success: true };
  } catch (err: unknown) {
    return { success: false, error: getErrorMessage(err) };
  }
}

/**
 * Updates task status (Admin only)
 */
export async function updateGrowthTaskStatus(taskId: string, status: TaskStatus) {
  try {
    const parsed = UpdateGrowthTaskSchema.parse({ taskId, status });
    const { db } = await requireAdminDb();

    const updatePayload: Record<string, unknown> = { status: parsed.status };
    if (parsed.status === "completed") {
      updatePayload.completed_at = new Date().toISOString();
    }

    const { error } = await db
      .from("growth_tasks")
      .update(updatePayload)
      .eq("id", parsed.taskId);

    if (error) throw error;
    revalidatePath("/admin/growth/tasks");
    revalidatePath("/admin/growth");
    return { success: true };
  } catch (err: unknown) {
    return { success: false, error: getErrorMessage(err) };
  }
}

/**
 * Processes an ambassador application submission from the public /campus portal
 */
export async function submitAmbassadorApplication(formData: {
  name: string;
  email: string;
  phone: string;
  collegeName: string;
  branch: string;
  year: number;
  whyJoin: string;
  linkedinUrl?: string;
  instagramHandle?: string;
}) {
  try {
    const parsed = AmbassadorApplicationSchema.parse(formData);
    let ipKey = "ip:unknown";
    try {
      const h = await headers();
      const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
      ipKey = `ip:${ip}`;
    } catch {
      // Ignore outside request scope
    }
    const rate = checkRateLimit({ bucket: "ambassador-application", maxRequests: 5, windowMs: 3600_000 }, ipKey);
    if (!rate.allowed) {
      return { success: false, error: "Too many applications submitted from this network. Please try again later." };
    }

    const db = isServiceRoleConfigured() ? createServiceRoleClient() : await createClient();
    const { error } = await db.from("growth_ambassador_applications").insert({
      name: parsed.name,
      email: parsed.email,
      phone: parsed.phone,
      college_name: parsed.collegeName,
      branch: parsed.branch,
      year: parsed.year,
      why_join: parsed.whyJoin,
      linkedin_url: parsed.linkedinUrl || null,
      instagram_handle: parsed.instagramHandle || null,
      status: "pending",
    });

    if (error) throw error;
    revalidatePath("/admin/ambassadors");
    return { success: true };
  } catch (err: unknown) {
    return { success: false, error: getErrorMessage(err, "Failed to submit application.") };
  }
}

/**
 * Approves and settles an ambassador commission payout (Admin only)
 */
export async function approveCommissionPayout(commissionId: string) {
  try {
    const parsed = CommissionPayoutSchema.parse({ commissionId });
    const { db, auth } = await requireAdminDb();

    const { error } = await db
      .from("growth_commission_ledger")
      .update({
        status: "paid",
        paid_at: new Date().toISOString(),
      })
      .eq("id", parsed.commissionId)
      .in("status", ["pending", "approved", "processing"]);

    if (error) throw error;

    try {
      await db.from("admin_audit_logs").insert({
        actor_id: auth.userId,
        actor_email: auth.email,
        action: "ambassador_commission_paid",
        target_type: "growth_commission_ledger",
        target_id: parsed.commissionId,
        metadata: {},
      });
    } catch {
      // Non-blocking if audit table is unmigrated
    }

    revalidatePath("/admin/rewards");
    revalidatePath("/admin/ambassadors");
    return { success: true };
  } catch (err: unknown) {
    return { success: false, error: getErrorMessage(err) };
  }
}

/**
 * Creates a new promotional coupon code (Admin only)
 */
export async function createGrowthCoupon(payload: {
  code: string;
  discountType: "flat" | "percentage";
  discountValue: number;
  maxUses: number;
  perUserLimit: number;
  campaignId?: string;
  ambassadorId?: string;
  expiryDate?: string;
}) {
  try {
    const parsed = CreateCouponSchema.parse(payload);
    if (parsed.discountType === "percentage" && parsed.discountValue > 90) {
      return { success: false, error: "Percentage discount cannot exceed 90%." };
    }

    const { db } = await requireAdminDb();
    const { error } = await db.from("growth_coupons").insert({
      code: parsed.code.toUpperCase().trim(),
      discount_type: parsed.discountType,
      discount_value: parsed.discountValue,
      max_uses: parsed.maxUses,
      per_user_limit: parsed.perUserLimit,
      campaign_id: parsed.campaignId || null,
      ambassador_id: parsed.ambassadorId || null,
      expiry_date: parsed.expiryDate || null,
      is_active: true,
    });

    if (error) throw error;
    revalidatePath("/admin/payments");
    return { success: true };
  } catch (err: unknown) {
    return { success: false, error: getErrorMessage(err) };
  }
}
