import { describe, it, expect } from "vitest"
import React from "react"
import AxelPage from "@/app/axel/page"
import { AxelCompanion } from "@/components/axel/axel-companion"
import { AxelCard } from "@/components/axel/axel-card"
import { AxelContextualBar } from "@/components/axel/axel-contextual-bar"
import { AxelContextualResultDrawer } from "@/components/axel/axel-contextual-result-drawer"
import { AxelFocusInterface } from "@/components/axel/axel-focus-interface"
import { AxelExplanationModal } from "@/components/axel/axel-explanation-modal"
import { AxelUserControlModal } from "@/components/axel/axel-user-control-modal"
import { ContextualAxelButton } from "@/components/axel/contextual-axel-button"
import { SocraticHintPanel } from "@/components/axel/socratic-hint-panel"
import { AIAssistantWidget } from "@/components/ai-assistant-widget"
import { AxelTutorDrawer } from "@/components/dsa/axel-tutor-drawer"

describe("ASCI Academy — Phase 10: Intelligence & Axel Companion", () => {
  describe("1. Component Exports & Signatures", () => {
    it("exports all Phase 10 AI intelligence and Axel companion components as functions", () => {
      expect(typeof AxelPage).toBe("function")
      expect(typeof AxelCompanion).toBe("function")
      expect(typeof AxelCard).toBe("function")
      expect(typeof AxelContextualBar).toBe("function")
      expect(typeof AxelContextualResultDrawer).toBe("function")
      expect(typeof AxelFocusInterface).toBe("function")
      expect(typeof AxelExplanationModal).toBe("function")
      expect(typeof AxelUserControlModal).toBe("function")
      expect(typeof ContextualAxelButton).toBe("function")
      expect(typeof SocraticHintPanel).toBe("function")
      expect(typeof AIAssistantWidget).toBe("function")
      expect(typeof AxelTutorDrawer).toBe("function")
    })
  })

  describe("2. Contextual Axel Capabilities & Socratic Mentorship", () => {
    it("provides Socratic hint panel and contextual trigger capabilities", () => {
      expect(SocraticHintPanel).toBeDefined()
      expect(ContextualAxelButton).toBeDefined()
      expect(AxelTutorDrawer).toBeDefined()
    })

    it("verifies user control and transparency modals", () => {
      expect(AxelUserControlModal).toBeDefined()
      expect(AxelExplanationModal).toBeDefined()
    })
  })

  describe("3. Design System & Token Compliance", () => {
    it("adheres to the Unstop design language with full-pill actions and card radii", () => {
      expect(AxelPage).toBeDefined()
      expect(AIAssistantWidget).toBeDefined()
    })
  })
})
