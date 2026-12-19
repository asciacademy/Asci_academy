"use client"

import * as React from "react"
import { BookOpen, Loader2, Moon, Play, Sun } from "lucide-react"
import { toast } from "sonner"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"
import { UILink } from "@/components/ui/link"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Skeleton } from "@/components/ui/skeleton"
import { EmptyState } from "@/components/ui/empty-state"
import { ErrorState } from "@/components/ui/error-state"
import { CodeBlock } from "@/components/ui/code-block"
import { EditorFrame } from "@/components/ui/editor-frame"
import { PageHeader } from "@/components/ui/page-header"
import { FilterBar } from "@/components/ui/filter-bar"
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import { Toaster } from "@/components/ui/sonner"

const COLOR_SWATCHES = [
  { name: "Primary Blue", token: "--ds-primary", hex: "#1C49C2", fg: "#FFFFFF", usage: "Primary CTAs, active indicators, links" },
  { name: "Charcoal Text", token: "--ds-text", hex: "#0F172A", fg: "#FFFFFF", usage: "Headings, body text, editor frame" },
  { name: "Surface White", token: "--ds-surface", hex: "#FFFFFF", fg: "#0F172A", usage: "Cards, dialogs, panels" },
  { name: "Page Canvas", token: "--ds-canvas", hex: "#FBF9F8", fg: "#0F172A", usage: "Warm neutral page background" },
  { name: "Highlight Orange", token: "--ds-highlight", hex: "#F59E0B", fg: "#0F172A", usage: "Fill with charcoal text only — never text on white" },
  { name: "Rare Accent Purple", token: "--ds-accent-purple", hex: "#6D28D9", fg: "#FFFFFF", usage: "Rare accent badges only" },
]

