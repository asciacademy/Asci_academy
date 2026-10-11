"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command"

export interface CommandPaletteAction {
  id: string
  title: string
  subtitle?: string
  shortcut?: string
  icon?: React.ComponentType<{ className?: string }>
  onSelect?: () => void
  href?: string
}

export interface CommandPaletteGroup {
  heading: string
  actions: CommandPaletteAction[]
}

export interface CommandPaletteProps {
  open?: boolean
  onOpenChange?: (open: boolean) => void
  groups?: CommandPaletteGroup[]
  placeholder?: string
  emptyMessage?: string
  enableKeyboardShortcut?: boolean
}

export function CommandPalette({
  open: controlledOpen,
  onOpenChange: controlledOnOpenChange,
  groups = [],
  placeholder = "Search actions, opportunities, courses...",
  emptyMessage = "No results found.",
  enableKeyboardShortcut = true,
}: CommandPaletteProps) {
  const router = useRouter()
  const [internalOpen, setInternalOpen] = React.useState(false)

  const isControlled = controlledOpen !== undefined
  const open = isControlled ? controlledOpen : internalOpen
  const setOpen = (newOpen: boolean) => {
    if (isControlled) {
      controlledOnOpenChange?.(newOpen)
    } else {
      setInternalOpen(newOpen)
    }
  }

  React.useEffect(() => {
    if (!enableKeyboardShortcut) return

    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setOpen(!open)
      }
    }

    document.addEventListener("keydown", down)
    return () => document.removeEventListener("keydown", down)
  }, [enableKeyboardShortcut, open])

  const handleSelect = (action: CommandPaletteAction) => {
    setOpen(false)
    if (action.onSelect) {
      action.onSelect()
    } else if (action.href) {
      router.push(action.href)
    }
  }

  return (
    <CommandDialog
      open={open}
      onOpenChange={setOpen}
      title="Quick Navigation"
      description="Quick search and commands"
    >
      <CommandInput placeholder={placeholder} />
      <CommandList>
        <CommandEmpty>{emptyMessage}</CommandEmpty>
        {groups.map((group, groupIdx) => (
          <React.Fragment key={group.heading}>
            {groupIdx > 0 && <CommandSeparator />}
            <CommandGroup heading={group.heading}>
              {group.actions.map((action) => {
                const Icon = action.icon
                return (
                  <CommandItem
                    key={action.id}
                    value={action.title}
                    onSelect={() => handleSelect(action)}
                    className="cursor-pointer"
                  >
                    {Icon && <Icon className="mr-2 size-4 text-muted-foreground" />}
                    <div className="flex flex-col">
                      <span className="text-sm font-medium text-foreground">
                        {action.title}
                      </span>
                      {action.subtitle && (
                        <span className="text-xs text-muted-foreground">
                          {action.subtitle}
                        </span>
                      )}
                    </div>
                    {action.shortcut && (
                      <span className="ml-auto text-[10px] font-mono font-medium text-muted-foreground bg-secondary px-1.5 py-0.5 rounded border border-border">
                        {action.shortcut}
                      </span>
                    )}
                  </CommandItem>
                )
              })}
            </CommandGroup>
          </React.Fragment>
        ))}
      </CommandList>
    </CommandDialog>
  )
}
