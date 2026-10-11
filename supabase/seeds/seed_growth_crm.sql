-- Seed script for ASCI Growth OS

-- 1. Commission Rules
INSERT INTO public.growth_commission_rules (tier_key, tier_name, min_sales, max_sales, commission_per_sale_inr, bonus_percentage, is_active)
VALUES
    ('tier_1', 'Bronze Ambassador', 1, 10, 100, 0, true),
    ('tier_2', 'Silver Ambassador', 11, 25, 125, 5, true),
    ('tier_3', 'Gold Leader', 26, 50, 150, 10, true),
    ('tier_4', 'Platinum Campus Master', 51, NULL, 175, 15, true)
ON CONFLICT (tier_key) DO UPDATE SET
    tier_name = EXCLUDED.tier_name,
    min_sales = EXCLUDED.min_sales,
    max_sales = EXCLUDED.max_sales,
    commission_per_sale_inr = EXCLUDED.commission_per_sale_inr;

-- 2. Growth Settings
INSERT INTO public.growth_settings (key, value)
VALUES
    ('attribution_window_days', '{"days": 30}'::jsonb),
    ('early_bird_engine', '{"course": "Python Founding Batch", "regular_price": 999, "early_bird_price": 499, "total_seats": 100, "sold_seats": 67, "is_active": true}'::jsonb),
    ('fraud_detection_rules', '{"flag_duplicate_phone": true, "flag_duplicate_email": true, "flag_self_referral": true, "min_time_between_referrals_sec": 30}'::jsonb),
    ('general_config', '{"currency": "INR", "brand": "ASCI Academy", "subtitle": "Campus Growth • Student CRM • Course Sales • Ambassador Network"}'::jsonb)
ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value;

-- 3. Communication Templates
INSERT INTO public.growth_communication_templates (channel, category, name, subject, body, variables, is_active)
VALUES
    ('whatsapp', 'registration', 'Masterclass Registration Confirmed', NULL, 'Hi {{name}}! 👋 Your seat for the ASCI {{masterclass_title}} is confirmed for {{date_time}}. Meeting link: {{meeting_link}} — Prepare your laptop!', ARRAY['name', 'masterclass_title', 'date_time', 'meeting_link'], true),
    ('whatsapp', 'reminder', '2-Hour Event Countdown', NULL, 'Starting in 2 hours! ⚡ ASCI Live Masterclass with {{instructor}}. Don''t miss the exclusive founding batch announcement: {{meeting_link}}', ARRAY['instructor', 'meeting_link'], true),
    ('whatsapp', 'offer', 'Founding Batch ₹499 Early-Bird Unlock', NULL, 'Hi {{name}}, thanks for attending the masterclass! 🚀 The ₹499 Early-Bird Founding Batch is live. Only {{seats_left}} seats left with code {{coupon_code}}: {{checkout_url}}', ARRAY['name', 'seats_left', 'coupon_code', 'checkout_url'], true),
    ('email', 'payment', 'Payment Received & Welcome to ASCI', 'Welcome to ASCI Academy — Enrollment Confirmed (#{{order_id}})', 'Dear {{name}},\n\nYour payment of ₹{{amount}} for {{course_title}} was successful.\nYour LMS credentials and cohort link have been activated.\n\nAccess dashboard: https://asciacademy.com/learn', ARRAY['name', 'order_id', 'amount', 'course_title'], true),
    ('whatsapp', 'enrollment', 'LMS Access & Community Invitation', NULL, 'Welcome to ASCI Academy, {{name}}! 🎓 Your LMS is ready at https://asciacademy.com/learn. Join your cohort Discord / WhatsApp: {{community_link}}', ARRAY['name', 'community_link'], true)
ON CONFLICT DO NOTHING;

