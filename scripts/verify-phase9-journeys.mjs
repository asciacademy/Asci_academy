import { createRequire } from 'node:module'
import { mkdirSync } from 'node:fs'
import { join } from 'node:path'

const require = createRequire(import.meta.url)
const { chromium } = require('playwright')

const BASE_URL = process.env.BASE_URL || 'http://127.0.0.1:3199'
const OUT_DIR = process.env.OUT_DIR || join(process.cwd(), '.test-tmp', 'phase9-journeys')
const EXECUTABLE =
  process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE ||
  'C:\\Users\\mthej\\AppData\\Local\\ms-playwright\\chromium_headless_shell-1255\\chrome-headless-shell-win64\\chrome-headless-shell.exe'

mkdirSync(OUT_DIR, { recursive: true })

async function measureVitals(page, path) {
  await page.goto(`${BASE_URL}${path}`, { waitUntil: 'networkidle', timeout: 45000 })
  await page.waitForTimeout(1200)

  // Trigger a small interaction to capture INP if supported
  const firstInteractive = page.locator('button, a').first()
  if (await firstInteractive.count()) {
    await firstInteractive.hover().catch(() => {})
  }

  const metrics = await page.evaluate(async () => {
    const out = { lcp: null, cls: 0, inp: null, overflow: false, h1Count: 0, title: document.title }
    out.overflow = document.documentElement.scrollWidth > window.innerWidth + 1
    out.h1Count = document.querySelectorAll('h1').length

    // LCP
    try {
      const lcpEntries = performance.getEntriesByType('largest-contentful-paint')
      if (lcpEntries.length) {
        out.lcp = Math.round(lcpEntries[lcpEntries.length - 1].startTime)
      }
    } catch {}

    // CLS via buffered PerformanceObserver
    try {
      await new Promise((resolve) => {
        let settled = false
        const po = new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) {
            if (!entry.hadRecentInput) out.cls += entry.value
          }
        })
        po.observe({ type: 'layout-shift', buffered: true })
        setTimeout(() => {
          if (!settled) {
            settled = true
            po.disconnect()
            resolve()
          }
        }, 300)
      })
      out.cls = Number(out.cls.toFixed(4))
    } catch {}

    // INP / event timing if available
    try {
      const ev = performance.getEntriesByType('event')
      if (ev.length) {
        out.inp = Math.round(Math.max(...ev.map((e) => e.duration || 0)))
      }
    } catch {}

    return out
  })

  return metrics
}

