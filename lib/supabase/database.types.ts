/**
 * Minimal Supabase schema types grounded in inspected migrations
 * (20261218000000_phase1_security_and_payments.sql & create_payment_orders.sql).
 *
 * To regenerate full schema types from a live Supabase project:
 *   npx supabase gen types typescript --project-id <PROJECT_ID> > lib/supabase/database.types.ts
 */
export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          full_name: string | null
          onboarded: boolean
          role: string | null
          subscription_tier: string | null
          subscription_status: string | null
          current_period_end: string | null
          razorpay_customer_id: string | null
          razorpay_subscription_id: string | null
          xp: number
          streak_count: number
          rank: string | null
          is_banned: boolean
          organization_id: string | null
        }
        Insert: Partial<Database["public"]["Tables"]["profiles"]["Row"]> & { id: string }
        Update: Partial<Database["public"]["Tables"]["profiles"]["Row"]>
      }
      payment_orders: {
        Row: {
          id: string
          order_id: string
          user_id: string
          user_email: string
          plan: "pro" | "mentorship"
          billing_cycle: "monthly" | "annual"
          amount_inr: number
          status: "pending" | "awaiting_verification" | "verified" | "rejected"
          upi_id: string
          utr_number: string | null
          verified_by: string | null
          created_at: string
          updated_at: string
        }
        Insert: Partial<Database["public"]["Tables"]["payment_orders"]["Row"]> & {
          order_id: string
          user_id: string
          plan: "pro" | "mentorship"
          billing_cycle: "monthly" | "annual"
          amount_inr: number
        }
        Update: Partial<Database["public"]["Tables"]["payment_orders"]["Row"]>
      }
    }
    Views: Record<string, never>
    Functions: {
      is_admin_safe: {
        Args: Record<string, never>
        Returns: boolean
      }
    }
  }
}
