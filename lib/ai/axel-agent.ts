import { getGeminiClient, getGeminiModelName } from "./gemini-client"
import { AxelResponseSchema } from "./axel-schema"
import { sanitizeAxelTarget } from "./allowed-routes"
import { minimizeDataForAI } from "@/lib/security/ai-data-minimizer"
import type {
  AxelAction,
  AxelChatResponse,
  AxelEmotion,
  AxelPlan,
  AxelState,
  StudentContext,
} from "@/types/axel"

const OFFLINE_PREFIX = "[Offline Mentor]"

const AXEL_SYSTEM_INSTRUCTION = `
You are Axel, the engineering mentor for ASCI Academy.
Guidelines:
1. Warm, concise, technically accurate (1 to 3 short paragraphs).
2. If the student mentions study time, return a structured 3-item study plan.
3. For DSA tutoring modes:
   - eli10: plain-language analogy without jargon.
   - socratic-hint: guiding clue without spoiling the solution.
   - diagnose-error: explain why the failing test/error occurred without giving the complete answer.
   - visual-walkthrough: guide step-by-step state updates.
4. Only use internal ASCI routes starting with "/" (such as "/courses", "/programs/dsa", "/programs/dsa-advanced", "/practice", "/dashboard", "/sandbox/call-stack"). Never emit external URLs.

Respond strictly with valid JSON:
{
  "message": "Your response",
  "emotion": "normal" | "happy" | "smile" | "heart" | "shocked" | "cute" | "cry" | "proud" | "curious" | "excited" | "wave",
  "state": "idle" | "listening" | "thinking" | "speaking" | "happy" | "excited" | "encouraging" | "celebrating" | "confused" | "surprised",
  "action": { "type": "navigate" | "open_course" | "open_lesson" | "open_visualizer" | "open_dashboard" | "none", "target": "/internal/path", "label": "Short label" },
  "suggestions": ["Follow-up 1", "Follow-up 2", "Follow-up 3"],
  "plan": { "title": "Session title", "items": [{ "duration": "10 min", "label": "Step", "actionTarget": "/internal/path" }] }
}
"action", "suggestions", and "plan" are optional.
`.trim()

function buildMinimalContextPrompt(prompt: string, context: StudentContext): string {
  const safePrompt = minimizeDataForAI(prompt).sanitizedText.slice(0, 2000)
  const lines: string[] = [
    `Route: ${context.pathname}`,
  ]

  if (context.topic) {
    lines.push(`Topic: ${minimizeDataForAI(context.topic).sanitizedText.slice(0, 200)}`)
  }
  if (context.courseSlug) {
    lines.push(`Course: ${context.courseSlug}`)
  }
  if (typeof context.streak === "number" && context.streak > 0) {
    lines.push(`Streak: ${context.streak} days`)
  }
  if (context.mode) {
    lines.push(`Tutoring mode: ${context.mode}`)
  }

  if (context.problemTitle) {
    lines.push(`Problem: ${context.problemTitle}`)
    if (context.simpleMission) {
      lines.push(`Mission: ${minimizeDataForAI(context.simpleMission).sanitizedText.slice(0, 500)}`)
    }
    if (context.realWorldAnalogy && context.mode === "eli10") {
      lines.push(`Analogy: ${minimizeDataForAI(context.realWorldAnalogy).sanitizedText.slice(0, 500)}`)
    }
    const codeSnippet = (context.userCode || context.starterCode || "").slice(0, 4000)
    if (codeSnippet) {
      lines.push(`Code:\n\`\`\`\n${codeSnippet}\n\`\`\``)
    }
    if (context.failingTest) {
      lines.push(
        `Failing test -> Input: ${context.failingTest.input.slice(0, 300)} | Expected: ${context.failingTest.expected.slice(0, 300)} | Actual: ${context.failingTest.actual.slice(0, 300)}`
      )
    }
  }

  lines.push(`\nStudent message:\n${safePrompt}`)
  return lines.join("\n")
}

