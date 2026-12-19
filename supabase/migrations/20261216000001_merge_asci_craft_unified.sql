-- ==============================================================================
-- ASCI ACADEMY + ASCI CRAFT CLONE UNIFIED BACKEND MIGRATION
-- Idempotent, non-destructive additive schema & RLS merge.
-- Preserves all existing ASCI Academy tables (Opportunity Intelligence, Growth CRM,
-- Curriculum, Gamification) while adding Multi-Role Onboarding, Organizations,
-- Employer Recruitment, Interviews, Course Studio, Quizzes, Code Runner, Paths,
-- Course Passes (Razorpay), Mentor Slots/Credits, Live Cohorts, Forum & Notifications.
-- ==============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ─────────────────────── 1. Private Schema & Core Helpers ───────────────────────
CREATE SCHEMA IF NOT EXISTS private;
REVOKE ALL ON SCHEMA private FROM public, anon;
GRANT USAGE ON SCHEMA private TO authenticated;

CREATE OR REPLACE FUNCTION private.touch_updated_at()
RETURNS trigger LANGUAGE plpgsql SET search_path = '' AS $$
BEGIN
  NEW.updated_at := now();
  RETURN NEW;
END $$;

CREATE OR REPLACE FUNCTION private.my_role()
RETURNS text LANGUAGE sql STABLE SECURITY DEFINER SET search_path = '' AS $$
  SELECT CASE
    WHEN role::text = 'user' THEN 'student'
    WHEN role::text = 'super_admin' THEN 'admin'
    ELSE role::text
  END
  FROM public.profiles
  WHERE id = (SELECT auth.uid())
$$;

CREATE OR REPLACE FUNCTION private.is_admin()
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = '' AS $$
  SELECT COALESCE(
    (SELECT role::text IN ('admin', 'super_admin') FROM public.profiles WHERE id = (SELECT auth.uid())),
    false
  )
$$;

CREATE OR REPLACE FUNCTION private.is_instructor()
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = '' AS $$
  SELECT COALESCE(
    (SELECT role::text IN ('instructor', 'admin', 'super_admin') FROM public.profiles WHERE id = (SELECT auth.uid())),
    false
  )
$$;

