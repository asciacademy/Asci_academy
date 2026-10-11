"use client"

import React, { useState } from "react"
import {
  COLOR_TOKENS,
  SPACING_SCALE,
  RADIUS_TOKENS,
  SHADOW_TOKENS,
  Display,
  HeroHeading,
  SectionHeading,
  Subheading,
  Body,
  Small,
  Caption,
  Metadata,
  Code,
  Button,
  Container,
  Grid12,
  Section,
  SectionHeader,
  Icons,
  TechnologyLogo,
  TechnologyEcosystemHeader,
  ContentCard,
  TechnologyCard,
  ProjectCard,
  ProductCard,
  OpportunityCard,
  CredentialCard,
} from "./index"

/**
 * ============================================================================
 * ASCI ACADEMY DESIGN SYSTEM SPECIMEN / SHOWCASE
 * ============================================================================
 * Visual testing workbench demonstrating:
 * 1. Exact Color Palette & Contrast Tokens (Zero green, Obsidian/Pearl/Sapphire/Gold)
 * 2. Typography Hierarchy (Instrument Serif, Inter, Plus Jakarta Sans, JetBrains Mono)
 * 3. 14-Step Spacing Scale
 * 4. Radius & Structural Border Specs
 * 5. Button Variants across all 6 interactive states
 * 6. 6 Distinct Functional Card Archetypes
 * 7. TechnologyLogo Component with official SVGs and neutral-to-branded states
 */
