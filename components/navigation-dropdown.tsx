"use client"

import Link from "next/link"
import { useEffect, useId, useRef, useState } from "react"
import { ChevronDown } from "lucide-react"
import type { HeaderContent } from "@/lib/content"
import { cn } from "@/lib/utils"

export function NavigationDropdown({
  link,
  active = false,
  pathname = null,
}: {
  link: HeaderContent["links"][number]
  active?: boolean
  pathname?: string | null
}) {
  const [open, setOpen] = useState(false)
  const id = useId()
  const root = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!open) return
    const closeOutside = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener("pointerdown", closeOutside)
    return () => document.removeEventListener("pointerdown", closeOutside)
  }, [open])

  return (
    <div ref={root} className="relative flex items-center"
      onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false) }}
      onKeyDown={event => {
        if (event.key === "Escape" && open) {
          event.preventDefault()
          event.stopPropagation()
          setOpen(false)
          trigger.current?.focus()
        }
      }}>
      <Link
        href={link.href}
        aria-current={pathname === link.href ? "page" : undefined}
        className={cn(
          "relative rounded-md py-2 pl-3 pr-0.5 text-sm font-medium transition-colors",
          active
            ? "text-foreground after:absolute after:left-3 after:right-0.5 after:-bottom-[13px] after:h-0.5 after:rounded-full after:bg-primary"
            : "text-muted-foreground hover:text-foreground",
        )}
      >
        {link.name}
      </Link>
      <button ref={trigger} type="button" aria-label={`${link.name} topics`} aria-expanded={open} aria-controls={id}
        onClick={() => setOpen(value => !value)}
        className="mr-2 flex h-8 w-5 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground">
        <ChevronDown aria-hidden="true" className={`h-3.5 w-3.5 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      <div id={id} hidden={!open} className="absolute left-0 top-full z-50 min-w-[20rem] pt-3">
        <div className="overflow-hidden rounded-xl border border-border bg-popover p-1.5 shadow-xl shadow-black/5">
          <p className="px-3 pb-1 pt-2 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            Research areas
          </p>
          {link.children?.map(child => (
            <Link key={child.href} href={child.href} onClick={() => setOpen(false)}
              aria-current={pathname === child.href ? "page" : undefined}
              className={cn(
                "block rounded-lg px-3 py-2 text-sm transition-colors hover:bg-secondary hover:text-primary-text",
                pathname === child.href ? "bg-secondary font-medium text-primary-text" : "text-foreground",
              )}>
              {child.name}
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
