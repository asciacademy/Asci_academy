"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/utils/supabase/server";
import { evaluateReferralFraud } from "./anti-fraud";
import type { LeadStatus, TaskStatus, TaskPriority, TaskType } from "./types";

/**
 * Updates a lead's status and automatically logs an activity record
 */
export async function updateLeadStatus(leadId: string, newStatus: LeadStatus, note?: string) {
  try {
    const supabase = await createClient();
    const { error } = await supabase
      .from("growth_leads")
      .update({
        lead_status: newStatus,
        last_activity_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      })
      .eq("id", leadId);

    if (error) {
      console.warn("Supabase update error:", error);
    }

    // Insert activity log
    await supabase.from("growth_lead_activities").insert({
      lead_id: leadId,
      activity_type: "status_changed",
      title: `Status changed to ${newStatus.replace(/_/g, " ").toUpperCase()}`,
      details: { previous: "updated", current: newStatus, note },
    });

    if (note) {
      await supabase.from("growth_lead_notes").insert({
        lead_id: leadId,
        author_name: "Admin",
        content: note,
      });
    }

    revalidatePath("/admin/leads");
    revalidatePath("/admin/growth");
    return { success: true };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}

/**
 * Adds an internal CRM note to a lead
 */
export async function addLeadNote(leadId: string, authorName: string, content: string) {
  try {
    const supabase = await createClient();
    const { error } = await supabase.from("growth_lead_notes").insert({
      lead_id: leadId,
      author_name: authorName,
      content,
    });

    if (error) throw error;

    await supabase.from("growth_lead_activities").insert({
      lead_id: leadId,
      activity_type: "note_added",
      title: `Note added by ${authorName}`,
      details: { excerpt: content.substring(0, 80) },
    });

    revalidatePath("/admin/leads");
    return { success: true };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}

/**
 * Creates or updates a follow-up CRM task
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
    const supabase = await createClient();
    const { error } = await supabase.from("growth_tasks").insert({
      title: params.title,
      lead_id: params.leadId || null,
      college_id: params.collegeId || null,
      ambassador_id: params.ambassadorId || null,
      task_type: params.taskType,
      priority: params.priority,
      status: "todo",
      due_date: params.dueDate,
      assigned_to: params.assignedTo,
      notes: params.notes,
    });

    if (error) throw error;
    revalidatePath("/admin/leads");
    revalidatePath("/admin/growth");
    revalidatePath("/admin/growth/tasks");
    return { success: true };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}

/**
 * Updates task status (e.g. marked as completed)
 */
export async function updateGrowthTaskStatus(taskId: string, status: TaskStatus) {
  try {
    const supabase = await createClient();
    const updatePayload: any = { status };
    if (status === "completed") {
      updatePayload.completed_at = new Date().toISOString();
    }

    const { error } = await supabase
      .from("growth_tasks")
      .update(updatePayload)
      .eq("id", taskId);

    if (error) throw error;
    revalidatePath("/admin/growth/tasks");
    revalidatePath("/admin/growth");
    return { success: true };
  } catch (err: any) {
    return { success: false, error: err.message };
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
    const supabase = await createClient();
    const { error } = await supabase.from("growth_ambassador_applications").insert({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      college_name: formData.collegeName,
      branch: formData.branch,
      year: formData.year,
      why_join: formData.whyJoin,
      linkedin_url: formData.linkedinUrl || null,
      instagram_handle: formData.instagramHandle || null,
      status: "pending",
    });

    if (error) throw error;
    revalidatePath("/admin/ambassadors");
    return { success: true };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}

/**
 * Approves and settles an ambassador commission payout
 */
export async function approveCommissionPayout(commissionId: string) {
  try {
    const supabase = await createClient();
    const { error } = await supabase
      .from("growth_commission_ledger")
      .update({
        status: "paid",
        paid_at: new Date().toISOString(),
      })
      .eq("id", commissionId);

    if (error) throw error;
    revalidatePath("/admin/rewards");
    revalidatePath("/admin/ambassadors");
    return { success: true };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}

/**
 * Creates a new promotional coupon code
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
    const supabase = await createClient();
    const { error } = await supabase.from("growth_coupons").insert({
      code: payload.code.toUpperCase().trim(),
      discount_type: payload.discountType,
      discount_value: payload.discountValue,
      max_uses: payload.maxUses,
      per_user_limit: payload.perUserLimit,
      campaign_id: payload.campaignId || null,
      ambassador_id: payload.ambassadorId || null,
      expiry_date: payload.expiryDate || null,
      is_active: true,
    });

    if (error) throw error;
    revalidatePath("/admin/payments");
    return { success: true };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}
