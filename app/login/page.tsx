"use client"

import { useState, useEffect, Suspense } from "react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { login } from "@/app/actions/auth"
import { createClient } from "@/utils/supabase/client"
import {
  Lock, Mail, Loader2, AlertCircle, KeyRound,
  Eye, EyeOff, ArrowRight, CheckCircle2, ArrowLeft,
  Sparkles, ShieldCheck, Flame, Trophy, Zap, UserCheck
} from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"
import { AsciLogo } from "@/components/asci-logo"

function LoginForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [isGoogleLoading, setIsGoogleLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [resetSent, setResetSent] = useState(false)
  const [isSendingReset, setIsSendingReset] = useState(false)
  const [loginMode, setLoginMode] = useState<"password" | "otp">("password")
  const [otpEmail, setOtpEmail] = useState("")
  const [isSendingOtp, setIsSendingOtp] = useState(false)

  // Dynamic Launch Screen state (Auto Dynamic Screen after Login)
  const [isRedirecting, setIsRedirecting] = useState(false)
  const [launchStep, setLaunchStep] = useState(1)
  const [authenticatedUser, setAuthenticatedUser] = useState<string>("Developer")

  // Existing session state for non-trapping account switching
  const [existingUser, setExistingUser] = useState<{ name: string; email?: string } | null>(null)
  const [isSigningOutExisting, setIsSigningOutExisting] = useState(false)

  const resolveTargetDest = () => {
    const raw = searchParams.get("redirect") || searchParams.get("next") || "/dashboard"
    return (raw.startsWith("/") && !raw.startsWith("//")) ? raw : "/dashboard"
  }

  // Detect existing active session safely without infinite redirect loops
  useEffect(() => {
    let isMounted = true
    const checkSession = async () => {
      try {
        const supabase = createClient()

        // If user explicitly navigated with ?switch=true or ?logout=true, sign out cleanly
        const isSwitching = searchParams.get("switch") === "true" || searchParams.get("logout") === "true"
        if (isSwitching) {
          await supabase.auth.signOut()
          if (typeof window !== "undefined") {
            try {
              localStorage.removeItem("asci_auth_user")
              localStorage.removeItem("asci_auth_profile")
              sessionStorage.clear()
              document.cookie = "demo_bypass=; path=/; max-age=0"
            } catch {}
          }
          if (isMounted) {
            setExistingUser(null)
          }
          return
        }

        // If an explicit error is present in the query params, do NOT auto-prompt session
        const urlError = searchParams.get("error_description") || searchParams.get("error")
        if (urlError) {
          return
        }

        const { data: { user } } = await supabase.auth.getUser()
        if (user && isMounted) {
          const name = user.user_metadata?.full_name || user.email?.split("@")[0] || "Developer"
          setExistingUser({ name, email: user.email || "" })
          setAuthenticatedUser(name)
        }
      } catch {
        // no active session, stay on login
      }
    }
    checkSession()
    return () => {
      isMounted = false
    }
  }, [searchParams])

  // Surface errors passed back from OAuth or email callbacks via URL parameters
  useEffect(() => {
    const urlError = searchParams.get("error_description") || searchParams.get("error")
    if (urlError) {
      const lower = urlError.toLowerCase()
      if (lower.includes("invalid_client") || lower.includes("origin") || lower.includes("unregistered")) {
        setError(
          "Google Cloud Configuration Required: 'http://localhost:3000' is not registered under Authorized JavaScript origins in Google Cloud Console. Add 'http://localhost:3000' to your credentials, or log in via Password."
        )
      } else {
        setError(urlError)
      }
    }
  }, [searchParams])

  const handleSwitchAccount = async () => {
    setIsSigningOutExisting(true)
    try {
      const supabase = createClient()
      await supabase.auth.signOut()
      if (typeof window !== "undefined") {
        try {
          localStorage.removeItem("asci_auth_user")
          localStorage.removeItem("asci_auth_profile")
          sessionStorage.clear()
          document.cookie = "demo_bypass=; path=/; max-age=0"
        } catch {}
      }
      setExistingUser(null)
      setError(null)
    } catch {
      setExistingUser(null)
    } finally {
      setIsSigningOutExisting(false)
    }
  }

  const triggerDynamicLaunch = (customDest?: string) => {
    const targetDest = customDest || resolveTargetDest()
    setIsRedirecting(true)
    setLaunchStep(1)
    setTimeout(() => setLaunchStep(2), 350)
    setTimeout(() => setLaunchStep(3), 700)
    setTimeout(() => {
      window.location.href = targetDest
    }, 1100)
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    const formData = new FormData(e.currentTarget)
    const email = (formData.get("email") as string) || ""
    const username = email.split("@")[0] || "Developer"
    setAuthenticatedUser(username)

    const targetDest = resolveTargetDest()
    formData.append("next", targetDest)

    try {
      const result = await login(formData)
      if (result?.error) {
        setError(result.error)
        setIsLoading(false)
        return
      }

      const finalDest = result?.redirectUrl || targetDest
      triggerDynamicLaunch(finalDest)
    } catch (err: any) {
      const msg = String(err?.message || "")
      const digest = String(err?.digest || "")
      if (
        msg.includes("NEXT_REDIRECT") ||
        digest.includes("NEXT_REDIRECT") ||
        msg.includes("redirect")
      ) {
        // Successful server action redirect triggered
        triggerDynamicLaunch(targetDest)
        return
      }
      setError(err?.message || "Authentication failed. Please check your credentials or continue with Google.")
      setIsLoading(false)
    }
  }

  const handleGoogleSignIn = async () => {
    setIsGoogleLoading(true)
    setError(null)
    try {
      const supabase = createClient()
      const targetNext = resolveTargetDest()
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(targetNext)}`,
          queryParams: {
            prompt: "select_account",
            access_type: "offline",
          },
        },
      })
      if (error) {
        const msg = error.message?.toLowerCase() || ""
        if (msg.includes("invalid_client") || msg.includes("origin") || msg.includes("unregistered")) {
          setError(
            "Google Cloud Configuration Required: 'http://localhost:3000' is not registered under Authorized JavaScript origins in Google Cloud Console. Add 'http://localhost:3000' to Authorized JavaScript origins, or log in with Password / Email Code."
          )
        } else {
          setError(error.message)
        }
        setIsGoogleLoading(false)
      }
    } catch (err: any) {
      setError(err?.message || "Google Sign-In failed to initialize.")
      setIsGoogleLoading(false)
    }
  }

  const handleForgotPassword = async () => {
    const email = (document.querySelector('input[name="email"]') as HTMLInputElement)?.value
    if (!email) {
      setError("Enter your email address above to receive a reset link.")
      return
    }
    setIsSendingReset(true)
    const supabase = createClient()
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/auth/callback?next=/reset-password`,
    })
    setIsSendingReset(false)
    if (error) {
      const msg = error.message?.toLowerCase() || ""
      if (msg.includes("magic link") || msg.includes("sending") || (error as any).status === 500) {
        setError(
          "Supabase email service encountered an SMTP authentication error (Gmail 535 BadCredentials). Please configure a 16-character Google App Password in Supabase Dashboard → Authentication → Email Settings, or log in via 'Continue with Google'."
        )
      } else {
        setError(error.message)
      }
    } else {
      setResetSent(true)
    }
  }

  const handleSendOtp = async () => {
    if (!otpEmail) {
      setError("Please enter your email address.")
      return
    }
    setIsSendingOtp(true)
    setError(null)
    const supabase = createClient()
    const { error } = await supabase.auth.signInWithOtp({
      email: otpEmail,
      options: { shouldCreateUser: false },
    })
    setIsSendingOtp(false)
    if (error) {
      const msg = error.message?.toLowerCase() || ""
      if (
        msg.includes("signups not allowed") ||
        (msg.includes("otp") && msg.includes("not allowed"))
      ) {
        setError("No active account found with this email. Please create an account first.")
      } else if (msg.includes("magic link") || msg.includes("sending") || (error as any).status === 500) {
        setError(
          "Supabase SMTP error: Google rejected the Gmail credentials configured in Supabase (535 BadCredentials). In your Supabase Dashboard → Authentication → Email Settings, you must enter a 16-character Google App Password (not your normal Gmail password). In the meantime, you can log in directly using your Password or 'Continue with Google' below."
        )
      } else {
        setError(error.message)
      }
    } else {
      const targetDest = resolveTargetDest()
      router.push(`/verify-otp?email=${encodeURIComponent(otpEmail)}&type=email&next=${encodeURIComponent(targetDest)}`)
    }
  }

  const targetDest = resolveTargetDest()
  const destinationLabel = targetDest === "/dashboard" ? "Dashboard" : targetDest.startsWith("/courses") ? "Course Curriculum" : targetDest.startsWith("/career") ? "Career Workspace" : "Destination"

  // ══════════════════════════════════════════════════════════════
  // AUTO DYNAMIC TRANSITION SCREEN AFTER LOGIN
  // ══════════════════════════════════════════════════════════════
  if (isRedirecting) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center bg-[#F8FAFC] dark:bg-[#0B0E14] text-[#112C4D] dark:text-white p-4 relative overflow-hidden transition-colors">
        {/* Subtle ambient lighting */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#0073E6]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="w-full max-w-md bg-white dark:bg-[#111722] border border-[#E2E8F0] dark:border-[#1E293B] rounded-[14px] p-8 shadow-card text-center relative z-10 space-y-6">
          {/* Logo with Animated Sapphire Ring */}
          <div className="relative inline-flex items-center justify-center mx-auto">
            <div className="absolute -inset-2 rounded-full border-2 border-[#0073E6]/30 border-t-[#0073E6] animate-spin" />
            <div className="w-16 h-16 rounded-full bg-[#F0F7FF] dark:bg-[#162032] flex items-center justify-center shadow-xs">
              <AsciLogo size={36} showText={false} />
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EBF5FF] dark:bg-[#0073E6]/20 border border-[#DEEDFC] dark:border-[#0073E6]/30 text-[#0073E6] dark:text-[#60A5FA] text-xs font-mono font-semibold uppercase tracking-wider">
              <Sparkles className="w-3 h-3 text-[#D4B872]" />
              <span>Session Authenticated</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#112C4D] dark:text-white">
              Welcome back, {authenticatedUser} 👋
            </h2>
            <p className="text-xs text-[#555555] dark:text-[#94A3B8]">
              Initializing your ASCI Developer Workspace &amp; learning streak...
            </p>
          </div>

          {/* Dynamic 3-Step Sequence */}
          <div className="bg-[#F8FAFC] dark:bg-[#0B0E14] border border-[#E2E8F0] dark:border-[#1E293B] rounded-[10px] p-4 text-left space-y-3 font-mono text-xs">
            <div className={`flex items-center gap-2.5 transition-colors ${launchStep >= 1 ? "text-[#0073E6] dark:text-[#60A5FA]" : "text-[#727272]"}`}>
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span className="flex-1">Security credentials verified</span>
              {launchStep >= 1 && <span className="text-[10px] font-bold text-[#0073E6] dark:text-[#60A5FA]">DONE</span>}
            </div>

            <div className={`flex items-center gap-2.5 transition-colors ${launchStep >= 2 ? "text-[#0073E6] dark:text-[#60A5FA]" : "text-[#727272]"}`}>
              <Flame className="w-4 h-4 shrink-0 text-[#D4B872]" />
              <span className="flex-1">Active streak &amp; skill progression synced</span>
              {launchStep >= 2 ? (
                <span className="text-[10px] font-bold text-[#0073E6] dark:text-[#60A5FA]">DONE</span>
              ) : (
                <Loader2 className="w-3 h-3 animate-spin text-[#0073E6]" />
              )}
            </div>

            <div className={`flex items-center gap-2.5 transition-colors ${launchStep >= 3 ? "text-[#0073E6] dark:text-[#60A5FA]" : "text-[#727272]"}`}>
              <Zap className="w-4 h-4 shrink-0 text-[#0073E6]" />
              <span className="flex-1">Routing to {destinationLabel}...</span>
              {launchStep >= 3 && <Loader2 className="w-3 h-3 animate-spin text-[#0073E6]" />}
            </div>
          </div>

          {/* Smooth Progress Bar */}
          <div className="w-full bg-[#E2E8F0] dark:bg-[#1E293B] h-1.5 rounded-full overflow-hidden">
            <div
              className="bg-[#0073E6] h-full transition-all duration-500 ease-out"
              style={{ width: launchStep === 1 ? "35%" : launchStep === 2 ? "75%" : "100%" }}
            />
          </div>
        </div>
      </main>
    )
  }

  // ══════════════════════════════════════════════════════════════
  // ASCI SAPPHIRE & OBSIDIAN LOGIN FORM
  // ══════════════════════════════════════════════════════════════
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
        <section id="login-hero" className="flex flex-col items-center mb-6 text-center scroll-mt-24">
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
            Welcome back to ASCI
          </h1>
          <p className="text-xs text-[#555555] dark:text-[#94A3B8] mt-1.5">
            Log in to continue your streak, compete in live contests, and track POTD.
          </p>
        </section>

        {/* Auth Card */}
        <div className="rounded-[14px] border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#111722] p-7 sm:p-9 shadow-card">

          {/* Active Session Detected Banner (Prevents auto-redirect trap) */}
          {existingUser && (
            <div className="mb-6 p-4 rounded-[12px] bg-[#F0F7FF] dark:bg-[#162032] border border-[#DEEDFC] dark:border-[#1E293B] text-left space-y-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-[#0073E6] text-white flex items-center justify-center text-xs font-bold shrink-0">
                  <UserCheck className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-[#112C4D] dark:text-white truncate">
                    Currently signed in as {existingUser.name}
                  </p>
                  <p className="text-[11px] text-[#555555] dark:text-[#94A3B8] truncate">
                    {existingUser.email}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => triggerDynamicLaunch()}
                  className="flex-1 py-2 px-3 rounded-[8px] bg-[#0073E6] hover:bg-[#005CB8] text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-all shadow-xs cursor-pointer"
                >
                  <span>Continue to {destinationLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={handleSwitchAccount}
                  disabled={isSigningOutExisting}
                  className="py-2 px-3 rounded-[8px] border border-[#E2E8F0] dark:border-[#2D3748] bg-white dark:bg-[#111722] hover:bg-[#F8FAFC] dark:hover:bg-[#1A2333] text-xs font-semibold text-[#555555] dark:text-[#CBD5E1] transition-colors cursor-pointer"
                >
                  {isSigningOutExisting ? "Switching..." : "Switch Account"}
                </button>
              </div>
            </div>
          )}

          {/* Method Toggle */}
          <div role="tablist" aria-label="Login methods" className="grid grid-cols-2 p-1 mb-6 rounded-[9px] bg-[#F1F5F9] dark:bg-[#0B0E14] border border-[#E2E8F0] dark:border-[#1E293B]">
            <button
              type="button"
              role="tab"
              aria-selected={loginMode === "password"}
              onClick={() => { setLoginMode("password"); setError(null) }}
              className={`flex items-center justify-center gap-2 py-2 text-xs font-semibold transition-all rounded-[7px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0073E6] ${
                loginMode === "password"
                  ? "bg-white dark:bg-[#162032] text-[#0073E6] dark:text-white shadow-xs border border-[#E2E8F0] dark:border-white/10"
                  : "text-[#555555] dark:text-[#94A3B8] hover:text-[#112C4D] dark:hover:text-white bg-transparent"
              }`}
            >
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              Password
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={loginMode === "otp"}
              onClick={() => { setLoginMode("otp"); setError(null) }}
              className={`flex items-center justify-center gap-2 py-2 text-xs font-semibold transition-all rounded-[7px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0073E6] ${
                loginMode === "otp"
                  ? "bg-white dark:bg-[#162032] text-[#0073E6] dark:text-white shadow-xs border border-[#E2E8F0] dark:border-white/10"
                  : "text-[#555555] dark:text-[#94A3B8] hover:text-[#112C4D] dark:hover:text-white bg-transparent"
              }`}
            >
              <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />
              Email Code
            </button>
          </div>

          {/* Feedback Alerts */}
          {error && (
            <div role="alert" aria-live="assertive" className="mb-5 flex flex-col gap-2 bg-[#FFF1F0] dark:bg-[#D63500]/10 border border-[#FFCCC7] dark:border-[#D63500]/30 text-[#D63500] text-xs p-3.5 rounded-[9px]">
              <div className="flex items-start gap-2.5">
                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex-1 leading-relaxed">{error}</div>
              </div>
            </div>
          )}

          {resetSent && (
            <div role="status" aria-live="polite" className="mb-5 flex items-start gap-2.5 bg-[#F0F7FF] dark:bg-[#0073E6]/10 border border-[#DEEDFC] dark:border-[#0073E6]/30 text-[#0073E6] dark:text-[#60A5FA] text-xs p-3 rounded-[9px]">
              <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-[#0073E6] dark:text-[#60A5FA]" aria-hidden="true" />
              <div className="flex-1 leading-relaxed">
                Password recovery link sent. Check your email inbox.
              </div>
            </div>
          )}

          {/* Mode 1: Password Form */}
          {loginMode === "password" ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <input type="hidden" name="next" value={targetDest} />

              <div className="space-y-1.5">
                <label htmlFor="login-email" className="text-xs font-semibold text-[#112C4D] dark:text-white">Email Address</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#727272]" aria-hidden="true">
                    <Mail className="h-4 w-4" />
                  </div>
                  <input
                    id="login-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    className="w-full bg-[#F8FAFC] dark:bg-[#0B0E14] border border-[#E2E8F0] dark:border-[#1E293B] rounded-[9px] pl-9 pr-3 py-2 text-sm text-[#112C4D] dark:text-white placeholder:text-[#727272] focus:outline-none focus:border-[#0073E6] focus:ring-1 focus:ring-[#0073E6] transition-colors"
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label htmlFor="login-password" className="text-xs font-semibold text-[#112C4D] dark:text-white">Password</label>
                  <button
                    type="button"
                    onClick={handleForgotPassword}
                    disabled={isSendingReset}
                    className="text-[#0073E6] hover:underline text-xs transition-colors focus-visible:outline-none"
                  >
                    {isSendingReset ? "Sending..." : "Forgot password?"}
                  </button>
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#727272]" aria-hidden="true">
                    <Lock className="h-4 w-4" />
                  </div>
                  <input
                    id="login-password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    required
                    autoComplete="current-password"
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
              </div>

              <button
                type="submit"
                disabled={isLoading || isGoogleLoading}
                aria-busy={isLoading}
                className="w-full mt-5 py-2.5 rounded-[9px] bg-[#0073E6] hover:bg-[#005CB8] text-white text-xs font-semibold cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2 shadow-xs transition-all active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0073E6]"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>Signing in to Workspace...</span>
                  </>
                ) : (
                  <>
                    <span>Sign In to {destinationLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </>
                )}
              </button>
            </form>
          ) : (
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label htmlFor="otp-email" className="text-xs font-semibold text-[#112C4D] dark:text-white">Email Address</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#727272]" aria-hidden="true">
                    <Mail className="h-4 w-4" />
                  </div>
                  <input
                    id="otp-email"
                    type="email"
                    value={otpEmail}
                    onChange={(e) => { setOtpEmail(e.target.value); setError(null) }}
                    className="w-full bg-[#F8FAFC] dark:bg-[#0B0E14] border border-[#E2E8F0] dark:border-[#1E293B] rounded-[9px] pl-9 pr-3 py-2 text-sm text-[#112C4D] dark:text-white placeholder:text-[#727272] focus:outline-none focus:border-[#0073E6] focus:ring-1 focus:ring-[#0073E6] transition-colors"
                    placeholder="you@example.com"
                  />
                </div>
              </div>
              <p className="text-xs text-[#555555] dark:text-[#94A3B8] leading-relaxed">
                We will send a 6-digit login passcode directly to your email inbox.
              </p>
              <button
                type="button"
                onClick={handleSendOtp}
                disabled={isSendingOtp || isGoogleLoading}
                aria-busy={isSendingOtp}
                className="w-full mt-2 py-2.5 rounded-[9px] bg-[#0073E6] hover:bg-[#005CB8] text-white text-xs font-semibold cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2 shadow-xs transition-all active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0073E6]"
              >
                {isSendingOtp ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>Sending passcode...</span>
                  </>
                ) : (
                  <>
                    <span>Send Login Passcode</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </>
                )}
              </button>
            </div>
          )}

          {/* Divider */}
          <div className="relative my-6" aria-hidden="true">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#E2E8F0] dark:border-[#1E293B]" />
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="bg-white dark:bg-[#111722] px-3 text-[#727272]">or continue with</span>
            </div>
          </div>

          {/* Google SSO Button */}
          <button
            type="button"
            onClick={handleGoogleSignIn}
            disabled={isLoading || isGoogleLoading}
            aria-busy={isGoogleLoading}
            aria-label="Sign in with Google"
            className="w-full border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#162032] hover:bg-[#F8FAFC] dark:hover:bg-[#1B273F] text-[#112C4D] dark:text-white text-xs py-2.5 px-4 rounded-[9px] transition-colors flex items-center justify-center gap-2.5 disabled:opacity-50 cursor-pointer font-semibold shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0073E6]"
          >
            {isGoogleLoading ? (
              <Loader2 className="w-4 h-4 animate-spin text-[#0073E6]" />
            ) : (
              <>
                <svg className="w-4 h-4" viewBox="0 0 24 24">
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
          Don&apos;t have an account?{" "}
          <Link
            href={`/signup${targetDest !== "/dashboard" ? `?next=${encodeURIComponent(targetDest)}` : ""}`}
            className="text-[#0073E6] hover:underline font-semibold"
          >
            Create an account
          </Link>
        </p>
      </div>
    </main>
  )
}

export default function LoginPage() {
  return (
    <Suspense fallback={
      <main className="min-h-screen flex items-center justify-center bg-[#F8FAFC] dark:bg-[#0B0E14] text-[#112C4D] dark:text-white p-4">
        <Loader2 className="w-6 h-6 animate-spin text-[#0073E6]" />
      </main>
    }>
      <LoginForm />
    </Suspense>
  )
}
