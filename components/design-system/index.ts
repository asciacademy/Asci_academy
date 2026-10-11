/**
 * ASCI Academy Master Design System
 * 
 * Source of Truth: design.md & Unstop-inspired Design System Specification
 * 
 * Personality & Architecture:
 * - Primary Action Blue: #0073E6 (the ONLY color allowed for primary CTAs, links, active states, focus rings)
 * - Pure White Surfaces: #FFFFFF
 * - Base Canvas: Desktop #DEEDFC | Mobile (<1023px) #FFFFFF
 * - Text & Ink: High contrast #383838 | Muted #757575
 * - Accents: Secondary Gold #FFDD66, Tertiary Green #0073E6, Warning #F6B10A, Error #D63500
 * - Typography: Inter exclusively across all surfaces (JetBrains Mono strictly in code editors/DSA)
 * - 8px-based spacing: 4px, 12px, 24px, 40px, 64px
 * - Shape Language: Full Pill (9999px) for Buttons, Inputs, Search, Chips, Badges; 16px for Cards
 * - Elevation: Default md, Hover lg, Never exceed lg
 */

// 1. Design Tokens
export { ASCI_TOKENS, type AsciTokens } from "@/lib/design-system/tokens"

// 2. Typography & Iconography Primitives
export {
  Typography,
  type TypographyProps,
  type TypographyVariant,
} from "./typography"
export {
  Icon,
  type IconProps,
  type IconSize,
} from "./icon"

// 3. Button System
export { Button, buttonVariants, type ButtonProps } from "@/components/ui/button"

// 4. Card System (8 Canonical Card Types)
export {
  BaseCard,
  BaseCardHeader,
  BaseCardTitle,
  BaseCardDescription,
  BaseCardContent,
  BaseCardFooter,
  type BaseCardProps,
  InteractiveCard,
  type InteractiveCardProps,
  OpportunityCard,
  type OpportunityCardProps,
  CourseCard,
  type CourseCardProps,
  ProfileCard,
  type ProfileCardProps,
  StatCard,
  type StatCardProps,
  TimelineCard,
  type TimelineCardProps,
  type TimelineStatus,
} from "./cards"
export {
  ApplicationCard,
  type ApplicationCardProps,
  type ApplicationStage,
} from "@/components/cards/application-card"
export {
  SkillCard,
  type SkillCardProps,
} from "@/components/cards/skill-card"
export {
  RoadmapItem,
  type RoadmapItemProps,
} from "@/components/cards/roadmap-item"
export {
  DeadlineItem,
  type DeadlineItemProps,
} from "@/components/cards/deadline-item"
export {
  ActivityItem,
  type ActivityItemProps,
} from "@/components/cards/activity-item"
export {
  UniversalOpportunityCard,
  type UniversalOpportunityCardProps,
} from "@/components/opportunities/universal-opportunity-card"

// 5. Input & Chip System (Full Pill Interactive Controls)
export { Chip, type ChipProps } from "@/components/ui/chip"
export {
  Input,
  type InputProps,
  SearchInput,
  type SearchInputProps,
  Select,
  type SelectProps,
  type SelectOption,
  MultiSelect,
  type MultiSelectProps,
  type MultiSelectOption,
  Combobox,
  type ComboboxProps,
  type ComboboxOption,
  DatePicker,
  type DatePickerProps,
  Textarea,
  type TextareaProps,
  Checkbox,
  type CheckboxProps,
  RadioGroup,
  type RadioGroupProps,
  type RadioOption,
  Switch,
  type SwitchProps,
} from "./inputs"

// 6. Extended Shared UI Primitives
export { Badge, badgeVariants, type BadgeProps } from "@/components/ui/badge"
export { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
export {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuGroup,
  DropdownMenuPortal,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuRadioGroup,
} from "@/components/ui/dropdown-menu"
export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from "@/components/ui/tooltip"
export { Modal, type ModalProps } from "@/components/ui/modal"
export {
  Dialog,
  DialogPortal,
  DialogOverlay,
  DialogTrigger,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
export {
  Drawer,
  DrawerPortal,
  DrawerOverlay,
  DrawerTrigger,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerFooter,
  DrawerTitle,
  DrawerDescription,
} from "@/components/ui/drawer"
export { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover"
export { Progress, LabeledProgress } from "@/components/ui/progress"
export { Avatar, AvatarImage, AvatarFallback, AvatarGroup } from "@/components/ui/avatar"
export { Skeleton } from "@/components/ui/skeleton"
export { Toaster } from "@/components/ui/toaster"
export { useToast, toast } from "@/components/ui/use-toast"
export { EmptyState, type EmptyStateProps, type EmptyStateAction } from "@/components/ui/empty-state"
export {
  Pagination,
  PaginationContent,
  PaginationLink,
  PaginationItem,
  PaginationPrevious,
  PaginationNext,
  PaginationEllipsis,
} from "@/components/ui/pagination"
export { FilterBar, type FilterBarProps, type FilterItem } from "@/components/ui/filter-bar"
export { FilterPillGroup, type FilterPillGroupProps, type FilterPillItem } from "@/components/ui/filter-pill"
export {
  CommandPalette,
  type CommandPaletteProps,
  type CommandPaletteAction,
  type CommandPaletteGroup,
} from "@/components/ui/command-palette"

// 7. Authenticated Application Shell & Navigation
export {
  DashboardShell,
  PRIMARY_SHELL_NAV,
  SECONDARY_SHELL_NAV,
  type DashboardShellProps,
  type ShellNavId,
  type NavItemConfig,
} from "@/components/dashboard/dashboard-shell"
export { MobileBottomNav } from "@/components/navigation/mobile-bottom-nav"