export function DesignSystemShowcase() {
  const [buttonLoading, setButtonLoading] = useState(false)

  return (
    <div className="w-full bg-pearl dark:bg-obsidian text-obsidian dark:text-pearl min-h-screen py-16 transition-colors selection:bg-action-sapphire/20 selection:text-action-sapphire">
      <Container>
        {/* Header Title */}
        <div className="border-b border-pearl-border dark:border-obsidian-border pb-8 mb-16">
          <div className="flex items-center gap-2 mb-2">
            <span className="h-2 w-2 rounded-full bg-action-sapphire" />
            <Metadata accent="sapphire">ASCI ACADEMY DESIGN SYSTEM SPECIFICATION</Metadata>
          </div>
          <Display>Design Tokens & System Architecture</Display>
          <Subheading className="mt-3 max-w-[720px]">
            Strict visual language based on Obsidian, Pearl, Sapphire & Imperial Gold.
            Engineered for intellectual gravity, state clarity, and zero decorative noise.
          </Subheading>
        </div>

        {/* 1. COLOR SPECIMEN */}
        <div className="mb-20">
          <SectionHeader
            label="COLOR FOUNDATION"
            title="Exact Chromatic Scale"
            description="High-contrast foundation with zero green and zero random accents. 100% adherence to specified hex values."
          />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {Object.entries(COLOR_TOKENS).map(([key, hex]) => {
              const isDark = hex === "#171717" || hex === "#404040" || hex === "#FF6A00" || hex === "#E85D00" || hex === "#DC2626"
              return (
                <div
                  key={key}
                  className="rounded-[10px] p-4 border border-pearl-border dark:border-obsidian-border flex flex-col justify-between h-[120px]"
                  style={{ backgroundColor: hex }}
                >
                  <span
                    className={`font-mono text-[11px] font-bold uppercase tracking-[0.05em] ${
                      isDark ? "text-pearl" : "text-obsidian"
                    }`}
                  >
                    {key}
                  </span>
                  <span
                    className={`font-mono text-[13px] font-medium [font-feature-settings:'tnum'_1] ${
                      isDark ? "text-pearl/80" : "text-obsidian/80"
                    }`}
                  >
                    {hex}
                  </span>
                </div>
              )
            })}
          </div>
        </div>

        {/* 2. TYPOGRAPHY SPECIMEN */}
        <div className="mb-20">
          <SectionHeader
            label="TYPOGRAPHY SPECIFICATION"
            title="Four-Tier Type System"
            description="Instrument Serif (editorial emphasis), Inter (primary UI/body), Plus Jakarta Sans (secondary UI), JetBrains Mono (technical metadata)."
          />
          <div className="space-y-8 bg-white dark:bg-obsidian-surface p-8 rounded-[12px] border border-pearl-border dark:border-obsidian-border">
            <div className="pb-6 border-b border-pearl-border/80 dark:border-obsidian-border/80">
              <Metadata className="mb-2 block">DISPLAY · INSTRUMENT SERIF (44PX–72PX)</Metadata>
              <Display>Master computer systems from first principles.</Display>
              <Display italic className="mt-1">
                Engineering with intellectual permanence.
              </Display>
            </div>

            <div className="pb-6 border-b border-pearl-border/80 dark:border-obsidian-border/80">
              <Metadata className="mb-2 block">HERO HEADING · INTER (36PX–56PX)</Metadata>
              <HeroHeading>Learn. Construct. Prove Capability.</HeroHeading>
            </div>

            <div className="pb-6 border-b border-pearl-border/80 dark:border-obsidian-border/80">
              <Metadata className="mb-2 block">SECTION HEADING · INTER (26PX–38PX)</Metadata>
              <SectionHeading>Interactive DSA & Concurrency Arena</SectionHeading>
            </div>

            <div className="pb-6 border-b border-pearl-border/80 dark:border-obsidian-border/80">
              <Metadata className="mb-2 block">SUBHEADING · INTER (18PX–22PX)</Metadata>
              <Subheading>
                Move beyond syntax. Test your mental models against deterministic compiler invariants.
              </Subheading>
            </div>

            <div className="pb-6 border-b border-pearl-border/80 dark:border-obsidian-border/80">
              <Metadata className="mb-2 block">BODY & SMALL · INTER / PLUS JAKARTA SANS</Metadata>
              <Body className="max-w-[640px]">
                Engineering is not learned by passively watching video lectures. It is learned by
                writing algorithms, debugging segmentation faults, and understanding cache line
                invalidation under real workloads.
              </Body>
              <Small secondary className="mt-2 block">
                Secondary label: 47 curriculum courses, 157 hands-on modules, zero shortcuts.
              </Small>
            </div>

            <div>
              <Metadata className="mb-2 block">METADATA & CODE · JETBRAINS MONO</Metadata>
              <div className="flex flex-wrap items-center gap-3">
                <Metadata accent="sapphire">RUNTIME: 12MS</Metadata>
                <Metadata accent="gold">SHA-256: 8F2A...E491</Metadata>
                <Metadata>TIME COMPLEXITY: O(N LOG N)</Metadata>
                <Code>pthread_mutex_lock(&amp;lock)</Code>
              </div>
            </div>
          </div>
        </div>

        {/* 3. BUTTONS & STATES SPECIMEN */}
        <div className="mb-20">
          <SectionHeader
            label="INTERACTIVE CONTROLS"
            title="Buttons & State Fidelity"
            description="Primary, Secondary, Text, and Icon variants across default, hover, active, focus, disabled, and loading states."
          />
          <div className="bg-white dark:bg-obsidian-surface p-8 rounded-[12px] border border-pearl-border dark:border-obsidian-border space-y-8">
            {/* Primary & Secondary */}
            <div>
              <Small secondary className="mb-3 block font-mono text-[12px] uppercase">
                PRIMARY &amp; SECONDARY AFFORDANCES
              </Small>
              <div className="flex flex-wrap items-center gap-4">
                <Button variant="primary" size="md" rightIcon={<Icons.ArrowRight size="small" />}>
                  Start Master Track
                </Button>
                <Button variant="secondary" size="md">
                  Inspect Syllabus
                </Button>
                <Button variant="text" size="md" rightIcon={<Icons.ArrowUpRight size="small" />}>
                  Public Documentation
                </Button>
                <Button variant="icon" size="md" aria-label="Search Catalog">
                  <Icons.Search size="small" />
                </Button>
              </div>
            </div>

            {/* Sizes: sm, md, lg */}
            <div className="pt-6 border-t border-pearl-border/80 dark:border-obsidian-border/80">
              <Small secondary className="mb-3 block font-mono text-[12px] uppercase">
                OPTICAL SIZES (SM: 34PX · MD: 40PX · LG: 48PX)
              </Small>
              <div className="flex flex-wrap items-center gap-4">
                <Button variant="primary" size="sm">
                  Small Button
                </Button>
                <Button variant="primary" size="md">
                  Medium (Default)
                </Button>
                <Button variant="primary" size="lg">
                  Large Hero Action
                </Button>
              </div>
            </div>

            {/* States: Disabled, Loading */}
            <div className="pt-6 border-t border-pearl-border/80 dark:border-obsidian-border/80">
              <Small secondary className="mb-3 block font-mono text-[12px] uppercase">
                DETERMINISTIC STATES (DISABLED &amp; LOADING TOGGLE)
              </Small>
              <div className="flex flex-wrap items-center gap-4">
                <Button variant="primary" disabled>
                  Disabled Primary
                </Button>
                <Button variant="secondary" disabled>
                  Disabled Secondary
                </Button>
                <Button
                  variant="primary"
                  loading={buttonLoading}
                  onClick={() => {
                    setButtonLoading(true)
                    setTimeout(() => setButtonLoading(false), 2000)
                  }}
                >
                  {buttonLoading ? "Compiling..." : "Click to Test Loading State"}
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* 4. TECHNOLOGY LOGOS SPECIMEN */}
        <div className="mb-20">
          <SectionHeader
            label="TOOLCHAINS & RUNTIMES"
            title="Reusable Technology Logos"
            description="Official SVG geometry, neutral default state, subtle branded hover, optical container sizing, and anti-endorsement framing."
          />
          <TechnologyEcosystemHeader />
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {(
              [
                "c",
                "cpp",
                "python",
                "rust",
                "go",
                "typescript",
                "react",
                "linux",
                "docker",
                "postgresql",
                "kubernetes",
                "git",
              ] as const
            ).map((tech) => (
              <div
                key={tech}
                className="p-4 rounded-[10px] bg-white dark:bg-obsidian-surface border border-pearl-border dark:border-obsidian-border flex items-center justify-between"
              >
                <TechnologyLogo name={tech} size="md" showLabel />
              </div>
            ))}
          </div>
        </div>

        {/* 5. CARDS SUITE SPECIMEN */}
        <div className="mb-20">
          <SectionHeader
            label="COMPONENT ARCHITECTURE"
            title="Six Distinct Functional Cards"
            description="Refusing identical cookie-cutter cards. Each card is structured precisely for its distinct data and interaction model."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Card 1: Content Card */}
            <ContentCard
              topic="SYSTEMS ARCHITECTURE"
              title="Virtual Memory & Paging Mechanisms"
              description="Inspect how page tables translate linear virtual addresses into physical frames and how TLB invalidation operates."
              lessonCount={12}
              durationMinutes={180}
              level="Advanced"
            />

            {/* Card 2: Technology Card */}
            <TechnologyCard
              tech="rust"
              title="Rust Concurrency & Safety"
              category="SYSTEMS LANGUAGE"
              proficiencyTier="CORE MASTERY"
              topics={["Ownership & Lifetimes", "Send & Sync Invariants", "Lock-Free Ring Buffers"]}
              modulesCount={8}
            />

            {/* Card 3: Project Card */}
            <ProjectCard
              specFile="kv_store_wal.rs"
              language="Rust"
              title="Concurrent Key-Value Engine"
              architectureCategory="STORAGE SYSTEMS"
              timeToBuildHours={36}
              description="A thread-safe key-value engine with write-ahead logging (WAL), crash recovery replay, and LSM-tree compaction."
              invariants={[
                "Crash-consistent durability across power loss",
                "Zero read locks on immutable memtables",
                "Bounded O(1) tail read latencies",
              ]}
            />

            {/* Card 4: Product Card */}
            <ProductCard
              instrumentName="AXEL SOCRATIC ENGINE"
              title="Tiered Diagnostic Scaffolding"
              subtitle="Axel prompts your intuition through diagnostic questions, preserving the intellectual struggle required for genuine mastery."
              statusText="DETERMINISTIC"
              capabilities={[
                "Tier 1: Mental model & invariant diagnosis",
                "Tier 2: Asymptotic bound hints",
                "Refuses to hallucinate or write solutions for you",
              ]}
              previewSnippet={
                <div>
                  <span className="text-action-sapphire">axel@asci:~$</span> analyze --invariants
                  <div className="text-pearl/70 mt-1">
                    &quot;Consider what happens to the right pointer when array length is odd.&quot;
                  </div>
                </div>
              }
            />

            {/* Card 5: Opportunity Card */}
            <OpportunityCard
              roleTitle="Distributed Systems Engineer"
              seniorityTier="CAREER BENCHMARK"
              demandIndex="HIGH INDUSTRY DEMAND"
              requiredProjectsCount={3}
              description="Architect high-throughput, fault-tolerant network services capable of surviving arbitrary node and network partition failures."
              skillsTaught={["Raft Consensus", "gRPC", "eBPF", "POSIX Sockets", "Docker"]}
            />

            {/* Card 6: Credential Card */}
            <CredentialCard
              credentialTitle="Systems & Algorithms Mastery"
              trackDiscipline="LOW-LEVEL SYSTEMS & DSA"
              sha256Hash="e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855"
              credentialId="ASCI-2026-SYS-994"
              issuedToArchetype="Demonstrated Code Mastery"
              verifiedCompetencies={["Custom Memory Allocators", "B-Tree Indexing", "POSIX Threads"]}
            />
          </div>
        </div>

        {/* 6. SPACING & RADIUS SPECIMEN */}
        <div className="mb-12">
          <SectionHeader
            label="SPATIAL DISCIPLINE"
            title="Spacing Scale & Structural Radius"
            description="Exact mathematical progression (4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 120, 160) and restrained radius tokens."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-white dark:bg-obsidian-surface p-8 rounded-[12px] border border-pearl-border dark:border-obsidian-border">
            {/* Spacing List */}
            <div>
              <Metadata className="mb-4 block">14-STEP SPACING SCALE (PIXELS)</Metadata>
              <div className="space-y-2 font-mono text-[12px] [font-feature-settings:'tnum'_1]">
                {Object.entries(SPACING_SCALE).map(([step, val]) => (
                  <div key={step} className="flex items-center gap-4">
                    <span className="w-12 text-[#64748B] dark:text-[#94A3B8]">Step {step}:</span>
                    <span className="w-16 font-bold text-obsidian dark:text-pearl">{val}</span>
                    <div
                      className="h-2 rounded bg-action-sapphire"
                      style={{ width: `min(${val}, 240px)` }}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Radius Tokens */}
            <div>
              <Metadata className="mb-4 block">RESTRAINED RADIUS TOKENS (ZERO CIRCULAR PILLS)</Metadata>
              <div className="grid grid-cols-2 gap-4">
                {Object.entries(RADIUS_TOKENS).map(([key, val]) => (
                  <div
                    key={key}
                    className="p-5 border border-pearl-border dark:border-obsidian-border bg-pearl/50 dark:bg-obsidian/50 flex flex-col justify-between h-[100px]"
                    style={{ borderRadius: val }}
                  >
                    <span className="font-mono text-[11px] uppercase font-bold text-action-sapphire">
                      Radius {key} ({val})
                    </span>
                    <span className="font-ui text-[12px] text-[#64748B] dark:text-[#94A3B8]">
                      {key === "sm" && "Chips, metadata tags, tooltips"}
                      {key === "md" && "Buttons, inputs, compact cards"}
                      {key === "lg" && "Standard feature cards, viewports"}
                      {key === "xl" && "Modal overlays, code sandboxes"}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-4 border-t border-pearl-border/80 dark:border-obsidian-border/80">
                <Metadata className="mb-2 block">PURPOSEFUL ELEVATION SHADOWS</Metadata>
                <div className="grid grid-cols-3 gap-3 font-mono text-[11px] text-[#64748B] dark:text-[#94A3B8]">
                  <div className="p-3 rounded-[8px] border border-pearl-border dark:border-obsidian-border text-center">
                    Subtle (1px blur)
                  </div>
                  <div className="p-3 rounded-[8px] border border-pearl-border dark:border-obsidian-border text-center shadow-md">
                    Elevated (4px blur)
                  </div>
                  <div className="p-3 rounded-[8px] border border-pearl-border dark:border-obsidian-border text-center shadow-xl">
                    Overlay (12px blur)
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  )
}
