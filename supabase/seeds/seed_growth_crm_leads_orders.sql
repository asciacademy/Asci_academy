-- Seed Leads, Registrations, Orders, Commissions, Rewards, and Tasks for ASCI Growth OS

-- 1. Realistic Leads across the Funnel
INSERT INTO public.growth_leads (id, name, email, phone, college_id, branch, year, source, campaign_id, ambassador_id, referral_code, course_interest, lead_status, lead_score, tags, assigned_owner, next_follow_up_at)
VALUES
    ('66666666-6666-6666-6666-666666666601', 'Kalyan Chakravarthy', 'kalyan.c@klu.in', '+91 97010 44321', '11111111-1111-1111-1111-111111111101', 'CSE', 3, 'campus_drive', '33333333-3333-3333-3333-333333333301', '22222222-2222-2222-2222-222222222201', 'ASCI-KLU-01', 'Python Full Stack', 'enrolled', 95, ARRAY['High Intent', 'Attended Live', 'Early Bird'], 'Vikram Seth', NULL),
    ('66666666-6666-6666-6666-666666666602', 'Harshitha V', 'harshitha.v@klu.in', '+91 97010 55432', '11111111-1111-1111-1111-111111111101', 'CSE', 3, 'referral', '33333333-3333-3333-3333-333333333301', '22222222-2222-2222-2222-222222222201', 'ASCI-KLU-01', 'Python Full Stack', 'paid', 92, ARRAY['Paid ₹499', 'Fast Mover'], 'Vikram Seth', NULL),
    ('66666666-6666-6666-6666-666666666603', 'Manoj Kumar', 'manoj.k@gprec.ac.in', '+91 97010 66543', '11111111-1111-1111-1111-111111111102', 'AI & DS', 3, 'whatsapp', '33333333-3333-3333-3333-333333333301', '22222222-2222-2222-2222-222222222202', 'ASCI-GPREC-01', 'Python Full Stack', 'checkout_started', 82, ARRAY['Cart Abandoned', 'Urgent Followup'], 'Ananya Roy', NOW() + interval '4 hours'),
    ('66666666-6666-6666-6666-666666666604', 'Divya Tejaswi', 'divya.t@gitam.in', '+91 97010 77654', '11111111-1111-1111-1111-111111111103', 'IT', 4, 'instagram', '33333333-3333-3333-3333-333333333301', '22222222-2222-2222-2222-222222222203', 'ASCI-GITAM-01', 'Python Full Stack', 'masterclass_attended', 75, ARRAY['Attended 82min', 'Offer Clicked'], 'Ananya Roy', NOW() + interval '1 day'),
    ('66666666-6666-6666-6666-666666666605', 'Bhanu Prakash', 'bhanu.p@rvrjc.ac.in', '+91 97010 88765', '11111111-1111-1111-1111-111111111104', 'CSE', 2, 'referral', '33333333-3333-3333-3333-333333333301', '22222222-2222-2222-2222-222222222204', 'ASCI-RVR-01', 'Python Full Stack', 'masterclass_registered', 60, ARRAY['Registered Free'], 'Vikram Seth', NOW() + interval '2 days'),
    ('66666666-6666-6666-6666-666666666606', 'Sowmya Reddy', 'sowmya.r@vrsiddhartha.ac.in', '+91 97010 99876', '11111111-1111-1111-1111-111111111105', 'ECE', 3, 'website', '33333333-3333-3333-3333-333333333301', '22222222-2222-2222-2222-222222222205', 'ASCI-VRSEC-01', 'Python Full Stack', 'course_interested', 68, ARRAY['Curriculum Downloaded'], 'Vikram Seth', NOW() + interval '1 day'),
    ('66666666-6666-6666-6666-666666666607', 'Venkatesh Rao', 'venkat.r@klu.in', '+91 97011 00123', '11111111-1111-1111-1111-111111111101', 'CSBS', 2, 'campus_drive', '33333333-3333-3333-3333-333333333301', '22222222-2222-2222-2222-222222222206', 'ASCI-KLU-02', 'DSA & Problem Solving', 'new', 45, ARRAY['Campus QR Scan'], 'Ananya Roy', NOW() + interval '3 days'),
    ('66666666-6666-6666-6666-666666666608', 'Rakesh Goud', 'rakesh.g@gprec.ac.in', '+91 97011 11234', '11111111-1111-1111-1111-111111111102', 'CSE', 3, 'whatsapp', '33333333-3333-3333-3333-333333333301', '22222222-2222-2222-2222-222222222207', 'ASCI-GPREC-02', 'Python Full Stack', 'contacted', 50, ARRAY['WhatsApp Reply Received'], 'Vikram Seth', NOW() + interval '12 hours')
