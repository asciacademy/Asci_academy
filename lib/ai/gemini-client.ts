import { GoogleGenAI } from "@google/genai"

export const DEFAULT_GEMINI_MODEL = "gemini-3.5-flash-lite"

let aiClient: GoogleGenAI | null = null
let cachedKey: string | null = null

export function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim()
  if (!apiKey) {
    return null
  }

  if (!aiClient || cachedKey !== apiKey) {
    aiClient = new GoogleGenAI({ apiKey })
    cachedKey = apiKey
  }

  return aiClient
}

export function getGeminiModelName(): string {
  const configured = process.env.GEMINI_MODEL?.trim()
  return configured || DEFAULT_GEMINI_MODEL
}
