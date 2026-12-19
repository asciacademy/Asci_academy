-- ==============================================================================
-- ASCI ACADEMY UNIFIED TRIGGERS & STORAGE POLICIES
-- ==============================================================================

-- 1. Instructor Application Guard & Auto-Promotion
CREATE OR REPLACE FUNCTION private.guard_instructor_application()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE uid uuid := (SELECT auth.uid());
BEGIN
  IF uid IS NULL OR private.is_admin() THEN
    IF TG_OP = 'UPDATE' AND NEW.status IS DISTINCT FROM OLD.status THEN NEW.reviewed_at := now(); END IF;
    RETURN NEW;
  END IF;
  IF TG_OP = 'INSERT' THEN
    NEW.user_id := uid;
    NEW.status := 'pending';
    NEW.review_note := NULL;
    NEW.reviewed_at := NULL;
    RETURN NEW;
  END IF;
  IF OLD.status <> 'rejected' THEN RAISE EXCEPTION 'Your application is already with the ASCI team'; END IF;
  NEW.user_id := OLD.user_id;
  NEW.status := 'pending';
  NEW.review_note := NULL;
  NEW.reviewed_at := NULL;
  NEW.created_at := now();
  RETURN NEW;
END $$;

DROP TRIGGER IF EXISTS instructor_applications_guard ON public.instructor_applications;
CREATE TRIGGER instructor_applications_guard BEFORE INSERT OR UPDATE ON public.instructor_applications
  FOR EACH ROW EXECUTE FUNCTION private.guard_instructor_application();

CREATE OR REPLACE FUNCTION private.after_instructor_application()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
BEGIN
  IF TG_OP = 'INSERT' OR (NEW.status = 'pending' AND OLD.status <> 'pending') THEN
    INSERT INTO public.notifications (user_id, title, body, link)
    SELECT p.id, 'New instructor application', 'Someone applied to teach on ASCI.', '/dashboard/admin/instructors'
    FROM public.profiles p WHERE p.role::text IN ('admin', 'super_admin');
  ELSIF NEW.status IS DISTINCT FROM OLD.status THEN
    IF NEW.status = 'approved' THEN
      UPDATE public.profiles SET role = 'instructor'::public.user_role
      WHERE id = NEW.user_id AND role::text IN ('student', 'user');
      INSERT INTO public.notifications (user_id, title, body, link)
      VALUES (NEW.user_id, 'You can now teach on ASCI', 'Your instructor application was approved. Create your first course.', '/dashboard/studio');
    ELSIF NEW.status = 'rejected' THEN
      INSERT INTO public.notifications (user_id, title, body, link)
      VALUES (NEW.user_id, 'Instructor application not approved',
              coalesce(NEW.review_note, 'The ASCI team could not approve your application this time.'), '/teach');
    END IF;
  END IF;
  RETURN NULL;
END $$;

DROP TRIGGER IF EXISTS instructor_applications_after ON public.instructor_applications;
CREATE TRIGGER instructor_applications_after AFTER INSERT OR UPDATE OF status ON public.instructor_applications
  FOR EACH ROW EXECUTE FUNCTION private.after_instructor_application();

-- 2. Course Review Notifications & Enrollment Counter & Completion
CREATE OR REPLACE FUNCTION private.notify_course()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
BEGIN
  IF NEW.status IS NOT DISTINCT FROM OLD.status THEN RETURN NULL; END IF;
  IF NEW.status = 'pending' THEN
    INSERT INTO public.notifications (user_id, title, body, link)
    SELECT p.id, 'Course submitted for review', NEW.title, '/dashboard/admin/courses'
    FROM public.profiles p WHERE p.role::text IN ('admin', 'super_admin');
  ELSIF OLD.status = 'pending' AND NEW.status IN ('published', 'rejected') AND NEW.instructor_id IS NOT NULL THEN
    INSERT INTO public.notifications (user_id, title, body, link)
    VALUES (NEW.instructor_id,
            CASE NEW.status WHEN 'published' THEN 'Course published' ELSE 'Course needs changes' END,
            CASE NEW.status WHEN 'published' THEN NEW.title || ' is now live.'
                 ELSE coalesce(NEW.review_note, NEW.title || ' was not approved.') END,
            '/dashboard/studio/courses/' || NEW.id);
  END IF;
  RETURN NULL;
END $$;

DROP TRIGGER IF EXISTS courses_notify ON public.courses;
CREATE TRIGGER courses_notify AFTER UPDATE OF status ON public.courses
  FOR EACH ROW EXECUTE FUNCTION private.notify_course();

