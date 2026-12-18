import { z } from "zod"

export const AxelEmotionSchema = z.enum([
  "normal",
  "happy",
  "smile",
  "heart",
  "shocked",
  "cute",
  "cry",
  "proud",
  "curious",
  "excited",
  "wave",
])

export const AxelStateSchema = z.enum([
  "idle",
  "listening",
  "thinking",
  "speaking",
  "happy",
  "excited",
  "encouraging",
  "celebrating",
  "confused",
  "surprised",
])

export const AxelActionSchema = z.object({
  type: z.enum([
    "navigate",
    "open_course",
    "open_lesson",
    "open_visualizer",
    "open_dashboard",
    "none",
  ]),
  target: z.string().max(300).optional(),
  label: z.string().max(120).optional(),
})

export const AxelPlanItemSchema = z.object({
  duration: z.string().max(60),
  label: z.string().max(200),
  actionTarget: z.string().max(300).optional(),
})

export const AxelPlanSchema = z.object({
  title: z.string().max(150),
  items: z.array(AxelPlanItemSchema).min(1).max(6),
})

export const AxelResponseSchema = z.object({
  message: z.string().trim().min(1).max(4000),
  emotion: AxelEmotionSchema.catch("normal"),
  state: AxelStateSchema.catch("speaking"),
  action: AxelActionSchema.optional(),
  suggestions: z.array(z.string().trim().min(1).max(160)).max(5).optional(),
  plan: AxelPlanSchema.optional(),
})

export type ValidatedAxelResponse = z.infer<typeof AxelResponseSchema>