export default function DesignSystemPage() {
  const { theme, setTheme } = useTheme()
  const [filter, setFilter] = React.useState("all")
  const [search, setSearch] = React.useState("")
  const [editorStatus, setEditorStatus] = React.useState<"idle" | "running" | "passed">("idle")
  const [sampleError, setSampleError] = React.useState(false)

  const handleDemoRun = () => {
    setEditorStatus("running")
    window.setTimeout(() => setEditorStatus("passed"), 450)
  }

  return (
    <div className="min-h-screen bg-[var(--ds-canvas)] text-[var(--ds-text)]">
      <Toaster />
      <main className="mx-auto max-w-[1240px] space-y-12 px-4 py-10 sm:px-6 lg:px-8">
        <PageHeader
          title="ASCI Academy Design System"
          description="Canonical Phase 5 tokens and accessible UI primitives. Built around quiet reading surfaces with the working code editor as the focal element."
          breadcrumb={<UILink href="/" variant="muted" size="sm">← Back to Home</UILink>}
          actions={
            <Button
              type="button"
              variant="outline"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            >
              {theme === "dark" ? <Sun className="h-4 w-4" aria-hidden /> : <Moon className="h-4 w-4" aria-hidden />}
              <span>{theme === "dark" ? "Light mode" : "Dark mode"}</span>
            </Button>
          }
        />

        {/* Colour Tokens */}
        <section aria-labelledby="ds-colours" className="space-y-4">
          <h2 id="ds-colours" className="font-display text-2xl font-bold">Colour tokens</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {COLOR_SWATCHES.map((swatch) => (
              <div
                key={swatch.token}
                className="overflow-hidden rounded-[var(--ds-radius-lg)] border border-[var(--ds-border)] bg-[var(--ds-surface)]"
              >
                <div
                  className="flex h-20 items-end justify-between p-3 font-mono text-xs font-semibold"
                  style={{ backgroundColor: swatch.hex, color: swatch.fg }}
                >
                  <span>{swatch.hex}</span>
                  <span>{swatch.token}</span>
                </div>
                <div className="p-3.5">
                  <p className="font-semibold text-[var(--ds-text)]">{swatch.name}</p>
                  <p className="mt-0.5 text-sm text-[var(--ds-text-muted)]">{swatch.usage}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Typography */}
        <section aria-labelledby="ds-type" className="space-y-4">
          <h2 id="ds-type" className="font-display text-2xl font-bold">Typography</h2>
          <div className="space-y-4 rounded-[var(--ds-radius-lg)] border border-[var(--ds-border)] bg-[var(--ds-surface)] p-6">
            <div>
              <p className="font-display text-4xl font-bold tracking-tight">Bricolage Grotesque — Headings</p>
              <p className="mt-1 text-sm text-[var(--ds-text-muted)]">Used for display titles, page headers, and section headings.</p>
            </div>
            <div className="border-t border-[var(--ds-border)] pt-4">
              <p className="text-base leading-relaxed">
                Inter — Body and UI copy. Readable 68–70ch line length with calm contrast and consistent 1.5–1.65 line height.
              </p>
            </div>
            <div className="border-t border-[var(--ds-border)] pt-4">
              <p className="font-mono text-sm">JetBrains Mono — function solve(nums, target) {'{ return [0, 1]; }'}</p>
              <p className="mt-1 text-sm text-[var(--ds-text-muted)]">Reserved for code blocks, editors, and test case output only.</p>
            </div>
          </div>
        </section>

        {/* Spacing, Radius, Shadow, Motion, Layering */}
        <section aria-labelledby="ds-scales" className="space-y-4">
          <h2 id="ds-scales" className="font-display text-2xl font-bold">Scale tokens</h2>
          <div className="grid gap-4 md:grid-cols-3">
            <Card className="border-[var(--ds-border)] bg-[var(--ds-surface)]">
              <CardHeader>
                <CardTitle className="text-base">Spacing &amp; Radius</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-[var(--ds-text-muted)]">
                <p>Spacing: 4, 8, 12, 16, 24, 32, 48, 64px</p>
                <p>Radius: sm 6px · md 8px · lg 12px · xl 16px · full</p>
              </CardContent>
            </Card>
            <Card className="border-[var(--ds-border)] bg-[var(--ds-surface)]">
              <CardHeader>
                <CardTitle className="text-base">Motion</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-[var(--ds-text-muted)]">
                <p>Fast 120ms · Base 180ms · Slow 260ms</p>
                <p>Reduced automatically under prefers-reduced-motion.</p>
              </CardContent>
            </Card>
            <Card className="border-[var(--ds-border)] bg-[var(--ds-surface)]">
              <CardHeader>
                <CardTitle className="text-base">Layering (z-index)</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-[var(--ds-text-muted)]">
                <p>base 0 · sticky 20 · dropdown 40</p>
                <p>overlay 50 · modal 60 · toast 70</p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Signature Working Editor Frame & Code Block */}
        <section aria-labelledby="ds-editor" className="space-y-4">
          <h2 id="ds-editor" className="font-display text-2xl font-bold">Signature: Editor frame &amp; code block</h2>
          <EditorFrame
            title="word_counts.py"
            runtimeLabel="Pyodide v0.27.2"
            status={editorStatus}
            actions={
              <button
                type="button"
                onClick={handleDemoRun}
                className="inline-flex min-h-[34px] items-center gap-1.5 rounded-[var(--ds-radius-md)] bg-[#F59E0B] px-3 py-1 text-xs font-semibold text-[#0F172A] hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white cursor-pointer"
              >
                <Play className="h-3.5 w-3.5 fill-current" aria-hidden />
                <span>{editorStatus === "running" ? "Running…" : "Run example"}</span>
              </button>
            }
            footer={
              editorStatus === "passed" ? (
                <p>Output: {'{"build": 2, "learn": 1}'} — demo preview only</p>
              ) : (
                <p className="text-[#CBD5E1]">Click Run example to preview the running and passed states.</p>
              )
            }
          >
            <pre className="overflow-x-auto p-4">
              <code>{`def word_counts(text):
    counts = {}
    for word in text.lower().split():
        counts[word] = counts.get(word, 0) + 1
    return counts`}</code>
            </pre>
          </EditorFrame>

          <CodeBlock
            filename="example.js"
            language="javascript"
            code={`function clamp(value, min, max) {\n  return Math.min(max, Math.max(min, value));\n}`}
          />
        </section>

        {/* Actions, Links, Inputs, Select, Badges, Progress */}
        <section aria-labelledby="ds-controls" className="space-y-4">
          <h2 id="ds-controls" className="font-display text-2xl font-bold">Controls &amp; states</h2>
          <div className="space-y-6 rounded-[var(--ds-radius-lg)] border border-[var(--ds-border)] bg-[var(--ds-surface)] p-6">
            <div className="flex flex-wrap items-center gap-3">
              <Button className="bg-[var(--ds-primary)] text-white hover:bg-[var(--ds-primary-hover)]">Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="destructive">Destructive</Button>
              <Button disabled>Disabled</Button>
              <Button disabled className="bg-[var(--ds-primary)] text-white">
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                <span>Loading…</span>
              </Button>
              <UILink href="/courses">Standalone link →</UILink>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="space-y-1.5">
                <label htmlFor="ds-input" className="text-sm font-medium">Input (default)</label>
                <Input id="ds-input" placeholder="Search courses or topics" />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="ds-input-error" className="text-sm font-medium">Input (error)</label>
                <Input
                  id="ds-input-error"
                  aria-invalid="true"
                  aria-describedby="ds-input-err-msg"
                  defaultValue="bad-email"
                  className="border-[var(--ds-danger)]"
                />
                <p id="ds-input-err-msg" className="text-xs text-[var(--ds-danger)]">Enter a valid email address.</p>
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium">Select</label>
                <Select defaultValue="js">
                  <SelectTrigger aria-label="Language select">
                    <SelectValue placeholder="Choose language" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="js">JavaScript</SelectItem>
                    <SelectItem value="py">Python</SelectItem>
                    <SelectItem value="java">Java (Read &amp; Predict)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Badge className="bg-[var(--ds-primary)] text-white">Primary</Badge>
              <Badge className="bg-[#F59E0B] text-[#0F172A]">Highlight (charcoal text)</Badge>
              <Badge variant="outline">Outline</Badge>
              <Badge className="bg-[var(--ds-accent-purple)] text-white">Rare Accent</Badge>
              <div className="flex min-w-[200px] flex-1 items-center gap-3">
                <span className="text-xs text-[var(--ds-text-muted)]">Progress</span>
                <Progress value={62} aria-label="Course progress 62 percent" className="flex-1" />
                <span className="font-mono text-xs">62%</span>
              </div>
            </div>
          </div>
        </section>

        {/* Tabs, Dialog, Drawer, Menu, Toast */}
        <section aria-labelledby="ds-overlays" className="space-y-4">
          <h2 id="ds-overlays" className="font-display text-2xl font-bold">Navigation &amp; overlays</h2>
          <div className="space-y-6 rounded-[var(--ds-radius-lg)] border border-[var(--ds-border)] bg-[var(--ds-surface)] p-6">
            <Tabs defaultValue="overview">
              <TabsList>
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="tests">Tests</TabsTrigger>
                <TabsTrigger value="notes">Notes</TabsTrigger>
              </TabsList>
              <TabsContent value="overview" className="pt-3 text-sm text-[var(--ds-text-muted)]">
                Keyboard arrow keys navigate between tab triggers.
              </TabsContent>
              <TabsContent value="tests" className="pt-3 text-sm text-[var(--ds-text-muted)]">
                Test output remains tabular and easy to scan.
              </TabsContent>
              <TabsContent value="notes" className="pt-3 text-sm text-[var(--ds-text-muted)]">
                Notes stay scoped to the active lesson.
              </TabsContent>
            </Tabs>

            <div className="flex flex-wrap gap-3">
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline">Open dialog</Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Confirm action</DialogTitle>
                    <DialogDescription>Dialogs trap focus and close on Escape.</DialogDescription>
                  </DialogHeader>
                  <DialogFooter>
                    <Button variant="outline">Cancel</Button>
                    <Button className="bg-[var(--ds-primary)] text-white">Confirm</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>

              <Drawer>
                <DrawerTrigger asChild>
                  <Button variant="outline">Open drawer</Button>
                </DrawerTrigger>
                <DrawerContent>
                  <DrawerHeader>
                    <DrawerTitle>Lesson chapters</DrawerTitle>
                    <DrawerDescription>Mobile-friendly slide-up drawer.</DrawerDescription>
                  </DrawerHeader>
                  <DrawerFooter>
                    <DrawerClose asChild>
                      <Button variant="outline">Close</Button>
                    </DrawerClose>
                  </DrawerFooter>
                </DrawerContent>
              </Drawer>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline">Open menu</Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuLabel>Actions</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>Reset draft</DropdownMenuItem>
                  <DropdownMenuItem>Copy snippet</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <Button
                variant="outline"
                onClick={() => toast.success("Progress saved to your account.")}
              >
                Trigger toast
              </Button>
            </div>
          </div>
        </section>

        {/* Filter Bar, Table, Pagination */}
        <section aria-labelledby="ds-data" className="space-y-4">
          <h2 id="ds-data" className="font-display text-2xl font-bold">Data display</h2>
          <FilterBar
            filters={[
              { id: "all", label: "All" },
              { id: "free", label: "Free" },
              { id: "pass", label: "Course Pass" },
            ]}
            activeFilter={filter}
            onFilterChange={setFilter}
            searchValue={search}
            onSearchChange={setSearch}
            searchPlaceholder="Filter rows…"
            onReset={() => {
              setFilter("all")
              setSearch("")
            }}
          />

          <div className="overflow-hidden rounded-[var(--ds-radius-lg)] border border-[var(--ds-border)] bg-[var(--ds-surface)]">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Title</TableHead>
                  <TableHead>Format</TableHead>
                  <TableHead>Access</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell className="font-medium">Python Foundations</TableCell>
                  <TableCell>Tutorial + Examples</TableCell>
                  <TableCell><Badge className="bg-[#F59E0B] text-[#0F172A]">Free</Badge></TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">Data Structures Practice</TableCell>
                  <TableCell>Interactive Exercises</TableCell>
                  <TableCell><Badge variant="outline">Course Pass</Badge></TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>

          <Pagination>
            <PaginationContent>
              <PaginationItem><PaginationPrevious href="#ds-data" /></PaginationItem>
              <PaginationItem><PaginationLink href="#ds-data" isActive>1</PaginationLink></PaginationItem>
              <PaginationItem><PaginationLink href="#ds-data">2</PaginationLink></PaginationItem>
              <PaginationItem><PaginationNext href="#ds-data" /></PaginationItem>
            </PaginationContent>
          </Pagination>
        </section>

        {/* Skeleton, Empty State, Error State */}
        <section aria-labelledby="ds-states" className="space-y-4">
          <h2 id="ds-states" className="font-display text-2xl font-bold">Loading, empty &amp; error states</h2>
          <div className="grid gap-4 md:grid-cols-3">
            <Card className="border-[var(--ds-border)] bg-[var(--ds-surface)] p-5">
              <p className="mb-3 text-sm font-semibold">Skeleton</p>
              <div className="space-y-2.5" aria-busy="true">
                <Skeleton className="h-5 w-2/3" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-4/5" />
              </div>
            </Card>
            <EmptyState
              icon={BookOpen}
              title="No matching items"
              description="Try clearing your filters or searching with another term."
              action={{ label: "Reset filters", onClick: () => setFilter("all"), variant: "outline" }}
              compact
            />
            <ErrorState
              title="Could not load data"
              description={sampleError ? "Retry triggered cleanly." : "Upstream request failed. Please try again."}
              onRetry={() => setSampleError((v) => !v)}
              compact
            />
          </div>
        </section>
      </main>
    </div>
  )
}
