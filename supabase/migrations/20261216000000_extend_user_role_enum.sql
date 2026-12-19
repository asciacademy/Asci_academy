-- Extend public.user_role enum (if it exists) before referencing new values in triggers/policies.
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM pg_type WHERE typname = 'user_role') THEN
    ALTER TYPE public.user_role ADD VALUE IF NOT EXISTS 'student';
    ALTER TYPE public.user_role ADD VALUE IF NOT EXISTS 'employer';
    ALTER TYPE public.user_role ADD VALUE IF NOT EXISTS 'instructor';
    ALTER TYPE public.user_role ADD VALUE IF NOT EXISTS 'super_admin';
  ELSE
    CREATE TYPE public.user_role AS ENUM ('user', 'student', 'employer', 'instructor', 'admin', 'super_admin');
  END IF;
END $$;