CREATE OR REPLACE FUNCTION private.count_enrollment()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    UPDATE public.courses SET enrolled_count = enrolled_count + 1 WHERE id = NEW.course_id;
  ELSE
    UPDATE public.courses SET enrolled_count = greatest(enrolled_count - 1, 0) WHERE id = OLD.course_id;
  END IF;
  RETURN NULL;
END $$;

DROP TRIGGER IF EXISTS enrollments_count ON public.enrollments;
CREATE TRIGGER enrollments_count AFTER INSERT OR DELETE ON public.enrollments
  FOR EACH ROW EXECUTE FUNCTION private.count_enrollment();

CREATE OR REPLACE FUNCTION private.refresh_course_completion()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE
  u uuid := coalesce(NEW.user_id, OLD.user_id);
  c uuid := coalesce(NEW.course_id, OLD.course_id);
  done boolean;
BEGIN
  IF c IS NULL THEN RETURN NULL; END IF;
  SELECT EXISTS (SELECT 1 FROM public.lessons l WHERE l.course_id = c AND l.required)
     AND NOT EXISTS (
       SELECT 1 FROM public.lessons l
       WHERE l.course_id = c AND l.required
         AND NOT EXISTS (SELECT 1 FROM public.lesson_progress p WHERE p.lesson_id = l.id AND p.user_id = u))
  INTO done;
  UPDATE public.enrollments
     SET completed_at = CASE WHEN done THEN coalesce(completed_at, now()) ELSE NULL END,
         last_activity_at = now()
   WHERE user_id = u AND course_id = c;
  RETURN NULL;
END $$;

DROP TRIGGER IF EXISTS lesson_progress_completion ON public.lesson_progress;
CREATE TRIGGER lesson_progress_completion AFTER INSERT OR DELETE ON public.lesson_progress
  FOR EACH ROW EXECUTE FUNCTION private.refresh_course_completion();

-- 3. Path Completion & Certificate Issuance + Refund Revocation
CREATE OR REPLACE FUNCTION private.refresh_path_completion(uid uuid, pid uuid)
RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE done boolean;
BEGIN
  SELECT EXISTS (SELECT 1 FROM public.path_courses pc WHERE pc.path_id = pid)
     AND NOT EXISTS (
       SELECT 1 FROM public.path_courses pc
       WHERE pc.path_id = pid
         AND NOT EXISTS (SELECT 1 FROM public.enrollments e
                         WHERE e.user_id = uid AND e.course_id = pc.course_id AND e.completed_at IS NOT NULL))
  INTO done;
  UPDATE public.path_enrollments
     SET completed_at = CASE WHEN done THEN coalesce(completed_at, now()) ELSE NULL END
   WHERE user_id = uid AND path_id = pid;
END $$;

CREATE OR REPLACE FUNCTION private.issue_course_certificate(uid uuid, cid uuid)
RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE
  v_code text := upper(substr(md5(gen_random_uuid()::text), 1, 12));
  v_name text;
  v_title text;
  v_slug text;
  v_issuer text;
BEGIN
  IF NOT private.has_pass(uid, cid) THEN RETURN; END IF;
  IF NOT EXISTS (SELECT 1 FROM public.enrollments e WHERE e.user_id = uid AND e.course_id = cid AND e.completed_at IS NOT NULL) THEN RETURN; END IF;

  SELECT coalesce(nullif(p.full_name, ''), nullif(p.name, ''), 'ASCI learner') INTO v_name FROM public.profiles p WHERE p.id = uid;
  SELECT c.title, c.slug, coalesce(c.instructor_name, 'ASCI Academy') INTO v_title, v_slug, v_issuer FROM public.courses c WHERE c.id = cid;
  IF v_title IS NULL THEN RETURN; END IF;

  IF EXISTS (SELECT 1 FROM public.certificates WHERE kind = 'course' AND user_id = uid AND course_id::text = cid::text) THEN
    UPDATE public.certificates SET revoked_at = NULL WHERE kind = 'course' AND user_id = uid AND course_id::text = cid::text;
  ELSE
    INSERT INTO public.certificates (certificate_id, code, kind, user_id, course_id, course_title, course_slug, title, recipient_name, issuer_name, verification_code)
    VALUES ('ASCI-' || v_code, v_code, 'course', uid, cid::text, v_title, v_slug, v_title, v_name, v_issuer, v_code);
  END IF;
END $$;

CREATE OR REPLACE FUNCTION private.issue_path_certificate(uid uuid, pid uuid)
RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE
  v_code text := upper(substr(md5(gen_random_uuid()::text), 1, 12));
  v_name text;
  v_title text;
