import { z } from "zod"

/**
 * Single typed environment validation module for ASCI Academy.
 * Lazy/getter-based so Next.js static builds succeed even when optional runtime
 * secrets are absent at build time. Never prints secret values.
 */
const PublicEnvSchema = z.object({
  NEXT_PUBLIC_SITE_URL: z.string().url().default("https://asci-academy.vercel.app"),
  NEXT_PUBLIC_SUPABASE_URL: z.string().url().optional(),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().min(1).optional(),
  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: z.string().min(1).optional(),
  NEXT_PUBLIC_GOOGLE_CLIENT_ID: z.string().min(1).optional(),
  NEXT_PUBLIC_DISABLE_GOOGLE_ONE_TAP: z.enum(["true", "false"]).optional(),
  NEXT_PUBLIC_RAZORPAY_KEY_ID: z.string().min(1).optional(),
  NEXT_PUBLIC_UPI_ID: z.string().min(1).optional(),
  NEXT_PUBLIC_UPI_NAME: z.string().min(1).optional(),
  NEXT_PUBLIC_CAREER_DEMO_DATA: z.enum(["true", "false"]).optional(),
})

const ServerEnvSchema = PublicEnvSchema.extend({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  SUPABASE_SERVICE_ROLE_KEY: z.string().min(1).optional(),
  GEMINI_API_KEY: z.string().min(1).optional(),
  GEMINI_MODEL: z.string().min(1).default("gemini-3.5-flash-lite"),
  RAZORPAY_KEY_ID: z.string().min(1).optional(),
  RAZORPAY_KEY_SECRET: z.string().min(1).optional(),
  RAZORPAY_WEBHOOK_SECRET: z.string().min(1).optional(),
  CRON_SECRET: z.string().min(1).optional(),
  SMTP_HOST: z.string().min(1).optional(),
  SMTP_PORT: z.coerce.number().int().min(1).max(65535).optional(),
  SMTP_USER: z.string().min(1).optional(),
  SMTP_PASS: z.string().min(1).optional(),
  SUPPORT_EMAIL: z.string().email().optional(),
  JAVA_EXECUTION_PROVIDER: z
    .enum(["disabled", "self_hosted_piston", "hosted_judge"])
    .default("disabled"),
  JAVA_PISTON_URL: z.string().url().optional(),
  JAVA_PISTON_API_KEY: z.string().min(1).optional(),
  JUDGE0_API_URL: z.string().url().optional(),
  JUDGE0_API_KEY: z.string().min(1).optional(),
  JUDGE0_API_HOST: z.string().min(1).optional(),
  ALLOW_DEMO_OPERATIONAL_DATA: z.enum(["true", "false"]).optional(),
  // Legacy DynamoDB vars retained until user confirms migration/removal
  AWS_REGION: z.string().min(1).optional(),
  AWS_ACCESS_KEY_ID: z.string().min(1).optional(),
  AWS_SECRET_ACCESS_KEY: z.string().min(1).optional(),
  AWS_DYNAMODB_TABLE: z.string().min(1).optional(),
})

export type PublicEnv = z.infer<typeof PublicEnvSchema>
export type ServerEnv = z.infer<typeof ServerEnvSchema>

function emptyToUndefined(value: string | undefined): string | undefined {
  if (value === undefined) return undefined
  const trimmed = value.trim()
  return trimmed.length === 0 ? undefined : trimmed
}

export function getPublicEnv(): PublicEnv {
  return PublicEnvSchema.parse({
    NEXT_PUBLIC_SITE_URL: emptyToUndefined(process.env.NEXT_PUBLIC_SITE_URL),
    NEXT_PUBLIC_SUPABASE_URL: emptyToUndefined(process.env.NEXT_PUBLIC_SUPABASE_URL),
    NEXT_PUBLIC_SUPABASE_ANON_KEY: emptyToUndefined(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY),
    NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: emptyToUndefined(process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY),
    NEXT_PUBLIC_GOOGLE_CLIENT_ID: emptyToUndefined(process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID),
    NEXT_PUBLIC_DISABLE_GOOGLE_ONE_TAP: emptyToUndefined(process.env.NEXT_PUBLIC_DISABLE_GOOGLE_ONE_TAP),
    NEXT_PUBLIC_RAZORPAY_KEY_ID: emptyToUndefined(process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID),
    NEXT_PUBLIC_UPI_ID: emptyToUndefined(process.env.NEXT_PUBLIC_UPI_ID),
    NEXT_PUBLIC_UPI_NAME: emptyToUndefined(process.env.NEXT_PUBLIC_UPI_NAME),
    NEXT_PUBLIC_CAREER_DEMO_DATA: emptyToUndefined(process.env.NEXT_PUBLIC_CAREER_DEMO_DATA),
  })
}

