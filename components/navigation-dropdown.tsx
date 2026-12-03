"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useId, useRef, useState } from "react"
import { ChevronDown } from "lucide-react"
import type { HeaderContent } from "@/lib/content"

export function NavigationDropdown({ link }: { link: HeaderContent["links"][number] }) {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const isActive = pathname === link.href || pathname.startsWith(`${link.href}/`)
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
    <div
      ref={root}
      className="relative flex items-center"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          event.preventDefault()
          event.stopPropagation()
          setOpen(false)
          trigger.current?.focus()
        }
      }}
    >
      <Link
        href={link.href}
        aria-current={pathname === link.href ? "page" : undefined}
        className={`text-sm font-medium whitespace-nowrap transition-colors ${
          isActive
            ? "text-primary-text font-semibold"
            : "text-muted-foreground hover:text-primary-text"
        }`}
      >
        {link.name}
      </Link>
      <button
        ref={trigger}
        type="button"
        aria-label={`${link.name} topics`}
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((value) => !value)}
        className="-mr-1.5 ml-0.5 flex h-8 w-8 items-center justify-center rounded text-muted-foreground hover:text-primary-text"
      >
        <ChevronDown
          aria-hidden="true"
          className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>
      <div id={id} hidden={!open} className="absolute left-0 top-full z-50 min-w-[19rem] pt-2">
        <div className="rounded-lg border border-border bg-background p-2 shadow-lg">
          {link.children?.map((child) => {
            const childActive = pathname === child.href
            return (
              <Link
                key={child.href}
                href={child.href}
                aria-current={childActive ? "page" : undefined}
                onClick={() => setOpen(false)}
                className={`block rounded px-3 py-2 text-sm transition-colors ${
                  childActive
                    ? "bg-secondary font-semibold text-primary-text"
                    : "text-foreground hover:bg-secondary hover:text-primary-text"
                }`}
              >
                {child.name}
              </Link>
            )
          })}
        </div>
      </div>
    </div>
  )
}