-- 4. Colleges
INSERT INTO public.growth_colleges (id, name, short_name, location, state, city, website, college_type, student_population, status, assigned_crm_manager)
VALUES
    ('11111111-1111-1111-1111-111111111101', 'K L Deemed to be University', 'KLU', 'Vaddeswaram, Guntur', 'Andhra Pradesh', 'Vijayawada/Guntur', 'https://kluniversity.in', 'Deemed University', 18500, 'active', 'Vikram Seth'),
    ('11111111-1111-1111-1111-111111111102', 'G. Pulla Reddy Engineering College', 'GPREC', 'G. Pulla Reddy Nagar, Kurnool', 'Andhra Pradesh', 'Kurnool', 'https://gprec.ac.in', 'Autonomous Engineering', 5200, 'active', 'Vikram Seth'),
    ('11111111-1111-1111-1111-111111111103', 'GITAM Deemed to be University', 'GITAM', 'Rushikonda, Visakhapatnam', 'Andhra Pradesh', 'Visakhapatnam', 'https://gitam.edu', 'Deemed University', 22000, 'active', 'Ananya Roy'),
    ('11111111-1111-1111-1111-111111111104', 'RVR & JC College of Engineering', 'RVR & JC', 'Chowdavaram, Guntur', 'Andhra Pradesh', 'Guntur', 'https://rvrjc.ac.in', 'Autonomous Engineering', 6400, 'active', 'Ananya Roy'),
    ('11111111-1111-1111-1111-111111111105', 'VR Siddhartha Engineering College', 'VRSEC', 'Kanuru, Vijayawada', 'Andhra Pradesh', 'Vijayawada', 'https://vrsiddhartha.ac.in', 'Autonomous Engineering', 5800, 'partner', 'Vikram Seth'),
    ('11111111-1111-1111-1111-111111111106', 'Vasireddy Venkatadri Institute of Technology', 'VVIT', 'Nambur, Guntur', 'Andhra Pradesh', 'Guntur', 'https://vvitguntur.com', 'Autonomous Engineering', 4900, 'contacted', 'Ananya Roy'),
    ('11111111-1111-1111-1111-111111111107', 'Gayatri Vidya Parishad College of Engineering', 'GVPCE', 'Madhurawada, Visakhapatnam', 'Andhra Pradesh', 'Visakhapatnam', 'https://gvpce.ac.in', 'Autonomous Engineering', 6100, 'partner', 'Vikram Seth'),
    ('11111111-1111-1111-1111-111111111108', 'SVU College of Engineering', 'SVUCE', 'Tirupati', 'Andhra Pradesh', 'Tirupati', 'https://svuniversity.edu.in', 'University College', 4200, 'prospect', 'Vikram Seth')
ON CONFLICT (id) DO UPDATE SET
    name = EXCLUDED.name,
    short_name = EXCLUDED.short_name,
    status = EXCLUDED.status,
    student_population = EXCLUDED.student_population;

