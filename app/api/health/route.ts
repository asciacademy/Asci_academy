import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

export const dynamic = 'force-dynamic'

function isConfigured(value: string | undefined): boolean {
  if (!value) return false
  const trimmed = value.trim()
  return trimmed.length > 0 && !trimmed.includes('placeholder') && !trimmed.includes('your-')
}

export async function GET() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim()
  const supabaseKey =
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim() ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim()

  const envChecks = {
    supabaseConfigured: isConfigured(supabaseUrl) && isConfigured(supabaseKey),
    razorpayConfigured:
      isConfigured(process.env.RAZORPAY_KEY_ID) &&
      isConfigured(process.env.RAZORPAY_KEY_SECRET) &&
      isConfigured(process.env.RAZORPAY_WEBHOOK_SECRET),
    geminiConfigured: isConfigured(process.env.GEMINI_API_KEY),
    cronSecretConfigured: isConfigured(process.env.CRON_SECRET),
    alertWebhookConfigured: isConfigured(process.env.ALERT_WEBHOOK_URL),
  }

  let dbStatus: 'ok' | 'unconfigured' | 'error' = 'unconfigured'
  let latencyMs: number | null = null

  if (envChecks.supabaseConfigured && supabaseUrl && supabaseKey) {
    const start = Date.now()
    try {
      const supabase = createClient(supabaseUrl, supabaseKey, {
        auth: { persistSession: false, autoRefreshToken: false },
      })
      const { error } = await supabase
        .from('courses')
        .select('id', { count: 'exact', head: true })
        .limit(1)
      latencyMs = Date.now() - start
      dbStatus = error ? 'error' : 'ok'
    } catch {
      latencyMs = Date.now() - start
      dbStatus = 'error'
    }
  }

  const healthy = dbStatus !== 'error'

  return NextResponse.json(
    {
      status: healthy ? 'ok' : 'degraded',
      timestamp: new Date().toISOString(),
      environment: process.env.VERCEL_ENV || process.env.NODE_ENV || 'development',
      checks: {
        database: { status: dbStatus, latencyMs },
        config: envChecks,
      },
    },
    { status: healthy ? 200 : 503 }
  )
}