ON CONFLICT (id) DO UPDATE SET
    lead_status = EXCLUDED.lead_status,
    lead_score = EXCLUDED.lead_score;

-- 2. Lead Timeline Activities
INSERT INTO public.growth_lead_activities (lead_id, activity_type, title, details)
VALUES
    ('66666666-6666-6666-6666-666666666601', 'created', 'Lead Captured from KLU Campus Drive', '{"source": "campus_drive", "ambassador": "Rahul Varma (KLU-AMB-001)"}'::jsonb),
    ('66666666-6666-6666-6666-666666666601', 'masterclass_registered', 'Registered for Python Scalable Backends Masterclass', '{"slot": "2026-10-12 18:30"}'::jsonb),
    ('66666666-6666-6666-6666-666666666601', 'whatsapp_sent', 'Automated Registration Confirmation WhatsApp Sent', '{"template": "Masterclass Registration Confirmed"}'::jsonb),
    ('66666666-6666-6666-6666-666666666601', 'masterclass_attended', 'Attended Masterclass for 88 minutes', '{"attendance_rate": "98%"}'::jsonb),
    ('66666666-6666-6666-6666-666666666601', 'checkout_started', 'Initiated Early Bird Checkout with Coupon ASCI-KLU-01', '{"amount": 499}'::jsonb),
    ('66666666-6666-6666-6666-666666666601', 'payment_completed', 'Successfully Paid ₹499 via Razorpay UPI', '{"order_id": "ORD-2026-1001", "payment_id": "pay_KLU99210"}'::jsonb),
    ('66666666-6666-6666-6666-666666666603', 'created', 'Lead Captured from GPREC WhatsApp Group', '{"ambassador": "Priya Bhavani"}'::jsonb),
    ('66666666-6666-6666-6666-666666666603', 'checkout_started', 'Clicked Checkout Link, Abandoned at Payment Step', '{"time_spent_seconds": 180}'::jsonb)
ON CONFLICT DO NOTHING;

-- 3. Lead Notes
INSERT INTO public.growth_lead_notes (lead_id, author_name, content)
VALUES
    ('66666666-6666-6666-6666-666666666601', 'Vikram Seth', 'Student is preparing for upcoming campus placements in November. Very excited about system design and Docker module.'),
    ('66666666-6666-6666-6666-666666666603', 'Ananya Roy', 'Discussed fee with student. He wants to know if EMI/split payment is possible. Follow up on WhatsApp with early bird deadline reminder.')
ON CONFLICT DO NOTHING;

