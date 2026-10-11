-- ==============================================================================
-- ASCI Academy — Phase 6: Production Security, Database & RLS Hardening
-- ==============================================================================

-- 1. HARDEN PAYMENT ORDERS RLS POLICIES
-- Prevent regular students from setting status to 'verified' on their own orders
-- Support both 'admin' and 'super_admin' roles for order management

ALTER TABLE IF EXISTS public.payment_orders ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can update own pending orders" ON public.payment_orders;
CREATE POLICY "Users can update own pending orders"
  ON public.payment_orders FOR UPDATE
  USING (auth.uid() = user_id AND status = 'pending')
  WITH CHECK (auth.uid() = user_id AND status IN ('pending', 'awaiting_verification'));

DROP POLICY IF EXISTS "Admins can read all payment orders" ON public.payment_orders;
CREATE POLICY "Admins can read all payment orders"
  ON public.payment_orders FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role IN ('admin', 'super_admin')
    )
  );

DROP POLICY IF EXISTS "Admins can update any payment order" ON public.payment_orders;
CREATE POLICY "Admins can update any payment order"
  ON public.payment_orders FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role IN ('admin', 'super_admin')
    )
  );

-- 2. HARDEN CERTIFICATES RLS
-- Strict check that user_id matches authenticated session user (never allow spoofed insertions)
ALTER TABLE IF EXISTS public.certificates ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can insert their own certificates" ON public.certificates;
CREATE POLICY "Users can insert their own certificates"
  ON public.certificates FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- 3. HARDEN RESUME ANALYSES RLS
-- Ensure private resume analysis records are strictly bound to authenticated user
ALTER TABLE IF EXISTS public.resume_analyses ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can insert their own resume analyses" ON public.resume_analyses;
CREATE POLICY "Users can insert their own resume analyses"
  ON public.resume_analyses FOR INSERT
  WITH CHECK (auth.uid() = user_id);
