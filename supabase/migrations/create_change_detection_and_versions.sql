-- ===================================================================
-- ASCI OPPORTUNITY INTELLIGENCE ENGINE - CHANGE DETECTION & VERSIONING
-- Migration: Add versioning tracking and update indicators
-- ===================================================================

-- 1. Add version tracking and update indicator columns to opportunities
ALTER TABLE public.opportunities
  ADD COLUMN IF NOT EXISTS version_number INTEGER DEFAULT 1 NOT NULL,
  ADD COLUMN IF NOT EXISTS latest_change_type TEXT,
  ADD COLUMN IF NOT EXISTS latest_change_summary TEXT,
  ADD COLUMN IF NOT EXISTS latest_change_at TIMESTAMPTZ;

-- 2. Ensure opportunity_versions table has proper structure and indexes
CREATE TABLE IF NOT EXISTS public.opportunity_versions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  opportunity_id UUID REFERENCES public.opportunities(id) ON DELETE CASCADE NOT NULL,
  version_number INTEGER NOT NULL,
  changed_fields TEXT[] DEFAULT '{}'::text[],
  diff_summary JSONB DEFAULT '{}'::jsonb,
  snapshot JSONB NOT NULL,
  changed_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  change_source TEXT DEFAULT 'system',
  created_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  UNIQUE(opportunity_id, version_number)
);

-- Indexes for lightning fast version lookup
CREATE INDEX IF NOT EXISTS idx_opp_versions_opp_id_ver 
  ON public.opportunity_versions(opportunity_id, version_number DESC);

CREATE INDEX IF NOT EXISTS idx_opp_versions_created_at 
  ON public.opportunity_versions(created_at DESC);

-- Enable RLS
ALTER TABLE public.opportunity_versions ENABLE ROW LEVEL SECURITY;

-- Allow public to view revision history of opportunities
DO $$ BEGIN
  CREATE POLICY "Public can view opportunity versions" 
    ON public.opportunity_versions 
    FOR SELECT 
    USING (true);
EXCEPTION WHEN duplicate_object THEN null; END $$;

-- Admins and background service workers have full management rights
DO $$ BEGIN
  CREATE POLICY "Admins and service manage opportunity versions" 
    ON public.opportunity_versions 
    FOR ALL 
    USING (public.is_admin_or_service()) 
    WITH CHECK (public.is_admin_or_service());
EXCEPTION WHEN duplicate_object THEN null; END $$;
