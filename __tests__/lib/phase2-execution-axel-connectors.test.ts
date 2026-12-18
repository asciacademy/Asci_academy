import { afterEach, describe, expect, it, vi } from "vitest"
import { executeJavaOnServer } from "@/lib/execution/java-adapter"
import { executeUnifiedCode } from "@/lib/execution"
import { POST as javaExecuteRoute } from "@/app/api/execution/java/route"
import { GreenhouseCareerConnector } from "@/lib/intelligence/connectors/greenhouse-connector"
import { LeverCareerConnector } from "@/lib/intelligence/connectors/lever-connector"
import { MockTestConnector } from "@/lib/intelligence/connectors/mock-test-connector"
import { SourceRegistry } from "@/lib/intelligence/source-registry"

describe("Phase 2 — Java Server Adapter & Unified Execution Contract", () => {
  afterEach(() => {
    vi.restoreAllMocks()
    vi.unstubAllGlobals()
    vi.unstubAllEnvs()
  })

  it("returns unavailable when Java provider is disabled (default)", async () => {
    const res = await executeJavaOnServer(
      { code: 'class Main { public static void main(String[] args) { System.out.println("Hi"); } }' },
      { provider: "disabled" }
    )
    expect(res.status).toBe("unavailable")
    expect(res.language).toBe("java")
    expect(res.errorMessage).toContain("read-and-predict")
  })

  it("blocks public emkc.org Piston endpoint even if configured", async () => {
    const res = await executeJavaOnServer(
      { code: "class Main {}" },
      { provider: "self_hosted_piston", pistonUrl: "https://emkc.org/api/v2/piston/execute" }
    )
    expect(res.status).toBe("unavailable")
    expect(res.errorMessage).toContain("emkc.org")
  })

  it("maps self-hosted Piston success, failed, compile_error, runtime_error, and timeout", async () => {
    const mockFetch = vi.fn()
    mockFetch.mockResolvedValueOnce(
      new Response(JSON.stringify({ run: { code: 0, stdout: "42\n", stderr: "" } }), { status: 200 })
    )
    const ok = await executeJavaOnServer(
      { code: "class Main {}", expectedOutput: "42" },
      { provider: "self_hosted_piston", pistonUrl: "http://piston.internal:2000", fetchImpl: mockFetch }
    )
    expect(ok.status).toBe("passed")
    expect(ok.passedTests).toBe(1)

    mockFetch.mockResolvedValueOnce(
      new Response(JSON.stringify({ run: { code: 0, stdout: "99\n", stderr: "" } }), { status: 200 })
    )
    const wrong = await executeJavaOnServer(
      { code: "class Main {}", expectedOutput: "42" },
      { provider: "self_hosted_piston", pistonUrl: "http://piston.internal:2000", fetchImpl: mockFetch }
    )
    expect(wrong.status).toBe("failed")

    mockFetch.mockResolvedValueOnce(
      new Response(JSON.stringify({ compile: { code: 1, stderr: "Main.java:1: error: ';' expected" } }), { status: 200 })
    )
    const compileErr = await executeJavaOnServer(
      { code: "class Main {}" },
      { provider: "self_hosted_piston", pistonUrl: "http://piston.internal:2000", fetchImpl: mockFetch }
    )
    expect(compileErr.status).toBe("compile_error")

    mockFetch.mockResolvedValueOnce(
      new Response(JSON.stringify({ run: { code: 1, stderr: "Exception in thread main" } }), { status: 200 })
    )
    const runtimeErr = await executeJavaOnServer(
      { code: "class Main {}" },
      { provider: "self_hosted_piston", pistonUrl: "http://piston.internal:2000", fetchImpl: mockFetch }
    )
    expect(runtimeErr.status).toBe("runtime_error")

    mockFetch.mockResolvedValueOnce(
      new Response(JSON.stringify({ run: { code: null, signal: "SIGKILL", stdout: "", stderr: "" } }), { status: 200 })
    )
    const tle = await executeJavaOnServer(
      { code: "class Main {}" },
      { provider: "self_hosted_piston", pistonUrl: "http://piston.internal:2000", fetchImpl: mockFetch }
    )
    expect(tle.status).toBe("timeout")
  })

  it("maps hosted Judge0 statuses cleanly", async () => {
    const mockFetch = vi.fn().mockResolvedValueOnce(
      new Response(JSON.stringify({ status: { id: 3, description: "Accepted" }, stdout: "ok\n", time: "0.05", memory: 2048 }), { status: 200 })
    )
    const ok = await executeJavaOnServer(
      { code: "class Main {}", expectedOutput: "ok" },
      { provider: "hosted_judge", judge0Url: "https://judge0.example.com", judge0ApiKey: "k", fetchImpl: mockFetch }
    )
    expect(ok.status).toBe("passed")
    expect(ok.memoryMB).toBe(2)

    mockFetch.mockResolvedValueOnce(
      new Response(JSON.stringify({ status: { id: 6, description: "Compilation Error" }, compile_output: "bad syntax" }), { status: 200 })
    )
    const ce = await executeJavaOnServer(
      { code: "class Main {}" },
      { provider: "hosted_judge", judge0Url: "https://judge0.example.com", judge0ApiKey: "k", fetchImpl: mockFetch }
    )
    expect(ce.status).toBe("compile_error")
  })

  it("validates POST /api/execution/java and returns 503 unavailable when disabled", async () => {
    const badReq = new Request("http://localhost:3000/api/execution/java", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code: "" }),
    })
    const badRes = await javaExecuteRoute(badReq)
    expect(badRes.status).toBe(400)

    const validReq = new Request("http://localhost:3000/api/execution/java", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code: "class Main { public static void main(String[] a) {} }" }),
    })
    const validRes = await javaExecuteRoute(validReq)
    expect(validRes.status).toBe(503)
    const body = await validRes.json()
    expect(body.status).toBe("unavailable")
  })

  it("returns the same unavailable contract from executeUnifiedCode for unsupported languages", async () => {
    const res = await executeUnifiedCode({ language: "cobol", code: "DISPLAY 'HI'" })
    expect(res).toMatchObject({
      status: "unavailable",
      language: "cobol",
      passedTests: 0,
      runtimeMs: null,
      memoryMB: null,
    })
  })
})