-- ─────────────────────── 2. Organizations ───────────────────────
CREATE TABLE IF NOT EXISTS public.organizations (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name        text NOT NULL CHECK (char_length(name) BETWEEN 2 AND 120),
  description text CHECK (char_length(description) <= 4000),
  website     text,
  location    text,
  logo_text   text CHECK (char_length(logo_text) <= 4),
  verified    boolean NOT NULL DEFAULT false,
  created_by  uuid REFERENCES auth.users (id) ON DELETE SET NULL DEFAULT auth.uid(),
  created_at  timestamptz NOT NULL DEFAULT now(),
  updated_at  timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS organizations_created_by_idx ON public.organizations (created_by);

DROP TRIGGER IF EXISTS organizations_touch ON public.organizations;
CREATE TRIGGER organizations_touch BEFORE UPDATE ON public.organizations
  FOR EACH ROW EXECUTE FUNCTION private.touch_updated_at();

CREATE OR REPLACE FUNCTION private.guard_organization()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE uid uuid := (SELECT auth.uid());
BEGIN
  IF uid IS NULL OR private.is_admin() THEN RETURN NEW; END IF;
  IF TG_OP = 'INSERT' THEN
    NEW.created_by := uid;
    NEW.verified := false;
  ELSE
    NEW.created_by := OLD.created_by;
    NEW.verified := OLD.verified;
  END IF;
  RETURN NEW;
END $$;

DROP TRIGGER IF EXISTS organizations_guard ON public.organizations;
CREATE TRIGGER organizations_guard BEFORE INSERT OR UPDATE ON public.organizations
  FOR EACH ROW EXECUTE FUNCTION private.guard_organization();

-- ─────────────────────── 3. Profiles Unified Extensions ───────────────────────
ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS full_name       text,
  ADD COLUMN IF NOT EXISTS onboarded       boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS headline        text,
  ADD COLUMN IF NOT EXISTS college         text,
  ADD COLUMN IF NOT EXISTS graduation_year int,
  ADD COLUMN IF NOT EXISTS location        text,
  ADD COLUMN IF NOT EXISTS resume_url      text,
  ADD COLUMN IF NOT EXISTS github_url      text,
  ADD COLUMN IF NOT EXISTS linkedin_url    text,
  ADD COLUMN IF NOT EXISTS portfolio_url   text,
  ADD COLUMN IF NOT EXISTS organization_id uuid REFERENCES public.organizations (id) ON DELETE SET NULL,
  ADD COLUMN IF NOT EXISTS instructor_bio  text,
  ADD COLUMN IF NOT EXISTS avatar_url      text,
  ADD COLUMN IF NOT EXISTS bio             text,
  ADD COLUMN IF NOT EXISTS skills          text[] NOT NULL DEFAULT '{}';

CREATE INDEX IF NOT EXISTS profiles_organization_idx ON public.profiles (organization_id);

-- Backfill existing profiles so existing users aren't forced through onboarding unexpectedly
UPDATE public.profiles
SET full_name = COALESCE(NULLIF(full_name, ''), name),
    onboarded = true
WHERE full_name IS NULL AND name IS NOT NULL AND onboarded = false;

CREATE OR REPLACE FUNCTION private.my_org()
RETURNS uuid LANGUAGE sql STABLE SECURITY DEFINER SET search_path = '' AS $$
  SELECT organization_id FROM public.profiles WHERE id = (SELECT auth.uid()) AND role::text = 'employer'
$$;

-- Sync name <-> full_name and guard role escalation
CREATE OR REPLACE FUNCTION private.guard_profile()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE uid uuid := (SELECT auth.uid());
BEGIN
  -- Keep name and full_name synchronized
  IF NEW.full_name IS DISTINCT FROM OLD.full_name AND NEW.full_name IS NOT NULL THEN
    NEW.name := NEW.full_name;
  ELSIF NEW.name IS DISTINCT FROM OLD.name AND NEW.name IS NOT NULL THEN
    NEW.full_name := NEW.name;
  END IF;

  IF uid IS NULL OR private.is_admin() THEN
    NEW.updated_at := now();
    RETURN NEW;
  END IF;

  NEW.id := OLD.id;
  NEW.email := OLD.email;
  NEW.created_at := OLD.created_at;
  IF OLD.onboarded THEN NEW.onboarded := true; END IF;

  IF NEW.role IS DISTINCT FROM OLD.role THEN
    IF OLD.onboarded OR NEW.role::text NOT IN ('student', 'employer', 'user') THEN
      RAISE EXCEPTION 'Your role can only be chosen once, during onboarding';
    END IF;
  END IF;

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
END $$;

DROP TRIGGER IF EXISTS profiles_guard ON public.profiles;
CREATE TRIGGER profiles_guard BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION private.guard_profile();

-- Update auth user trigger to populate both name and full_name
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE
  display_name text := COALESCE(
    NEW.raw_user_meta_data ->> 'full_name',
    NEW.raw_user_meta_data ->> 'name',
    NEW.email,
    'Student'
  );
  avatar text := COALESCE(
    NEW.raw_user_meta_data ->> 'avatar_url',
    NEW.raw_user_meta_data ->> 'picture',
    NULL
  );
BEGIN
  INSERT INTO public.profiles (id, email, name, full_name, avatar_url, role)
  VALUES (NEW.id, NEW.email, display_name, display_name, avatar, 'student'::public.user_role)
  ON CONFLICT (id) DO UPDATE SET
    email = EXCLUDED.email,
    name = COALESCE(NULLIF(public.profiles.name, ''), EXCLUDED.name),
    full_name = COALESCE(NULLIF(public.profiles.full_name, ''), EXCLUDED.full_name),
    avatar_url = COALESCE(NULLIF(public.profiles.avatar_url, ''), EXCLUDED.avatar_url);
  RETURN NEW;
EXCEPTION WHEN OTHERS THEN
  RAISE LOG 'Error creating profile for user %: %', NEW.id, SQLERRM;
  RETURN NEW;
END $$;

CREATE OR REPLACE FUNCTION public.create_my_organization(
  org_name text,
  org_description text DEFAULT NULL,
  org_website text DEFAULT NULL,
  org_location text DEFAULT NULL
) RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE
  uid uuid := (SELECT auth.uid());
  new_id uuid;
BEGIN
  IF uid IS NULL OR private.my_role() IS DISTINCT FROM 'employer' THEN
    RAISE EXCEPTION 'Only employer accounts can create an organisation';
  END IF;
  IF (SELECT organization_id FROM public.profiles WHERE id = uid) IS NOT NULL THEN
    RAISE EXCEPTION 'You already belong to an organisation';
  END IF;
  INSERT INTO public.organizations (name, description, website, location, logo_text, created_by)
  VALUES (
    org_name,
    org_description,
    org_website,
    org_location,
    upper(left(regexp_replace(org_name, '[^A-Za-z0-9 ]', '', 'g'), 2)),
    uid
  )
  RETURNING id INTO new_id;
  UPDATE public.profiles SET organization_id = new_id WHERE id = uid;
  RETURN new_id;
END $$;

REVOKE EXECUTE ON FUNCTION public.create_my_organization(text, text, text, text) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.create_my_organization(text, text, text, text) TO authenticated;

-- ─────────────────────── 4. Notifications & Site Settings ───────────────────────
CREATE TABLE IF NOT EXISTS public.notifications (
  id         uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id    uuid NOT NULL REFERENCES public.profiles (id) ON DELETE CASCADE,
  title      text NOT NULL CHECK (char_length(title) <= 200),
  body       text CHECK (char_length(body) <= 1000),
  link       text CHECK (link IS NULL OR link LIKE '/%'),
  read_at    timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS notifications_user_created_idx ON public.notifications (user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS notifications_user_unread_idx ON public.notifications (user_id) WHERE read_at IS NULL;

ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "notifications: read own" ON public.notifications;
CREATE POLICY "notifications: read own" ON public.notifications
  FOR SELECT TO authenticated USING (user_id = (SELECT auth.uid()));
DROP POLICY IF EXISTS "notifications: mark own read" ON public.notifications;
CREATE POLICY "notifications: mark own read" ON public.notifications
  FOR UPDATE TO authenticated USING (user_id = (SELECT auth.uid())) WITH CHECK (user_id = (SELECT auth.uid()));
DROP POLICY IF EXISTS "notifications: delete own" ON public.notifications;
CREATE POLICY "notifications: delete own" ON public.notifications
  FOR DELETE TO authenticated USING (user_id = (SELECT auth.uid()));

CREATE TABLE IF NOT EXISTS public.site_settings (
  id           boolean PRIMARY KEY DEFAULT true CHECK (id),
  signups_open boolean NOT NULL DEFAULT true,
  announcement text CHECK (char_length(announcement) <= 280),
  updated_at   timestamptz NOT NULL DEFAULT now()
);
INSERT INTO public.site_settings (id) VALUES (true) ON CONFLICT DO NOTHING;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "site_settings: anyone reads" ON public.site_settings;
CREATE POLICY "site_settings: anyone reads" ON public.site_settings FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "site_settings: admin updates" ON public.site_settings;
CREATE POLICY "site_settings: admin updates" ON public.site_settings FOR UPDATE TO authenticated
  USING ((SELECT private.is_admin())) WITH CHECK ((SELECT private.is_admin()));

-- ─────────────────────── 5. Opportunities, Applications, Interviews ───────────────────────
ALTER TABLE public.opportunities
  ADD COLUMN IF NOT EXISTS organization_id uuid REFERENCES public.organizations (id) ON DELETE CASCADE,
  ADD COLUMN IF NOT EXISTS created_by      uuid REFERENCES auth.users (id) ON DELETE SET NULL DEFAULT auth.uid(),
  ADD COLUMN IF NOT EXISTS kind            text,
  ADD COLUMN IF NOT EXISTS category        text,
  ADD COLUMN IF NOT EXISTS commitment      text,
  ADD COLUMN IF NOT EXISTS compensation    text,
  ADD COLUMN IF NOT EXISTS tags            text[] NOT NULL DEFAULT '{}',
  ADD COLUMN IF NOT EXISTS deadline        date,
  ADD COLUMN IF NOT EXISTS review_note     text,
  ADD COLUMN IF NOT EXISTS created_at      timestamptz NOT NULL DEFAULT now();

CREATE INDEX IF NOT EXISTS opportunities_org_idx ON public.opportunities (organization_id);
CREATE INDEX IF NOT EXISTS opportunities_created_by_idx ON public.opportunities (created_by);

DO $$
BEGIN
  ALTER TABLE public.opportunities DROP CONSTRAINT IF EXISTS opportunities_status_check;
  ALTER TABLE public.opportunities ADD CONSTRAINT opportunities_status_check CHECK (status IN (
    'draft', 'pending', 'discovered', 'processing', 'pending_review',
    'verified', 'published', 'updated', 'closed', 'expired', 'rejected'
  ));
EXCEPTION WHEN OTHERS THEN NULL;
END $$;

-- Backfill kind from type on existing rows
UPDATE public.opportunities
SET kind = COALESCE(kind, type),
    tags = CASE WHEN cardinality(tags) = 0 AND cardinality(skills) > 0 THEN skills ELSE tags END
WHERE kind IS NULL;

CREATE OR REPLACE FUNCTION private.sync_opportunity_fields()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE
  uid uuid := (SELECT auth.uid());
  base_slug text;
BEGIN
  IF NEW.kind IS NULL AND NEW.type IS NOT NULL THEN NEW.kind := NEW.type; END IF;
  IF NEW.type IS NULL AND NEW.kind IS NOT NULL THEN NEW.type := NEW.kind; END IF;
  IF NEW.kind IS NULL THEN NEW.kind := 'job'; NEW.type := 'job'; END IF;

  IF NEW.slug IS NULL OR btrim(NEW.slug) = '' THEN
    base_slug := lower(regexp_replace(coalesce(NEW.title, 'opportunity'), '[^a-zA-Z0-9]+', '-', 'g'));
    base_slug := btrim(base_slug, '-');
    NEW.slug := left(coalesce(nullif(base_slug, ''), 'opportunity'), 60) || '-' || substr(replace(gen_random_uuid()::text, '-', ''), 1, 8);
  END IF;

  IF NEW.mode IS NULL THEN NEW.mode := 'online'; END IF;
  IF NEW.mode NOT IN ('online', 'hybrid', 'in-person') THEN
    -- Keep compatibility with employer free-text modes while satisfying check constraints if any
    NEW.commitment := COALESCE(NEW.commitment, NEW.mode);
    NEW.mode := CASE
      WHEN lower(NEW.mode) LIKE '%remote%' OR lower(NEW.mode) LIKE '%online%' THEN 'online'
      WHEN lower(NEW.mode) LIKE '%hybrid%' THEN 'hybrid'
      ELSE 'in-person'
    END;
  END IF;

  IF NEW.organization_id IS NOT NULL AND uid IS NOT NULL AND NOT private.is_admin() THEN
    IF TG_OP = 'INSERT' THEN
      NEW.created_by := uid;
      NEW.review_note := NULL;
      IF NEW.status NOT IN ('draft', 'pending') THEN NEW.status := 'pending'; END IF;
    ELSE
      NEW.created_by := OLD.created_by;
      NEW.organization_id := OLD.organization_id;
      NEW.review_note := OLD.review_note;
      IF NEW.status IS DISTINCT FROM OLD.status AND NEW.status NOT IN ('draft', 'pending', 'closed') THEN
        RAISE EXCEPTION 'Listings are published by the ASCI team after review';
      END IF;
    END IF;
  END IF;

  RETURN NEW;
END $$;

DROP TRIGGER IF EXISTS opportunities_sync_unified ON public.opportunities;
CREATE TRIGGER opportunities_sync_unified BEFORE INSERT OR UPDATE ON public.opportunities
  FOR EACH ROW EXECUTE FUNCTION private.sync_opportunity_fields();

CREATE OR REPLACE FUNCTION private.owns_opportunity(opp uuid)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = '' AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.opportunities o
    WHERE o.id = opp AND o.organization_id = private.my_org()
  )
$$;

CREATE TABLE IF NOT EXISTS public.applications (
  id             uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  opportunity_id uuid NOT NULL REFERENCES public.opportunities (id) ON DELETE CASCADE,
  applicant_id   uuid NOT NULL REFERENCES public.profiles (id) ON DELETE CASCADE DEFAULT auth.uid(),
  status         text NOT NULL DEFAULT 'applied' CHECK (status IN ('applied', 'shortlisted', 'rejected', 'hired', 'withdrawn')),
  cover_note     text CHECK (char_length(cover_note) <= 2000),
  resume_url     text,
  employer_note  text CHECK (char_length(employer_note) <= 2000),
  created_at     timestamptz NOT NULL DEFAULT now(),
  updated_at     timestamptz NOT NULL DEFAULT now(),
  UNIQUE (opportunity_id, applicant_id)
);
CREATE INDEX IF NOT EXISTS applications_applicant_idx ON public.applications (applicant_id);
CREATE INDEX IF NOT EXISTS applications_opp_idx ON public.applications (opportunity_id);

DROP TRIGGER IF EXISTS applications_touch ON public.applications;
CREATE TRIGGER applications_touch BEFORE UPDATE ON public.applications
  FOR EACH ROW EXECUTE FUNCTION private.touch_updated_at();

CREATE TABLE IF NOT EXISTS public.saved_opportunities (
  user_id        uuid NOT NULL REFERENCES public.profiles (id) ON DELETE CASCADE DEFAULT auth.uid(),
  opportunity_id uuid NOT NULL REFERENCES public.opportunities (id) ON DELETE CASCADE,
  created_at     timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, opportunity_id)
);
CREATE INDEX IF NOT EXISTS saved_opportunities_opp_idx ON public.saved_opportunities (opportunity_id);

CREATE TABLE IF NOT EXISTS public.interviews (
  id             uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  application_id uuid NOT NULL REFERENCES public.applications (id) ON DELETE CASCADE,
  scheduled_at   timestamptz NOT NULL,
  duration_min   integer NOT NULL DEFAULT 30 CHECK (duration_min BETWEEN 10 AND 240),
  meeting_url    text CHECK (meeting_url IS NULL OR meeting_url ~ '^https?://'),
  notes          text CHECK (char_length(notes) <= 2000),
  status         text NOT NULL DEFAULT 'scheduled' CHECK (status IN ('scheduled', 'completed', 'cancelled')),
  created_by     uuid NOT NULL DEFAULT auth.uid() REFERENCES public.profiles (id) ON DELETE SET NULL,
  created_at     timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS interviews_application_idx ON public.interviews (application_id);
CREATE INDEX IF NOT EXISTS interviews_scheduled_idx ON public.interviews (scheduled_at);

-- ─────────────────────── 6. Topics, Price Bands, Instructor Applications ───────────────────────
CREATE TABLE IF NOT EXISTS public.topics (
  id       uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug     text NOT NULL UNIQUE CHECK (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name     text NOT NULL CHECK (char_length(name) BETWEEN 2 AND 60),
  position int NOT NULL DEFAULT 0
);

INSERT INTO public.topics (slug, name, position) VALUES
  ('web-development', 'Web development', 1),
  ('programming', 'Programming fundamentals', 2),
  ('data-ai', 'Data & AI', 3),
  ('tools-workflow', 'Tools & workflow', 4),
  ('cloud-devops', 'Cloud & DevOps', 5),
  ('career-skills', 'Career skills', 6)
ON CONFLICT (slug) DO NOTHING;

CREATE TABLE IF NOT EXISTS public.price_bands (
  level      text PRIMARY KEY CHECK (level IN ('beginner', 'intermediate', 'advanced')),
  min_paise  int NOT NULL CHECK (min_paise >= 0),
  max_paise  int NOT NULL,
  updated_at timestamptz NOT NULL DEFAULT now(),
  CHECK (max_paise >= min_paise)
);

CREATE TABLE IF NOT EXISTS public.instructor_applications (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     uuid NOT NULL UNIQUE REFERENCES public.profiles (id) ON DELETE CASCADE DEFAULT auth.uid(),
  expertise   text NOT NULL CHECK (char_length(expertise) BETWEEN 10 AND 1000),
  sample_url  text CHECK (sample_url IS NULL OR sample_url LIKE 'https://%'),
  motivation  text CHECK (char_length(motivation) <= 2000),
  status      text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  review_note text CHECK (char_length(review_note) <= 1000),
  reviewed_at timestamptz,
  created_at  timestamptz NOT NULL DEFAULT now()
);

-- ─────────────────────── 7. Unified Courses, Modules, Lessons, Enrollments ───────────────────────
ALTER TABLE public.courses
  ADD COLUMN IF NOT EXISTS subtitle        text,
  ADD COLUMN IF NOT EXISTS topic_id        uuid REFERENCES public.topics (id) ON DELETE SET NULL,
  ADD COLUMN IF NOT EXISTS level           text NOT NULL DEFAULT 'beginner',
  ADD COLUMN IF NOT EXISTS cover_url       text,
  ADD COLUMN IF NOT EXISTS outcomes        text[] NOT NULL DEFAULT '{}',
  ADD COLUMN IF NOT EXISTS prerequisites   text[] NOT NULL DEFAULT '{}',
  ADD COLUMN IF NOT EXISTS instructor_id   uuid REFERENCES public.profiles (id) ON DELETE SET NULL,
  ADD COLUMN IF NOT EXISTS instructor_name text,
  ADD COLUMN IF NOT EXISTS status          text NOT NULL DEFAULT 'draft',
  ADD COLUMN IF NOT EXISTS review_note     text,
  ADD COLUMN IF NOT EXISTS pass_mark       int NOT NULL DEFAULT 70,
  ADD COLUMN IF NOT EXISTS price_paise     int,
  ADD COLUMN IF NOT EXISTS enrolled_count  int NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS submitted_at    timestamptz,
  ADD COLUMN IF NOT EXISTS published_at    timestamptz;

UPDATE public.courses
SET status = CASE WHEN is_published THEN 'published' ELSE 'draft' END,
    instructor_id = COALESCE(instructor_id, created_by),
    level = CASE
      WHEN lower(COALESCE(difficulty, '')) IN ('beginner', 'intermediate', 'advanced') THEN lower(difficulty)
      ELSE level
    END,
    cover_url = COALESCE(cover_url, thumbnail_url, thumbnail)
WHERE status = 'draft' AND is_published = true;

CREATE INDEX IF NOT EXISTS courses_status_published_idx ON public.courses (status, published_at DESC);
CREATE INDEX IF NOT EXISTS courses_instructor_idx ON public.courses (instructor_id);
CREATE INDEX IF NOT EXISTS courses_topic_idx ON public.courses (topic_id);

CREATE TABLE IF NOT EXISTS public.course_modules (
  id         uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id  uuid NOT NULL REFERENCES public.courses (id) ON DELETE CASCADE,
  title      text NOT NULL CHECK (char_length(title) BETWEEN 1 AND 120),
  position   int NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS course_modules_course_idx ON public.course_modules (course_id, position);

ALTER TABLE public.lessons
  ADD COLUMN IF NOT EXISTS course_id   uuid REFERENCES public.courses (id) ON DELETE CASCADE,
  ADD COLUMN IF NOT EXISTS kind        text NOT NULL DEFAULT 'reading',
  ADD COLUMN IF NOT EXISTS position    int NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS required    boolean NOT NULL DEFAULT true,
  ADD COLUMN IF NOT EXISTS video_url   text,
  ADD COLUMN IF NOT EXISTS body_md     text,
  ADD COLUMN IF NOT EXISTS est_minutes int;

-- Allow lessons.module_id to reference either course_modules or legacy modules
ALTER TABLE public.lessons DROP CONSTRAINT IF EXISTS lessons_module_id_fkey;
CREATE INDEX IF NOT EXISTS lessons_module_idx ON public.lessons (module_id, position);
CREATE INDEX IF NOT EXISTS lessons_course_idx ON public.lessons (course_id);

ALTER TABLE public.enrollments
  ADD COLUMN IF NOT EXISTS enrolled_at      timestamptz NOT NULL DEFAULT now(),
  ADD COLUMN IF NOT EXISTS completed_at     timestamptz,
  ADD COLUMN IF NOT EXISTS last_lesson_id   uuid REFERENCES public.lessons (id) ON DELETE SET NULL,
  ADD COLUMN IF NOT EXISTS last_activity_at timestamptz NOT NULL DEFAULT now();

CREATE INDEX IF NOT EXISTS enrollments_user_activity_idx ON public.enrollments (user_id, last_activity_at DESC);
CREATE INDEX IF NOT EXISTS enrollments_course_idx ON public.enrollments (course_id);

ALTER TABLE public.lesson_progress
  ADD COLUMN IF NOT EXISTS course_id    uuid REFERENCES public.courses (id) ON DELETE CASCADE,
  ADD COLUMN IF NOT EXISTS completed_at timestamptz NOT NULL DEFAULT now();

CREATE INDEX IF NOT EXISTS lesson_progress_user_course_idx ON public.lesson_progress (user_id, course_id);

CREATE OR REPLACE FUNCTION private.owns_course(cid uuid)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = '' AS $$
  SELECT EXISTS (SELECT 1 FROM public.courses c WHERE c.id = cid AND (c.instructor_id = (SELECT auth.uid()) OR c.created_by = (SELECT auth.uid())))
$$;

CREATE OR REPLACE FUNCTION private.can_edit_course(cid uuid)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = '' AS $$
  SELECT private.is_admin() OR private.owns_course(cid)
$$;

CREATE OR REPLACE FUNCTION private.can_view_course(cid uuid)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = '' AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.courses c
    WHERE c.id = cid AND (
      c.status = 'published'
      OR c.is_published = true
      OR c.instructor_id = (SELECT auth.uid())
      OR c.created_by = (SELECT auth.uid())
      OR private.is_admin()
      OR (c.status = 'archived' AND EXISTS (
        SELECT 1 FROM public.enrollments e WHERE e.course_id = c.id AND e.user_id = (SELECT auth.uid())
      ))
    )
  )
$$;

CREATE OR REPLACE FUNCTION private.sync_lesson_course()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
BEGIN
  IF NEW.module_id IS NOT NULL THEN
    SELECT m.course_id INTO NEW.course_id FROM public.course_modules m WHERE m.id = NEW.module_id;
    IF NEW.course_id IS NULL THEN
      SELECT m.course_id INTO NEW.course_id FROM public.modules m WHERE m.id = NEW.module_id;
    END IF;
  END IF;
  IF NEW.sequence_order IS NULL THEN NEW.sequence_order := COALESCE(NEW.position, 0); END IF;
  IF NEW.position IS NULL THEN NEW.position := COALESCE(NEW.sequence_order, 0); END IF;
  RETURN NEW;
END $$;

DROP TRIGGER IF EXISTS lessons_sync_course ON public.lessons;
CREATE TRIGGER lessons_sync_course BEFORE INSERT OR UPDATE OF module_id, course_id ON public.lessons
  FOR EACH ROW EXECUTE FUNCTION private.sync_lesson_course();

CREATE OR REPLACE FUNCTION private.guard_course()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE
  uid uuid := (SELECT auth.uid());
  band record;
BEGIN
  IF NEW.status = 'published' THEN NEW.is_published := true;
  ELSIF NEW.is_published = true AND TG_OP = 'INSERT' THEN NEW.status := 'published';
  END IF;

  IF NEW.slug IS NULL OR btrim(NEW.slug) = '' THEN
    NEW.slug := lower(regexp_replace(coalesce(NEW.title, 'course'), '[^a-zA-Z0-9]+', '-', 'g'));
  END IF;

  IF NEW.price_paise IS NOT NULL
     AND (TG_OP = 'INSERT' OR (NEW.price_paise, NEW.level) IS DISTINCT FROM (OLD.price_paise, OLD.level)) THEN
    SELECT * INTO band FROM public.price_bands WHERE level = NEW.level;
    IF NOT FOUND THEN
      RAISE EXCEPTION 'The ASCI team has not set a price range for % courses yet.', NEW.level;
    END IF;
    IF NEW.price_paise < band.min_paise OR NEW.price_paise > band.max_paise THEN
      RAISE EXCEPTION 'Price must be between ₹% and ₹% for % courses', band.min_paise / 100, band.max_paise / 100, NEW.level;
    END IF;
  END IF;

  IF TG_OP = 'INSERT' OR NEW.instructor_id IS DISTINCT FROM OLD.instructor_id THEN
    SELECT COALESCE(p.full_name, p.name) INTO NEW.instructor_name FROM public.profiles p WHERE p.id = NEW.instructor_id;
  END IF;

  IF pg_trigger_depth() > 1 THEN RETURN NEW; END IF;

  IF uid IS NOT NULL AND NOT private.is_admin() THEN
    IF TG_OP = 'INSERT' THEN
      NEW.instructor_id := uid;
      NEW.created_by := uid;
      SELECT COALESCE(p.full_name, p.name) INTO NEW.instructor_name FROM public.profiles p WHERE p.id = uid;
      NEW.review_note := NULL;
      NEW.enrolled_count := 0;
      NEW.published_at := NULL;
      NEW.status := 'draft';
      NEW.is_published := false;
    ELSE
      NEW.instructor_id := OLD.instructor_id;
      NEW.instructor_name := OLD.instructor_name;
      NEW.review_note := OLD.review_note;
      NEW.enrolled_count := OLD.enrolled_count;
      NEW.published_at := OLD.published_at;
      IF OLD.status IN ('published', 'archived') THEN
        NEW.slug := OLD.slug;
        IF NEW.price_paise IS DISTINCT FROM OLD.price_paise THEN
          RAISE EXCEPTION 'The price of a live course can only be changed by the ASCI team';
        END IF;
      END IF;
    END IF;
  END IF;

  IF NEW.status = 'published' AND NEW.published_at IS NULL THEN NEW.published_at := now(); END IF;
  IF NEW.status = 'published' THEN NEW.review_note := NULL; NEW.is_published := true; END IF;
  RETURN NEW;
END $$;

DROP TRIGGER IF EXISTS courses_guard ON public.courses;
CREATE TRIGGER courses_guard BEFORE INSERT OR UPDATE ON public.courses
  FOR EACH ROW EXECUTE FUNCTION private.guard_course();

-- ─────────────────────── 8. Quizzes, Coding Exercises & Lesson Files ───────────────────────
CREATE TABLE IF NOT EXISTS public.quizzes (
  id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  lesson_id    uuid NOT NULL UNIQUE REFERENCES public.lessons (id) ON DELETE CASCADE,
  course_id    uuid NOT NULL REFERENCES public.courses (id) ON DELETE CASCADE,
  max_attempts int CHECK (max_attempts IS NULL OR max_attempts BETWEEN 1 AND 50),
  shuffle      boolean NOT NULL DEFAULT false,
  created_at   timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.quiz_questions (
  id         uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  quiz_id    uuid NOT NULL REFERENCES public.quizzes (id) ON DELETE CASCADE,
  course_id  uuid NOT NULL REFERENCES public.courses (id) ON DELETE CASCADE,
  kind       text NOT NULL CHECK (kind IN ('single', 'multi', 'short')),
  prompt_md  text NOT NULL CHECK (char_length(prompt_md) BETWEEN 1 AND 4000),
  options    jsonb NOT NULL DEFAULT '[]'::jsonb,
  position   int NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS quiz_questions_quiz_idx ON public.quiz_questions (quiz_id, position);

CREATE TABLE IF NOT EXISTS public.quiz_answer_keys (
  question_id    uuid PRIMARY KEY REFERENCES public.quiz_questions (id) ON DELETE CASCADE,
  course_id      uuid NOT NULL REFERENCES public.courses (id) ON DELETE CASCADE,
  answer         jsonb NOT NULL,
  explanation_md text
);

CREATE TABLE IF NOT EXISTS public.quiz_attempts (
  id         uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  quiz_id    uuid NOT NULL REFERENCES public.quizzes (id) ON DELETE CASCADE,
  user_id    uuid NOT NULL REFERENCES public.profiles (id) ON DELETE CASCADE,
  score      int NOT NULL,
  max_score  int NOT NULL,
  passed     boolean NOT NULL,
  answers    jsonb NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS quiz_attempts_user_quiz_idx ON public.quiz_attempts (user_id, quiz_id, created_at DESC);

CREATE TABLE IF NOT EXISTS public.code_problems (
  lesson_id     uuid PRIMARY KEY REFERENCES public.lessons (id) ON DELETE CASCADE,
  language      text NOT NULL DEFAULT 'javascript' CHECK (language IN ('javascript', 'python')),
  function_name text NOT NULL DEFAULT 'solve',
  starter_code  text NOT NULL DEFAULT '',
  tests         jsonb NOT NULL DEFAULT '[]'::jsonb
);

CREATE TABLE IF NOT EXISTS public.code_submissions (
  id         uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  lesson_id  uuid NOT NULL REFERENCES public.lessons (id) ON DELETE CASCADE,
  user_id    uuid NOT NULL REFERENCES public.profiles (id) ON DELETE CASCADE,
  language   text NOT NULL,
  code       text NOT NULL,
  passed     int NOT NULL,
  total      int NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS code_submissions_user_lesson_idx ON public.code_submissions (user_id, lesson_id, created_at DESC);

CREATE TABLE IF NOT EXISTS public.lesson_files (
  id         uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  lesson_id  uuid NOT NULL REFERENCES public.lessons (id) ON DELETE CASCADE,
  label      text NOT NULL CHECK (char_length(label) BETWEEN 1 AND 160),
  path       text NOT NULL UNIQUE,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- ─────────────────────── 9. Paths, Passes, Certificates, Mentor Credits ───────────────────────
CREATE TABLE IF NOT EXISTS public.paths (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug        text NOT NULL UNIQUE,
  title       text NOT NULL,
  subtitle    text,
  description text,
  cover_url   text,
  sequential  boolean NOT NULL DEFAULT false,
  status      text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
  created_at  timestamptz NOT NULL DEFAULT now(),
  updated_at  timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.path_courses (
  path_id   uuid NOT NULL REFERENCES public.paths (id) ON DELETE CASCADE,
  course_id uuid NOT NULL REFERENCES public.courses (id) ON DELETE CASCADE,
  position  int NOT NULL DEFAULT 0,
  PRIMARY KEY (path_id, course_id)
);

CREATE TABLE IF NOT EXISTS public.path_enrollments (
  user_id      uuid NOT NULL REFERENCES public.profiles (id) ON DELETE CASCADE DEFAULT auth.uid(),
  path_id      uuid NOT NULL REFERENCES public.paths (id) ON DELETE CASCADE,
  enrolled_at  timestamptz NOT NULL DEFAULT now(),
  completed_at timestamptz,
  PRIMARY KEY (user_id, path_id)
);

CREATE TABLE IF NOT EXISTS public.course_passes (
  id                  uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id             uuid NOT NULL REFERENCES public.profiles (id) ON DELETE CASCADE,
  course_id           uuid NOT NULL REFERENCES public.courses (id) ON DELETE CASCADE,
  status              text NOT NULL DEFAULT 'created' CHECK (status IN ('created', 'paid', 'failed', 'refunded')),
  amount_paise        int NOT NULL DEFAULT 0 CHECK (amount_paise >= 0),
  source              text NOT NULL DEFAULT 'payment' CHECK (source IN ('payment', 'grant')),
  razorpay_order_id   text UNIQUE,
  razorpay_payment_id text UNIQUE,
  paid_at             timestamptz,
  created_at          timestamptz NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX IF NOT EXISTS course_passes_one_paid_idx ON public.course_passes (user_id, course_id) WHERE status = 'paid';

ALTER TABLE public.certificates
  ADD COLUMN IF NOT EXISTS code       text UNIQUE DEFAULT upper(substr(md5(gen_random_uuid()::text), 1, 12)),
  ADD COLUMN IF NOT EXISTS kind       text NOT NULL DEFAULT 'course',
  ADD COLUMN IF NOT EXISTS path_id    uuid REFERENCES public.paths (id) ON DELETE SET NULL,
  ADD COLUMN IF NOT EXISTS title      text,
  ADD COLUMN IF NOT EXISTS revoked_at timestamptz;

UPDATE public.certificates
SET code = COALESCE(code, verification_code, upper(substr(md5(id::text), 1, 12))),
    title = COALESCE(title, course_title)
WHERE code IS NULL OR title IS NULL;

CREATE OR REPLACE FUNCTION private.has_pass(uid uuid, cid uuid)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = '' AS $$
  SELECT EXISTS (SELECT 1 FROM public.course_passes p WHERE p.user_id = uid AND p.course_id = cid AND p.status = 'paid')
$$;

CREATE OR REPLACE FUNCTION private.extras_unlocked(cid uuid)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = '' AS $$
  SELECT COALESCE((SELECT c.price_paise IS NULL FROM public.courses c WHERE c.id = cid), false)
      OR private.can_edit_course(cid)
      OR private.has_pass((SELECT auth.uid()), cid)
$$;

-- Public certificate verification RPC (works with both code and certificate_id)
CREATE OR REPLACE FUNCTION public.get_certificate(p_code text)
RETURNS TABLE (
  code text, kind text, recipient_name text, title text, issuer_name text,
  issued_at timestamptz, revoked_at timestamptz, course_slug text, path_slug text
)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = '' AS $$
  SELECT
    COALESCE(c.code, c.verification_code),
    COALESCE(c.kind, 'course'),
    c.recipient_name,
    COALESCE(c.title, c.course_title),
    c.issuer_name,
    c.issued_at,
    c.revoked_at,
    COALESCE(co.slug, c.course_slug),
    pa.slug
  FROM public.certificates c
  LEFT JOIN public.courses co ON co.id::text = c.course_id::text AND co.status IN ('published', 'archived')
  LEFT JOIN public.paths pa ON pa.id = c.path_id AND pa.status IN ('published', 'archived')
  WHERE upper(btrim(COALESCE(c.code, ''))) = upper(btrim(p_code))
     OR upper(btrim(COALESCE(c.certificate_id, ''))) = upper(btrim(p_code))
$$;

-- ─────────────────────── 10. Live Classes, Mentor Slots & Community Forum ───────────────────────
ALTER TABLE public.live_classes
  ADD COLUMN IF NOT EXISTS instructor       text,
  ADD COLUMN IF NOT EXISTS starts_at        timestamptz,
  ADD COLUMN IF NOT EXISTS duration_min     int NOT NULL DEFAULT 60,
  ADD COLUMN IF NOT EXISTS capacity         int,
  ADD COLUMN IF NOT EXISTS registered_count int NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS course_id        uuid REFERENCES public.courses (id) ON DELETE SET NULL,
  ADD COLUMN IF NOT EXISTS instructor_id    uuid REFERENCES public.profiles (id) ON DELETE SET NULL,
  ADD COLUMN IF NOT EXISTS pass_only        boolean NOT NULL DEFAULT false;

UPDATE public.live_classes
SET instructor = COALESCE(instructor, instructor_name),
    starts_at = COALESCE(starts_at, start_time),
    duration_min = COALESCE(duration_min, duration_minutes, 60),
    capacity = COALESCE(capacity, max_attendees),
    registered_count = COALESCE(registered_count, attendees_count, 0)
WHERE starts_at IS NULL OR instructor IS NULL;

CREATE TABLE IF NOT EXISTS public.live_class_links (
  class_id    uuid PRIMARY KEY REFERENCES public.live_classes (id) ON DELETE CASCADE,
  meeting_url text NOT NULL CHECK (meeting_url LIKE 'https://%')
);

CREATE TABLE IF NOT EXISTS public.class_registrations (
  class_id   uuid NOT NULL REFERENCES public.live_classes (id) ON DELETE CASCADE,
  user_id    uuid NOT NULL REFERENCES public.profiles (id) ON DELETE CASCADE DEFAULT auth.uid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (class_id, user_id)
);

CREATE TABLE IF NOT EXISTS public.live_class_recordings (
  class_id      uuid PRIMARY KEY REFERENCES public.live_classes (id) ON DELETE CASCADE,
  recording_url text NOT NULL
);

-- Dynamically match mentors.id type (uuid or text) for mentor_slots & mentor_requests
DO $$
DECLARE
  m_type text;
BEGIN
  SELECT format_type(a.atttypid, a.atttypmod) INTO m_type
  FROM pg_attribute a
  JOIN pg_class c ON c.oid = a.attrelid
  JOIN pg_namespace n ON n.oid = c.relnamespace
  WHERE n.nspname = 'public' AND c.relname = 'mentors' AND a.attname = 'id' AND NOT a.attisdropped;

  IF m_type IS NULL THEN m_type := 'uuid'; END IF;

  EXECUTE format($sql$
    CREATE TABLE IF NOT EXISTS public.mentor_slots (
      id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      mentor_id    %s NOT NULL REFERENCES public.mentors (id) ON DELETE CASCADE,
      starts_at    timestamptz NOT NULL,
      duration_min int NOT NULL DEFAULT 30,
      booked_by    uuid REFERENCES public.profiles (id) ON DELETE SET NULL,
      booked_at    timestamptz,
      note         text,
      meeting_url  text,
      course_id    uuid REFERENCES public.courses (id) ON DELETE SET NULL,
      created_at   timestamptz NOT NULL DEFAULT now(),
      UNIQUE (mentor_id, starts_at)
    );
    CREATE TABLE IF NOT EXISTS public.mentor_requests (
      id         uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      mentor_id  %s NOT NULL REFERENCES public.mentors (id) ON DELETE CASCADE,
      student_id uuid NOT NULL REFERENCES public.profiles (id) ON DELETE CASCADE DEFAULT auth.uid(),
      message    text,
      status     text NOT NULL DEFAULT 'requested',
      created_at timestamptz NOT NULL DEFAULT now()
    );
  $sql$, m_type, m_type);
END $$;

CREATE TABLE IF NOT EXISTS public.mentor_credits (
  pass_id      uuid PRIMARY KEY REFERENCES public.course_passes (id) ON DELETE CASCADE,
  user_id      uuid NOT NULL REFERENCES public.profiles (id) ON DELETE CASCADE,
  course_id    uuid NOT NULL REFERENCES public.courses (id) ON DELETE CASCADE,
  used_slot_id uuid REFERENCES public.mentor_slots (id) ON DELETE SET NULL,
  created_at   timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.forum_posts (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  author_id   uuid NOT NULL DEFAULT auth.uid() REFERENCES public.profiles (id) ON DELETE CASCADE,
  author_name text NOT NULL DEFAULT '',
  author_role text NOT NULL DEFAULT 'student',
  title       text NOT NULL CHECK (char_length(title) BETWEEN 4 AND 140),
  body        text NOT NULL CHECK (char_length(body) BETWEEN 1 AND 5000),
  tag         text NOT NULL DEFAULT 'general' CHECK (tag IN ('general', 'career', 'interview', 'projects', 'hackathons', 'help')),
  reply_count integer NOT NULL DEFAULT 0,
  like_count  integer NOT NULL DEFAULT 0,
  created_at  timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.forum_replies (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id     uuid NOT NULL REFERENCES public.forum_posts (id) ON DELETE CASCADE,
  author_id   uuid NOT NULL DEFAULT auth.uid() REFERENCES public.profiles (id) ON DELETE CASCADE,
  author_name text NOT NULL DEFAULT '',
  author_role text NOT NULL DEFAULT 'student',
  body        text NOT NULL CHECK (char_length(body) BETWEEN 1 AND 3000),
  created_at  timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.forum_likes (
  post_id    uuid NOT NULL REFERENCES public.forum_posts (id) ON DELETE CASCADE,
  user_id    uuid NOT NULL DEFAULT auth.uid() REFERENCES public.profiles (id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (post_id, user_id)
);

-- ─────────────────────── 11. Grading & Booking RPCs ───────────────────────
CREATE OR REPLACE FUNCTION private.norm_answer(t text)
RETURNS text LANGUAGE sql IMMUTABLE SET search_path = '' AS $$
  SELECT lower(regexp_replace(btrim(coalesce(t, '')), '\s+', ' ', 'g'))
$$;

CREATE OR REPLACE FUNCTION public.submit_quiz(p_quiz uuid, p_answers jsonb)
RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE
  uid uuid := (SELECT auth.uid());
  z record;
  pass_mark int;
  enrolled boolean;
  used int;
  total int := 0;
  got int := 0;
  k record;
  given jsonb;
  ok boolean;
  passed boolean;
  reveal boolean;
  results jsonb := '[]'::jsonb;
BEGIN
  IF uid IS NULL THEN RAISE EXCEPTION 'Please sign in first'; END IF;
  IF p_answers IS NULL OR jsonb_typeof(p_answers) <> 'object' THEN RAISE EXCEPTION 'Answers are missing'; END IF;

  SELECT q.id, q.lesson_id, q.course_id, q.max_attempts INTO z FROM public.quizzes q WHERE q.id = p_quiz;
  IF NOT FOUND THEN RAISE EXCEPTION 'Quiz not found'; END IF;
  IF NOT private.extras_unlocked(z.course_id) THEN
    RAISE EXCEPTION 'Unlock this course with a Course Pass to use its quizzes and exercises';
  END IF;
  SELECT c.pass_mark INTO pass_mark FROM public.courses c WHERE c.id = z.course_id;

  enrolled := EXISTS (SELECT 1 FROM public.enrollments e WHERE e.user_id = uid AND e.course_id = z.course_id);
  IF NOT enrolled AND NOT private.can_edit_course(z.course_id) THEN
    RAISE EXCEPTION 'Start the course before taking its quizzes';
  END IF;

  SELECT count(*) INTO used FROM public.quiz_attempts a WHERE a.quiz_id = p_quiz AND a.user_id = uid;
  IF z.max_attempts IS NOT NULL AND used >= z.max_attempts THEN
    RAISE EXCEPTION 'You have used all % attempts for this quiz', z.max_attempts;
  END IF;

  FOR k IN
    SELECT q.id, q.kind, ak.answer, ak.explanation_md
    FROM public.quiz_questions q
    JOIN public.quiz_answer_keys ak ON ak.question_id = q.id
    WHERE q.quiz_id = p_quiz
    ORDER BY q.position, q.created_at
  LOOP
    total := total + 1;
    given := p_answers -> (k.id::text);
    ok := CASE k.kind
      WHEN 'single' THEN
        COALESCE(jsonb_typeof(given) = 'string' AND given #>> '{}' = k.answer ->> 'choice', false)
      WHEN 'multi' THEN
        COALESCE(jsonb_typeof(given) = 'array'
          AND (SELECT COALESCE(array_agg(DISTINCT x ORDER BY x), '{}') FROM jsonb_array_elements_text(given) x)
            = (SELECT COALESCE(array_agg(DISTINCT x ORDER BY x), '{}') FROM jsonb_array_elements_text(k.answer -> 'choices') x), false)
      ELSE
        COALESCE(jsonb_typeof(given) = 'string' AND EXISTS (
          SELECT 1 FROM jsonb_array_elements_text(k.answer -> 'accepted') a
          WHERE private.norm_answer(a) = private.norm_answer(given #>> '{}')), false)
    END;
    IF ok THEN got := got + 1; END IF;
    results := results || jsonb_build_array(jsonb_build_object(
      'question_id', k.id, 'correct', ok, 'explanation', k.explanation_md, 'answer', k.answer));
  END LOOP;

  IF total = 0 THEN RAISE EXCEPTION 'This quiz has no questions yet'; END IF;
  passed := got * 100 >= pass_mark * total;

  INSERT INTO public.quiz_attempts (quiz_id, user_id, score, max_score, passed, answers)
  VALUES (p_quiz, uid, got, total, passed, p_answers);

  IF passed AND enrolled THEN
    INSERT INTO public.lesson_progress (user_id, lesson_id, course_id, status, completed_at)
    VALUES (uid, z.lesson_id, z.course_id, 'completed', now())
    ON CONFLICT (user_id, lesson_id) DO UPDATE SET status = 'completed', completed_at = now();
  END IF;

  reveal := passed OR (z.max_attempts IS NOT NULL AND used + 1 >= z.max_attempts);
  IF NOT reveal THEN
    SELECT COALESCE(jsonb_agg(r - 'answer'), '[]'::jsonb) INTO results FROM jsonb_array_elements(results) r;
  END IF;

  RETURN jsonb_build_object(
    'score', got, 'max_score', total, 'passed', passed, 'pass_mark', pass_mark,
    'attempts_used', used + 1, 'max_attempts', z.max_attempts, 'revealed', reveal, 'results', results);
END $$;

CREATE OR REPLACE FUNCTION public.complete_code_lesson(p_lesson uuid, p_code text, p_passed int)
RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE
  uid uuid := (SELECT auth.uid());
  l record;
  total int;
  enrolled boolean;
BEGIN
  IF uid IS NULL THEN RAISE EXCEPTION 'Please sign in first'; END IF;
  SELECT id, course_id, kind INTO l FROM public.lessons WHERE id = p_lesson;
  IF NOT FOUND OR l.kind <> 'code' THEN RAISE EXCEPTION 'Not a coding lesson'; END IF;
  IF NOT private.extras_unlocked(l.course_id) THEN
    RAISE EXCEPTION 'Unlock this course with a Course Pass to use its quizzes and exercises';
  END IF;
  SELECT jsonb_array_length(tests) INTO total FROM public.code_problems WHERE lesson_id = p_lesson;
  IF COALESCE(total, 0) = 0 THEN RAISE EXCEPTION 'This exercise has no tests yet'; END IF;
  IF p_passed IS NULL OR p_passed < 0 OR p_passed > total THEN RAISE EXCEPTION 'Invalid result'; END IF;

  enrolled := EXISTS (SELECT 1 FROM public.enrollments e WHERE e.user_id = uid AND e.course_id = l.course_id);
  IF NOT enrolled AND NOT private.can_edit_course(l.course_id) THEN
    RAISE EXCEPTION 'Start the course before submitting';
  END IF;

  INSERT INTO public.code_submissions (lesson_id, user_id, language, code, passed, total)
  SELECT p_lesson, uid, cp.language, left(COALESCE(p_code, ''), 20000), p_passed, total
  FROM public.code_problems cp WHERE cp.lesson_id = p_lesson;

  IF p_passed = total AND enrolled THEN
    INSERT INTO public.lesson_progress (user_id, lesson_id, course_id, status, completed_at)
    VALUES (uid, p_lesson, l.course_id, 'completed', now())
    ON CONFLICT (user_id, lesson_id) DO UPDATE SET status = 'completed', completed_at = now();
    RETURN true;
  END IF;
  RETURN false;
END $$;

CREATE OR REPLACE FUNCTION public.book_mentor_slot(slot uuid, note text DEFAULT NULL)
RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
BEGIN
  IF private.my_role() <> 'student' THEN RAISE EXCEPTION 'Only students can book mentor sessions'; END IF;
  UPDATE public.mentor_slots
     SET booked_by = (SELECT auth.uid()), booked_at = now(), note = left(book_mentor_slot.note, 500)
   WHERE id = slot AND booked_by IS NULL AND starts_at > now();
  IF NOT FOUND THEN RAISE EXCEPTION 'That slot is no longer available'; END IF;
END $$;

CREATE OR REPLACE FUNCTION public.cancel_mentor_booking(slot uuid)
RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
BEGIN
  UPDATE public.mentor_slots
     SET booked_by = NULL, booked_at = NULL, note = NULL, meeting_url = NULL
   WHERE id = slot AND booked_by = (SELECT auth.uid()) AND starts_at > now();
  IF NOT FOUND THEN RAISE EXCEPTION 'Booking not found or already started'; END IF;
END $$;

REVOKE EXECUTE ON FUNCTION public.submit_quiz(uuid, jsonb), public.complete_code_lesson(uuid, text, int),
  public.book_mentor_slot(uuid, text), public.cancel_mentor_booking(uuid) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.submit_quiz(uuid, jsonb), public.complete_code_lesson(uuid, text, int),
  public.book_mentor_slot(uuid, text), public.cancel_mentor_booking(uuid) TO authenticated;

-- ─────────────────────── 12. RLS Policies for New Tables ───────────────────────
ALTER TABLE public.organizations           ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.applications            ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.saved_opportunities     ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.interviews              ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.topics                  ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.price_bands             ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.instructor_applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.course_modules          ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quizzes                 ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quiz_questions          ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quiz_answer_keys        ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quiz_attempts           ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.code_problems           ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.code_submissions        ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lesson_files            ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.paths                   ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.path_courses            ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.path_enrollments        ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.course_passes           ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.live_class_links        ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.class_registrations     ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.live_class_recordings   ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.mentor_slots            ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.mentor_requests         ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.mentor_credits          ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.forum_posts             ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.forum_replies           ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.forum_likes             ENABLE ROW LEVEL SECURITY;

-- Organizations
DROP POLICY IF EXISTS "organizations: signed-in users can read" ON public.organizations;
CREATE POLICY "organizations: signed-in users can read" ON public.organizations FOR SELECT TO authenticated USING (true);
DROP POLICY IF EXISTS "organizations: employers create" ON public.organizations;
CREATE POLICY "organizations: employers create" ON public.organizations FOR INSERT TO authenticated
  WITH CHECK ((SELECT private.my_role()) = 'employer' OR (SELECT private.is_admin()));
DROP POLICY IF EXISTS "organizations: owner or admin updates" ON public.organizations;
CREATE POLICY "organizations: owner or admin updates" ON public.organizations FOR UPDATE TO authenticated
  USING (created_by = (SELECT auth.uid()) OR (SELECT private.is_admin()));

-- Employer access to opportunities
DROP POLICY IF EXISTS "opportunities: employers post for their org" ON public.opportunities;
CREATE POLICY "opportunities: employers post for their org" ON public.opportunities FOR INSERT TO authenticated
  WITH CHECK (organization_id = (SELECT private.my_org()) OR (SELECT private.is_admin()));
DROP POLICY IF EXISTS "opportunities: employers edit their org's" ON public.opportunities;
CREATE POLICY "opportunities: employers edit their org's" ON public.opportunities FOR UPDATE TO authenticated
  USING (organization_id = (SELECT private.my_org()) OR (SELECT private.is_admin()));
DROP POLICY IF EXISTS "opportunities: published, own org, or admin" ON public.opportunities;
CREATE POLICY "opportunities: published, own org, or admin" ON public.opportunities FOR SELECT TO authenticated
  USING (status IN ('published', 'updated', 'closed') OR organization_id = (SELECT private.my_org()) OR (SELECT private.is_admin()));

-- Applications & Saved & Interviews
DROP POLICY IF EXISTS "applications: read own or org or admin" ON public.applications;
CREATE POLICY "applications: read own or org or admin" ON public.applications FOR SELECT TO authenticated
  USING (applicant_id = (SELECT auth.uid()) OR (SELECT private.is_admin()) OR (SELECT private.owns_opportunity(opportunity_id)));
DROP POLICY IF EXISTS "applications: students apply" ON public.applications;
CREATE POLICY "applications: students apply" ON public.applications FOR INSERT TO authenticated
  WITH CHECK (applicant_id = (SELECT auth.uid()) AND (SELECT private.my_role()) = 'student');
DROP POLICY IF EXISTS "applications: update own or org or admin" ON public.applications;
CREATE POLICY "applications: update own or org or admin" ON public.applications FOR UPDATE TO authenticated
  USING (applicant_id = (SELECT auth.uid()) OR (SELECT private.is_admin()) OR (SELECT private.owns_opportunity(opportunity_id)));

DROP POLICY IF EXISTS "saved: own rows" ON public.saved_opportunities;
CREATE POLICY "saved: own rows" ON public.saved_opportunities FOR ALL TO authenticated
  USING (user_id = (SELECT auth.uid())) WITH CHECK (user_id = (SELECT auth.uid()));

DROP POLICY IF EXISTS "interviews: read own or org or admin" ON public.interviews;
CREATE POLICY "interviews: read own or org or admin" ON public.interviews FOR SELECT TO authenticated
  USING ((SELECT private.is_admin()) OR application_id IN (
    SELECT a.id FROM public.applications a WHERE a.applicant_id = (SELECT auth.uid()) OR (SELECT private.owns_opportunity(a.opportunity_id))
  ));
DROP POLICY IF EXISTS "interviews: org or admin manages" ON public.interviews;
CREATE POLICY "interviews: org or admin manages" ON public.interviews FOR ALL TO authenticated
  USING ((SELECT private.is_admin()) OR application_id IN (
    SELECT a.id FROM public.applications a WHERE (SELECT private.owns_opportunity(a.opportunity_id))
  ));

-- Topics, Price bands, Instructor Applications
DROP POLICY IF EXISTS "topics: everyone reads" ON public.topics;
CREATE POLICY "topics: everyone reads" ON public.topics FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "topics: admin manages" ON public.topics;
CREATE POLICY "topics: admin manages" ON public.topics FOR ALL TO authenticated
  USING ((SELECT private.is_admin())) WITH CHECK ((SELECT private.is_admin()));

DROP POLICY IF EXISTS "price bands: signed-in read" ON public.price_bands;
CREATE POLICY "price bands: signed-in read" ON public.price_bands FOR SELECT TO authenticated USING (true);
DROP POLICY IF EXISTS "price bands: admin manages" ON public.price_bands;
CREATE POLICY "price bands: admin manages" ON public.price_bands FOR ALL TO authenticated
  USING ((SELECT private.is_admin())) WITH CHECK ((SELECT private.is_admin()));

DROP POLICY IF EXISTS "instructor applications: own or admin reads" ON public.instructor_applications;
CREATE POLICY "instructor applications: own or admin reads" ON public.instructor_applications FOR SELECT TO authenticated
  USING (user_id = (SELECT auth.uid()) OR (SELECT private.is_admin()));
DROP POLICY IF EXISTS "instructor applications: students apply" ON public.instructor_applications;
CREATE POLICY "instructor applications: students apply" ON public.instructor_applications FOR INSERT TO authenticated
  WITH CHECK (user_id = (SELECT auth.uid()) AND (SELECT private.my_role()) = 'student');
DROP POLICY IF EXISTS "instructor applications: own or admin updates" ON public.instructor_applications;
CREATE POLICY "instructor applications: own or admin updates" ON public.instructor_applications FOR UPDATE TO authenticated
  USING (user_id = (SELECT auth.uid()) OR (SELECT private.is_admin()));

-- Course modules, courses, quizzes, code problems, paths, passes
DROP POLICY IF EXISTS "modules: public reads published" ON public.course_modules;
CREATE POLICY "modules: public reads published" ON public.course_modules FOR SELECT TO anon
  USING (EXISTS (SELECT 1 FROM public.courses c WHERE c.id = course_id AND (c.status = 'published' OR c.is_published = true)));
DROP POLICY IF EXISTS "modules: viewers read" ON public.course_modules;
CREATE POLICY "modules: viewers read" ON public.course_modules FOR SELECT TO authenticated USING ((SELECT private.can_view_course(course_id)));
DROP POLICY IF EXISTS "modules: editors write" ON public.course_modules;
CREATE POLICY "modules: editors write" ON public.course_modules FOR ALL TO authenticated
  USING ((SELECT private.can_edit_course(course_id))) WITH CHECK ((SELECT private.can_edit_course(course_id)));

DROP POLICY IF EXISTS "courses: instructors create" ON public.courses;
CREATE POLICY "courses: instructors create" ON public.courses FOR INSERT TO authenticated WITH CHECK ((SELECT private.is_instructor()));
DROP POLICY IF EXISTS "courses: owner or admin edits" ON public.courses;
CREATE POLICY "courses: owner or admin edits" ON public.courses FOR UPDATE TO authenticated
  USING (instructor_id = (SELECT auth.uid()) OR created_by = (SELECT auth.uid()) OR (SELECT private.is_admin()));

DROP POLICY IF EXISTS "quizzes: viewers read" ON public.quizzes;
CREATE POLICY "quizzes: viewers read" ON public.quizzes FOR SELECT TO authenticated USING ((SELECT private.can_view_course(course_id)));
DROP POLICY IF EXISTS "quizzes: editors write" ON public.quizzes;
CREATE POLICY "quizzes: editors write" ON public.quizzes FOR ALL TO authenticated
  USING ((SELECT private.can_edit_course(course_id))) WITH CHECK ((SELECT private.can_edit_course(course_id)));

DROP POLICY IF EXISTS "quiz questions: viewers read" ON public.quiz_questions;
CREATE POLICY "quiz questions: viewers read" ON public.quiz_questions FOR SELECT TO authenticated
  USING ((SELECT private.can_view_course(course_id)) AND (SELECT private.extras_unlocked(course_id)));
DROP POLICY IF EXISTS "quiz questions: editors write" ON public.quiz_questions;
CREATE POLICY "quiz questions: editors write" ON public.quiz_questions FOR ALL TO authenticated
  USING ((SELECT private.can_edit_course(course_id))) WITH CHECK ((SELECT private.can_edit_course(course_id)));

DROP POLICY IF EXISTS "answer keys: editors only" ON public.quiz_answer_keys;
CREATE POLICY "answer keys: editors only" ON public.quiz_answer_keys FOR ALL TO authenticated
  USING ((SELECT private.can_edit_course(course_id))) WITH CHECK ((SELECT private.can_edit_course(course_id)));

DROP POLICY IF EXISTS "quiz attempts: own or admin reads" ON public.quiz_attempts;
CREATE POLICY "quiz attempts: own or admin reads" ON public.quiz_attempts FOR SELECT TO authenticated
  USING (user_id = (SELECT auth.uid()) OR (SELECT private.is_admin()));

DROP POLICY IF EXISTS "code problems: viewers read" ON public.code_problems;
CREATE POLICY "code problems: viewers read" ON public.code_problems FOR SELECT TO authenticated
  USING ((SELECT private.extras_unlocked((SELECT l.course_id FROM public.lessons l WHERE l.id = lesson_id)))
     AND (SELECT private.can_view_course((SELECT l.course_id FROM public.lessons l WHERE l.id = lesson_id))));
DROP POLICY IF EXISTS "code problems: editors write" ON public.code_problems;
CREATE POLICY "code problems: editors write" ON public.code_problems FOR ALL TO authenticated
  USING ((SELECT private.can_edit_course((SELECT l.course_id FROM public.lessons l WHERE l.id = lesson_id))))
  WITH CHECK ((SELECT private.can_edit_course((SELECT l.course_id FROM public.lessons l WHERE l.id = lesson_id))));

DROP POLICY IF EXISTS "code submissions: own or admin reads" ON public.code_submissions;
CREATE POLICY "code submissions: own or admin reads" ON public.code_submissions FOR SELECT TO authenticated
  USING (user_id = (SELECT auth.uid()) OR (SELECT private.is_admin()));

DROP POLICY IF EXISTS "lesson files: viewers read" ON public.lesson_files;
CREATE POLICY "lesson files: viewers read" ON public.lesson_files FOR SELECT TO authenticated
  USING ((SELECT private.can_view_course((SELECT l.course_id FROM public.lessons l WHERE l.id = lesson_id))));
DROP POLICY IF EXISTS "lesson files: editors write" ON public.lesson_files;
CREATE POLICY "lesson files: editors write" ON public.lesson_files FOR ALL TO authenticated
  USING ((SELECT private.can_edit_course((SELECT l.course_id FROM public.lessons l WHERE l.id = lesson_id))))
  WITH CHECK ((SELECT private.can_edit_course((SELECT l.course_id FROM public.lessons l WHERE l.id = lesson_id))));

DROP POLICY IF EXISTS "paths: public reads published" ON public.paths;
CREATE POLICY "paths: public reads published" ON public.paths FOR SELECT TO anon, authenticated
  USING (status IN ('published', 'archived') OR (SELECT private.is_admin()));
DROP POLICY IF EXISTS "paths: admin writes" ON public.paths;
CREATE POLICY "paths: admin writes" ON public.paths FOR ALL TO authenticated
  USING ((SELECT private.is_admin())) WITH CHECK ((SELECT private.is_admin()));

DROP POLICY IF EXISTS "path courses: public reads" ON public.path_courses;
CREATE POLICY "path courses: public reads" ON public.path_courses FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "path courses: admin writes" ON public.path_courses;
CREATE POLICY "path courses: admin writes" ON public.path_courses FOR ALL TO authenticated
  USING ((SELECT private.is_admin())) WITH CHECK ((SELECT private.is_admin()));

DROP POLICY IF EXISTS "path enrollments: own or admin" ON public.path_enrollments;
CREATE POLICY "path enrollments: own or admin" ON public.path_enrollments FOR ALL TO authenticated
  USING (user_id = (SELECT auth.uid()) OR (SELECT private.is_admin()))
  WITH CHECK (user_id = (SELECT auth.uid()) OR (SELECT private.is_admin()));

DROP POLICY IF EXISTS "course passes: own or admin reads" ON public.course_passes;
CREATE POLICY "course passes: own or admin reads" ON public.course_passes FOR SELECT TO authenticated
  USING (user_id = (SELECT auth.uid()) OR (SELECT private.is_admin()));

DROP POLICY IF EXISTS "class links: registered or admin" ON public.live_class_links;
CREATE POLICY "class links: registered or admin" ON public.live_class_links FOR SELECT TO authenticated
  USING ((SELECT private.is_admin()) OR EXISTS (SELECT 1 FROM public.class_registrations r WHERE r.class_id = live_class_links.class_id AND r.user_id = (SELECT auth.uid())));
DROP POLICY IF EXISTS "class links: editors or admin" ON public.live_class_links;
CREATE POLICY "class links: editors or admin" ON public.live_class_links FOR ALL TO authenticated
  USING ((SELECT private.is_admin()) OR EXISTS (SELECT 1 FROM public.live_classes c WHERE c.id = class_id AND c.course_id IS NOT NULL AND private.can_edit_course(c.course_id)));

DROP POLICY IF EXISTS "registrations: own or admin" ON public.class_registrations;
CREATE POLICY "registrations: own or admin" ON public.class_registrations FOR ALL TO authenticated
  USING (user_id = (SELECT auth.uid()) OR (SELECT private.is_admin()))
  WITH CHECK (user_id = (SELECT auth.uid()) OR (SELECT private.is_admin()));

DROP POLICY IF EXISTS "recordings: signed-in" ON public.live_class_recordings;
CREATE POLICY "recordings: signed-in" ON public.live_class_recordings FOR SELECT TO authenticated USING (true);
DROP POLICY IF EXISTS "recordings: admin manage" ON public.live_class_recordings;
CREATE POLICY "recordings: admin manage" ON public.live_class_recordings FOR ALL TO authenticated
  USING ((SELECT private.is_admin())) WITH CHECK ((SELECT private.is_admin()));

DROP POLICY IF EXISTS "mentor slots: read" ON public.mentor_slots;
CREATE POLICY "mentor slots: read" ON public.mentor_slots FOR SELECT TO authenticated
  USING ((SELECT private.is_admin()) OR booked_by = (SELECT auth.uid()) OR (booked_by IS NULL AND starts_at > now()));
DROP POLICY IF EXISTS "mentor slots: admin manage" ON public.mentor_slots;
CREATE POLICY "mentor slots: admin manage" ON public.mentor_slots FOR ALL TO authenticated
  USING ((SELECT private.is_admin())) WITH CHECK ((SELECT private.is_admin()));

DROP POLICY IF EXISTS "mentor requests: own or admin" ON public.mentor_requests;
CREATE POLICY "mentor requests: own or admin" ON public.mentor_requests FOR ALL TO authenticated
  USING (student_id = (SELECT auth.uid()) OR (SELECT private.is_admin()))
  WITH CHECK (student_id = (SELECT auth.uid()) OR (SELECT private.is_admin()));

DROP POLICY IF EXISTS "mentor credits: own or admin reads" ON public.mentor_credits;
CREATE POLICY "mentor credits: own or admin reads" ON public.mentor_credits FOR SELECT TO authenticated
  USING (user_id = (SELECT auth.uid()) OR (SELECT private.is_admin()));

DROP POLICY IF EXISTS "forum_posts: members read" ON public.forum_posts;
CREATE POLICY "forum_posts: members read" ON public.forum_posts FOR SELECT TO authenticated USING (true);
DROP POLICY IF EXISTS "forum_posts: insert own" ON public.forum_posts;
CREATE POLICY "forum_posts: insert own" ON public.forum_posts FOR INSERT TO authenticated WITH CHECK (author_id = (SELECT auth.uid()));
DROP POLICY IF EXISTS "forum_posts: delete own or admin" ON public.forum_posts;
CREATE POLICY "forum_posts: delete own or admin" ON public.forum_posts FOR DELETE TO authenticated
  USING (author_id = (SELECT auth.uid()) OR (SELECT private.is_admin()));

DROP POLICY IF EXISTS "forum_replies: members read" ON public.forum_replies;
CREATE POLICY "forum_replies: members read" ON public.forum_replies FOR SELECT TO authenticated USING (true);
DROP POLICY IF EXISTS "forum_replies: insert own" ON public.forum_replies;
CREATE POLICY "forum_replies: insert own" ON public.forum_replies FOR INSERT TO authenticated WITH CHECK (author_id = (SELECT auth.uid()));
DROP POLICY IF EXISTS "forum_replies: delete own or admin" ON public.forum_replies;
CREATE POLICY "forum_replies: delete own or admin" ON public.forum_replies FOR DELETE TO authenticated
  USING (author_id = (SELECT auth.uid()) OR (SELECT private.is_admin()));

DROP POLICY IF EXISTS "forum_likes: own" ON public.forum_likes;
CREATE POLICY "forum_likes: own" ON public.forum_likes FOR ALL TO authenticated
  USING (user_id = (SELECT auth.uid())) WITH CHECK (user_id = (SELECT auth.uid()));

-- Private storage bucket for course PDFs
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES ('course-files', 'course-files', false, 20971520, ARRAY['application/pdf'])
ON CONFLICT (id) DO NOTHING;

-- Default price bands (admins can edit at /dashboard/admin/pricing)
INSERT INTO public.price_bands (level, min_paise, max_paise) VALUES
  ('beginner', 19900, 49900),
  ('intermediate', 49900, 99900),
  ('advanced', 99900, 199900)
ON CONFLICT (level) DO NOTHING;
