"use client"

import React, { useState } from "react"
import Link from "next/link"
import {
  COLOR_TOKENS,
  TYPOGRAPHY_TOKENS,
  SPACING_SCALE,
  RADIUS_TOKENS,
  GRID_TOKENS,
  Display,
  HeroHeading,
  H1,
  H2,
  H3,
  Body,
  Small,
  Caption,
  Technical,
  Code,
  Button,
  IconButton,
  Link as SystemLink,
  SectionHeading,
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  LogoCard,
  Badge,
  Tag,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
  DropdownSeparator,
  Input,
  Search,
  ProductFrame,
  Avatar,
  AvatarGroup,
  ProgressBar,
  Divider,
  TechnologyLogo,
  TechnologyKey,
} from "@/components/landing/design-system"
import { AsciLogo } from "@/components/asci-logo"
import {
  ArrowRight,
  Terminal,
  Code2,
  CheckCircle2,
  Copy,
  Check,
  Sparkles,
  Sliders,
  Layers,
  Settings,
  ShieldCheck,
  Search as SearchIcon,
  Play,
  RotateCcw,
} from "lucide-react"

export default function DesignSystemGalleryPage() {
  const [activeTab, setActiveTab] = useState<string>("components")
  const [copiedToken, setCopiedToken] = useState<string | null>(null)

  // Interactive controls state
  const [selectedTag, setSelectedTag] = useState<string>("rust")
  const [dropdownVal, setDropdownVal] = useState<string>("c")
  const [progressVal, setProgressVal] = useState<number>(68)
  const [searchValue, setSearchValue] = useState<string>("")
  const [inputValue, setInputValue] = useState<string>("")

  const copyToClipboard = (tokenName: string, value: string) => {
    navigator.clipboard.writeText(value)
    setCopiedToken(tokenName)
    setTimeout(() => setCopiedToken(null), 1500)
  }

  const technologies: TechnologyKey[] = [
    "c",
    "cpp",
    "python",
    "java",
    "javascript",
    "typescript",
    "rust",
    "go",
    "react",
    "nextjs",
    "nodejs",
    "fastapi",
    "postgresql",
    "redis",
    "docker",
    "kubernetes",
    "git",
    "github",
    "linux",
    "pytorch",
    "aws",
  ]

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0B0E14] text-[#0F172A] dark:text-[#F8FAFC] font-ui antialiased transition-colors selection:bg-[#0073E6]/20 selection:text-[#0073E6]">
      {/* Top Gallery Header */}
      <header className="sticky top-0 z-50 bg-[#F8FAFC]/90 dark:bg-[#0B0E14]/90 backdrop-blur-md border-b border-[#E2E8F0] dark:border-[#232D3F]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <AsciLogo size={24} showBadge={false} />
            <div>
              <span className="font-ui font-bold text-[14px] text-obsidian dark:text-pearl tracking-tight block">
                ASCI Academy Design System
              </span>
              <span className="font-mono text-[10px] text-[#64748B] dark:text-[#94A3B8] uppercase tracking-wider block">
                Phase 02 Component Foundations
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Badge variant="sapphire" dot>
              ZERO GREEN ENFORCED
            </Badge>
            <Link
              href="/"
              className="text-[12.5px] font-ui font-medium text-[#475569] dark:text-[#94A3B8] hover:text-action-sapphire transition-colors"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-16">
        {/* Intro Section */}
        <div className="border-b border-[#E2E8F0] dark:border-[#232D3F] pb-8">
          <Technical accent="sapphire">INTERNAL ARCHITECTURE SPECIFICATION</Technical>
          <H1 className="mt-2">Visual Foundations &amp; Component Gallery</H1>
          <Body secondary className="mt-3 max-w-[720px]">
            Every landing page and course experience inherits from these unified design tokens. Built
            strictly on Obsidian Midnight, Crisp Pearl, Action Sapphire, and Imperial Gold.
          </Body>
        </div>

        {/* Global Tabs Navigation */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList variant="segmented">
            <TabsTrigger value="components" leftIcon={<Layers size={14} />}>
              Component Foundations
            </TabsTrigger>
            <TabsTrigger value="tokens" leftIcon={<Sliders size={14} />}>
              Color &amp; Typography Tokens
            </TabsTrigger>
            <TabsTrigger value="logos" leftIcon={<Code2 size={14} />}>
              Technology Logo System
            </TabsTrigger>
            <TabsTrigger value="layout" leftIcon={<Settings size={14} />}>
              Grid, Spacing &amp; Radius
            </TabsTrigger>
          </TabsList>

          {/* ================================================================= */}
          {/* TAB 1: COMPONENT FOUNDATIONS                                      */}
          {/* ================================================================= */}
          <TabsContent value="components" className="space-y-16 pt-6">
            {/* 1. BUTTONS & ICON BUTTONS */}
            <section className="space-y-6">
              <SectionHeading
                eyebrow="ACTIONS & CONTROLS"
                title="Button &amp; IconButton"
                description="Tactile action controls with 1px downward translation on active, accessible focus rings, and deterministic states."
              />

              <Card radius="lg" className="p-6 space-y-6">
                <div>
                  <Technical className="block mb-3">Button Variants &amp; Sizes</Technical>
                  <div className="flex flex-wrap items-center gap-3">
                    <Button variant="primary" size="lg" rightIcon={<ArrowRight size={15} />}>
                      Primary Large
                    </Button>
                    <Button variant="primary" size="md">
                      Primary Medium
                    </Button>
                    <Button variant="primary" size="sm">
                      Primary Small
                    </Button>
                    <Button variant="secondary" size="md">
                      Secondary Pearl
                    </Button>
                    <Button variant="text" size="md">
                      Text Link Button
                    </Button>
                  </div>
                </div>

                <Divider />

                <div>
                  <Technical className="block mb-3">All Button States (Primary &amp; Secondary)</Technical>
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                    <div className="space-y-1.5 text-center">
                      <Caption>Default</Caption>
                      <Button variant="primary" size="sm" className="w-full">
                        Action
                      </Button>
                    </div>
                    <div className="space-y-1.5 text-center">
                      <Caption>Hover (Simulated)</Caption>
                      <Button variant="primary" size="sm" className="w-full bg-brand-sapphire">
                        Hovered
                      </Button>
                    </div>
                    <div className="space-y-1.5 text-center">
                      <Caption>Active</Caption>
                      <Button variant="primary" size="sm" className="w-full scale-[0.98]">
                        Active
                      </Button>
                    </div>
                    <div className="space-y-1.5 text-center">
                      <Caption>Focus Ring</Caption>
                      <Button variant="primary" size="sm" className="w-full ring-2 ring-action-sapphire ring-offset-2">
                        Focused
                      </Button>
                    </div>
                    <div className="space-y-1.5 text-center">
                      <Caption>Loading</Caption>
                      <Button variant="primary" size="sm" loading className="w-full">
                        Submitting
                      </Button>
                    </div>
                    <div className="space-y-1.5 text-center">
                      <Caption>Disabled</Caption>
                      <Button variant="primary" size="sm" disabled className="w-full">
                        Disabled
                      </Button>
                    </div>
                  </div>
                </div>

                <Divider />

                <div>
                  <Technical className="block mb-3">IconButton (Square Optical Frames)</Technical>
                  <div className="flex flex-wrap items-center gap-3">
                    <IconButton aria-label="Terminal run" variant="primary" size="md">
                      <Play size={15} />
                    </IconButton>
                    <IconButton aria-label="Settings" variant="secondary" size="md">
                      <Settings size={15} />
                    </IconButton>
                    <IconButton aria-label="Reset simulation" variant="outline" size="md">
                      <RotateCcw size={15} />
                    </IconButton>
                    <IconButton aria-label="Loading action" variant="secondary" size="md" loading>
                      <Settings size={15} />
                    </IconButton>
                    <IconButton aria-label="Disabled action" variant="secondary" size="md" disabled>
                      <Settings size={15} />
                    </IconButton>
                  </div>
                </div>
              </Card>
            </section>

            {/* 2. LINKS */}
            <section className="space-y-6">
              <SectionHeading
                eyebrow="NAVIGATION PRIMITIVES"
                title="System Link"
                description="Accessible link components with internal client navigation and external security protocols."
              />

              <Card radius="lg" className="p-6">
                <div className="flex flex-wrap items-center gap-6">
                  <SystemLink href="#default" variant="default">
                    Default Sapphire Link
                  </SystemLink>
                  <SystemLink href="#standalone" variant="standalone">
                    Standalone Action
                  </SystemLink>
                  <SystemLink href="#editorial" variant="editorial">
                    Editorial Underline
                  </SystemLink>
                  <SystemLink href="#subtle" variant="subtle">
                    Subtle Slate Link
                  </SystemLink>
                  <SystemLink href="https://github.com" variant="standalone" isExternal>
                    External Repository
                  </SystemLink>
                  <SystemLink href="#disabled" variant="default" disabled>
                    Disabled Link
                  </SystemLink>
                </div>
              </Card>
            </section>

            {/* 3. SECTION HEADING SPECIMEN */}
            <section className="space-y-6">
              <SectionHeading
                eyebrow="EDITORIAL LAYOUT"
                title="Section Heading Primitive"
                description="Demonstrating consistent chapter orientation with technical eyebrows and max-width reading boundaries."
              />

              <Card radius="lg" className="p-6 space-y-8">
                <div>
                  <Technical className="block mb-2">Left-Aligned (Standard Content)</Technical>
                  <div className="p-4 rounded-[10px] bg-[#F8FAFC] dark:bg-[#0B0E14] border border-[#E2E8F0] dark:border-[#232D3F]">
                    <SectionHeading
                      eyebrow="CORE COMPUTER SCIENCE"
                      title="Data Structures, Algorithms & Invariant Verification"
                      description="Deterministic data structure implementations tested against strict time-space invariants and memory boundaries."
                      className="mb-0"
                    />
                  </div>
                </div>

                <div>
                  <Technical className="block mb-2">Center-Aligned (Conversion / Utility)</Technical>
                  <div className="p-4 rounded-[10px] bg-[#F8FAFC] dark:bg-[#0B0E14] border border-[#E2E8F0] dark:border-[#232D3F]">
                    <SectionHeading
                      eyebrow="VERIFIABLE CAPABILITY"
                      title="Turn learning into evidence."
                      description="Skills become useful when they become visible evidence. Hiring teams evaluate demonstrable technical competence, production codebases, and verified constraints."
                      align="center"
                      className="mb-0"
                    />
                  </div>
                </div>
              </Card>
            </section>

            {/* 4. CARDS & LOGO CARDS */}
            <section className="space-y-6">
              <SectionHeading
                eyebrow="SURFACES & CONTAINERS"
                title="Card &amp; LogoCard"
                description="Structural 1px hairline border containers with subtle elevation shadows."
              />

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Standard Static Card */}
                <Card variant="static" radius="lg">
                  <CardHeader>
                    <Technical accent="sapphire">STATIC SPECIFICATION</Technical>
                    <CardTitle>Memory Layout &amp; Paging</CardTitle>
                    <CardDescription>
                      Study 8-byte word alignment and virtual memory paging models before writing C code.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Code block>
                      {`struct Page {
  uint64_t vaddr;
  uint32_t flags;
};`}
                    </Code>
                  </CardContent>
                  <CardFooter>
                    <Caption>Module 03 • CS-201</Caption>
                    <SystemLink href="/courses" variant="standalone">
                      View RFC
                    </SystemLink>
                  </CardFooter>
                </Card>

                {/* Interactive Card */}
                <Card variant="interactive" radius="lg">
                  <CardHeader>
                    <Technical accent="gold">CAPSTONE SYSTEM</Technical>
                    <CardTitle>High-Throughput API Gateway</CardTitle>
                    <CardDescription>
                      Token-bucket distributed proxy in Go capable of 25,000 req/s with Redis Lua synchronization.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 font-mono text-[11px] text-[#64748B] dark:text-[#94A3B8]">
                      <div>Latency p99: &lt;1.8ms</div>
                      <div>Zero Memory Leaks: Verified</div>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Badge variant="sapphire">Production</Badge>
                    <SystemLink href="/projects" variant="standalone">
                      Inspect Repo
                    </SystemLink>
                  </CardFooter>
                </Card>

                {/* LogoCard */}
                <LogoCard
                  name="rust"
                  title="Rust Systems Programming"
                  category="Zero-Cost Abstractions"
                  moduleCount={18}
                  level="Advanced"
                  href="/courses"
                />
              </div>
            </section>

            {/* 5. BADGES & TAGS */}
            <section className="space-y-6">
              <SectionHeading
                eyebrow="TAXONOMY & METADATA"
                title="Badge &amp; Tag"
                description="Restrained radius (6px / 8px) status indicators and interactive filters. Strictly no giant pills."
              />

              <Card radius="lg" className="p-6 space-y-6">
                <div>
                  <Technical className="block mb-3">Status Badges</Technical>
                  <div className="flex flex-wrap items-center gap-3">
                    <Badge variant="neutral">Draft Spec</Badge>
                    <Badge variant="sapphire" dot>
                      Compiler Ready
                    </Badge>
                    <Badge variant="sapphire" dot dotPulse>
                      Executing Test
                    </Badge>
                    <Badge variant="gold" dot>
                      Cryptographically Verified
                    </Badge>
                    <Badge variant="outline">RFC-409</Badge>
                  </div>
                </div>

                <Divider />

                <div>
                  <Technical className="block mb-3">Interactive Tags (Selected: {selectedTag})</Technical>
                  <div className="flex flex-wrap items-center gap-2.5">
                    {["c", "cpp", "rust", "go", "python", "distributed"].map((lang) => (
                      <Tag
                        key={lang}
                        selected={selectedTag === lang}
                        onClick={() => setSelectedTag(lang)}
                      >
                        {lang.toUpperCase()}
                      </Tag>
                    ))}
                    <Tag removable onRemove={() => alert("Tag removed")}>
                      Removable Tag
                    </Tag>
                    <Tag disabled>Disabled Tag</Tag>
                  </div>
                </div>
              </Card>
            </section>

            {/* 6. INPUTS & SEARCH */}
            <section className="space-y-6">
              <SectionHeading
                eyebrow="DATA INPUT"
                title="Input &amp; Search"
                description="Restrained 10px radius input fields with clear actions, loading spinners, and focus rings."
              />

              <Card radius="lg" className="p-6 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Input
                    label="Student Verification ID"
                    placeholder="e.g. ASCI-2026-SHA256"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    helperText="Inspect public cryptographic registry records."
                  />

                  <Input
                    label="Disabled Field"
                    placeholder="Readonly information"
                    disabled
                    value="Readonly System Parameter"
                  />

                  <Input
                    label="Loading / Validating Field"
                    placeholder="Verifying test suite..."
                    loading
                    defaultValue="arena_alloc_test.c"
                  />

                  <Input
                    label="Error Validation Field"
                    placeholder="Enter valid memory offset"
                    defaultValue="0xFFFFFF"
                    error="Invalid memory address: Invariant alignment violation (must be 8-byte aligned)."
                  />
                </div>

                <Divider />

                <div>
                  <Technical className="block mb-3">Dedicated Search Input</Technical>
                  <div className="max-w-md">
                    <Search
                      value={searchValue}
                      onChange={(e) => setSearchValue(e.target.value)}
                      onClear={() => setSearchValue("")}
                    />
                  </div>
                </div>
              </Card>
            </section>

            {/* 7. DROPDOWN */}
            <section className="space-y-6">
              <SectionHeading
                eyebrow="POPOVERS & MENUS"
                title="Dropdown Primitive"
                description="Accessible popover menu with click-outside closure, keyboard navigation, and checkmarks."
              />

              <Card radius="lg" className="p-6">
                <div className="flex items-center gap-4">
                  <Dropdown>
                    <DropdownTrigger>Select Compiler Toolchain: {dropdownVal.toUpperCase()}</DropdownTrigger>
                    <DropdownMenu>
                      <DropdownItem
                        selected={dropdownVal === "c"}
                        onClick={() => setDropdownVal("c")}
                        shortcut="GCC 14"
                      >
                        Systems C Toolchain
                      </DropdownItem>
                      <DropdownItem
                        selected={dropdownVal === "cpp"}
                        onClick={() => setDropdownVal("cpp")}
                        shortcut="Clang 18"
                      >
                        C++23 Modern
                      </DropdownItem>
                      <DropdownItem
                        selected={dropdownVal === "rust"}
                        onClick={() => setDropdownVal("rust")}
                        shortcut="Rustc 1.80"
                      >
                        Rust Systems
                      </DropdownItem>
                      <DropdownSeparator />
                      <DropdownItem
                        selected={dropdownVal === "go"}
                        onClick={() => setDropdownVal("go")}
                        shortcut="Go 1.23"
                      >
                        Go Microservices
                      </DropdownItem>
                    </DropdownMenu>
                  </Dropdown>
                </div>
              </Card>
            </section>

            {/* 8. PRODUCT FRAME */}
            <section className="space-y-6">
              <SectionHeading
                eyebrow="ENGINEERING WINDOW"
                title="ProductFrame"
                description="Realistic browser and compiler terminal frame windows with window control pips and status telemetry."
              />

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <ProductFrame
                  variant="browser"
                  path="asci.academy/courses/systems-c/module-03"
                  statusBadge="COMPILER: READY"
                >
                  <div className="p-6 font-mono text-[13px] bg-white dark:bg-obsidian-surface text-obsidian dark:text-pearl space-y-3">
                    <div className="text-action-sapphire font-semibold">// Live Arena Allocator Assertion</div>
                    <div>assert(arena_alloc(&amp;arena, 64) != NULL);</div>
                    <div className="text-[#64748B] dark:text-[#94A3B8]">
                      ASSERTION PASSED: 8-byte aligned pointer offset 0x7FFF0040
                    </div>
                  </div>
                </ProductFrame>

                <ProductFrame
                  variant="terminal"
                  path="terminal://asci-sandbox:posix"
                  statusBadge="TESTS: 4/4 PASSING"
                >
                  <div className="p-6 font-mono text-[12px] bg-obsidian text-pearl space-y-2">
                    <div className="text-[#64748B]">$ make test_arena</div>
                    <div>gcc -Wall -Wextra -O2 arena.c test_arena.c -o test_runner</div>
                    <div className="text-action-sapphire">✓ test_word_alignment: 0.2ms</div>
                    <div className="text-action-sapphire">✓ test_zero_fragmentation: 0.1ms</div>
                    <div className="text-action-sapphire">✓ test_overflow_protection: 0.1ms</div>
                    <div className="text-pearl font-bold pt-1">ALL ASSERTIONS PASSED (0 memory leaks)</div>
                  </div>
                </ProductFrame>
              </div>
            </section>

            {/* 9. AVATARS & AVATAR GROUP */}
            <section className="space-y-6">
              <SectionHeading
                eyebrow="COMMUNITY IDENTIFIERS"
                title="Avatar &amp; AvatarGroup"
                description="Authentic engineer monograms with restrained palette (Sapphire, Navy, Obsidian, Slate). Zero green, zero random colors."
              />

              <Card radius="lg" className="p-6 space-y-6">
                <div>
                  <Technical className="block mb-3">Single Avatars (Sizes &amp; Tones)</Technical>
                  <div className="flex items-center gap-4">
                    <Avatar initials="AV" size="lg" color="sapphire" />
                    <Avatar initials="RN" size="md" color="navy" />
                    <Avatar initials="SC" size="sm" color="obsidian" />
                    <Avatar initials="MK" size="xs" color="slate" />
                  </div>
                </div>

                <Divider />

                <div>
                  <Technical className="block mb-3">Avatar Group (Peer Reviewers)</Technical>
                  <AvatarGroup max={4} totalCount={12}>
                    <Avatar initials="AV" size="md" color="sapphire" />
                    <Avatar initials="RN" size="md" color="navy" />
                    <Avatar initials="SC" size="md" color="obsidian" />
                    <Avatar initials="MK" size="md" color="slate" />
                  </AvatarGroup>
                </div>
              </Card>
            </section>

            {/* 10. PROGRESS BAR & DIVIDER */}
            <section className="space-y-6">
              <SectionHeading
                eyebrow="FEEDBACK & PROGRESSION"
                title="ProgressBar &amp; Divider"
                description="Deterministic progress telemetry and structural hairline dividers."
              />

              <Card radius="lg" className="p-6 space-y-6">
                <div className="space-y-4 max-w-lg">
                  <ProgressBar
                    label="Module Progress: Dynamic Programming"
                    value={progressVal}
                    size="md"
                  />
                  <div className="flex items-center gap-2">
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => setProgressVal((p) => Math.max(0, p - 10))}
                    >
                      -10%
                    </Button>
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => setProgressVal((p) => Math.min(100, p + 10))}
                    >
                      +10%
                    </Button>
                  </div>
                </div>

                <Divider label="CRYPTOGRAPHIC REGISTRY" />

                <div className="space-y-4 max-w-lg">
                  <ProgressBar label="Indeterminate Compilation" indeterminate size="sm" />
                </div>
              </Card>
            </section>
          </TabsContent>

          {/* ================================================================= */}
          {/* TAB 2: TOKENS (COLOR & TYPOGRAPHY)                                */}
          {/* ================================================================= */}
          <TabsContent value="tokens" className="space-y-16 pt-6">
            {/* Color Palette */}
            <section className="space-y-6">
              <SectionHeading
                eyebrow="COLOR ARCHITECTURE"
                title="ASCI Strict Color Tokens"
                description="Obsidian, Pearl & Sapphire. Zero green tones. Imperial Gold is restricted strictly to cryptographic and academic verification seals."
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {Object.entries(COLOR_TOKENS).map(([key, hex]) => (
                  <div
                    key={key}
                    onClick={() => copyToClipboard(key, hex)}
                    className="p-4 rounded-[12px] border border-[#E2E8F0] dark:border-[#232D3F] bg-white dark:bg-obsidian-surface cursor-pointer hover:border-action-sapphire transition-all group"
                  >
                    <div
                      className="w-full h-16 rounded-[8px] border border-black/10 dark:border-white/10 mb-3 transition-transform group-hover:scale-[1.02]"
                      style={{ backgroundColor: hex }}
                    />
                    <div className="flex items-center justify-between">
                      <span className="font-ui font-semibold text-[13px] text-obsidian dark:text-pearl capitalize">
                        {key.replace(/([A-Z])/g, " $1")}
                      </span>
                      {copiedToken === key ? (
                        <Check size={13} className="text-action-sapphire" />
                      ) : (
                        <Copy size={13} className="text-[#64748B] opacity-0 group-hover:opacity-100 transition-opacity" />
                      )}
                    </div>
                    <span className="font-mono text-[11px] text-[#64748B] dark:text-[#94A3B8]">
                      {hex}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* Typography Specimen */}
            <section className="space-y-6">
              <SectionHeading
                eyebrow="TYPOGRAPHIC HIERARCHY"
                title="Typography Scale (clamp() Fluid Scale)"
                description="Ten strictly defined levels: Display, Hero, H1, H2, H3, Body, Small, Caption, Technical, and Code."
              />

              <Card radius="lg" className="p-6 divide-y divide-[#E2E8F0] dark:divide-[#232D3F]">
                <div className="py-4 space-y-1">
                  <div className="flex items-center justify-between">
                    <Technical accent="sapphire">DISPLAY (Instrument Serif)</Technical>
                    <Caption>clamp(48px, 5.2vw, 68px)</Caption>
                  </div>
                  <Display>Build your engineering foundation.</Display>
                </div>

                <div className="py-4 space-y-1">
                  <div className="flex items-center justify-between">
                    <Technical accent="sapphire">HERO (Inter Bold)</Technical>
                    <Caption>clamp(36px, 4.2vw, 52px)</Caption>
                  </div>
                  <HeroHeading>Everything happens in one learning environment.</HeroHeading>
                </div>

                <div className="py-4 space-y-1">
                  <div className="flex items-center justify-between">
                    <Technical accent="sapphire">H1 (Inter Bold)</Technical>
                    <Caption>clamp(30px, 3.4vw, 42px)</Caption>
                  </div>
                  <H1>Data Structures, Algorithms &amp; Invariants</H1>
                </div>

                <div className="py-4 space-y-1">
                  <div className="flex items-center justify-between">
                    <Technical accent="sapphire">H2 (Inter Semibold)</Technical>
                    <Caption>clamp(24px, 2.8vw, 34px)</Caption>
                  </div>
                  <H2>Production Backend Architecture &amp; Storage</H2>
                </div>

                <div className="py-4 space-y-1">
                  <div className="flex items-center justify-between">
                    <Technical accent="sapphire">H3 (Inter Semibold)</Technical>
                    <Caption>clamp(18px, 2.2vw, 24px)</Caption>
                  </div>
                  <H3>Module 03: Virtual Memory Management</H3>
                </div>

                <div className="py-4 space-y-1">
                  <div className="flex items-center justify-between">
                    <Technical accent="sapphire">BODY (Inter Regular)</Technical>
                    <Caption>16px / line-height 1.6</Caption>
                  </div>
                  <Body>
                    A practical computer science academy to learn data structures, systems architecture, and production engineering through hands-on code and compiler verification.
                  </Body>
                </div>

                <div className="py-4 space-y-1">
                  <div className="flex items-center justify-between">
                    <Technical accent="sapphire">SMALL (Inter Medium)</Technical>
                    <Caption>14px / line-height 1.5</Caption>
                  </div>
                  <Small>Pre-allocate contiguous memory once for $O(1)$ allocations with zero fragmentation.</Small>
                </div>

                <div className="py-4 space-y-1">
                  <div className="flex items-center justify-between">
                    <Technical accent="sapphire">CAPTION (Inter Regular)</Technical>
                    <Caption>12px / line-height 1.45</Caption>
                  </div>
                  <Caption>Based on recent dynamic programming boundary errors. Estimated time: 25 min.</Caption>
                </div>

                <div className="py-4 space-y-1">
                  <div className="flex items-center justify-between">
                    <Technical accent="sapphire">TECHNICAL (JetBrains Mono)</Technical>
                    <Caption>11.5px / uppercase tracking-wider</Caption>
                  </div>
                  <Technical accent="sapphire">SHA-256: 8F2A9C1E7B4D08F3E2A561C94D8E3B7A1F2C9E4B6D08F3A5E1C7B2D9A4E8F1C3</Technical>
                </div>

                <div className="py-4 space-y-1">
                  <div className="flex items-center justify-between">
                    <Technical accent="sapphire">CODE (JetBrains Mono)</Technical>
                    <Caption>13px / line-height 1.55</Caption>
                  </div>
                  <Code>int wal_append(Log *log, uint64_t lsn, const uint8_t *payload);</Code>
                </div>
              </Card>
            </section>
          </TabsContent>

          {/* ================================================================= */}
          {/* TAB 3: TECHNOLOGY LOGO SYSTEM                                     */}
          {/* ================================================================= */}
          <TabsContent value="logos" className="space-y-8 pt-6">
            <SectionHeading
              eyebrow="CURRICULUM TOOLCHAINS"
              title="Technology Logo Registry (21 Taught Technologies)"
              description="Official SVG geometry, neutral default tone shifting to authentic brand color on hover. Used exclusively for taught curricula, never as fake corporate endorsements."
            />

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
              {technologies.map((tech) => (
                <div
                  key={tech}
                  className="p-4 rounded-[12px] border border-[#E2E8F0] dark:border-[#232D3F] bg-white dark:bg-obsidian-surface flex flex-col items-center justify-center text-center gap-2 hover:border-action-sapphire transition-all group"
                >
                  <TechnologyLogo name={tech} size="md" variant="interactive" />
                  <span className="font-mono text-[11px] text-[#64748B] dark:text-[#94A3B8] uppercase tracking-wider">
                    {tech}
                  </span>
                </div>
              ))}
            </div>
          </TabsContent>

          {/* ================================================================= */}
          {/* TAB 4: LAYOUT & GRID                                              */}
          {/* ================================================================= */}
          <TabsContent value="layout" className="space-y-12 pt-6">
            <SectionHeading
              eyebrow="SPATIAL RULES"
              title="Grid, Spacing &amp; Radius Scale"
              description="12-column desktop grid with 1200–1280px canonical container and strict 14-step spacing scale."
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Spacing Scale Card */}
              <Card radius="lg" className="p-6">
                <Technical accent="sapphire" className="block mb-4">
                  MATHEMATICAL SPACING SCALE
                </Technical>
                <div className="space-y-2 font-mono text-[12px]">
                  {Object.entries(SPACING_SCALE).map(([step, val]) => (
                    <div key={step} className="flex items-center justify-between py-1 border-b border-[#E2E8F0]/60 dark:border-[#232D3F]/60">
                      <span className="text-[#64748B] dark:text-[#94A3B8]">Step {step}:</span>
                      <div className="flex items-center gap-3">
                        <div
                          className="h-2 bg-action-sapphire/40 rounded-full"
                          style={{ width: `${Math.min(120, parseInt(val))}px` }}
                        />
                        <span className="font-semibold text-obsidian dark:text-pearl w-12 text-right">
                          {val}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Radius Tokens Card */}
              <Card radius="lg" className="p-6">
                <Technical accent="sapphire" className="block mb-4">
                  RESTRICTED RADIUS TOKENS (NO PILLS)
                </Technical>
                <div className="space-y-4">
                  {Object.entries(RADIUS_TOKENS).map(([key, val]) => (
                    <div key={key} className="flex items-center justify-between p-3 border border-[#E2E8F0] dark:border-[#232D3F] rounded-[8px]">
                      <div>
                        <div className="font-ui font-semibold text-[13px] text-obsidian dark:text-pearl capitalize">
                          Radius {key} ({val})
                        </div>
                        <div className="font-ui text-[11px] text-[#64748B] dark:text-[#94A3B8]">
                          {key === "sm" && "Controls, badges, and code chips"}
                          {key === "md" && "Buttons, inputs, and small cards"}
                          {key === "lg" && "Standard cards, logo cards, preview windows"}
                          {key === "xl" && "Major application frames and modal surfaces"}
                        </div>
                      </div>
                      <div
                        className="w-10 h-10 border-2 border-action-sapphire bg-action-sapphire/10 shrink-0"
                        style={{ borderRadius: val }}
                      />
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#E2E8F0] dark:border-[#232D3F] py-8 text-center font-mono text-[11px] text-[#64748B] dark:text-[#94A3B8]">
        ASCI Academy • Internal Design System Gallery (Phase 02) • Zero Green Enforced
      </footer>
    </div>
  )
}
