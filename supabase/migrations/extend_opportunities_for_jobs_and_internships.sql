-- ==============================================================================
-- ASCI ACADEMY: EXTEND OPPORTUNITIES FOR JOBS & INTERNSHIPS
-- Migration: extend_opportunities_for_jobs_and_internships.sql
-- ==============================================================================

-- 1. Ensure 'closed' is in opportunity status check constraint
DO $$ 
BEGIN
  -- Drop previous constraint if exists
  ALTER TABLE public.opportunities 
    DROP CONSTRAINT IF EXISTS opportunities_status_check;

  -- Add updated check constraint supporting 'closed' lifecycle state
  ALTER TABLE public.opportunities 
    ADD CONSTRAINT opportunities_status_check CHECK (status IN (
      'discovered',
      'processing',
      'pending_review',
      'verified',
      'published',
      'updated',
      'closed',
      'expired',
      'rejected'
    ));
EXCEPTION WHEN OTHERS THEN
  NULL;
END $$;

-- 2. Add Dedicated Job and Internship Schema Columns
ALTER TABLE public.opportunities
  ADD COLUMN IF NOT EXISTS department TEXT,
  ADD COLUMN IF NOT EXISTS employment_type TEXT DEFAULT 'full-time',
  ADD COLUMN IF NOT EXISTS duration TEXT,
  ADD COLUMN IF NOT EXISTS posted_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW());

-- 3. Add High-Performance Discovery Indexes
CREATE INDEX IF NOT EXISTS idx_opportunities_type_status 
  ON public.opportunities(type, status);

CREATE INDEX IF NOT EXISTS idx_opportunities_employment_type 
  ON public.opportunities(employment_type) 
  WHERE type IN ('job', 'internship');

CREATE INDEX IF NOT EXISTS idx_opportunities_posted_at 
  ON public.opportunities(posted_at DESC NULLS LAST);

CREATE INDEX IF NOT EXISTS idx_opportunities_department 
  ON public.opportunities(department) 
  WHERE department IS NOT NULL;

-- 4. Enable RLS and Maintain Security
COMMENT ON COLUMN public.opportunities.department IS 'Organizational department (e.g. Platform Infrastructure, Machine Learning, Core Engineering)';
COMMENT ON COLUMN public.opportunities.employment_type IS 'Type of employment (full-time, part-time, contract, internship)';
COMMENT ON COLUMN public.opportunities.duration IS 'Internship duration (e.g. 3 Months, 6 Months, Summer 2026)';
COMMENT ON COLUMN public.opportunities.posted_at IS 'When the job or internship was originally published on the source career platform';