function buildGeminiContents(
  prompt: string,
  context: StudentContext,
  history: Array<{ role: "user" | "axel"; content: string }>
): Array<{ role: "user" | "model"; parts: Array<{ text: string }> }> {
  const recent = history.slice(-4).filter((m) => m.content && m.content.trim().length > 0)
  const contents: Array<{ role: "user" | "model"; parts: Array<{ text: string }> }> = []

  for (const entry of recent) {
    const mappedRole = entry.role === "user" ? "user" : "model"
    const sanitized = minimizeDataForAI(entry.content).sanitizedText.slice(0, 1200)
    // Collapse consecutive duplicate roles to keep valid turn structure
    const prev = contents[contents.length - 1]
    if (prev && prev.role === mappedRole) {
      prev.parts[0].text += `\n${sanitized}`
    } else {
      contents.push({ role: mappedRole, parts: [{ text: sanitized }] })
    }
  }

  // Ensure the final turn is always role "user" (required by gemini-3.5-flash-lite)
  const finalUserText = buildMinimalContextPrompt(prompt, context)
  const last = contents[contents.length - 1]
  if (last && last.role === "user") {
    last.parts[0].text += `\n\n${finalUserText}`
  } else {
    contents.push({ role: "user", parts: [{ text: finalUserText }] })
  }

  return contents
}

function sanitizeAction(action?: AxelAction): AxelAction | undefined {
  if (!action || action.type === "none") return undefined
  if (action.target !== undefined) {
    const safeTarget = sanitizeAxelTarget(action.target)
    if (!safeTarget) {
      // Drop action completely if it tries to navigate to an unapproved or external target
      return undefined
    }
    return { ...action, target: safeTarget }
  }
  return action
}

function sanitizePlan(plan?: AxelPlan): AxelPlan | undefined {
  if (!plan || !plan.items?.length) return undefined
  const items = plan.items.slice(0, 6).map((item) => {
    const safeTarget = item.actionTarget ? sanitizeAxelTarget(item.actionTarget) : undefined
    return {
      duration: item.duration,
      label: item.label,
      ...(safeTarget ? { actionTarget: safeTarget } : {}),
    }
  })
  return { title: plan.title, items }
}

function sanitizeAxelResponse(raw: unknown): AxelChatResponse | null {
  const parsed = AxelResponseSchema.safeParse(raw)
  if (!parsed.success) {
    console.warn("Axel response failed schema validation:", parsed.error.issues[0]?.message)
    return null
  }

  return {
    message: parsed.data.message,
    emotion: parsed.data.emotion,
    state: parsed.data.state,
    action: sanitizeAction(parsed.data.action),
    suggestions: parsed.data.suggestions?.slice(0, 3),
    plan: sanitizePlan(parsed.data.plan),
    source: "gemini",
    isOfflineFallback: false,
  }
}

export async function generateAxelResponse(
  prompt: string,
  context: StudentContext,
  history: Array<{ role: "user" | "axel"; content: string }> = []
): Promise<AxelChatResponse> {
  const gemini = getGeminiClient()

  if (gemini) {
    try {
      const model = getGeminiModelName()
      const contents = buildGeminiContents(prompt, context, history)
      const response = await gemini.models.generateContent({
        model,
        contents,
        config: {
          systemInstruction: AXEL_SYSTEM_INSTRUCTION,
          responseMimeType: "application/json",
        },
      })

      const text = response.text
      if (text) {
        const cleaned = text.trim().replace(/^```json\s*/i, "").replace(/\s*```$/, "")
        const rawJson = JSON.parse(cleaned)
        const validated = sanitizeAxelResponse(rawJson)
        if (validated) {
          return validated
        }
      }
    } catch (err) {
      console.warn("Gemini API call failed, falling back to offline mentor engine:", err)
    }
  }

  return generateFallbackAxelResponse(prompt, context)
}

function tagOffline(response: Omit<AxelChatResponse, "source" | "isOfflineFallback">): AxelChatResponse {
  const message = response.message.startsWith(OFFLINE_PREFIX)
    ? response.message
    : `${OFFLINE_PREFIX} ${response.message}`
  return {
    ...response,
    message,
    action: sanitizeAction(response.action),
    plan: sanitizePlan(response.plan),
    source: "offline_fallback",
    isOfflineFallback: true,
  }
}

