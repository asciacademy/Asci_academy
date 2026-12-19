import { describe, it, expect } from "vitest"
import React from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { ASCI_TOKENS } from "@/lib/design-system/tokens"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Typography } from "@/components/design-system/typography"

describe("PHASE 1: Master Design System Tokens & Primitives Verification", () => {
  /* ==========================================================================
     1. COLOR FOUNDATION (design.md Section 3)
     ========================================================================== */
  describe("1. Color Foundation", () => {
    it("Primary color is strictly Action Blue #0073E6", () => {
      expect(ASCI_TOKENS.colors.primary.base).toBe("#0073E6")
      expect(ASCI_TOKENS.colors.primary.hover).toBe("#005CB8")
      expect(ASCI_TOKENS.colors.primary.container).toBe("#DEEDFC")
    })

    it("Base canvas is Desktop #DEEDFC and Mobile #FFFFFF", () => {
      expect(ASCI_TOKENS.colors.surface.canvasDesktop).toBe("#DEEDFC")
      expect(ASCI_TOKENS.colors.surface.canvasMobile).toBe("#FFFFFF")
      expect(ASCI_TOKENS.colors.surface.surface).toBe("#FFFFFF")
    })

    it("Text colors are #383838 (Primary) and #757575 (Muted)", () => {
      expect(ASCI_TOKENS.colors.text.primary).toBe("#383838")
      expect(ASCI_TOKENS.colors.text.muted).toBe("#757575")
    })

    it("Secondary gold is strictly #FFDD66 (Highlights, Free badges, celebrations only)", () => {
      expect(ASCI_TOKENS.colors.accents.gold.base).toBe("#FFDD66")
    })

    it("Tertiary green is strictly #05C165 (Success, verified, online, completed)", () => {
      expect(ASCI_TOKENS.colors.accents.green.base).toBe("#05C165")
    })

    it("Warning is strictly #F6B10A (Medium difficulty, caution, Axel shocked)", () => {
      expect(ASCI_TOKENS.colors.accents.warning.base).toBe("#F6B10A")
    })

    it("Error is strictly #D63500 (Validation errors, destructive, urgent deadlines)", () => {
      expect(ASCI_TOKENS.colors.accents.error.base).toBe("#D63500")
    })
  })

  /* ==========================================================================
     2. SPACING SYSTEM (design.md Section 5)
     ========================================================================== */
  describe("2. Spacing System (8px-based)", () => {
    it("Enforces 8px-based spacing tokens with primary values 4, 12, 24, 40, 64px", () => {
      expect(ASCI_TOKENS.spacing[1]).toBe("4px")
      expect(ASCI_TOKENS.spacing[2]).toBe("8px")
      expect(ASCI_TOKENS.spacing[3]).toBe("12px")
      expect(ASCI_TOKENS.spacing[4]).toBe("16px")
      expect(ASCI_TOKENS.spacing[6]).toBe("24px")
      expect(ASCI_TOKENS.spacing[8]).toBe("32px")
      expect(ASCI_TOKENS.spacing[10]).toBe("40px")
      expect(ASCI_TOKENS.spacing[12]).toBe("48px")
      expect(ASCI_TOKENS.spacing[16]).toBe("64px")
    })

    it("Configures standard responsive gutters and container max width", () => {
      expect(ASCI_TOKENS.spacing.gutterDesktop).toBe("24px")
      expect(ASCI_TOKENS.spacing.gutterTablet).toBe("12px")
      expect(ASCI_TOKENS.spacing.gutterMobile).toBe("8px")
      expect(ASCI_TOKENS.spacing.maxContentWidth).toBe("1280px")
    })
  })

  /* ==========================================================================
     3. SHAPE LANGUAGE (design.md Section 6)
     ========================================================================== */
  describe("3. Shape Language (Full Pill & 16px Cards)", () => {
    it("Enforces FULL PILL (9999px) for Buttons, Inputs, Search, Chips, Badges", () => {
      expect(ASCI_TOKENS.shape.button).toBe("9999px")
      expect(ASCI_TOKENS.shape.input).toBe("9999px")
      expect(ASCI_TOKENS.shape.search).toBe("9999px")
      expect(ASCI_TOKENS.shape.chip).toBe("9999px")
      expect(ASCI_TOKENS.shape.badge).toBe("9999px")
    })

    it("Enforces 16px radius for Cards", () => {
      expect(ASCI_TOKENS.shape.card).toBe("16px")
    })

    it("Button component renders with Phase 5 rounded-[10px] shape by default", () => {
      const html = renderToStaticMarkup(<Button>Action CTA</Button>)
      expect(html).toContain("rounded-[10px]")
    })

    it("Badge component renders with rounded-full shape by default", () => {
      const html = renderToStaticMarkup(<Badge>Verified</Badge>)
      expect(html).toContain("rounded-full")
    })

    it("Card component renders with 16px radius (rounded-2xl)", () => {
      const html = renderToStaticMarkup(<Card>Card Content</Card>)
      expect(html).toContain("rounded-2xl")
    })

    it("Input component renders with Phase 5 rounded-[10px] shape by default", () => {
      const html = renderToStaticMarkup(<Input placeholder="Search..." />)
      expect(html).toContain("rounded-[10px]")
    })
  })

  /* ==========================================================================
     4. TYPOGRAPHY SCALE (design.md Section 4)
     ========================================================================== */
  describe("4. Typography Scale", () => {
    it("Includes all canonical typographic tokens: display, headline, title, body, label", () => {
      expect(ASCI_TOKENS.typography.display.fontSize).toBe("2.25rem") // 36px
      expect(ASCI_TOKENS.typography.headlineLg.fontSize).toBe("1.5rem") // 24px
      expect(ASCI_TOKENS.typography.headlineMd.fontSize).toBe("1.25rem") // 20px
      expect(ASCI_TOKENS.typography.titleLg.fontSize).toBe("1rem") // 16px
      expect(ASCI_TOKENS.typography.bodyMd.fontSize).toBe("0.875rem") // 14px
      expect(ASCI_TOKENS.typography.labelMd.fontSize).toBe("0.875rem") // 14px
      expect(ASCI_TOKENS.typography.labelSm.fontSize).toBe("0.75rem") // 12px
      expect(ASCI_TOKENS.typography.micro.fontSize).toBe("0.6875rem") // 11px
    })

    it("Typography primitive correctly outputs canonical class mappings", () => {
      const displayHtml = renderToStaticMarkup(
        <Typography variant="display">Hero Title</Typography>
      )
      expect(displayHtml).toContain("type-display")

      const headlineHtml = renderToStaticMarkup(
        <Typography variant="headline-lg">Section Title</Typography>
      )
      expect(headlineHtml).toContain("type-headline-lg")

      const titleHtml = renderToStaticMarkup(
        <Typography variant="title-lg">Card Title</Typography>
      )
      expect(titleHtml).toContain("type-title-lg")
    })
  })

  /* ==========================================================================
     5. ELEVATION (design.md Section 7)
     ========================================================================== */
  describe("5. Elevation Scale", () => {
    it("Enforces default md and hover lg", () => {
      expect(ASCI_TOKENS.elevation.default).toContain("0 1px 3px rgba(0, 0, 0, 0.06)")
      expect(ASCI_TOKENS.elevation.hover).toContain("0 6px 16px rgba(0, 0, 0, 0.08)")
    })
  })
})
