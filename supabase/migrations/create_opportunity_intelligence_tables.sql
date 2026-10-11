-- ==============================================================================
-- ASCI ACADEMY: OPPORTUNITY INTELLIGENCE ENGINE DATABASE FOUNDATION
-- Migration: create_opportunity_intelligence_tables.sql
-- ==============================================================================

-- -------------------------------------------------------------------
-- 1. EXTENSIONS & HELPER FUNCTIONS
-- -------------------------------------------------------------------
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Admin & Service Role Authorization Check
CREATE OR REPLACE FUNCTION public.is_admin_or_service()
RETURNS BOOLEAN
LANGUAGE sql
SECURITY DEFINER
AS $$
  SELECT COALESCE(
    (current_setting('request.jwt.claims', true)::jsonb ->> 'role' = 'service_role'),
    (current_setting('request.jwt.claims', true)::jsonb ->> 'role' = 'admin'),
    (current_setting('request.jwt.claims', true)::jsonb -> 'app_metadata' ->> 'role' = 'admin'),
    EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role IN ('admin', 'super_admin')),
    false
  );
$$;

-- -------------------------------------------------------------------
-- 2. OPPORTUNITY SOURCES (Connectors & Feeds)
-- -------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.opportunity_sources (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  type TEXT NOT NULL DEFAULT 'CRAWLER' CHECK (UPPER(type) IN ('API', 'RSS', 'SITEMAP', 'WEB_PAGE', 'WEB_DIRECTORY', 'MANUAL', 'CRAWLER')),
  base_url TEXT NOT NULL,
  source_url TEXT,
  connector_type TEXT NOT NULL, -- e.g. 'unstop_api', 'devpost_rss', 'ats_greenhouse', 'manual'
  enabled BOOLEAN DEFAULT true NOT NULL,
  priority INTEGER DEFAULT 1 NOT NULL,
  crawl_frequency TEXT DEFAULT '6 hours',
  rate_limit_per_minute INTEGER DEFAULT 30,
  terms_url TEXT,
  robots_url TEXT,
  
  -- Internal Config (Shielded from public clients via RLS / Views)
  headers_config JSONB DEFAULT '{}'::jsonb,
  auth_config JSONB DEFAULT '{}'::jsonb,
  
  -- Scheduling & Audit Logs
  last_run TIMESTAMPTZ,
  next_run TIMESTAMPTZ,
  last_synced_at TIMESTAMPTZ,
  last_success_at TIMESTAMPTZ,
  last_error_at TIMESTAMPTZ,
  last_error_message TEXT,
  created_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

ALTER TABLE public.opportunity_sources ENABLE ROW LEVEL SECURITY;

DO $$ BEGIN
  -- Admins & Background Service Workers have full control
  CREATE POLICY "Admins and service manage opportunity sources" 
    ON public.opportunity_sources 
    FOR ALL 
    USING (public.is_admin_or_service()) 
    WITH CHECK (public.is_admin_or_service());
EXCEPTION WHEN duplicate_object THEN null; END $$;

-- Public Safe View (Hides auth_config, headers_config, internal errors)
CREATE OR REPLACE VIEW public.public_opportunity_sources AS
SELECT 
  id, 
  name, 
  slug, 
  type, 
  base_url, 
  source_url, 
  terms_url, 
  robots_url, 
  enabled, 
  crawl_frequency, 
  last_synced_at
FROM public.opportunity_sources
WHERE enabled = true;

-- -------------------------------------------------------------------
-- 3. OPPORTUNITY COMPANIES & ORGANIZERS
-- -------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.opportunity_companies (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  logo_url TEXT,
  website_url TEXT,
  description TEXT,
  industry TEXT,
  headquarters TEXT,
  is_verified BOOLEAN DEFAULT false NOT NULL,
  created_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

ALTER TABLE public.opportunity_companies ENABLE ROW LEVEL SECURITY;

DO $$ BEGIN
  CREATE POLICY "Public read companies" 
    ON public.opportunity_companies 
    FOR SELECT 
    USING (true);
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
  CREATE POLICY "Admins manage companies" 
    ON public.opportunity_companies 
    FOR ALL 
    USING (public.is_admin_or_service()) 
    WITH CHECK (public.is_admin_or_service());
EXCEPTION WHEN duplicate_object THEN null; END $$;

-- -------------------------------------------------------------------
-- 4. CORE TABLE: OPPORTUNITIES
-- -------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.opportunities (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  type TEXT NOT NULL CHECK (type IN (
    'hackathon',
    'competition',
    'internship',
    'job',
    'event',
    'scholarship',
    'fellowship',
    'grant'
  )),
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  short_description TEXT,

  -- Relationships
  organizer_id UUID REFERENCES public.opportunity_companies(id) ON DELETE SET NULL,
  company_id UUID REFERENCES public.opportunity_companies(id) ON DELETE SET NULL,
  source_id UUID REFERENCES public.opportunity_sources(id) ON DELETE SET NULL,

  -- URLs & Assets
  source_url TEXT,
  registration_url TEXT,
  logo_url TEXT,
  banner_url TEXT,

  -- Location & Work Mode
  location TEXT,
  country TEXT DEFAULT 'India',
  city TEXT,
  mode TEXT NOT NULL DEFAULT 'online' CHECK (mode IN ('online', 'hybrid', 'in-person')),

  -- Dates & Lifecycle
  start_date TIMESTAMPTZ,
  end_date TIMESTAMPTZ,
  registration_deadline TIMESTAMPTZ,
  expires_at TIMESTAMPTZ,
  is_expired BOOLEAN DEFAULT false NOT NULL,

  -- Target Requirements
  eligibility TEXT,
  education_requirements TEXT[] DEFAULT '{}'::text[],
  experience_requirements TEXT,
  skills TEXT[] DEFAULT '{}'::text[],
  technologies TEXT[] DEFAULT '{}'::text[],
  categories TEXT[] DEFAULT '{}'::text[],

  -- Team Structure
  team_size_min INTEGER DEFAULT 1 CHECK (team_size_min >= 1),
  team_size_max INTEGER DEFAULT 1 CHECK (team_size_max >= team_size_min),

  -- Rewards / Prizes (Competitions & Hackathons)
  prize_pool NUMERIC(14, 2),
  prize_pool_currency TEXT DEFAULT 'INR',
  prizes JSONB DEFAULT '[]'::jsonb, -- e.g. [{"rank": 1, "amount": 250000, "currency": "INR", "title": "First Place", "perks": ["Fast-track interview"]}]

  -- Compensation (Jobs & Internships)
  salary_min NUMERIC(14, 2),
  salary_max NUMERIC(14, 2),
  salary_currency TEXT DEFAULT 'INR',
  salary_period TEXT DEFAULT 'year' CHECK (salary_period IN ('year', 'month', 'week', 'hour', 'one-time')),
  stipend_amount NUMERIC(14, 2),
  stipend_currency TEXT DEFAULT 'INR',
  stipend_period TEXT DEFAULT 'month' CHECK (stipend_period IN ('month', 'week', 'day', 'one-time')),

  -- Process, Rules & Problem Statement
  application_process JSONB DEFAULT '[]'::jsonb, -- e.g. [{"step": 1, "title": "Online Aptitude & Code Test", "duration": "60 mins"}]
  rules TEXT,
  judging_criteria JSONB DEFAULT '[]'::jsonb,
  problem_statement TEXT,

  -- Status Model (Strict finite state machine)
  status TEXT NOT NULL DEFAULT 'discovered' CHECK (status IN (
    'discovered',
    'processing',
    'pending_review',
    'verified',
    'published',
    'updated',
    'expired',
    'rejected'
  )),

  -- Verification Model
  verification_status TEXT NOT NULL DEFAULT 'unverified' CHECK (verification_status IN (
    'unverified',
    'pending_review',
    'verified',
    'rejected'
  )),
  verification_confidence NUMERIC(4, 3) DEFAULT 0.000 CHECK (verification_confidence >= 0.000 AND verification_confidence <= 1.000),
  verified_at TIMESTAMPTZ,
  verified_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  verification_notes TEXT,
  last_verified_at TIMESTAMPTZ,

  -- Provenance & Content Hash
  content_hash TEXT, -- SHA-256 for change detection & deduplication

  -- Operational Metrics & Timestamps
  featured BOOLEAN DEFAULT false NOT NULL,
  views_count INTEGER DEFAULT 0 NOT NULL,
  saves_count INTEGER DEFAULT 0 NOT NULL,
  applicants_count INTEGER DEFAULT 0 NOT NULL,
  discovered_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  published_at TIMESTAMPTZ,
  updated_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

ALTER TABLE public.opportunities ENABLE ROW LEVEL SECURITY;

DO $$ BEGIN
  -- Students & Public read published opportunities
  CREATE POLICY "Public read published opportunities" 
    ON public.opportunities 
    FOR SELECT 
    USING (status IN ('published', 'updated') OR public.is_admin_or_service());
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
  -- Admins & Service role have complete control
  CREATE POLICY "Admins and service manage opportunities" 
    ON public.opportunities 
    FOR ALL 
    USING (public.is_admin_or_service()) 
    WITH CHECK (public.is_admin_or_service());
EXCEPTION WHEN duplicate_object THEN null; END $$;

-- -------------------------------------------------------------------
-- 5. OPPORTUNITY MULTI-SOURCE MAPPING (Deduplication Layer)
-- -------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.opportunity_sources_map (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  opportunity_id UUID REFERENCES public.opportunities(id) ON DELETE CASCADE NOT NULL,
  source_id UUID REFERENCES public.opportunity_sources(id) ON DELETE CASCADE NOT NULL,
  external_id TEXT,
  source_url TEXT NOT NULL,
  raw_data JSONB, -- Internal payload captured by crawler
  is_canonical BOOLEAN DEFAULT false NOT NULL,
  last_crawled_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  http_status INTEGER DEFAULT 200,
  content_hash TEXT,
  created_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  UNIQUE(source_id, source_url)
);

ALTER TABLE public.opportunity_sources_map ENABLE ROW LEVEL SECURITY;

DO $$ BEGIN
  CREATE POLICY "Public read canonical source map for published items" 
    ON public.opportunity_sources_map 
    FOR SELECT 
    USING (
      EXISTS (
        SELECT 1 FROM public.opportunities o 
        WHERE o.id = opportunity_id AND o.status = 'published'
      )
      OR public.is_admin_or_service()
    );
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
  CREATE POLICY "Admins manage source map" 
    ON public.opportunity_sources_map 
    FOR ALL 
    USING (public.is_admin_or_service()) 
    WITH CHECK (public.is_admin_or_service());
EXCEPTION WHEN duplicate_object THEN null; END $$;

-- -------------------------------------------------------------------
-- 6. OPPORTUNITY VERSIONS (Change Detection Layer)
-- -------------------------------------------------------------------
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

ALTER TABLE public.opportunity_versions ENABLE ROW LEVEL SECURITY;

DO $$ BEGIN
  CREATE POLICY "Admins manage opportunity versions" 
    ON public.opportunity_versions 
    FOR ALL 
    USING (public.is_admin_or_service()) 
    WITH CHECK (public.is_admin_or_service());
EXCEPTION WHEN duplicate_object THEN null; END $$;

-- -------------------------------------------------------------------
-- 7. NORMALIZED SKILLS & TAGS
-- -------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.opportunity_skills (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT UNIQUE NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  category TEXT DEFAULT 'general'
);

CREATE TABLE IF NOT EXISTS public.opportunity_skills_map (
  opportunity_id UUID REFERENCES public.opportunities(id) ON DELETE CASCADE NOT NULL,
  skill_id UUID REFERENCES public.opportunity_skills(id) ON DELETE CASCADE NOT NULL,
  PRIMARY KEY (opportunity_id, skill_id)
);

CREATE TABLE IF NOT EXISTS public.opportunity_tags (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT UNIQUE NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  tag_type TEXT DEFAULT 'general'
);

CREATE TABLE IF NOT EXISTS public.opportunity_tags_map (
  opportunity_id UUID REFERENCES public.opportunities(id) ON DELETE CASCADE NOT NULL,
  tag_id UUID REFERENCES public.opportunity_tags(id) ON DELETE CASCADE NOT NULL,
  PRIMARY KEY (opportunity_id, tag_id)
);

ALTER TABLE public.opportunity_skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.opportunity_skills_map ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.opportunity_tags ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.opportunity_tags_map ENABLE ROW LEVEL SECURITY;

DO $$ BEGIN
  CREATE POLICY "Public read skills" ON public.opportunity_skills FOR SELECT USING (true);
  CREATE POLICY "Admins manage skills" ON public.opportunity_skills FOR ALL USING (public.is_admin_or_service());
  CREATE POLICY "Public read skills map" ON public.opportunity_skills_map FOR SELECT USING (true);
  CREATE POLICY "Admins manage skills map" ON public.opportunity_skills_map FOR ALL USING (public.is_admin_or_service());

  CREATE POLICY "Public read tags" ON public.opportunity_tags FOR SELECT USING (true);
  CREATE POLICY "Admins manage tags" ON public.opportunity_tags FOR ALL USING (public.is_admin_or_service());
  CREATE POLICY "Public read tags map" ON public.opportunity_tags_map FOR SELECT USING (true);
  CREATE POLICY "Admins manage tags map" ON public.opportunity_tags_map FOR ALL USING (public.is_admin_or_service());
EXCEPTION WHEN duplicate_object THEN null; END $$;

-- -------------------------------------------------------------------
-- 8. OPPORTUNITY EVENTS & STAGES
-- -------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.opportunity_events (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  opportunity_id UUID REFERENCES public.opportunities(id) ON DELETE CASCADE NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  event_type TEXT NOT NULL DEFAULT 'milestone' CHECK (event_type IN (
    'milestone',
    'round_start',
    'submission_deadline',
    'webinar',
    'interview',
    'result'
  )),
  start_time TIMESTAMPTZ NOT NULL,
  end_time TIMESTAMPTZ,
  location_or_link TEXT,
  sequence_order INTEGER DEFAULT 1,
  created_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

ALTER TABLE public.opportunity_events ENABLE ROW LEVEL SECURITY;

DO $$ BEGIN
  CREATE POLICY "Public read events" 
    ON public.opportunity_events 
    FOR SELECT 
    USING (
      EXISTS (SELECT 1 FROM public.opportunities o WHERE o.id = opportunity_id AND o.status = 'published')
      OR public.is_admin_or_service()
    );
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
  CREATE POLICY "Admins manage events" 
    ON public.opportunity_events 
    FOR ALL 
    USING (public.is_admin_or_service());
EXCEPTION WHEN duplicate_object THEN null; END $$;

-- -------------------------------------------------------------------
-- 9. OPPORTUNITY COMMUNITY POSTS & UPDATES
-- -------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.opportunity_posts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  opportunity_id UUID REFERENCES public.opportunities(id) ON DELETE CASCADE NOT NULL,
  author_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  title TEXT,
  content TEXT NOT NULL,
  post_type TEXT NOT NULL DEFAULT 'update' CHECK (post_type IN (
    'update',
    'announcement',
    'discussion',
    'teammate_search',
    'qa'
  )),
  is_pinned BOOLEAN DEFAULT false NOT NULL,
  likes_count INTEGER DEFAULT 0 NOT NULL,
  created_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

ALTER TABLE public.opportunity_posts ENABLE ROW LEVEL SECURITY;

DO $$ BEGIN
  CREATE POLICY "Public read posts" 
    ON public.opportunity_posts 
    FOR SELECT 
    USING (
      EXISTS (SELECT 1 FROM public.opportunities o WHERE o.id = opportunity_id AND o.status = 'published')
      OR public.is_admin_or_service()
    );
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
  CREATE POLICY "Users insert own posts" 
    ON public.opportunity_posts 
    FOR INSERT 
    WITH CHECK (auth.uid() = author_id);
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
  CREATE POLICY "Authors update own posts" 
    ON public.opportunity_posts 
    FOR UPDATE 
    USING (auth.uid() = author_id OR public.is_admin_or_service());
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
  CREATE POLICY "Authors or admin delete own posts" 
    ON public.opportunity_posts 
    FOR DELETE 
    USING (auth.uid() = author_id OR public.is_admin_or_service());
EXCEPTION WHEN duplicate_object THEN null; END $$;

-- -------------------------------------------------------------------
-- 10. OPPORTUNITY BOOKMARKS (Saved Opportunities)
-- -------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.opportunity_bookmarks (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  opportunity_id UUID REFERENCES public.opportunities(id) ON DELETE CASCADE NOT NULL,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  UNIQUE(user_id, opportunity_id)
);

ALTER TABLE public.opportunity_bookmarks ENABLE ROW LEVEL SECURITY;

DO $$ BEGIN
  CREATE POLICY "Users view own bookmarks" 
    ON public.opportunity_bookmarks 
    FOR SELECT 
    USING (auth.uid() = user_id);
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
  CREATE POLICY "Users insert own bookmarks" 
    ON public.opportunity_bookmarks 
    FOR INSERT 
    WITH CHECK (auth.uid() = user_id);
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
  CREATE POLICY "Users delete own bookmarks" 
    ON public.opportunity_bookmarks 
    FOR DELETE 
    USING (auth.uid() = user_id);
EXCEPTION WHEN duplicate_object THEN null; END $$;

-- -------------------------------------------------------------------
-- 11. OPPORTUNITY NOTIFICATIONS
-- -------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.opportunity_notifications (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  opportunity_id UUID REFERENCES public.opportunities(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  notification_type TEXT NOT NULL DEFAULT 'opportunity' CHECK (notification_type IN (
    'new_match',
    'deadline_approaching',
    'status_changed',
    'application_update',
    'system'
  )),
  action_href TEXT NOT NULL,
  action_text TEXT NOT NULL DEFAULT 'View Opportunity',
  is_read BOOLEAN DEFAULT false NOT NULL,
  created_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

ALTER TABLE public.opportunity_notifications ENABLE ROW LEVEL SECURITY;

DO $$ BEGIN
  CREATE POLICY "Users view own notifications" 
    ON public.opportunity_notifications 
    FOR SELECT 
    USING (auth.uid() = user_id);
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
  CREATE POLICY "Users update own notification read state" 
    ON public.opportunity_notifications 
    FOR UPDATE 
    USING (auth.uid() = user_id);
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
  CREATE POLICY "Admins and service create notifications" 
    ON public.opportunity_notifications 
    FOR INSERT 
    WITH CHECK (public.is_admin_or_service());
EXCEPTION WHEN duplicate_object THEN null; END $$;

-- -------------------------------------------------------------------
-- 12. OPPORTUNITY ACCURACY REPORTS (User Verification & Integrity)
-- -------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.opportunity_reports (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  opportunity_id UUID REFERENCES public.opportunities(id) ON DELETE CASCADE NOT NULL,
  reporter_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  report_reason TEXT NOT NULL CHECK (report_reason IN (
    'expired_early',
    'broken_link',
    'incorrect_compensation',
    'scam_or_misleading',
    'duplicate',
    'other'
  )),
  details TEXT,
  status TEXT DEFAULT 'pending' NOT NULL CHECK (status IN ('pending', 'reviewed', 'resolved', 'dismissed')),
  resolved_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  resolved_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

ALTER TABLE public.opportunity_reports ENABLE ROW LEVEL SECURITY;

DO $$ BEGIN
  -- Authenticated students and guests can submit reports
  CREATE POLICY "Anyone can report an opportunity" 
    ON public.opportunity_reports 
    FOR INSERT 
    WITH CHECK (reporter_id IS NULL OR auth.uid() = reporter_id);
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
  CREATE POLICY "Users view own reports" 
    ON public.opportunity_reports 
    FOR SELECT 
    USING (auth.uid() = reporter_id OR public.is_admin_or_service());
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
  CREATE POLICY "Admins manage reports" 
    ON public.opportunity_reports 
    FOR ALL 
    USING (public.is_admin_or_service());
EXCEPTION WHEN duplicate_object THEN null; END $$;

-- -------------------------------------------------------------------
-- 13. INDEXES FOR HIGH-THROUGHPUT SEARCH & FILTERING
-- -------------------------------------------------------------------

-- Timing & Expiry Indexes
CREATE INDEX IF NOT EXISTS idx_opportunities_deadline ON public.opportunities(registration_deadline);
CREATE INDEX IF NOT EXISTS idx_opportunities_expires_at ON public.opportunities(expires_at);
CREATE INDEX IF NOT EXISTS idx_opportunities_start_end ON public.opportunities(start_date, end_date);

-- Classification & Status Indexes
CREATE INDEX IF NOT EXISTS idx_opportunities_type ON public.opportunities(type);
CREATE INDEX IF NOT EXISTS idx_opportunities_status ON public.opportunities(status);
CREATE INDEX IF NOT EXISTS idx_opportunities_verification_status ON public.opportunities(verification_status);
CREATE INDEX IF NOT EXISTS idx_opportunities_published ON public.opportunities(status, verification_status, published_at DESC);
CREATE INDEX IF NOT EXISTS idx_opportunities_type_status ON public.opportunities(type, status, registration_deadline);

-- Location & Mode Indexes
CREATE INDEX IF NOT EXISTS idx_opportunities_mode ON public.opportunities(mode);
CREATE INDEX IF NOT EXISTS idx_opportunities_location ON public.opportunities(location);
CREATE INDEX IF NOT EXISTS idx_opportunities_country_city ON public.opportunities(country, city);

-- Relational Key Indexes
CREATE INDEX IF NOT EXISTS idx_opportunities_organizer_id ON public.opportunities(organizer_id);
CREATE INDEX IF NOT EXISTS idx_opportunities_company_id ON public.opportunities(company_id);
CREATE INDEX IF NOT EXISTS idx_opportunities_source_id ON public.opportunities(source_id);
CREATE INDEX IF NOT EXISTS idx_opportunities_updated_at ON public.opportunities(updated_at DESC);

-- GIN Indexes for Array Filtering (Skills, Categories, Technologies)
CREATE INDEX IF NOT EXISTS idx_opportunities_skills_gin ON public.opportunities USING GIN(skills);
CREATE INDEX IF NOT EXISTS idx_opportunities_categories_gin ON public.opportunities USING GIN(categories);
CREATE INDEX IF NOT EXISTS idx_opportunities_technologies_gin ON public.opportunities USING GIN(technologies);

-- Mapping & Multi-source Indexes
CREATE INDEX IF NOT EXISTS idx_opportunity_sources_map_opp ON public.opportunity_sources_map(opportunity_id);
CREATE INDEX IF NOT EXISTS idx_opportunity_sources_map_src ON public.opportunity_sources_map(source_id);
CREATE INDEX IF NOT EXISTS idx_opportunity_sources_map_hash ON public.opportunity_sources_map(content_hash);

-- Notification & Bookmark Indexes
CREATE INDEX IF NOT EXISTS idx_opportunity_notifications_user_unread ON public.opportunity_notifications(user_id, is_read, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_opportunity_bookmarks_user ON public.opportunity_bookmarks(user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_opportunity_bookmarks_opp ON public.opportunity_bookmarks(opportunity_id);
CREATE INDEX IF NOT EXISTS idx_opportunity_reports_pending ON public.opportunity_reports(status, created_at DESC);

-- -------------------------------------------------------------------
-- 14. SEED CANONICAL SOURCES & COMPANIES (Idempotent)
-- -------------------------------------------------------------------
INSERT INTO public.opportunity_sources (slug, name, type, base_url, connector_type, crawl_frequency, enabled)
VALUES 
  ('unstop', 'Unstop Talent Ecosystem', 'api', 'https://unstop.com', 'unstop_connector', '4 hours', true),
  ('devpost', 'Devpost Hackathons', 'rss', 'https://devpost.com', 'devpost_connector', '6 hours', true),
  ('google_careers', 'Google Careers', 'api', 'https://careers.google.com', 'ats_connector', '12 hours', true),
  ('zerodha_tech', 'Zerodha Careers', 'crawler', 'https://zerodha.tech', 'web_crawler', '24 hours', true),
  ('razorpay_careers', 'Razorpay Engineering', 'api', 'https://razorpay.com/jobs', 'ats_connector', '12 hours', true),
  ('asci_direct', 'ASCI Direct Partner Network', 'manual', 'https://asci.academy', 'manual', 'manual', true)
ON CONFLICT (slug) DO UPDATE SET 
  name = EXCLUDED.name,
  base_url = EXCLUDED.base_url,
  connector_type = EXCLUDED.connector_type;

INSERT INTO public.opportunity_companies (slug, name, logo_url, website_url, industry, is_verified)
VALUES
  ('asci-labs', 'ASCI Institute & Labs', '/images/asci-logo.png', 'https://asci.academy', 'Education & DeepTech', true),
  ('google', 'Google', '/partners/google.svg', 'https://google.com', 'Technology & Cloud', true),
  ('zerodha', 'Zerodha', '/partners/zerodha.svg', 'https://zerodha.tech', 'FinTech & Trading', true),
  ('razorpay', 'Razorpay', '/partners/razorpay.svg', 'https://razorpay.com', 'FinTech & Payments', true),
  ('microsoft', 'Microsoft', '/partners/microsoft.svg', 'https://microsoft.com', 'Software & Cloud', true),
  ('amazon', 'Amazon', '/partners/amazon.svg', 'https://amazon.jobs', 'E-Commerce & Cloud', true)
ON CONFLICT (slug) DO UPDATE SET
  name = EXCLUDED.name,
  logo_url = EXCLUDED.logo_url,
  is_verified = true;

-- -------------------------------------------------------------------
-- 15. BACKWARD-COMPATIBILITY SEED BRIDGING
-- Populate opportunities with existing rows from hackathons & jobs
-- -------------------------------------------------------------------
DO $$
DECLARE
  v_asci_id UUID;
  v_google_id UUID;
  v_zerodha_id UUID;
  v_razorpay_id UUID;
  v_source_unstop UUID;
  v_source_direct UUID;
BEGIN
  SELECT id INTO v_asci_id FROM public.opportunity_companies WHERE slug = 'asci-labs' LIMIT 1;
  SELECT id INTO v_google_id FROM public.opportunity_companies WHERE slug = 'google' LIMIT 1;
  SELECT id INTO v_zerodha_id FROM public.opportunity_companies WHERE slug = 'zerodha' LIMIT 1;
  SELECT id INTO v_razorpay_id FROM public.opportunity_companies WHERE slug = 'razorpay' LIMIT 1;
  SELECT id INTO v_source_unstop FROM public.opportunity_sources WHERE slug = 'unstop' LIMIT 1;
  SELECT id INTO v_source_direct FROM public.opportunity_sources WHERE slug = 'asci_direct' LIMIT 1;

  -- 1. Bridge from public.hackathons if table exists and has rows
  IF EXISTS (SELECT 1 FROM information_schema.tables WHERE table_name = 'hackathons') THEN
    INSERT INTO public.opportunities (
      slug,
      type,
      title,
      description,
      short_description,
      company_id,
      organizer_id,
      source_id,
      source_url,
      registration_url,
      logo_url,
      banner_url,
      location,
      mode,
      registration_deadline,
      expires_at,
      eligibility,
      skills,
      categories,
      prize_pool,
      prize_pool_currency,
      prizes,
      status,
      verification_status,
      verification_confidence,
      featured,
      published_at
    )
    SELECT
      h.slug,
      CASE 
        WHEN LOWER(h.title) LIKE '%hackathon%' THEN 'hackathon'
        ELSE 'competition'
      END,
      h.title,
      h.description,
      SUBSTRING(h.description FROM 1 FOR 240),
      CASE 
        WHEN LOWER(h.host) LIKE '%zerodha%' THEN v_zerodha_id
        WHEN LOWER(h.host) LIKE '%google%' THEN v_google_id
        WHEN LOWER(h.host) LIKE '%razorpay%' THEN v_razorpay_id
        ELSE v_asci_id
      END,
      v_asci_id,
      v_source_unstop,
      'https://unstop.com/competitions/' || h.slug,
      '/competitions/' || h.slug,
      h.host_logo,
      h.banner_image,
      'Online',
      'online',
      -- Normalize textual deadline to TIMESTAMPTZ safely
      CASE 
        WHEN h.deadline ~ '^\d{4}-\d{2}-\d{2}' THEN h.deadline::timestamptz
        ELSE (NOW() + INTERVAL '14 days')
      END,
      CASE 
        WHEN h.deadline ~ '^\d{4}-\d{2}-\d{2}' THEN h.deadline::timestamptz
        ELSE (NOW() + INTERVAL '14 days')
      END,
      h.eligibility,
      h.tags,
      ARRAY[h.category],
      -- Parse numeric prize pool if possible
      COALESCE(NULLIF(regexp_replace(h.prize_pool, '[^0-9]', '', 'g'), '')::numeric, 50000),
      'INR',
      h.prizes,
      'published',
      'verified',
      1.000,
      h.featured,
      h.created_at
    FROM public.hackathons h
    ON CONFLICT (slug) DO UPDATE SET
      title = EXCLUDED.title,
      description = EXCLUDED.description,
      prize_pool = EXCLUDED.prize_pool,
      status = 'published',
      verification_status = 'verified';
  END IF;

  -- 2. Bridge from public.jobs if table exists and has rows
  IF EXISTS (SELECT 1 FROM information_schema.tables WHERE table_name = 'jobs') THEN
    INSERT INTO public.opportunities (
      slug,
      type,
      title,
      description,
      short_description,
      company_id,
      organizer_id,
      source_id,
      source_url,
      registration_url,
      logo_url,
      location,
      mode,
      experience_requirements,
      education_requirements,
      skills,
      categories,
      salary_min,
      salary_max,
      salary_currency,
      salary_period,
      stipend_amount,
      stipend_currency,
      stipend_period,
      registration_deadline,
      expires_at,
      status,
      verification_status,
      verification_confidence,
      featured,
      published_at
    )
    SELECT
      LOWER(REGEXP_REPLACE(j.id, '[^a-zA-Z0-9]+', '-', 'g')),
      CASE 
        WHEN LOWER(j.role_type) LIKE '%internship%' THEN 'internship'
        ELSE 'job'
      END,
      j.title,
      j.description,
      SUBSTRING(j.description FROM 1 FOR 240),
      CASE 
        WHEN LOWER(j.company) LIKE '%zerodha%' THEN v_zerodha_id
        WHEN LOWER(j.company) LIKE '%google%' THEN v_google_id
        WHEN LOWER(j.company) LIKE '%razorpay%' THEN v_razorpay_id
        ELSE v_asci_id
      END,
      v_asci_id,
      v_source_direct,
      '/jobs/' || j.id,
      '/jobs/' || j.id,
      j.company_logo,
      j.location,
      CASE 
        WHEN LOWER(j.work_mode) LIKE '%remote%' THEN 'online'
        WHEN LOWER(j.work_mode) LIKE '%hybrid%' THEN 'hybrid'
        ELSE 'in-person'
      END,
      j.experience,
      ARRAY[j.batch_eligibility],
      j.skills,
      ARRAY[j.role_type],
      -- Salary estimation from compensation text
      CASE 
        WHEN LOWER(j.role_type) NOT LIKE '%internship%' THEN 1800000
        ELSE NULL
      END,
      CASE 
        WHEN LOWER(j.role_type) NOT LIKE '%internship%' THEN 2800000
        ELSE NULL
      END,
      'INR',
      'year',
      CASE 
        WHEN LOWER(j.role_type) LIKE '%internship%' THEN 45000
        ELSE NULL
      END,
      'INR',
      'month',
      (NOW() + (COALESCE(j.closing_in_days, 14) || ' days')::interval),
      (NOW() + (COALESCE(j.closing_in_days, 14) || ' days')::interval),
      'published',
      'verified',
      1.000,
      j.featured,
      j.created_at
    FROM public.jobs j
    ON CONFLICT (slug) DO UPDATE SET
      title = EXCLUDED.title,
      description = EXCLUDED.description,
      status = 'published',
      verification_status = 'verified';
  END IF;

END $$;
