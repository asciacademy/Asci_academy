-- ==============================================================================
-- ASCI Academy — Phase 1: Security, Payment Idempotency & RLS Hardening
-- NOTE: Review carefully before applying to any database environment.
-- ==============================================================================

CREATE SCHEMA IF NOT EXISTS private;

-- 1. Ensure all sensitive profile columns exist safely across environments
ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS full_name                text,
  ADD COLUMN IF NOT EXISTS onboarded                boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS role                     text DEFAULT 'student',
  ADD COLUMN IF NOT EXISTS subscription_tier        text DEFAULT 'free',
  ADD COLUMN IF NOT EXISTS subscription_status      text DEFAULT 'inactive',
  ADD COLUMN IF NOT EXISTS current_period_end       timestamptz,
  ADD COLUMN IF NOT EXISTS razorpay_customer_id     text,
  ADD COLUMN IF NOT EXISTS razorpay_subscription_id text,
  ADD COLUMN IF NOT EXISTS xp                       integer NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS streak_count             integer NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS rank                     text DEFAULT 'Initiate',
  ADD COLUMN IF NOT EXISTS is_banned                boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS organization_id          uuid;

-- 2. Unified non-recursive admin & role helpers
CREATE OR REPLACE FUNCTION private.is_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT COALESCE(
    (
      SELECT role::text IN ('admin', 'super_admin', 'superadmin')
         AND COALESCE(is_banned, false) = false
      FROM public.profiles
      WHERE id = (SELECT auth.uid())
    ),
    false
  );
$$;

CREATE OR REPLACE FUNCTION public.is_admin_safe()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT private.is_admin();
$$;

-- 3. Harden private.guard_profile() trigger so non-admin authenticated clients
-- cannot escalate role, forge paid subscription tiers, or inflate XP/streak/ban state.
CREATE OR REPLACE FUNCTION private.guard_profile()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  uid uuid := (SELECT auth.uid());
BEGIN
  -- Keep name and full_name synchronized when both columns exist
  IF NEW.full_name IS DISTINCT FROM OLD.full_name AND NEW.full_name IS NOT NULL THEN
    NEW.name := NEW.full_name;
  ELSIF NEW.name IS DISTINCT FROM OLD.name AND NEW.name IS NOT NULL THEN
    NEW.full_name := NEW.name;
  END IF;

  -- Service role (uid IS NULL) and non-banned admins may mutate all profile fields
  IF uid IS NULL OR private.is_admin() THEN
    NEW.updated_at := now();
    RETURN NEW;
  END IF;

  -- Immutable identity & audit columns
  NEW.id := OLD.id;
  NEW.email := OLD.email;
  NEW.created_at := OLD.created_at;
  IF OLD.onboarded THEN
    NEW.onboarded := true;
  END IF;

  -- Role may only be set once during initial onboarding (never to instructor/admin)
  IF NEW.role IS DISTINCT FROM OLD.role THEN
    IF OLD.onboarded OR NEW.role::text NOT IN ('student', 'employer', 'user') THEN
      RAISE EXCEPTION 'Your role can only be chosen once, during onboarding';
    END IF;
  END IF;

  -- Reject client tampering with protected billing, progression, and moderation columns
  IF NEW.subscription_tier IS DISTINCT FROM OLD.subscription_tier
     OR NEW.subscription_status IS DISTINCT FROM OLD.subscription_status
     OR NEW.current_period_end IS DISTINCT FROM OLD.current_period_end
     OR NEW.razorpay_customer_id IS DISTINCT FROM OLD.razorpay_customer_id
     OR NEW.razorpay_subscription_id IS DISTINCT FROM OLD.razorpay_subscription_id
     OR NEW.xp IS DISTINCT FROM OLD.xp
     OR NEW.streak_count IS DISTINCT FROM OLD.streak_count
     OR NEW.rank IS DISTINCT FROM OLD.rank
     OR NEW.is_banned IS DISTINCT FROM OLD.is_banned THEN
    RAISE EXCEPTION 'Protected billing, XP, and moderation fields can only be modified by the server';
  END IF;

  -- Employers can only attach themselves to an organization they created
  IF NEW.organization_id IS DISTINCT FROM OLD.organization_id
     AND NEW.organization_id IS NOT NULL
     AND NOT EXISTS (
       SELECT 1 FROM public.organizations o
       WHERE o.id = NEW.organization_id AND o.created_by = uid
     ) THEN
    RAISE EXCEPTION 'You can only join an organisation you created';
  END IF;

  NEW.updated_at := now();
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS profiles_guard ON public.profiles;
CREATE TRIGGER profiles_guard
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW
  EXECUTE FUNCTION private.guard_profile();