-- 4. Masterclass Registrations
INSERT INTO public.growth_masterclass_registrations (masterclass_id, lead_id, student_name, student_email, student_phone, college_id, ambassador_id, attended, attended_duration_minutes, clicked_offer, purchased)
VALUES
    ('55555555-5555-5555-5555-555555555501', '66666666-6666-6666-6666-666666666601', 'Kalyan Chakravarthy', 'kalyan.c@klu.in', '+91 97010 44321', '11111111-1111-1111-1111-111111111101', '22222222-2222-2222-2222-222222222201', true, 88, true, true),
    ('55555555-5555-5555-5555-555555555501', '66666666-6666-6666-6666-666666666602', 'Harshitha V', 'harshitha.v@klu.in', '+91 97010 55432', '11111111-1111-1111-1111-111111111101', '22222222-2222-2222-2222-222222222201', true, 92, true, true),
    ('55555555-5555-5555-5555-555555555501', '66666666-6666-6666-6666-666666666603', 'Manoj Kumar', 'manoj.k@gprec.ac.in', '+91 97010 66543', '11111111-1111-1111-1111-111111111102', '22222222-2222-2222-2222-222222222202', true, 76, true, false),
    ('55555555-5555-5555-5555-555555555501', '66666666-6666-6666-6666-666666666604', 'Divya Tejaswi', 'divya.t@gitam.in', '+91 97010 77654', '11111111-1111-1111-1111-111111111103', '22222222-2222-2222-2222-222222222203', true, 82, true, false)
ON CONFLICT DO NOTHING;

-- 5. Orders (₹499 Early-Bird Payments & Standard Registrations)
INSERT INTO public.growth_orders (id, order_id, lead_id, student_name, student_email, student_phone, course_title, amount_inr, original_price_inr, discount_inr, coupon_code, ambassador_id, college_id, campaign_id, is_early_bird, payment_gateway, payment_status, utr_number, paid_at)
VALUES
    ('77777777-7777-7777-7777-777777777701', 'ORD-2026-1001', '66666666-6666-6666-6666-666666666601', 'Kalyan Chakravarthy', 'kalyan.c@klu.in', '+91 97010 44321', 'Python Full Stack Founding Batch', 499, 999, 500, 'ASCI-KLU-01', '22222222-2222-2222-2222-222222222201', '11111111-1111-1111-1111-111111111101', '33333333-3333-3333-3333-333333333301', true, 'razorpay', 'paid', 'UTR612348911', NOW() - interval '2 days'),
    ('77777777-7777-7777-7777-777777777702', 'ORD-2026-1002', '66666666-6666-6666-6666-666666666602', 'Harshitha V', 'harshitha.v@klu.in', '+91 97010 55432', 'Python Full Stack Founding Batch', 499, 999, 500, 'ASCI-KLU-01', '22222222-2222-2222-2222-222222222201', '11111111-1111-1111-1111-111111111101', '33333333-3333-3333-3333-333333333301', true, 'upi', 'paid', 'UTR612348912', NOW() - interval '1 day'),
    ('77777777-7777-7777-7777-777777777703', 'ORD-2026-1003', NULL, 'Tarun N', 'tarun.n@gprec.ac.in', '+91 97012 22345', 'Python Full Stack Founding Batch', 499, 999, 500, 'ASCI-GPREC-01', '22222222-2222-2222-2222-222222222202', '11111111-1111-1111-1111-111111111102', '33333333-3333-3333-3333-333333333301', true, 'razorpay', 'paid', 'UTR612348913', NOW() - interval '1 day'),
    ('77777777-7777-7777-7777-777777777704', 'ORD-2026-1004', NULL, 'Meghana R', 'meghana.r@gitam.in', '+91 97012 33456', 'Python Full Stack Founding Batch', 499, 999, 500, 'ASCI-GITAM-01', '22222222-2222-2222-2222-222222222203', '11111111-1111-1111-1111-111111111103', '33333333-3333-3333-3333-333333333301', true, 'razorpay', 'paid', 'UTR612348914', NOW() - interval '12 hours'),
    ('77777777-7777-7777-7777-777777777705', 'ORD-2026-1005', NULL, 'Surya K', 'surya.k@rvrjc.ac.in', '+91 97012 44567', 'Python Full Stack Founding Batch', 499, 999, 500, 'ASCI-RVR-01', '22222222-2222-2222-2222-222222222204', '11111111-1111-1111-1111-111111111104', '33333333-3333-3333-3333-333333333301', true, 'razorpay', 'paid', 'UTR612348915', NOW() - interval '6 hours')
ON CONFLICT (id) DO UPDATE SET
    payment_status = EXCLUDED.payment_status;