describe("Phase 2 — Opportunity Connectors Error Propagation & Production Guard", () => {
  afterEach(() => {
    vi.restoreAllMocks()
    vi.unstubAllGlobals()
    vi.unstubAllEnvs()
  })

  it("GreenhouseCareerConnector propagates HTTP 500 instead of returning empty success", async () => {
    const fetchSpy = vi.fn().mockResolvedValue(new Response("Server Error", { status: 500, statusText: "Internal Server Error" }))
    vi.stubGlobal("fetch", fetchSpy)
    const errLog = vi.spyOn(console, "error").mockImplementation(() => {})

    const connector = new GreenhouseCareerConnector("acme-test-err", "Acme")
    await expect(connector.discover()).rejects.toThrow("HTTP 500")
    expect(errLog).toHaveBeenCalled()
  })

  it("LeverCareerConnector propagates HTTP 503 instead of returning empty success", async () => {
    const fetchSpy = vi.fn().mockResolvedValue(new Response("Unavailable", { status: 503, statusText: "Service Unavailable" }))
    vi.stubGlobal("fetch", fetchSpy)
    const errLog = vi.spyOn(console, "error").mockImplementation(() => {})

    const connector = new LeverCareerConnector("acme-lever-err", "Acme")
    await expect(connector.discover()).rejects.toThrow("HTTP 503")
    expect(errLog).toHaveBeenCalled()
  })

  it("blocks MockTestConnector execution and SourceRegistry registration in production", async () => {
    vi.stubEnv("NODE_ENV", "production")
    const errSpy = vi.spyOn(console, "error").mockImplementation(() => {})
    const mockConnector = new MockTestConnector({ id: "prod-blocked-mock" })

    await expect(mockConnector.discover()).rejects.toThrow("production")
    await expect(mockConnector.healthCheck()).resolves.toMatchObject({
      ok: false,
      status: "DOWN",
      message: expect.stringContaining("production"),
    })
    await expect(mockConnector.fetchDetails("https://mock.asci.academy/x")).resolves.toBeNull()
    expect(errSpy).toHaveBeenCalledWith(
      expect.stringContaining("FetchDetails error"),
      expect.stringContaining("production")
    )
    expect(() => SourceRegistry.getInstance().register(mockConnector)).toThrow("production")
  })
})
