import 'server-only';
import type { SupabaseClient } from '@supabase/supabase-js';

export type PaymentPlan = 'pro' | 'mentorship';
export type BillingCycle = 'monthly' | 'annual';

export interface PlanCatalogEntry {
  plan: PaymentPlan;
  billingCycle: BillingCycle;
  planTitle: string;
  description: string;
  billedAmountINR: number;
  amountPaise: number;
  originalAmountINR: number;
  discountINR: number;
  periodDays: number;
  subscriptionTier: 'architect';
  razorpayPlanEnvKey: string;
}

export const PLAN_CATALOG: Record<PaymentPlan, Record<BillingCycle, PlanCatalogEntry>> = {
  pro: {
    monthly: {
      plan: 'pro',
      billingCycle: 'monthly',
      planTitle: 'Pro Learner Plan (Monthly)',
      description: 'Full access to 400+ problems, code editor, algorithm animations, & certificates',
      billedAmountINR: 1999,
      amountPaise: 1999 * 100,
      originalAmountINR: 1999,
      discountINR: 0,
      periodDays: 30,
      subscriptionTier: 'architect',
      razorpayPlanEnvKey: 'RAZORPAY_PLAN_PRO_MONTHLY',
    },
    annual: {
      plan: 'pro',
      billingCycle: 'annual',
      planTitle: 'Pro Learner Plan (Annual)',
      description: 'Full access for 1 full year at ₹1,499/mo (Save ₹6,000)',
      billedAmountINR: 17988,
      amountPaise: 17988 * 100,
      originalAmountINR: 23988,
      discountINR: 6000,
      periodDays: 365,
      subscriptionTier: 'architect',
      razorpayPlanEnvKey: 'RAZORPAY_PLAN_PRO_ANNUAL',
    },
  },
  mentorship: {
    monthly: {
      plan: 'mentorship',
      billingCycle: 'monthly',
      planTitle: 'Team & Mentorship Plan (Monthly)',
      description: 'Everything in Pro plus 1-on-1 code reviews, mock interviews, & resume support',
      billedAmountINR: 5999,
      amountPaise: 5999 * 100,
      originalAmountINR: 5999,
      discountINR: 0,
      periodDays: 30,
      subscriptionTier: 'architect',
      razorpayPlanEnvKey: 'RAZORPAY_PLAN_MENTORSHIP_MONTHLY',
    },
    annual: {
      plan: 'mentorship',
      billingCycle: 'annual',
      planTitle: 'Team & Mentorship Plan (Annual)',
      description: 'Mentorship for 1 full year at ₹4,499/mo (Save ₹18,000)',
      billedAmountINR: 53988,
      amountPaise: 53988 * 100,
      originalAmountINR: 71988,
      discountINR: 18000,
      periodDays: 365,
      subscriptionTier: 'architect',
      razorpayPlanEnvKey: 'RAZORPAY_PLAN_MENTORSHIP_ANNUAL',
    },
  },
};

const CATALOG_PROMOS: Record<string, { discountType: 'percentage'; discountValue: number }> = {
  WELCOME10: { discountType: 'percentage', discountValue: 10 },
  ASCI20: { discountType: 'percentage', discountValue: 20 },
  STUDENT15: { discountType: 'percentage', discountValue: 15 },
};

export interface ResolvedPlanPricing {
  entry: PlanCatalogEntry;
  baseAmountINR: number;
  baseAmountPaise: number;
  couponCode: string | null;
  couponDiscountINR: number;
  finalAmountINR: number;
  finalAmountPaise: number;
}

/** Computes a subscription period end timestamp deterministically from plan billing cycle. */
export function computeSubscriptionPeriodEnd(billingCycle: BillingCycle, from: Date = new Date()): string {
  const periodEnd = new Date(from.getTime());
  if (billingCycle === 'annual') {
    periodEnd.setFullYear(periodEnd.getFullYear() + 1);
  } else {
    periodEnd.setMonth(periodEnd.getMonth() + 1);
  }
  return periodEnd.toISOString();
}

/** Looks up the Razorpay subscription plan ID configured on the server for a plan + cycle. */
export function getRazorpaySubscriptionPlanId(plan: PaymentPlan, billingCycle: BillingCycle): string {
  const envKey = PLAN_CATALOG[plan][billingCycle].razorpayPlanEnvKey;
  return (process.env[envKey] || '').trim();
}

/**
 * Resolves authoritative server-side pricing for a plan and optional promo/coupon code.
 * Never accepts monetary amounts from clients.
 */
export async function resolveServerPlanPricing(options: {
  plan: PaymentPlan;
  billingCycle: BillingCycle;
  couponCode?: string | null;
  db?: SupabaseClient;
}): Promise<{ pricing?: ResolvedPlanPricing; error?: string }> {
  const entry = PLAN_CATALOG[options.plan]?.[options.billingCycle];
  if (!entry) {
    return { error: 'Invalid plan or billing cycle.' };
  }

  const baseAmountINR = entry.billedAmountINR;
  const baseAmountPaise = entry.amountPaise;
  const rawCode = options.couponCode?.trim().toUpperCase() || '';

  if (!rawCode) {
    return {
      pricing: {
        entry,
        baseAmountINR,
        baseAmountPaise,
        couponCode: null,
        couponDiscountINR: 0,
        finalAmountINR: baseAmountINR,
        finalAmountPaise: baseAmountPaise,
      },
    };
  }

  let discountType: 'flat' | 'percentage' | null = null;
  let discountValue = 0;

  // Check active coupon row in Supabase first
  if (options.db) {
    try {
      const { data: coupon } = await options.db
        .from('growth_coupons')
        .select('code, discount_type, discount_value, max_uses, uses_count, is_active, start_date, end_date')
        .eq('code', rawCode)
        .maybeSingle();

      if (coupon) {
        const now = Date.now();
        const startsAt = coupon.start_date ? new Date(coupon.start_date).getTime() : 0;
        const endsAt = coupon.end_date ? new Date(coupon.end_date).getTime() : Infinity;
        const hasQuota = typeof coupon.max_uses !== 'number' || (coupon.uses_count ?? 0) < coupon.max_uses;
        if (!coupon.is_active || !hasQuota || now < startsAt || now > endsAt) {
          return { error: 'Coupon code is expired or unavailable.' };
        }
        discountType = coupon.discount_type === 'flat' ? 'flat' : 'percentage';
        discountValue = Number(coupon.discount_value) || 0;
      }
    } catch {
      // Ignore table-not-found during fallback check below
    }
  }

  if (!discountType) {
    const builtin = CATALOG_PROMOS[rawCode];
    if (!builtin) {
      return { error: 'Invalid promo or coupon code.' };
    }
    discountType = builtin.discountType;
    discountValue = builtin.discountValue;
  }

  const rawDiscount =
    discountType === 'flat'
      ? Math.round(discountValue)
      : Math.round((baseAmountINR * Math.min(90, Math.max(0, discountValue))) / 100);
  const couponDiscountINR = Math.min(Math.max(0, rawDiscount), baseAmountINR - 1);
  const finalAmountINR = Math.max(1, baseAmountINR - couponDiscountINR);
  const finalAmountPaise = finalAmountINR * 100;

  return {
    pricing: {
      entry,
      baseAmountINR,
      baseAmountPaise,
      couponCode: rawCode,
      couponDiscountINR,
      finalAmountINR,
      finalAmountPaise,
    },
  };
}