BEGIN
  IF NOT EXISTS (SELECT 1 FROM public.path_enrollments pe WHERE pe.user_id = uid AND pe.path_id = pid) THEN RETURN; END IF;
  IF NOT EXISTS (SELECT 1 FROM public.path_courses pc WHERE pc.path_id = pid) THEN RETURN; END IF;
  IF EXISTS (
    SELECT 1 FROM public.path_courses pc
    WHERE pc.path_id = pid
      AND NOT EXISTS (SELECT 1 FROM public.certificates c
                      WHERE c.kind = 'course' AND c.user_id = uid AND c.course_id::text = pc.course_id::text AND c.revoked_at IS NULL)
  ) THEN RETURN; END IF;

  SELECT coalesce(nullif(p.full_name, ''), nullif(p.name, ''), 'ASCI learner') INTO v_name FROM public.profiles p WHERE p.id = uid;
  SELECT t.title INTO v_title FROM public.paths t WHERE t.id = pid;
  IF v_title IS NULL THEN RETURN; END IF;

  IF EXISTS (SELECT 1 FROM public.certificates WHERE kind = 'path' AND user_id = uid AND path_id = pid) THEN
    UPDATE public.certificates SET revoked_at = NULL WHERE kind = 'path' AND user_id = uid AND path_id = pid;
  ELSE
    INSERT INTO public.certificates (certificate_id, code, kind, user_id, course_id, course_title, path_id, title, recipient_name, issuer_name, verification_code)
    VALUES ('ASCI-PATH-' || v_code, v_code, 'path', uid, pid::text, v_title, pid, v_title, v_name, 'ASCI Academy', v_code);
  END IF;
END $$;

CREATE OR REPLACE FUNCTION private.after_course_completion()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE pid uuid;
BEGIN
  IF NEW.completed_at IS NOT NULL AND OLD.completed_at IS NULL THEN
    PERFORM private.issue_course_certificate(NEW.user_id, NEW.course_id);
  END IF;
  FOR pid IN SELECT pc.path_id FROM public.path_courses pc WHERE pc.course_id = NEW.course_id LOOP
    PERFORM private.refresh_path_completion(NEW.user_id, pid);
  END LOOP;
  RETURN NULL;
END $$;

DROP TRIGGER IF EXISTS enrollments_completion_after ON public.enrollments;
CREATE TRIGGER enrollments_completion_after AFTER UPDATE OF completed_at ON public.enrollments
  FOR EACH ROW WHEN (NEW.completed_at IS DISTINCT FROM OLD.completed_at)
  EXECUTE FUNCTION private.after_course_completion();

CREATE OR REPLACE FUNCTION private.after_course_pass()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
BEGIN
  IF NEW.status = 'paid' AND (TG_OP = 'INSERT' OR OLD.status <> 'paid') THEN
    IF NEW.paid_at IS NULL THEN UPDATE public.course_passes SET paid_at = now() WHERE id = NEW.id; END IF;
    PERFORM private.issue_course_certificate(NEW.user_id, NEW.course_id);
    INSERT INTO public.mentor_credits (pass_id, user_id, course_id)
    VALUES (NEW.id, NEW.user_id, NEW.course_id)
    ON CONFLICT (pass_id) DO NOTHING;
  ELSIF TG_OP = 'UPDATE' AND OLD.status = 'paid' AND NEW.status = 'refunded'
        AND NOT private.has_pass(NEW.user_id, NEW.course_id) THEN
    UPDATE public.certificates SET revoked_at = now()
     WHERE user_id = NEW.user_id AND revoked_at IS NULL
       AND ((kind = 'course' AND course_id::text = NEW.course_id::text)
         OR (kind = 'path' AND path_id IN (SELECT pc.path_id FROM public.path_courses pc WHERE pc.course_id = NEW.course_id)));
    DELETE FROM public.mentor_credits WHERE pass_id = NEW.id AND used_slot_id IS NULL;
  END IF;
  RETURN NULL;
END $$;

DROP TRIGGER IF EXISTS course_passes_after ON public.course_passes;
CREATE TRIGGER course_passes_after AFTER INSERT OR UPDATE OF status ON public.course_passes
  FOR EACH ROW EXECUTE FUNCTION private.after_course_pass();

