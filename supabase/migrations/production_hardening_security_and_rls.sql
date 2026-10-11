-- ==============================================================================
-- Production Security, Row Level Security (RLS), and Resilience Hardening
-- ==============================================================================

-- 1. Create Dead-Letter Queue Table for permanently quarantined failed items
CREATE TABLE IF NOT EXISTS public.opportunity_dead_letter (
  id TEXT PRIMARY KEY,
  queue_item_id TEXT NOT NULL,
  source TEXT NOT NULL,
  source_url TEXT NOT NULL,
  title TEXT,
  attempt_count INTEGER NOT NULL DEFAULT 0,
  last_error TEXT NOT NULL,
  payload_snapshot JSONB NOT NULL DEFAULT '{}'::jsonb,
  status TEXT NOT NULL DEFAULT 'unresolved' CHECK (status IN ('unresolved', 'replayed', 'discarded')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  resolved_at TIMESTAMPTZ,
  resolution_notes TEXT
);

CREATE INDEX IF NOT EXISTS idx_dead_letter_status ON public.opportunity_dead_letter(status);
CREATE INDEX IF NOT EXISTS idx_dead_letter_source ON public.opportunity_dead_letter(source);
CREATE INDEX IF NOT EXISTS idx_dead_letter_created_at ON public.opportunity_dead_letter(created_at DESC);

-- 2. Create Daily Health & Rate Metrics Aggregation Table
CREATE TABLE IF NOT EXISTS public.opportunity_metrics_daily (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  metric_date DATE NOT NULL UNIQUE,
  discovery_success_rate NUMERIC(6, 4) NOT NULL DEFAULT 1.0,
  processing_success_rate NUMERIC(6, 4) NOT NULL DEFAULT 1.0,
  verification_rate NUMERIC(6, 4) NOT NULL DEFAULT 1.0,
  duplicate_rate NUMERIC(6, 4) NOT NULL DEFAULT 0.0,
  ai_failure_rate NUMERIC(6, 4) NOT NULL DEFAULT 0.0,
  source_failure_rate NUMERIC(6, 4) NOT NULL DEFAULT 0.0,
  publication_rate NUMERIC(6, 4) NOT NULL DEFAULT 1.0,
  total_ai_requests INTEGER NOT NULL DEFAULT 0,
  total_tokens INTEGER NOT NULL DEFAULT 0,
  estimated_cost_usd NUMERIC(10, 6) NOT NULL DEFAULT 0.0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_metrics_daily_date ON public.opportunity_metrics_daily(metric_date DESC);

-- ------------------------------------------------------------------------------
-- 3. ROW LEVEL SECURITY (RLS) POLICIES
-- ------------------------------------------------------------------------------

-- Helper admin role check function
CREATE OR REPLACE FUNCTION public.is_admin_user()
RETURNS BOOLEAN AS $$
BEGIN
  RETURN (
    (auth.jwt() ->> 'role' = 'service_role') OR
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role IN ('admin', 'superadmin')
    )
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 3.1 Opportunities Table
ALTER TABLE public.opportunities ENABLE ROW LEVEL SECURITY;

-- Public/Student read: Only published, updated, and closed opportunities
DROP POLICY IF EXISTS "Public can view published and closed opportunities" ON public.opportunities;
CREATE POLICY "Public can view published and closed opportunities"
  ON public.opportunities
  FOR SELECT
  USING (
    status IN ('published', 'updated', 'closed')
    OR public.is_admin_user()
  );

-- Admin/Service role mutation
DROP POLICY IF EXISTS "Admins and service role can modify opportunities" ON public.opportunities;
CREATE POLICY "Admins and service role can modify opportunities"
  ON public.opportunities
  FOR ALL
  USING (public.is_admin_user())
  WITH CHECK (public.is_admin_user());

-- 3.2 Opportunity Versions Table
ALTER TABLE public.opportunity_versions ENABLE ROW LEVEL SECURITY;

-- Public can inspect change versions for transparency
DROP POLICY IF EXISTS "Public can inspect versions of published opportunities" ON public.opportunity_versions;
CREATE POLICY "Public can inspect versions of published opportunities"
  ON public.opportunity_versions
  FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.opportunities o
      WHERE o.id = opportunity_versions.opportunity_id
      AND o.status IN ('published', 'updated', 'closed')
    )
    OR public.is_admin_user()
  );

DROP POLICY IF EXISTS "Admins and service role can insert versions" ON public.opportunity_versions;
CREATE POLICY "Admins and service role can insert versions"
  ON public.opportunity_versions
  FOR ALL
  USING (public.is_admin_user())
  WITH CHECK (public.is_admin_user());

-- 3.3 Discovery Queue Table (Strictly Private)
ALTER TABLE public.opportunity_discovery_queue ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Queue accessible only by admins and service role" ON public.opportunity_discovery_queue;
CREATE POLICY "Queue accessible only by admins and service role"
  ON public.opportunity_discovery_queue
  FOR ALL
  USING (public.is_admin_user())
  WITH CHECK (public.is_admin_user());

-- 3.4 Dead Letter Table (Strictly Private)
ALTER TABLE public.opportunity_dead_letter ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Dead letter queue accessible only by admins and service role" ON public.opportunity_dead_letter;
CREATE POLICY "Dead letter queue accessible only by admins and service role"
  ON public.opportunity_dead_letter
  FOR ALL
  USING (public.is_admin_user())
  WITH CHECK (public.is_admin_user());

-- 3.5 Opportunity Sources Table
ALTER TABLE public.opportunity_sources ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can read enabled sources" ON public.opportunity_sources;
CREATE POLICY "Public can read enabled sources"
  ON public.opportunity_sources
  FOR SELECT
  USING (enabled = true OR public.is_admin_user());

DROP POLICY IF EXISTS "Only admins can modify sources" ON public.opportunity_sources;
CREATE POLICY "Only admins can modify sources"
  ON public.opportunity_sources
  FOR ALL
  USING (public.is_admin_user())
  WITH CHECK (public.is_admin_user());

-- 3.6 Metrics Daily Table
ALTER TABLE public.opportunity_metrics_daily ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Daily metrics accessible only by admins and service role" ON public.opportunity_metrics_daily;
CREATE POLICY "Daily metrics accessible only by admins and service role"
  ON public.opportunity_metrics_daily
  FOR ALL
  USING (public.is_admin_user())
  WITH CHECK (public.is_admin_user());