-- 6. Commission Ledger
INSERT INTO public.growth_commission_ledger (id, ambassador_id, order_id, amount_inr, tier_applied, status, flagged_fraud, paid_at)
VALUES
    ('88888888-8888-8888-8888-888888888801', '22222222-2222-2222-2222-222222222201', '77777777-7777-7777-7777-777777777701', 175, 'tier_4', 'paid', false, NOW() - interval '1 day'),
    ('88888888-8888-8888-8888-888888888802', '22222222-2222-2222-2222-222222222201', '77777777-7777-7777-7777-777777777702', 175, 'tier_4', 'approved', false, NULL),
    ('88888888-8888-8888-8888-888888888803', '22222222-2222-2222-2222-222222222202', '77777777-7777-7777-7777-777777777703', 150, 'tier_3', 'approved', false, NULL),
    ('88888888-8888-8888-8888-888888888804', '22222222-2222-2222-2222-222222222203', '77777777-7777-7777-7777-777777777704', 150, 'tier_3', 'approved', false, NULL),
    ('88888888-8888-8888-8888-888888888805', '22222222-2222-2222-2222-222222222204', '77777777-7777-7777-7777-777777777705', 125, 'tier_2', 'pending', false, NULL)
ON CONFLICT (id) DO UPDATE SET
    status = EXCLUDED.status;

-- 7. Rewards Ledger
INSERT INTO public.growth_rewards_ledger (id, ambassador_id, reward_type, title, value_inr, points, status, notes)
VALUES
    ('99999999-9999-9999-9999-999999999901', '22222222-2222-2222-2222-222222222201', 'cash', '50+ Milestone Bonus Payout', 2500, 500, 'approved', 'Achieved 87 paid students for KLU'),
    ('99999999-9999-9999-9999-999999999902', '22222222-2222-2222-2222-222222222201', 'merchandise', 'ASCI Academy Swag Kit (Hoodie + Mug)', 1500, 300, 'delivered', 'Dispatched via DTDC tracking #8812903'),
    ('99999999-9999-9999-9999-999999999903', '22222222-2222-2222-2222-222222222202', 'certificate', 'Top Campus Leader Excellence Certificate', 0, 250, 'delivered', 'Digital credential issued'),
    ('99999999-9999-9999-9999-999999999904', '22222222-2222-2222-2222-222222222203', 'workshop', 'Exclusive 1:1 SWE Mentorship Session with Atlassian Lead', 3000, 400, 'approved', 'Scheduled for next Saturday')
ON CONFLICT (id) DO UPDATE SET
    status = EXCLUDED.status;

-- 8. CRM Tasks
INSERT INTO public.growth_tasks (id, title, lead_id, college_id, ambassador_id, task_type, priority, status, due_date, assigned_to, notes)
VALUES
    ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'Call Manoj regarding abandoned checkout (₹499 offer)', '66666666-6666-6666-6666-666666666603', '11111111-1111-1111-1111-111111111102', '22222222-2222-2222-2222-222222222202', 'payment_followup', 'urgent', 'todo', CURRENT_DATE, 'Vikram Seth', 'Student left cart at UPI payment screen. Clarify syllabus questions.'),
    ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 'WhatsApp Divya recording link + ₹499 coupon countdown', '66666666-6666-6666-6666-666666666604', '11111111-1111-1111-1111-111111111103', '22222222-2222-2222-2222-222222222203', 'whatsapp', 'high', 'in_progress', CURRENT_DATE, 'Ananya Roy', 'Attended full masterclass, clicked early-bird link.'),
    ('cccccccc-cccc-cccc-cccc-cccccccccccc', 'Review KLU Hackathon Partnership with Rahul Varma', NULL, '11111111-1111-1111-1111-111111111101', '22222222-2222-2222-2222-222222222201', 'ambassador_followup', 'medium', 'todo', CURRENT_DATE + interval '1 day', 'Vikram Seth', 'Plan campus booth and print 200 posters for Oct 15.')
ON CONFLICT (id) DO UPDATE SET
    status = EXCLUDED.status;
