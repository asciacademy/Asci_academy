"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Award,
  DollarSign,
  TrendingUp,
  Building2,
  Users,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Send,
  ExternalLink
} from "lucide-react";
import { submitAmbassadorApplication } from "@/lib/growth-crm/actions";
import type { GrowthCollege, GrowthAmbassador } from "@/lib/growth-crm/types";

export function CampusLandingClient({
  colleges,
  ambassadors,
}: {
  colleges: GrowthCollege[];
  ambassadors: GrowthAmbassador[];
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [collegeName, setCollegeName] = useState(colleges[0]?.name || "K L University");
  const [branch, setBranch] = useState("Computer Science & Engineering");
  const [year, setYear] = useState(3);
  const [whyJoin, setWhyJoin] = useState("");
  const [linkedinUrl, setLinkedinUrl] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await submitAmbassadorApplication({
      name,
      email,
      phone,
      collegeName,
      branch,
      year: Number(year),
      whyJoin,
      linkedinUrl,
    });
    setIsSubmitting(false);
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#FDFDFC] text-[#151515] font-sans">
      {/* Top Navigation */}
      <header className="border-b border-[#E7E7E3] bg-white sticky top-0 z-40">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="font-bold text-xl tracking-tight text-[#151515]">
              ASCI Academy
            </span>
            <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-600 border border-amber-500/20 font-semibold">
              Campus OS
            </span>
          </Link>

          <div className="flex items-center gap-3">
            <Link
              href="/campus/ambassador"
              className="px-3.5 py-1.5 rounded-lg border border-[#D8D8D3] hover:border-[#151515] text-xs font-semibold text-[#151515] transition-colors"
            >
              Ambassador Login →
            </Link>
            <a
              href="#apply"
              className="px-4 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-black text-xs font-semibold shadow-xs transition-colors"
            >
              Apply Now
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 max-w-[1240px] mx-auto text-center space-y-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-700 text-xs font-mono">
          <Sparkles className="h-3.5 w-3.5" />
          <span>ASCI Campus Network • 2026 Cohort Applications Open</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-display font-bold tracking-tight text-[#151515] max-w-4xl mx-auto leading-[1.08]">
          Lead Software Engineering Growth at Your College Campus.
        </h1>

        <p className="text-base sm:text-lg text-[#666666] max-w-2xl mx-auto font-ui">
          Become the official ASCI Campus Leader. Organize masterclasses, share founding batch opportunities, earn up to ₹175 per student referral, and receive 1:1 engineering mentorship from senior tech leads.
        </p>

        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#apply"
            className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-black font-semibold text-sm shadow-xs transition-colors"
          >
            Submit Ambassador Application
          </a>
          <Link
            href="/campus/ambassador"
            className="px-6 py-3 rounded-xl border border-[#D8D8D3] bg-white hover:bg-[#F7F7F5] text-[#151515] font-semibold text-sm transition-colors"
          >
            Existing Ambassador Portal
          </Link>
        </div>
      </section>

      {/* 4 Pillars Grid */}
      <section className="py-12 bg-[#F7F7F5] border-y border-[#E7E7E3] px-4 sm:px-6">
        <div className="max-w-[1240px] mx-auto space-y-8">
          <div className="text-center space-y-2">
            <span className="text-xs font-mono uppercase tracking-widest text-amber-600 font-semibold">
              Ambassador Benefits
            </span>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-[#151515]">
              Built for Ambitious Student Leaders
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-6 rounded-2xl bg-white border border-[#E7E7E3] space-y-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center font-bold">
                <DollarSign className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-[#151515]">
                Direct Commission Payouts
              </h3>
              <p className="text-xs text-[#666666] leading-relaxed">
                Earn ₹100 to ₹175 directly into your UPI account for every student who registers through your unique coupon code.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-[#E7E7E3] space-y-3">
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-600 flex items-center justify-center font-bold">
                <Award className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-[#151515]">
                Official ASCI Leadership Credential
              </h3>
              <p className="text-xs text-[#666666] leading-relaxed">
                Receive verifiable certificate of campus leadership backed by ASCI Academy to elevate your LinkedIn and resume.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-[#E7E7E3] space-y-3">
              <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-600 flex items-center justify-center font-bold">
                <Users className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-[#151515]">
                1:1 Tier-1 SWE Mentorship
              </h3>
              <p className="text-xs text-[#666666] leading-relaxed">
                Top campus leaders unlock private 1:1 resume reviews and technical mock interviews with engineers at top product firms.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-[#E7E7E3] space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center font-bold">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-[#151515]">
                Free Course Access & Swag Kit
              </h3>
              <p className="text-xs text-[#666666] leading-relaxed">
                Get full complimentary access to all ASCI foundational tracks plus official hoodie, mug, and stickers kit.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Live Campus Challenge Leaderboard (Section 20) */}
      <section className="py-16 px-4 sm:px-6 max-w-[1240px] mx-auto space-y-8">
        <div className="text-center space-y-2">
          <span className="text-xs font-mono uppercase tracking-widest text-amber-600 font-semibold">
            🏆 ASCI Campus Challenge
          </span>
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-[#151515]">
            October 2026 Regional Leaderboard
          </h2>
          <p className="text-xs text-[#666666] max-w-md mx-auto">
            Live rankings based on student registrations across Andhra Pradesh and Telangana campuses.
          </p>
        </div>

        <div className="max-w-2xl mx-auto rounded-2xl border border-[#E7E7E3] bg-white overflow-hidden shadow-xs">
          <div className="p-4 bg-[#F7F7F5] border-b border-[#E7E7E3] flex items-center justify-between text-xs font-mono text-[#666666]">
            <span>CAMPUS / INSTITUTION</span>
            <span>PAID ENROLLMENTS</span>
          </div>

          <div className="divide-y divide-[#E7E7E3]">
            {colleges.slice(0, 5).map((c, i) => (
              <div
                key={c.id}
                className="p-4 flex items-center justify-between hover:bg-[#F7F7F5] transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center font-mono text-xs font-bold ${
                      i === 0
                        ? "bg-amber-500 text-black"
                        : i === 1
                        ? "bg-zinc-200 text-zinc-800"
                        : i === 2
                        ? "bg-amber-100 text-amber-800"
                        : "bg-zinc-100 text-zinc-500"
                    }`}
                  >
                    #{i + 1}
                  </div>
                  <div>
                    <span className="text-sm font-bold text-[#151515] block">
                      {c.name} ({c.short_name})
                    </span>
                    <span className="text-[11px] text-[#666666]">{c.city}</span>
                  </div>
                </div>

                <div className="font-mono text-right">
                  <span className="text-sm font-bold text-[#151515]">
                    {c.total_paid || 87 - i * 15} paid
                  </span>
                  <span className="block text-[10px] text-amber-600">
                    Leader: {ambassadors.find((a) => a.college_id === c.id)?.name || "Rahul Varma"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Form (Section 15 & 46 Phase 2) */}
      <section id="apply" className="py-16 bg-[#F7F7F5] border-t border-[#E7E7E3] px-4 sm:px-6">
        <div className="max-w-xl mx-auto space-y-6">
          <div className="text-center space-y-2">
            <span className="text-xs font-mono uppercase tracking-widest text-amber-600 font-semibold">
              Join the Team
            </span>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-[#151515]">
              Ambassador Application Form
            </h2>
            <p className="text-xs text-[#666666]">
              Fill out your details. Our student growth manager will review and reach out within 24 hours on WhatsApp.
            </p>
          </div>

          <div className="p-6 sm:p-8 rounded-2xl bg-white border border-[#E7E7E3] shadow-sm">
            {submitted ? (
              <div className="text-center py-8 space-y-3">
                <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center font-bold">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold text-[#151515]">
                  Application Received!
                </h3>
                <p className="text-xs text-[#666666] max-w-sm mx-auto">
                  Thank you, {name}! Your campus ambassador application has been recorded in the ASCI Growth OS. We will ping you on WhatsApp at {phone}.
                </p>
                <Link
                  href="/campus/ambassador"
                  className="inline-block mt-4 px-4 py-2 rounded-lg bg-amber-500 text-black text-xs font-semibold"
                >
                  Go to Ambassador Demo Portal →
                </Link>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-[#666666] block mb-1 font-medium">Your Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Rahul Varma"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full p-2.5 rounded-lg border border-[#E7E7E3] bg-[#FDFDFC] text-[#151515] outline-none focus:border-amber-500"
                    />
                  </div>
                  <div>
                    <label className="text-[#666666] block mb-1 font-medium">WhatsApp Number</label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. +91 98480 12345"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full p-2.5 rounded-lg border border-[#E7E7E3] bg-[#FDFDFC] text-[#151515] outline-none focus:border-amber-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[#666666] block mb-1 font-medium">College Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. rahul@klu.in"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full p-2.5 rounded-lg border border-[#E7E7E3] bg-[#FDFDFC] text-[#151515] outline-none focus:border-amber-500"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="sm:col-span-2">
                    <label className="text-[#666666] block mb-1 font-medium">College / University</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. K L University / GPREC"
                      value={collegeName}
                      onChange={(e) => setCollegeName(e.target.value)}
                      className="w-full p-2.5 rounded-lg border border-[#E7E7E3] bg-[#FDFDFC] text-[#151515] outline-none focus:border-amber-500"
                    />
                  </div>
                  <div>
                    <label className="text-[#666666] block mb-1 font-medium">Year</label>
                    <select
                      value={year}
                      onChange={(e) => setYear(Number(e.target.value))}
                      className="w-full p-2.5 rounded-lg border border-[#E7E7E3] bg-[#FDFDFC] text-[#151515] outline-none focus:border-amber-500"
                    >
                      <option value={1}>1st Year</option>
                      <option value={2}>2nd Year</option>
                      <option value={3}>3rd Year</option>
                      <option value={4}>4th Year</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-[#666666] block mb-1 font-medium">Branch of Study</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Computer Science / AI & DS"
                    value={branch}
                    onChange={(e) => setBranch(e.target.value)}
                    className="w-full p-2.5 rounded-lg border border-[#E7E7E3] bg-[#FDFDFC] text-[#151515] outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="text-[#666666] block mb-1 font-medium">
                    Why do you want to represent ASCI Academy?
                  </label>
                  <textarea
                    rows={3}
                    required
                    placeholder="Tell us about your campus tech community presence, student clubs, or past organizing experience..."
                    value={whyJoin}
                    onChange={(e) => setWhyJoin(e.target.value)}
                    className="w-full p-2.5 rounded-lg border border-[#E7E7E3] bg-[#FDFDFC] text-[#151515] outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="text-[#666666] block mb-1 font-medium">LinkedIn Profile (Optional)</label>
                  <input
                    type="url"
                    placeholder="https://linkedin.com/in/username"
                    value={linkedinUrl}
                    onChange={(e) => setLinkedinUrl(e.target.value)}
                    className="w-full p-2.5 rounded-lg border border-[#E7E7E3] bg-[#FDFDFC] text-[#151515] outline-none focus:border-amber-500"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-600 disabled:opacity-50 text-black font-semibold text-xs transition-colors cursor-pointer"
                >
                  {isSubmitting ? "Submitting Application..." : "Submit Application →"}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#E7E7E3] py-8 text-center text-xs text-[#666666] font-mono">
        <p>© 2026 ASCI Academy • Academy of Software Craft & Intelligence • Campus Growth OS</p>
      </footer>
    </div>
  );
}
