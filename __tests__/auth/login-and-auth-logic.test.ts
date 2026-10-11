import { describe, it, expect, vi, beforeEach } from "vitest"
import { login, signup, signInWithGoogle } from "@/app/actions/auth"

// Mock Supabase server client
const mockSignInWithPassword = vi.fn()
const mockSignUp = vi.fn()
const mockSignInWithOAuth = vi.fn()
const mockSignOut = vi.fn()

vi.mock("@/utils/supabase/server", () => ({
  createClient: vi.fn(async () => ({
    auth: {
      signInWithPassword: mockSignInWithPassword,
      signUp: mockSignUp,
      signInWithOAuth: mockSignInWithOAuth,
      signOut: mockSignOut,
    },
  })),
}))

vi.mock("next/navigation", () => ({
  redirect: vi.fn(),
}))

vi.mock("next/headers", () => ({
  headers: vi.fn(async () => ({
    get: vi.fn((key: string) => {
      if (key === "x-forwarded-for") return "127.0.0.1"
      if (key === "user-agent") return "Vitest/TestRunner"
      return null
    }),
  })),
  cookies: vi.fn(async () => ({
    getAll: vi.fn(() => []),
  })),
}))

vi.mock("next/cache", () => ({
  revalidatePath: vi.fn(),
}))

vi.mock("@/lib/mailer", () => ({
  sendMail: vi.fn(async () => {}),
  loginAlertEmail: vi.fn(() => ({})),
  signupWelcomeEmail: vi.fn(() => ({})),
}))

vi.mock("@/lib/utils", () => ({
  getSiteUrl: vi.fn(() => "http://localhost:3000"),
}))

describe("Universal Auth & Login Logic", () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe("login action redirection & security", () => {
    it("returns error when credentials are missing", async () => {
      const formData = new FormData()
      formData.set("email", "")
      formData.set("password", "")

      const res = await login(formData)
      expect(res.error).toBe("Email and password are required.")
    })

    it("defaults to /dashboard when next is not specified", async () => {
      mockSignInWithPassword.mockResolvedValueOnce({ error: null })
      const formData = new FormData()
      formData.set("email", "student@asci.dev")
      formData.set("password", "SecurePass123!")

      const res = await login(formData)
      expect(res.success).toBe(true)
      expect(res.redirectUrl).toBe("/dashboard")
    })

    it("preserves explicit next target parameter upon successful login", async () => {
      mockSignInWithPassword.mockResolvedValueOnce({ error: null })
      const formData = new FormData()
      formData.set("email", "student@asci.dev")
      formData.set("password", "SecurePass123!")
      formData.set("next", "/courses/system-design")

      const res = await login(formData)
      expect(res.success).toBe(true)
      expect(res.redirectUrl).toBe("/courses/system-design")
    })

    it("preserves redirect query parameter when next is omitted", async () => {
      mockSignInWithPassword.mockResolvedValueOnce({ error: null })
      const formData = new FormData()
      formData.set("email", "student@asci.dev")
      formData.set("password", "SecurePass123!")
      formData.set("redirect", "/career/resume-analyzer")

      const res = await login(formData)
      expect(res.success).toBe(true)
      expect(res.redirectUrl).toBe("/career/resume-analyzer")
    })

    it("prevents open redirect attacks (rejects external domains)", async () => {
      mockSignInWithPassword.mockResolvedValueOnce({ error: null })
      const formData = new FormData()
      formData.set("email", "student@asci.dev")
      formData.set("password", "SecurePass123!")
      formData.set("next", "https://attacker.com/steal-creds")

      const res = await login(formData)
      expect(res.success).toBe(true)
      expect(res.redirectUrl).toBe("/dashboard")
    })

    it("prevents protocol-relative open redirect attacks (//malicious.com)", async () => {
      mockSignInWithPassword.mockResolvedValueOnce({ error: null })
      const formData = new FormData()
      formData.set("email", "student@asci.dev")
      formData.set("password", "SecurePass123!")
      formData.set("next", "//malicious.com")

      const res = await login(formData)
      expect(res.success).toBe(true)
      expect(res.redirectUrl).toBe("/dashboard")
    })
  })

  describe("signup action destination preservation", () => {
    it("preserves next target when account requires email OTP confirmation", async () => {
      mockSignUp.mockResolvedValueOnce({
        data: { user: { id: "user-123", confirmed_at: null }, session: null },
        error: null,
      })

      const formData = new FormData()
      formData.set("name", "Alex Developer")
      formData.set("email", "alex@asci.dev")
      formData.set("password", "SecretPass123!")
      formData.set("next", "/career/goal-engine")

      const res = await signup(formData)
      expect(res.redirectUrl).toContain("/verify-otp")
      expect(res.redirectUrl).toContain("email=alex%40asci.dev")
      expect(res.redirectUrl).toContain("next=%2Fcareer%2Fgoal-engine")
    })

    it("preserves next target when account is immediately confirmed", async () => {
      mockSignUp.mockResolvedValueOnce({
        data: {
          user: { id: "user-123", confirmed_at: "2026-10-07T00:00:00Z" },
          session: { access_token: "tok" },
        },
        error: null,
      })

      const formData = new FormData()
      formData.set("name", "Alex Developer")
      formData.set("email", "alex@asci.dev")
      formData.set("password", "SecretPass123!")
      formData.set("next", "/courses/web3")

      const res = await signup(formData)
      expect(res.redirectUrl).toBe("/courses/web3")
    })
  })

  describe("Google OAuth sign in destination encoding", () => {
    it("encodes custom return destination safely into OAuth redirectTo", async () => {
      mockSignInWithOAuth.mockResolvedValueOnce({
        data: { url: "https://accounts.google.com/o/oauth2/auth" },
        error: null,
      })

      await signInWithGoogle("/career/resume-analyzer?tab=ats")

      expect(mockSignInWithOAuth).toHaveBeenCalledWith({
        provider: "google",
        options: {
          redirectTo: "http://localhost:3000/auth/callback?next=%2Fcareer%2Fresume-analyzer%3Ftab%3Dats",
          queryParams: {
            prompt: "select_account",
            access_type: "offline",
          },
        },
      })
    })

    it("sanitizes open-redirect targets in Google OAuth", async () => {
      mockSignInWithOAuth.mockResolvedValueOnce({
        data: { url: "https://accounts.google.com/o/oauth2/auth" },
        error: null,
      })

      await signInWithGoogle("https://evil.com/phishing")

      expect(mockSignInWithOAuth).toHaveBeenCalledWith({
        provider: "google",
        options: {
          redirectTo: "http://localhost:3000/auth/callback?next=%2Fdashboard",
          queryParams: {
            prompt: "select_account",
            access_type: "offline",
          },
        },
      })
    })
  })
})