async function main() {
  const results = {
    baseUrl: BASE_URL,
    health: null,
    headers: {},
    socialImages: {},
    authGuards: {},
    journeys: {},
    vitals390: {},
    errors: [],
  }

  // 1. Check /api/health, security headers, OG/Twitter images, sitemap, robots
  const homeRes = await fetch(`${BASE_URL}/`)
  for (const h of [
    'x-content-type-options',
    'x-frame-options',
    'referrer-policy',
    'permissions-policy',
    'strict-transport-security',
    'content-security-policy-report-only',
  ]) {
    results.headers[h] = homeRes.headers.get(h)
  }

  const healthRes = await fetch(`${BASE_URL}/api/health`)
  results.health = { status: healthRes.status, body: await healthRes.json() }

  for (const path of ['/opengraph-image', '/twitter-image', '/robots.txt', '/sitemap.xml']) {
    const r = await fetch(`${BASE_URL}${path}`)
    results.socialImages[path] = { status: r.status, contentType: r.headers.get('content-type') }
  }

  for (const path of ['/dashboard', '/studio', '/employer', '/admin', '/admin/payments', '/admin/audit-log', '/career/applications']) {
    const r = await fetch(`${BASE_URL}${path}`, { redirect: 'manual' })
    results.authGuards[path] = { status: r.status, location: r.headers.get('location') }
  }

  const browser = await chromium.launch({
    executablePath: EXECUTABLE,
    headless: true,
    args: ['--no-sandbox'],
  })

  try {
    // 2. Mobile 390px Core Web Vitals + ProblemSolver Run -> Console fix check
    const mobileCtx = await browser.newContext({ viewport: { width: 390, height: 844 } })
    const mobilePage = await mobileCtx.newPage()
    mobilePage.on('pageerror', (err) => results.errors.push(`mobile pageerror: ${err.message}`))

    for (const path of ['/', '/courses', '/practice/dsa']) {
      results.vitals390[path] = await measureVitals(mobilePage, path)
    }
    await mobilePage.goto(`${BASE_URL}/`, { waitUntil: 'networkidle' })
    await mobilePage.screenshot({ path: join(OUT_DIR, 'home-390.png'), fullPage: false })

    // Journey A: Signup form renders & validates
    await mobilePage.goto(`${BASE_URL}/auth/signup/student`, { waitUntil: 'networkidle' })
    const signupInputs = await mobilePage.locator('input[type="email"], input[type="password"]').count()
    results.journeys.signupForm = { status: 'ok', emailOrPasswordInputs: signupInputs }

    // Journey B: Courses -> Lesson reader
    await mobilePage.goto(`${BASE_URL}/courses`, { waitUntil: 'networkidle' })
    const firstCourseHref = await mobilePage.locator('a[href^="/courses/"]').first().getAttribute('href')
    results.journeys.coursesToDetail = { firstCourseHref }
    if (firstCourseHref) {
      await mobilePage.goto(`${BASE_URL}${firstCourseHref}`, { waitUntil: 'networkidle' })
      results.journeys.coursesToDetail.detailStatus = 'loaded'
      results.journeys.coursesToDetail.detailH1 = await mobilePage.locator('h1').first().textContent()
    }

    // Journey C: Tutorial lesson reader
    await mobilePage.goto(`${BASE_URL}/tutorials/python/values-and-names`, { waitUntil: 'networkidle' })
    results.journeys.tutorialLesson = {
      hasMain: (await mobilePage.locator('main').count()) >= 1,
      hasH1: (await mobilePage.locator('h1').count()) >= 1,
    }

    // Journey D: Solve a DSA problem on 390px + verify Run code switches to Console tab!
    await mobilePage.goto(`${BASE_URL}/practice/dsa/two-sum`, { waitUntil: 'networkidle' })
    await mobilePage.waitForTimeout(800)
    const runBtn = mobilePage.locator('button[aria-label="Run code"]').first()
    const runExists = (await runBtn.count()) > 0
    let consoleTabSelected = null
    let solverOverflow = false
    if (runExists) {
      await runBtn.click()
      await mobilePage.waitForTimeout(500)
      const consoleTab = mobilePage.locator('button[role="tab"]', { hasText: 'Console' })
      consoleTabSelected = await consoleTab.getAttribute('aria-selected')
      solverOverflow = await mobilePage.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1)
      await mobilePage.screenshot({ path: join(OUT_DIR, 'solver-after-run-390.png'), fullPage: false })
    }
    results.journeys.dsaMobileRunToConsole = { runExists, consoleTabSelected, solverOverflow }

    // Journey E: Certificate verification page (must NOT show fake hardcoded demo certificate)
    await mobilePage.goto(`${BASE_URL}/verify/NONEXISTENT-CODE-12345`, { waitUntil: 'networkidle' })
    const verifyText = (await mobilePage.locator('body').innerText()).slice(0, 1200)
    results.journeys.certificateVerify = {
      noFakeGravitBrand: !/Gravit Official Academic Registry/i.test(verifyText),
      showsHonestState: /not found|no verified|invalid|could not find|verify/i.test(verifyText),
    }

    // Journey F: Resume analyzer route (honest sample/warning or login redirect)
    const resumeRes = await mobilePage.goto(`${BASE_URL}/career/resume`, { waitUntil: 'networkidle' })
    results.journeys.resumePage = {
      status: resumeRes?.status(),
      finalUrl: mobilePage.url(),
    }

    await mobileCtx.close()
  } finally {
    await browser.close()
  }

  console.log(JSON.stringify(results, null, 2))
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
