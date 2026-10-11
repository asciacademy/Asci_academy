"use client"

import { useState, useEffect, Suspense } from "react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { signup } from "@/app/actions/auth"
import { createClient } from "@/utils/supabase/client"
import {
  Lock, Mail, User, Loader2, AlertCircle,
  Eye, EyeOff, ArrowRight, ArrowLeft
} from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"
import { AsciLogo } from "@/components/asci-logo"

function SignupForm() {
  const searchParams = useSearchParams()
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [isGoogleLoading, setIsGoogleLoading] = useState(false)
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)

  const resolveTargetDest = () => {
    const raw = searchParams.get("redirect") || searchParams.get("next") || "/dashboard"
    return (raw.startsWith("/") && !raw.startsWith("//")) ? raw : "/dashboard"
  }

  const targetDest = resolveTargetDest()

  // Redirect to target destination if session already exists
  useEffect(() => {
    let isMounted = true
    async function checkSession() {
      try {
        const supabase = createClient()
        const { data: { user } } = await supabase.auth.getUser()
        if (user && isMounted) {
          window.location.href = targetDest
        }
      } catch {
        // no active session
      }
    }
    checkSession()
    return () => {
      isMounted = false
    }
  }, [targetDest])

  // Calculate password strength
  const getStrength = (pass: string) => {
    if (!pass) return { score: 0, label: "Required", color: "text-[#727272]" }
    let score = 0
    if (pass.length >= 6) score += 1
    if (pass.length >= 10) score += 1
    if (/[A-Z]/.test(pass) && /[0-9]/.test(pass)) score += 1
    if (/[^A-Za-z0-9]/.test(pass)) score += 1

    if (score <= 1) return { score: 1, label: "Weak (min 6 characters)", color: "text-[#D63500]" }
    if (score === 2) return { score: 2, label: "Medium", color: "text-[#0073E6]" }
    if (score >= 3) return { score: 3, label: "Strong", color: "text-[#0073E6] font-semibold" }
    return { score: 0, label: "Required", color: "text-[#727272]" }
  }

  const strength = getStrength(password)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    const formData = new FormData(e.currentTarget)
    formData.append("next", targetDest)

    try {
      const result = (await signup(formData)) as { error?: string | object; redirectUrl?: string } | undefined

      if (result?.error) {
        const errorMessage =
          typeof result.error === "string"
            ? result.error
            : JSON.stringify(result.error) !== "{}"
            ? JSON.stringify(result.error)
            : "An unexpected error occurred during registration."

        setError(errorMessage)
        setIsLoading(false)
        return
      }

      if (result?.redirectUrl) {
        window.location.href = result.redirectUrl
      } else {
        window.location.href = targetDest
      }
    } catch (e: any) {
      setError(e.message || "Something went wrong.")
      setIsLoading(false)
    }
  }

  const handleGoogleSignIn = async () => {
    setIsGoogleLoading(true)
    setError(null)
    try {
      const supabase = createClient()
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(targetDest)}`,
          queryParams: {
            prompt: "select_account",
            access_type: "offline",
          },
        },
      })
      if (error) {
        setError(error.message)
        setIsGoogleLoading(false)
      }
    } catch (err: any) {
      setError(err?.message || "Google Sign-In failed to initialize.")
      setIsGoogleLoading(false)
    }
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-[#F8FAFC] dark:bg-[#0B0E14] text-[#112C4D] dark:text-white p-4 sm:p-8 relative transition-colors duration-300">
      <div className="w-full max-w-md flex items-center justify-between mb-4">
        <Link
          href="/"
          className="flex items-center gap-1.5 text-xs font-mono text-[#555555] dark:text-[#94A3B8] hover:text-[#0073E6] dark:hover:text-white transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Home</span>
        </Link>
        <ThemeToggle />
      </div>

      <div className="w-full max-w-md">
        {/* Brand Header */}
        <section id="signup-hero" className="flex flex-col items-center mb-6 text-center scroll-mt-24">
          <Link href="/" className="inline-flex items-center gap-2.5 mb-3 group">
            <AsciLogo size={42} showText={false} />
            <div className="flex items-center gap-2">
              <span className="font-sans font-bold text-3xl tracking-tight text-[#112C4D] dark:text-white">ASCI</span>
              <span className="bg-[#EBF5FF] dark:bg-[#0073E6]/20 border border-[#DEEDFC] dark:border-[#0073E6]/30 text-[#0073E6] dark:text-[#60A5FA] text-[10px] font-mono tracking-wider font-semibold uppercase px-2 py-0.5 rounded-full">
                Academy
              </span>
            </div>
          </Link>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#112C4D] dark:text-white">
            Create your account
          </h1>
          <p className="text-xs text-[#555555] dark:text-[#94A3B8] mt-1.5">
            Sign up to track coding problems, earn verified credentials, and accelerate your career.
          </p>
        </section>

        {/* Auth Card */}
        <div className="rounded-[14px] border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#111722] p-7 sm:p-9 shadow-card">
          {/* Error Message */}
          {error && (
            <div role="alert" aria-live="assertive" className="mb-5 flex items-start gap-2.5 bg-[#FFF1F0] dark:bg-[#D63500]/10 border border-[#FFCCC7] dark:border-[#D63500]/30 text-[#D63500] text-xs p-3.5 rounded-[9px]">
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
              <div className="flex-1 leading-relaxed">{error}</div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <input type="hidden" name="next" value={targetDest} />

            {/* Full Name */}
            <div className="space-y-1.5">
              <label htmlFor="signup-name" className="text-xs font-semibold text-[#112C4D] dark:text-white">Full Name</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#727272]" aria-hidden="true">
                  <User className="h-4 w-4" />
                </div>
                <input
                  id="signup-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  className="w-full bg-[#F8FAFC] dark:bg-[#0B0E14] border border-[#E2E8F0] dark:border-[#1E293B] rounded-[9px] pl-9 pr-3 py-2 text-sm text-[#112C4D] dark:text-white placeholder:text-[#727272] focus:outline-none focus:border-[#0073E6] focus:ring-1 focus:ring-[#0073E6] transition-colors"
                  placeholder="Jane Doe"
                />
              </div>
            </div>

            {/* Email */}
            <div className="space-y-1.5">
              <label htmlFor="signup-email" className="text-xs font-semibold text-[#112C4D] dark:text-white">Email Address</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#727272]" aria-hidden="true">
                  <Mail className="h-4 w-4" />
                </div>
                <input
                  id="signup-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  className="w-full bg-[#F8FAFC] dark:bg-[#0B0E14] border border-[#E2E8F0] dark:border-[#1E293B] rounded-[9px] pl-9 pr-3 py-2 text-sm text-[#112C4D] dark:text-white placeholder:text-[#727272] focus:outline-none focus:border-[#0073E6] focus:ring-1 focus:ring-[#0073E6] transition-colors"
                  placeholder="jane@example.com"
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label htmlFor="signup-password" className="text-xs font-semibold text-[#112C4D] dark:text-white">Password</label>
                <span className={`text-[11px] font-medium ${strength.color}`} role="status" aria-label={`Password strength: ${strength.label}`}>
                  {strength.label}
                </span>
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#727272]" aria-hidden="true">
                  <Lock className="h-4 w-4" />
                </div>
                <input
                  id="signup-password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="new-password"
                  className="w-full bg-[#F8FAFC] dark:bg-[#0B0E14] border border-[#E2E8F0] dark:border-[#1E293B] rounded-[9px] pl-9 pr-9 py-2 text-sm text-[#112C4D] dark:text-white placeholder:text-[#727272] focus:outline-none focus:border-[#0073E6] focus:ring-1 focus:ring-[#0073E6] transition-colors"
                  placeholder="••••••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-[#727272] hover:text-[#112C4D] dark:hover:text-white transition-colors"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" aria-hidden="true" /> : <Eye className="h-4 w-4" aria-hidden="true" />}
                </button>
              </div>

              {/* Password Segmented Indicator */}
              <div className="grid grid-cols-3 gap-1 pt-1" aria-hidden="true">
                <div
                  className={`h-1 rounded-full transition-all ${
                    strength.score >= 1 ? "bg-[#D63500]" : "bg-[#E2E8F0] dark:bg-[#1E293B]"
                  }`}
                />
                <div
                  className={`h-1 rounded-full transition-all ${
                    strength.score >= 2 ? "bg-[#0073E6]" : "bg-[#E2E8F0] dark:bg-[#1E293B]"
                  }`}
                />
                <div
                  className={`h-1 rounded-full transition-all ${
                    strength.score >= 3 ? "bg-[#0073E6]" : "bg-[#E2E8F0] dark:bg-[#1E293B]"
                  }`}
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading || isGoogleLoading}
              aria-busy={isLoading}
              className="w-full mt-5 py-2.5 rounded-[9px] bg-[#0073E6] hover:bg-[#005CB8] text-white text-xs font-semibold cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2 shadow-xs transition-all active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0073E6]"
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  <span>Creating Account...</span>
                </>
              ) : (
                <>
                  <span>Create Account</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </>
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="relative my-6" aria-hidden="true">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#E2E8F0] dark:border-[#1E293B]" />
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="bg-white dark:bg-[#111722] px-3 text-[#727272]">or continue with</span>
            </div>
          </div>

          {/* Google SSO */}
          <button
            type="button"
            onClick={handleGoogleSignIn}
            disabled={isLoading || isGoogleLoading}
            aria-busy={isGoogleLoading}
            aria-label="Sign up with Google"
            className="w-full border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#162032] hover:bg-[#F8FAFC] dark:hover:bg-[#1B273F] text-[#112C4D] dark:text-white text-xs py-2.5 px-4 rounded-[9px] transition-colors flex items-center justify-center gap-2.5 disabled:opacity-50 cursor-pointer font-semibold shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0073E6]"
          >
            {isGoogleLoading ? (
              <Loader2 className="w-4 h-4 animate-spin text-[#0073E6]" aria-hidden="true" />
            ) : (
              <>
                <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    fill="#4285F4"
                  />
                  <path
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    fill="#34A853"
                  />
                  <path
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    fill="#FBBC05"
                  />
                  <path
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    fill="#EA4335"
                  />
                </svg>
                <span>Continue with Google</span>
              </>
            )}
          </button>
        </div>

        {/* Footer Link */}
        <p className="text-center mt-6 text-xs text-[#555555] dark:text-[#94A3B8]">
          Already have an account?{" "}
          <Link
            href={`/login${targetDest !== "/dashboard" ? `?next=${encodeURIComponent(targetDest)}` : ""}`}
            className="text-[#0073E6] hover:underline font-semibold"
          >
            Sign in
          </Link>
        </p>
      </div>
    </main>
  )
}

export default function SignupPage() {
  return (
    <Suspense fallback={
      <main className="min-h-screen flex items-center justify-center bg-[#F8FAFC] dark:bg-[#0B0E14] text-[#112C4D] dark:text-white p-4">
        <Loader2 className="w-6 h-6 animate-spin text-[#0073E6]" />
      </main>
    }>
      <SignupForm />
    </Suspense>
  )
}