-- 4. Payment webhook/callback idempotency ledger & admin audit logs
CREATE TABLE IF NOT EXISTS public.processed_payment_events (
  id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  event_key    text UNIQUE NOT NULL,
  event_type   text NOT NULL,
  metadata     jsonb NOT NULL DEFAULT '{}'::jsonb,
  processed_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_processed_payment_events_processed_at
  ON public.processed_payment_events (processed_at DESC);

ALTER TABLE public.processed_payment_events ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Admins read processed payment events" ON public.processed_payment_events;
CREATE POLICY "Admins read processed payment events"
  ON public.processed_payment_events FOR SELECT
  USING (private.is_admin());

CREATE TABLE IF NOT EXISTS public.admin_audit_logs (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  actor_id    uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  actor_email text,
  action      text NOT NULL,
  target_type text NOT NULL,
  target_id   text NOT NULL,
  metadata    jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at  timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_admin_audit_logs_created_at
  ON public.admin_audit_logs (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_admin_audit_logs_target
  ON public.admin_audit_logs (target_type, target_id);

ALTER TABLE public.admin_audit_logs ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Admins read audit logs" ON public.admin_audit_logs;
CREATE POLICY "Admins read audit logs"
  ON public.admin_audit_logs FOR SELECT
  USING (private.is_admin());

-- 5. Harden payment_orders: unique normalized UTR, approver audit columns, strict server/admin-only writes
ALTER TABLE IF EXISTS public.payment_orders
  ADD COLUMN IF NOT EXISTS verified_by_user_id uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  ADD COLUMN IF NOT EXISTS verified_at         timestamptz;

UPDATE public.payment_orders
SET utr_number = UPPER(BTRIM(utr_number))
WHERE utr_number IS NOT NULL AND utr_number <> UPPER(BTRIM(utr_number));

CREATE UNIQUE INDEX IF NOT EXISTS payment_orders_utr_unique_idx
  ON public.payment_orders (UPPER(BTRIM(utr_number)))
  WHERE utr_number IS NOT NULL AND BTRIM(utr_number) <> '';

ALTER TABLE IF EXISTS public.payment_orders ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can create own payment orders" ON public.payment_orders;
DROP POLICY IF EXISTS "Users can update own pending orders" ON public.payment_orders;
DROP POLICY IF EXISTS "Users can read own payment orders" ON public.payment_orders;
DROP POLICY IF EXISTS "Admins can read all payment orders" ON public.payment_orders;
DROP POLICY IF EXISTS "Admins can update any payment order" ON public.payment_orders;

CREATE POLICY "Users can read own payment orders"
  ON public.payment_orders FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Admins can read all payment orders"
  ON public.payment_orders FOR SELECT
  USING (private.is_admin());

CREATE POLICY "Admins can update payment orders"
  ON public.payment_orders FOR UPDATE
  USING (private.is_admin())
  WITH CHECK (private.is_admin());

-- 6. Ensure course_passes allows read-own/admin only; mutations occur strictly via server service role
ALTER TABLE IF EXISTS public.course_passes ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can insert own course passes" ON public.course_passes;
DROP POLICY IF EXISTS "Users can update own course passes" ON public.course_passes;

-- 7. Enable RLS on all 20 Growth CRM tables (previously unprotected in create_growth_crm_os.sql)
DO $$
DECLARE
  tbl text;
  growth_tables text[] := ARRAY[
    'growth_colleges',
    'growth_ambassadors',
    'growth_ambassador_applications',
    'growth_campaigns',
    'growth_campaign_assets',
    'growth_masterclasses',
    'growth_leads',
    'growth_lead_activities',
    'growth_lead_notes',
    'growth_masterclass_registrations',
    'growth_coupons',
    'growth_orders',
    'growth_commission_rules',
    'growth_commission_ledger',
    'growth_rewards_ledger',
    'growth_tasks',
    'growth_communication_templates',
    'growth_audit_logs',
    'growth_settings',
    'growth_referral_events'
  ];
BEGIN
  FOREACH tbl IN ARRAY growth_tables LOOP
    IF to_regclass('public.' || tbl) IS NOT NULL THEN
      EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY', tbl);
      EXECUTE format('DROP POLICY IF EXISTS "Admins manage %s" ON public.%I', tbl, tbl);
      EXECUTE format(
        'CREATE POLICY "Admins manage %s" ON public.%I FOR ALL USING (private.is_admin()) WITH CHECK (private.is_admin())',
        tbl,
        tbl
      );
    END IF;
  END LOOP;
END $$;

-- Non-PII public catalog policies for public campus & masterclass listings (read-only)
DO $$
BEGIN
  IF to_regclass('public.growth_colleges') IS NOT NULL THEN
    DROP POLICY IF EXISTS "Public view active growth colleges" ON public.growth_colleges;
    CREATE POLICY "Public view active growth colleges"
      ON public.growth_colleges FOR SELECT
      USING (status = 'active' OR private.is_admin());
  END IF;

  IF to_regclass('public.growth_masterclasses') IS NOT NULL THEN
    DROP POLICY IF EXISTS "Public view live growth masterclasses" ON public.growth_masterclasses;
    CREATE POLICY "Public view live growth masterclasses"
      ON public.growth_masterclasses FOR SELECT
      USING (status IN ('upcoming', 'live', 'completed') OR private.is_admin());
  END IF;
END $$;