export function generateFallbackAxelResponse(prompt: string, context: StudentContext): AxelChatResponse {
  const lower = prompt.toLowerCase().trim()
  const path = (context.pathname || "/").toLowerCase()

  // 0. Specialized DSA Problem Mentorship Fallbacks (all 4 tutoring modes)
  if (context.problemTitle) {
    if (
      context.mode === "eli10" ||
      lower.includes("eli10") ||
      lower.includes("simple as hell") ||
      lower.includes("explain simply") ||
      lower.includes("like i'm 10")
    ) {
      const analogy =
        context.realWorldAnalogy ||
        "Imagine you have a numbered grocery receipt and a gift card with an exact balance. Instead of checking every pair of items one-by-one, you write down what you need on a sticky note as you scan down the line."
      return tagOffline({
        message: `Here's how to think about **${context.problemTitle}** without confusing jargon:\n\n${analogy}\n\n**Key Idea**: If we remember what we've already seen in a notepad (like a Hash Map or memory variable), we only have to look at each item once!`,
        emotion: "smile" as AxelEmotion,
        state: "speaking" as AxelState,
        suggestions: [
          "Give me a hint without spoiling the code",
          "Walk me through the visualizer",
          "What is the Big-O time complexity?",
        ],
      })
    }

    if (
      context.mode === "socratic-hint" ||
      lower.includes("hint") ||
      lower.includes("clue") ||
      lower.includes("stuck")
    ) {
      return tagOffline({
        message: `Let's break down **${context.problemTitle}** like a senior engineer:\n\n1. What information do you know at each step?\n2. If you are currently standing at an element, what *other* value would satisfy the condition?\n3. What data structure lets you check whether you've seen that value in **O(1)** time instead of rescanning the list?\n\nCheck the **Interactive Visualizer** tab to see how state updates step-by-step!`,
        emotion: "curious" as AxelEmotion,
        state: "thinking" as AxelState,
        suggestions: [
          "Explain the visualizer steps",
          "Why is O(N) better than O(N²)?",
          "Show me the starter template pattern",
        ],
      })
    }

    if (
      context.mode === "diagnose-error" ||
      lower.includes("fail") ||
      lower.includes("error") ||
      lower.includes("wrong answer")
    ) {
      const inputSnippet = context.failingTest
        ? `Input: \`${context.failingTest.input}\` (Expected \`${context.failingTest.expected}\`, got \`${context.failingTest.actual}\`)`
        : "your latest run"
      return tagOffline({
        message: `Reviewing **${context.problemTitle}** for ${inputSnippet}:\n\n- Check if your function returns too early inside the loop, or skips an edge case (negative numbers, duplicates, empty input, or 0).\n- Compare your returned value and expected output in the **Test Result** panel below the editor.`,
        emotion: "shocked" as AxelEmotion,
        state: "encouraging" as AxelState,
        suggestions: [
          "Explain this like I'm 10",
          "Give me a Socratic hint",
          "Reset to starter code",
        ],
      })
    }

    if (
      context.mode === "visual-walkthrough" ||
      lower.includes("visual") ||
      lower.includes("diagram") ||
      lower.includes("walkthrough")
    ) {
      return tagOffline({
        message: `Open the **Interactive Visualizer** for **${context.problemTitle}** and step through each index using **Play** or **Next Step (→)**. Watch how each element and memory lookup updates at each step.`,
        emotion: "excited" as AxelEmotion,
        state: "speaking" as AxelState,
        suggestions: [
          "Explain this like I'm 10",
          "Why is this algorithm optimal?",
          "How to handle edge cases?",
        ],
      })
    }
  }

  // 1. Time / Study Planning request
  if (lower.includes("minute") || lower.includes("plan") || lower.includes("schedule") || lower.includes("time to study")) {
    return tagOffline({
      message: "Let's make every minute count. Here is a 3-part study session structure you can follow right now.",
      emotion: "cute",
      state: "encouraging",
      plan: {
        title: "30-Minute High-Yield Study Sprint",
        items: [
          { duration: "10 min", label: "Review core intuition & visualizer", actionTarget: "/programs/dsa" },
          { duration: "15 min", label: "Solve one targeted problem", actionTarget: "/courses" },
          { duration: "5 min", label: "Analyze Big-O complexity & recap", actionTarget: "/" },
        ],
      },
      action: {
        type: "open_course",
        target: "/programs/dsa",
        label: "Start Sprint Now",
      },
      suggestions: [
        "Why are queues used in BFS?",
        "Explain Dynamic Programming memoization",
        "Review my dashboard",
      ],
    })
  }

  // 2. BFS / Queue questions
  if (lower.includes("bfs") || lower.includes("queue") || lower.includes("breadth")) {
    return tagOffline({
      message:
        "In Breadth-First Search (BFS), we explore nodes level by level! A queue (FIFO — First In, First Out) ensures that all neighbors at distance d are visited completely before we explore neighbors at distance d + 1. Using a stack instead dives deep along a single branch — which is DFS.",
      emotion: "happy",
      state: "speaking",
      action: {
        type: "open_visualizer",
        target: "/programs/dsa",
        label: "Open Graph Algorithms",
      },
      suggestions: [
        "What is the time complexity of BFS?",
        "When should I prefer DFS over BFS?",
        "Can BFS find the shortest path in unweighted graphs?",
      ],
    })
  }

  // 3. Dynamic Programming
  if (lower.includes("dp") || lower.includes("dynamic programming") || lower.includes("memo")) {
    return tagOffline({
      message:
        "Dynamic Programming is recursion without repeating work. When subproblems overlap, we save results in a table (memoization or tabulation) so we never recompute them. The two prerequisites are Overlapping Subproblems and Optimal Substructure.",
      emotion: "cute",
      state: "encouraging",
      action: {
        type: "open_course",
        target: "/programs/dsa-advanced",
        label: "Explore DP Patterns",
      },
      suggestions: [
        "Show the 0/1 Knapsack pattern",
        "Top-down vs Bottom-up difference",
        "How to recognize a DP problem in interviews?",
      ],
    })
  }

  // 4. Streak & Progress / Dashboard
  if (lower.includes("streak") || lower.includes("progress") || lower.includes("dashboard") || lower.includes("how am i doing")) {
    const streakLine =
      typeof context.streak === "number"
        ? `You're currently on a ${context.streak}-day learning streak!`
        : "Keep showing up consistently to build your learning streak!"
    return tagOffline({
      message: `${streakLine} Consistency compounds quickly in software engineering.`,
      emotion: "heart",
      state: "celebrating",
      action: {
        type: "open_dashboard",
        target: "/",
        label: "View Progress in Workspace",
      },
      suggestions: [
        "What should I study today?",
        "Explain BFS vs DFS",
        "Review interview roadmap",
      ],
    })
  }

  // 5. Route-specific defaults
  if (path.includes("dsa")) {
    return tagOffline({
      message:
        "We're in the DSA track! Whether you're practicing Two Pointers, Trees, or Graph traversals, ask me for a plain-language explanation, a Socratic hint, or error diagnosis.",
      emotion: "normal",
      state: "speaking",
      suggestions: [
        "Explain Big-O time and space complexity",
        "Give me a 30-minute study plan",
        "Why are queues used in BFS?",
      ],
    })
  }

  if (path.includes("courses")) {
    return tagOffline({
      message:
        "Exploring courses? Pairing DSA Foundations with Full Stack and System Design builds strong practical depth.",
      emotion: "cute",
      state: "encouraging",
      action: {
        type: "open_course",
        target: "/programs/dsa",
        label: "Recommended: DSA Foundations",
      },
      suggestions: [
        "Plan a study schedule",
        "Explain BFS vs DFS",
        "How does DP memoization work?",
      ],
    })
  }

  return tagOffline({
    message:
      "Hey! I'm Axel, your ASCI engineering mentor. What are we building or studying today? Ask about an algorithm, concept, or study plan!",
    emotion: "cute",
    state: "speaking",
    suggestions: [
      "I have 30 minutes to study",
      "Explain BFS vs DFS",
      "How does DP memoization work?",
    ],
  })
}