-- 4. Mentor Slot Credit Trigger
CREATE OR REPLACE FUNCTION private.mentor_slot_credit()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE credit uuid;
BEGIN
  IF OLD.booked_by IS NULL AND NEW.booked_by IS NOT NULL AND NEW.course_id IS NOT NULL THEN
    SELECT pass_id INTO credit FROM public.mentor_credits
     WHERE user_id = NEW.booked_by AND course_id = NEW.course_id AND used_slot_id IS NULL
     LIMIT 1 FOR UPDATE;
    IF credit IS NULL THEN RAISE EXCEPTION 'This session is included with the Course Pass for its course'; END IF;
    UPDATE public.mentor_credits SET used_slot_id = NEW.id WHERE pass_id = credit;
  ELSIF OLD.booked_by IS NOT NULL AND NEW.booked_by IS NULL THEN
    UPDATE public.mentor_credits SET used_slot_id = NULL WHERE used_slot_id = OLD.id;
  END IF;
  RETURN NEW;
END $$;

DROP TRIGGER IF EXISTS mentor_slots_credit ON public.mentor_slots;
CREATE TRIGGER mentor_slots_credit BEFORE UPDATE OF booked_by ON public.mentor_slots
  FOR EACH ROW EXECUTE FUNCTION private.mentor_slot_credit();

-- 5. Application, Opportunity, Interview & Live Class Notifications
CREATE OR REPLACE FUNCTION private.notify_application()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE opp record;
BEGIN
  SELECT o.id, o.title, o.organization_id INTO opp FROM public.opportunities o WHERE o.id = NEW.opportunity_id;
  IF TG_OP = 'INSERT' THEN
    INSERT INTO public.notifications (user_id, title, body, link)
    SELECT p.id, 'New applicant', 'Someone applied to ' || opp.title || '.', '/dashboard/employer/applicants'
    FROM public.profiles p
    WHERE p.organization_id = opp.organization_id AND p.role::text = 'employer';
  ELSIF NEW.status IS DISTINCT FROM OLD.status AND NEW.status <> 'withdrawn' THEN
    INSERT INTO public.notifications (user_id, title, body, link)
    VALUES (NEW.applicant_id, 'Application ' || NEW.status::text,
            'Your application to ' || opp.title || ' is now ' || NEW.status::text || '.',
            '/dashboard/applications/' || NEW.id);
  END IF;
  RETURN NULL;
END $$;

DROP TRIGGER IF EXISTS applications_notify ON public.applications;
CREATE TRIGGER applications_notify AFTER INSERT OR UPDATE OF status ON public.applications
  FOR EACH ROW EXECUTE FUNCTION private.notify_application();

CREATE OR REPLACE FUNCTION private.notify_interview()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE a record;
BEGIN
  SELECT ap.id, ap.applicant_id, o.title INTO a
  FROM public.applications ap JOIN public.opportunities o ON o.id = ap.opportunity_id
  WHERE ap.id = NEW.application_id;
  IF a.applicant_id IS NULL THEN RETURN NULL; END IF;
  IF TG_OP = 'INSERT' THEN
    INSERT INTO public.notifications (user_id, title, body, link)
    VALUES (a.applicant_id, 'Interview scheduled',
            left(a.title, 120) || ' · ' || to_char(NEW.scheduled_at AT TIME ZONE 'Asia/Kolkata', 'Dy DD Mon, HH12:MI AM') || ' IST',
            '/dashboard/applications/' || a.id);
  ELSIF NEW.status = 'cancelled' AND OLD.status <> 'cancelled' THEN
    INSERT INTO public.notifications (user_id, title, body, link)
    VALUES (a.applicant_id, 'Interview cancelled', left(a.title, 120), '/dashboard/applications/' || a.id);
  END IF;
  RETURN NULL;
END $$;

DROP TRIGGER IF EXISTS interviews_notify ON public.interviews;
CREATE TRIGGER interviews_notify AFTER INSERT OR UPDATE ON public.interviews
  FOR EACH ROW EXECUTE FUNCTION private.notify_interview();

CREATE OR REPLACE FUNCTION private.class_registration_count()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE c record;
BEGIN
  IF TG_OP = 'INSERT' THEN
    SELECT status, starts_at, capacity, registered_count, pass_only, course_id INTO c
      FROM public.live_classes WHERE id = NEW.class_id FOR UPDATE;
    IF c.status NOT IN ('scheduled', 'upcoming') OR coalesce(c.starts_at, now() + interval '1 hour') <= now() THEN
      RAISE EXCEPTION 'Registration is closed for this class';
    END IF;
    IF c.capacity IS NOT NULL AND c.registered_count >= c.capacity THEN
      RAISE EXCEPTION 'This class is full';
    END IF;
    IF c.pass_only AND c.course_id IS NOT NULL
       AND NOT (private.has_pass(NEW.user_id, c.course_id) OR private.can_edit_course(c.course_id)) THEN
      RAISE EXCEPTION 'This class is for Course Pass holders';
    END IF;
    UPDATE public.live_classes SET registered_count = registered_count + 1 WHERE id = NEW.class_id;
    RETURN NEW;
  END IF;
  UPDATE public.live_classes SET registered_count = greatest(registered_count - 1, 0) WHERE id = OLD.class_id;
  RETURN OLD;