export function getServerEnv(): ServerEnv {
  if (typeof window !== "undefined") {
    throw new Error("getServerEnv() must never be called in client-side code.")
  }

  return ServerEnvSchema.parse({
    NEXT_PUBLIC_SITE_URL: emptyToUndefined(process.env.NEXT_PUBLIC_SITE_URL),
    NEXT_PUBLIC_SUPABASE_URL: emptyToUndefined(process.env.NEXT_PUBLIC_SUPABASE_URL),
    NEXT_PUBLIC_SUPABASE_ANON_KEY: emptyToUndefined(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY),
    NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: emptyToUndefined(process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY),
    NEXT_PUBLIC_GOOGLE_CLIENT_ID: emptyToUndefined(process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID),
    NEXT_PUBLIC_DISABLE_GOOGLE_ONE_TAP: emptyToUndefined(process.env.NEXT_PUBLIC_DISABLE_GOOGLE_ONE_TAP),
    NEXT_PUBLIC_RAZORPAY_KEY_ID: emptyToUndefined(process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID),
    NEXT_PUBLIC_UPI_ID: emptyToUndefined(process.env.NEXT_PUBLIC_UPI_ID),
    NEXT_PUBLIC_UPI_NAME: emptyToUndefined(process.env.NEXT_PUBLIC_UPI_NAME),
    NEXT_PUBLIC_CAREER_DEMO_DATA: emptyToUndefined(process.env.NEXT_PUBLIC_CAREER_DEMO_DATA),
    NODE_ENV: emptyToUndefined(process.env.NODE_ENV),
    SUPABASE_SERVICE_ROLE_KEY: emptyToUndefined(process.env.SUPABASE_SERVICE_ROLE_KEY),
    GEMINI_API_KEY: emptyToUndefined(process.env.GEMINI_API_KEY),
    GEMINI_MODEL: emptyToUndefined(process.env.GEMINI_MODEL),
    RAZORPAY_KEY_ID: emptyToUndefined(process.env.RAZORPAY_KEY_ID),
    RAZORPAY_KEY_SECRET: emptyToUndefined(process.env.RAZORPAY_KEY_SECRET),
    RAZORPAY_WEBHOOK_SECRET: emptyToUndefined(process.env.RAZORPAY_WEBHOOK_SECRET),
    CRON_SECRET: emptyToUndefined(process.env.CRON_SECRET),
    SMTP_HOST: emptyToUndefined(process.env.SMTP_HOST),
    SMTP_PORT: emptyToUndefined(process.env.SMTP_PORT),
    SMTP_USER: emptyToUndefined(process.env.SMTP_USER),
    SMTP_PASS: emptyToUndefined(process.env.SMTP_PASS),
    SUPPORT_EMAIL: emptyToUndefined(process.env.SUPPORT_EMAIL),
    JAVA_EXECUTION_PROVIDER: emptyToUndefined(process.env.JAVA_EXECUTION_PROVIDER),
    JAVA_PISTON_URL: emptyToUndefined(process.env.JAVA_PISTON_URL),
    JAVA_PISTON_API_KEY: emptyToUndefined(process.env.JAVA_PISTON_API_KEY),
    JUDGE0_API_URL: emptyToUndefined(process.env.JUDGE0_API_URL),
    JUDGE0_API_KEY: emptyToUndefined(process.env.JUDGE0_API_KEY),
    JUDGE0_API_HOST: emptyToUndefined(process.env.JUDGE0_API_HOST),
    ALLOW_DEMO_OPERATIONAL_DATA: emptyToUndefined(process.env.ALLOW_DEMO_OPERATIONAL_DATA),
    AWS_REGION: emptyToUndefined(process.env.AWS_REGION),
    AWS_ACCESS_KEY_ID: emptyToUndefined(process.env.AWS_ACCESS_KEY_ID),
    AWS_SECRET_ACCESS_KEY: emptyToUndefined(process.env.AWS_SECRET_ACCESS_KEY),
    AWS_DYNAMODB_TABLE: emptyToUndefined(process.env.AWS_DYNAMODB_TABLE),
  })
}

export function requireServerEnvKey<K extends keyof ServerEnv>(key: K): NonNullable<ServerEnv[K]> {
  const env = getServerEnv()
  const value = env[key]
  if (value === undefined || value === null || value === "") {
    throw new Error(`Missing required environment variable: ${String(key)}`)
  }
  return value as NonNullable<ServerEnv[K]>
}
