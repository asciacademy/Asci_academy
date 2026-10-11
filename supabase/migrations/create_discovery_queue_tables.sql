-- ==============================================================================
-- ASCI ACADEMY: OPPORTUNITY DISCOVERY ENGINE & DURABLE QUEUE SCHEMA
-- Migration: create_discovery_queue_tables.sql
-- ==============================================================================

-- -------------------------------------------------------------------
-- 1. DURABLE PROCESSING QUEUE
-- -------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.opportunity_discovery_queue (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  source TEXT NOT NULL,
  source_url TEXT NOT NULL,
  external_id TEXT,
  title TEXT NOT NULL,
  raw_payload JSONB NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'completed', 'failed')),
  attempt_count INTEGER DEFAULT 0 NOT NULL,
  max_attempts INTEGER DEFAULT 5 NOT NULL,
  last_error TEXT,
  next_attempt_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  discovered_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  processed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  UNIQUE(source, source_url)
);

ALTER TABLE public.opportunity_discovery_queue ENABLE ROW LEVEL SECURITY;

DO $$ BEGIN
  -- Admins & Service role workers have exclusive access to the discovery queue
  CREATE POLICY "Admins and service manage discovery queue" 
    ON public.opportunity_discovery_queue 
    FOR ALL 
    USING (public.is_admin_or_service()) 
    WITH CHECK (public.is_admin_or_service());
EXCEPTION WHEN duplicate_object THEN null; END $$;

-- -------------------------------------------------------------------
-- 2. DISCOVERY SYNCHRONIZATION RUNS (Observability & Telemetry)
-- -------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.opportunity_sync_runs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  trigger_type TEXT DEFAULT 'scheduled' CHECK (trigger_type IN ('scheduled', 'manual', 'cron', 'event')),
  sources_processed INTEGER DEFAULT 0 NOT NULL,
  items_discovered INTEGER DEFAULT 0 NOT NULL,
  items_queued INTEGER DEFAULT 0 NOT NULL,
  items_failed INTEGER DEFAULT 0 NOT NULL,
  processing_duration_ms INTEGER DEFAULT 0 NOT NULL,
  status TEXT DEFAULT 'completed' CHECK (status IN ('running', 'completed', 'failed', 'partial')),
  error_log JSONB DEFAULT '[]'::jsonb,
  source_breakdown JSONB DEFAULT '[]'::jsonb,
  started_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  completed_at TIMESTAMPTZ
);

ALTER TABLE public.opportunity_sync_runs ENABLE ROW LEVEL SECURITY;

DO $$ BEGIN
  CREATE POLICY "Admins and service manage sync runs" 
    ON public.opportunity_sync_runs 
    FOR ALL 
    USING (public.is_admin_or_service()) 
    WITH CHECK (public.is_admin_or_service());
EXCEPTION WHEN duplicate_object THEN null; END $$;

-- -------------------------------------------------------------------
-- 3. QUEUE & OBSERVABILITY INDEXES
-- -------------------------------------------------------------------
CREATE INDEX IF NOT EXISTS idx_discovery_queue_poll 
  ON public.opportunity_discovery_queue(status, next_attempt_at) 
  WHERE status IN ('pending', 'processing');

CREATE INDEX IF NOT EXISTS idx_discovery_queue_source 
  ON public.opportunity_discovery_queue(source, discovered_at DESC);

CREATE INDEX IF NOT EXISTS idx_discovery_queue_failed 
  ON public.opportunity_discovery_queue(status, attempt_count) 
  WHERE status = 'failed';

CREATE INDEX IF NOT EXISTS idx_sync_runs_started 
  ON public.opportunity_sync_runs(started_at DESC);