-- 5. Ambassadors & Campus Leaders
INSERT INTO public.growth_ambassadors (id, name, email, phone, college_id, branch, year, role, ambassador_id, referral_code, referral_url, joined_date, status, commission_tier, payment_details)
VALUES
    ('22222222-2222-2222-2222-222222222201', 'Rahul Varma', 'rahul.klu@gmail.com', '+91 98480 12345', '11111111-1111-1111-1111-111111111101', 'Computer Science & Engineering', 3, 'campus_leader', 'KLU-AMB-001', 'ASCI-KLU-01', 'https://asciacademy.com/courses?ref=ASCI-KLU-01', '2026-08-15', 'active', 'tier_4', '{"upi_id": "rahul.varma@oksbi", "bank_account": "HDFC0001234", "account_holder": "Rahul Varma"}'::jsonb),
    ('22222222-2222-2222-2222-222222222202', 'Priya Bhavani', 'priya.bhavani@gmail.com', '+91 98481 23456', '11111111-1111-1111-1111-111111111102', 'Artificial Intelligence & DS', 3, 'campus_leader', 'GPREC-AMB-001', 'ASCI-GPREC-01', 'https://asciacademy.com/courses?ref=ASCI-GPREC-01', '2026-08-20', 'active', 'tier_3', '{"upi_id": "priya.b@icici", "account_holder": "Priya Bhavani"}'::jsonb),
    ('22222222-2222-2222-2222-222222222203', 'Arjun Reddy', 'arjun.reddy@gmail.com', '+91 98482 34567', '11111111-1111-1111-1111-111111111103', 'Information Technology', 4, 'campus_leader', 'GITAM-AMB-001', 'ASCI-GITAM-01', 'https://asciacademy.com/courses?ref=ASCI-GITAM-01', '2026-08-22', 'active', 'tier_3', '{"upi_id": "arjunreddy@paytm", "account_holder": "Arjun Reddy"}'::jsonb),
    ('22222222-2222-2222-2222-222222222204', 'Sneha Kumari', 'sneha.k@gmail.com', '+91 98483 45678', '11111111-1111-1111-1111-111111111104', 'Computer Science', 3, 'campus_leader', 'RVR-AMB-001', 'ASCI-RVR-01', 'https://asciacademy.com/courses?ref=ASCI-RVR-01', '2026-09-01', 'active', 'tier_2', '{"upi_id": "sneha.k@okhdfcbank", "account_holder": "Sneha Kumari"}'::jsonb),
    ('22222222-2222-2222-2222-222222222205', 'Sai Teja', 'saiteja.v@gmail.com', '+91 98484 56789', '11111111-1111-1111-1111-111111111105', 'Electronics & Comm.', 3, 'campus_leader', 'VRSEC-AMB-001', 'ASCI-VRSEC-01', 'https://asciacademy.com/courses?ref=ASCI-VRSEC-01', '2026-09-10', 'active', 'tier_2', '{"upi_id": "saiteja@apl", "account_holder": "Sai Teja"}'::jsonb),
    ('22222222-2222-2222-2222-222222222206', 'Kavya Sri', 'kavya.klu@gmail.com', '+91 98485 67890', '11111111-1111-1111-1111-111111111101', 'Data Science', 2, 'student_rep', 'KLU-AMB-002', 'ASCI-KLU-02', 'https://asciacademy.com/courses?ref=ASCI-KLU-02', '2026-09-12', 'active', 'tier_1', '{"upi_id": "kavya.s@oksbi", "account_holder": "Kavya Sri"}'::jsonb),
    ('22222222-2222-2222-2222-222222222207', 'Karthik Maddela', 'karthik.m@gmail.com', '+91 98486 78901', '11111111-1111-1111-1111-111111111102', 'Computer Science', 2, 'student_rep', 'GPREC-AMB-002', 'ASCI-GPREC-02', 'https://asciacademy.com/courses?ref=ASCI-GPREC-02', '2026-09-15', 'active', 'tier_1', '{"upi_id": "karthik.m@axisbank", "account_holder": "Karthik Maddela"}'::jsonb)
ON CONFLICT (id) DO UPDATE SET
    name = EXCLUDED.name,
    email = EXCLUDED.email,
    commission_tier = EXCLUDED.commission_tier,
    status = EXCLUDED.status;

-- 6. Campaigns
INSERT INTO public.growth_campaigns (id, name, slug, start_date, end_date, budget, target_students, target_colleges, status, impressions, clicks)
VALUES
    ('33333333-3333-3333-3333-333333333301', 'Python Full Stack Founding Batch — Oct 2026', 'python-founding-batch-oct-2026', '2026-10-01', '2026-10-25', 25000, 1000, '["KLU", "GPREC", "GITAM", "RVR & JC", "VRSEC"]'::jsonb, 'active', 48500, 4230),
    ('33333333-3333-3333-3333-333333333302', 'DSA & Problem Solving Sprint — Campus Drive', 'dsa-sprint-campus-drive', '2026-09-15', '2026-10-10', 15000, 800, '["KLU", "GITAM", "GVPCE"]'::jsonb, 'active', 32000, 2810),
    ('33333333-3333-3333-3333-333333333303', 'Agentic AI & LLMs Practical Workshop', 'agentic-ai-workshop', '2026-10-15', '2026-11-05', 30000, 1200, '["All Campuses"]'::jsonb, 'scheduled', 5400, 620)
ON CONFLICT (id) DO UPDATE SET
    name = EXCLUDED.name,
    status = EXCLUDED.status,
    impressions = EXCLUDED.impressions,
    clicks = EXCLUDED.clicks;

