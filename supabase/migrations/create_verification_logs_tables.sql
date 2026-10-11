-- ==============================================================================
-- ASCI OPPORTUNITY VERIFICATION AUDIT TRAIL
-- ==============================================================================

CREATE TABLE IF NOT EXISTS public.opportunity_verification_logs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  opportunity_id UUID REFERENCES public.opportunities(id) ON DELETE CASCADE NOT NULL,
  decision TEXT NOT NULL CHECK (decision IN ('publish', 'review', 'hold')),
  confidence_score NUMERIC(4, 3) NOT NULL CHECK (confidence_score >= 0.000 AND confidence_score <= 1.000),
  signal_scores JSONB NOT NULL,
  checks JSONB NOT NULL,
  failure_reasons TEXT[] DEFAULT '{}'::text[],
  is_expired BOOLEAN DEFAULT false NOT NULL,
  is_spam BOOLEAN DEFAULT false NOT NULL,
  is_duplicate BOOLEAN DEFAULT false NOT NULL,
  verified_by TEXT DEFAULT 'system_verification_engine' NOT NULL,
  verified_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  created_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_opp_verification_logs_opp_id 
  ON public.opportunity_verification_logs(opportunity_id);

CREATE INDEX IF NOT EXISTS idx_opp_verification_logs_decision 
  ON public.opportunity_verification_logs(decision, verified_at DESC);

ALTER TABLE public.opportunity_verification_logs ENABLE ROW LEVEL SECURITY;

DO $$ BEGIN
  CREATE POLICY "Admins and service manage verification logs" 
    ON public.opportunity_verification_logs 
    FOR ALL 
    USING (public.is_admin_or_service()) 
    WITH CHECK (public.is_admin_or_service());
EXCEPTION WHEN duplicate_object THEN null; END $$;