END $$;

DROP TRIGGER IF EXISTS class_registrations_count ON public.class_registrations;
CREATE TRIGGER class_registrations_count BEFORE INSERT OR DELETE ON public.class_registrations
  FOR EACH ROW EXECUTE FUNCTION private.class_registration_count();

-- 6. Forum Triggers
CREATE OR REPLACE FUNCTION private.forum_stamp_author()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE p record;
BEGIN
  SELECT coalesce(nullif(full_name, ''), nullif(name, ''), 'Member') AS name, role::text AS role INTO p
  FROM public.profiles WHERE id = (SELECT auth.uid());
  IF (SELECT auth.uid()) IS NOT NULL THEN NEW.author_id := (SELECT auth.uid()); END IF;
  NEW.author_name := coalesce(p.name, 'Member');
  NEW.author_role := CASE WHEN p.role = 'user' THEN 'student' ELSE coalesce(p.role, 'student') END;
  IF TG_TABLE_NAME = 'forum_posts' THEN NEW.reply_count := 0; NEW.like_count := 0; END IF;
  NEW.created_at := now();
  RETURN NEW;
END $$;

DROP TRIGGER IF EXISTS forum_posts_stamp ON public.forum_posts;
CREATE TRIGGER forum_posts_stamp BEFORE INSERT ON public.forum_posts
  FOR EACH ROW EXECUTE FUNCTION private.forum_stamp_author();
DROP TRIGGER IF EXISTS forum_replies_stamp ON public.forum_replies;
CREATE TRIGGER forum_replies_stamp BEFORE INSERT ON public.forum_replies
  FOR EACH ROW EXECUTE FUNCTION private.forum_stamp_author();

CREATE OR REPLACE FUNCTION private.forum_reply_count()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    UPDATE public.forum_posts SET reply_count = reply_count + 1 WHERE id = NEW.post_id;
  ELSE
    UPDATE public.forum_posts SET reply_count = greatest(reply_count - 1, 0) WHERE id = OLD.post_id;
  END IF;
  RETURN NULL;
END $$;
DROP TRIGGER IF EXISTS forum_replies_count ON public.forum_replies;
CREATE TRIGGER forum_replies_count AFTER INSERT OR DELETE ON public.forum_replies
  FOR EACH ROW EXECUTE FUNCTION private.forum_reply_count();

CREATE OR REPLACE FUNCTION private.forum_like_count()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    UPDATE public.forum_posts SET like_count = like_count + 1 WHERE id = NEW.post_id;
  ELSE
    UPDATE public.forum_posts SET like_count = greatest(like_count - 1, 0) WHERE id = OLD.post_id;
  END IF;
  RETURN NULL;
END $$;
DROP TRIGGER IF EXISTS forum_likes_count ON public.forum_likes;
CREATE TRIGGER forum_likes_count AFTER INSERT OR DELETE ON public.forum_likes
  FOR EACH ROW EXECUTE FUNCTION private.forum_like_count();

-- 7. Storage Policies for Private Course PDFs
CREATE OR REPLACE FUNCTION private.path_course(name text)
RETURNS uuid LANGUAGE sql IMMUTABLE SET search_path = '' AS $$
  SELECT CASE WHEN split_part(name, '/', 1) ~ '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
              THEN split_part(name, '/', 1)::uuid END
$$;
GRANT EXECUTE ON FUNCTION private.path_course(text) TO authenticated;

DROP POLICY IF EXISTS "course files: unlocked learners read" ON storage.objects;
CREATE POLICY "course files: unlocked learners read" ON storage.objects
  FOR SELECT TO authenticated
  USING (bucket_id = 'course-files'
         AND (SELECT private.can_view_course(private.path_course(name)))
         AND (SELECT private.extras_unlocked(private.path_course(name))));

DROP POLICY IF EXISTS "course files: editors upload" ON storage.objects;
CREATE POLICY "course files: editors upload" ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'course-files' AND (SELECT private.can_edit_course(private.path_course(name))));

DROP POLICY IF EXISTS "course files: editors delete" ON storage.objects;
CREATE POLICY "course files: editors delete" ON storage.objects
  FOR DELETE TO authenticated
  USING (bucket_id = 'course-files' AND (SELECT private.can_edit_course(private.path_course(name))));