-- 7. Campaign Assets
INSERT INTO public.growth_campaign_assets (id, campaign_id, asset_type, title, description, copy_text, file_url, dimensions)
VALUES
    ('44444444-4444-4444-4444-444444444401', '33333333-3333-3333-3333-333333333301', 'poster', 'Official Campus Poster (A4 HD)', 'High-resolution print & digital poster for college notice boards and tech clubs', 'Learn Python Full Stack with real production architectures. ₹499 Early Bird founding cohort only for ASCI partner colleges.', '/assets/campaigns/python-poster.png', '2480x3508'),
    ('44444444-4444-4444-4444-444444444402', '33333333-3333-3333-3333-333333333301', 'story', 'Instagram 9:16 Vertical Story', 'Interactive story creative with countdown sticker placeholder and tap link prompt', 'Stop watching tutorials. Build real backends with ASCI Academy. Early Bird ₹499 link in bio!', '/assets/campaigns/python-story.png', '1080x1920'),
    ('44444444-4444-4444-4444-444444444403', '33333333-3333-3333-3333-333333333301', 'whatsapp', 'WhatsApp Broadcast & Forwarding Copy', 'Pre-tested WhatsApp pitch with emojis and student rep referral link merge tags', '🚀 Hey guys! ASCI Academy is organizing a FREE Live Python Full-Stack & System Design Masterclass this Saturday at 6 PM.\n\n✨ Top perks:\n- Live coding session on FastAPI & Postgres\n- Certificate of Masterclass Completion\n- Exclusive ₹499 Founding Batch early-bird access\n\n👉 Register free using my campus link: https://asciacademy.com/courses?ref={{REF_CODE}}', NULL, NULL),
    ('44444444-4444-4444-4444-444444444404', '33333333-3333-3333-3333-333333333301', 'brochure', 'Comprehensive Curriculum Syllabus PDF', 'Complete 12-week syllabus breakdown with capstone project specifications', 'Detailed module guide: Python internals, Concurrency, PostgreSQL query optimization, REST & GraphQL APIs, AWS Cloud deployment.', '/assets/campaigns/python-curriculum.pdf', 'PDF')
ON CONFLICT (id) DO NOTHING;

-- 8. Masterclasses
INSERT INTO public.growth_masterclasses (id, title, slug, instructor, scheduled_at, duration_minutes, meeting_link, max_seats, campaign_id, status, early_bird_price_inr, regular_price_inr)
VALUES
    ('55555555-5555-5555-5555-555555555501', 'Building Scalable Cloud Backends with Python & PostgreSQL', 'python-scalable-backends', 'Varun Krishna (Ex-Atlassian Senior SWE)', '2026-10-12 18:30:00+05:30', 90, 'https://meet.asciacademy.com/python-masterclass', 500, '33333333-3333-3333-3333-333333333301', 'scheduled', 499, 999),
    ('55555555-5555-5555-5555-555555555502', 'Data Structures & Algorithms in Enterprise Interviews', 'dsa-enterprise-interviews', 'Dr. Ramesh S (Competitive Programming Master)', '2026-10-04 17:00:00+05:30', 120, 'https://meet.asciacademy.com/dsa-masterclass', 500, '33333333-3333-3333-3333-333333333302', 'completed', 499, 999)
ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title,
    scheduled_at = EXCLUDED.scheduled_at,
    status = EXCLUDED.status;

-- 9. Coupons
INSERT INTO public.growth_coupons (code, discount_type, discount_value, max_uses, uses_count, per_user_limit, campaign_id, ambassador_id, is_active)
VALUES
    ('ASCI-KLU-01', 'flat', 500, 200, 87, 1, '33333333-3333-3333-3333-333333333301', '22222222-2222-2222-2222-222222222201', true),
    ('ASCI-GPREC-01', 'flat', 500, 150, 72, 1, '33333333-3333-3333-3333-333333333301', '22222222-2222-2222-2222-222222222202', true),
    ('ASCI-GITAM-01', 'flat', 500, 150, 64, 1, '33333333-3333-3333-3333-333333333301', '22222222-2222-2222-2222-222222222203', true),
    ('ASCI-RVR-01', 'flat', 500, 100, 51, 1, '33333333-3333-3333-3333-333333333301', '22222222-2222-2222-2222-222222222204', true),
    ('EARLYBIRD50', 'percentage', 50, 300, 142, 1, '33333333-3333-3333-3333-333333333301', NULL, true)
ON CONFLICT (code) DO UPDATE SET
    uses_count = EXCLUDED.uses_count,
    is_active = EXCLUDED.is_active;
