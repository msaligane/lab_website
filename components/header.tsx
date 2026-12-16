"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { NavigationDropdown } from "@/components/navigation-dropdown"
import { BrandMark } from "@/components/brand-mark"
import { useRef, useState, useSyncExternalStore } from "react"
import { Menu, Moon, Sun, X } from "lucide-react"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"
import type { HeaderContent } from "@/lib/content"
import { cn } from "@/lib/utils"

type HeaderProps = {
  content: HeaderContent
}

export function isActivePath(pathname: string | null, href: string) {
  if (!pathname) return false
  if (href === "/") return pathname === "/"
  return pathname === href || pathname.startsWith(`${href}/`)
}

export function Header({ content }: HeaderProps) {
  const pathname = usePathname()
  const mobileTrigger = useRef<HTMLButtonElement>(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { resolvedTheme, setTheme } = useTheme()
  // The theme is only known in the browser; render the light icon until hydrated.
  const hydrated = useSyncExternalStore(() => () => {}, () => true, () => false)
  const isDark = hydrated && resolvedTheme === "dark"

  const toggleTheme = () => {
    setTheme(isDark ? "light" : "dark")
  }

  const themeIcon = isDark ? (
    <Sun className="h-5 w-5 transition-transform duration-300 ease-out hover:rotate-12" />
  ) : (
    <Moon className="h-5 w-5 transition-transform duration-300 ease-out hover:-rotate-12" />
  )

  return (
    <>
    <a href="#main-content" className="skip-link">Skip to content</a>
    <header onKeyDown={event => {
      if (event.key === "Escape" && mobileMenuOpen) {
        setMobileMenuOpen(false)
        mobileTrigger.current?.focus()
      }
    }} className="sticky top-0 left-0 right-0 z-50 border-b border-border/80 bg-background/85 backdrop-blur-md supports-[backdrop-filter]:bg-background/75">
      <nav aria-label="Main navigation" className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-6 lg:px-8">
        <div className="flex shrink-0">
          <Link href="/" className="-m-1.5 rounded-lg p-1.5" aria-label={`${content.brand} home`}>
            <BrandMark brand={content.brand} accent={content.brandAccent} />
          </Link>
        </div>
        <div className="flex items-center gap-1 xl:hidden">
          <Button
            variant="ghost"
            size="icon"
            ref={mobileTrigger}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
          >
            <span className="sr-only">{mobileMenuOpen ? "Close main menu" : "Open main menu"}</span>
            {mobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </Button>
        </div>
        <div className="hidden xl:flex xl:items-center xl:gap-x-1">
          {content.links.map((link) => {
            const active = isActivePath(pathname, link.href)
            return link.children && link.children.length > 0 ? (
              <NavigationDropdown key={link.name} link={link} active={active} pathname={pathname} />
            ) : (
              <Link
                key={link.name}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative rounded-md px-3 py-2 text-sm font-medium transition-colors",
                  active
                    ? "text-foreground after:absolute after:inset-x-3 after:-bottom-[13px] after:h-0.5 after:rounded-full after:bg-primary"
                    : "text-muted-foreground hover:bg-secondary hover:text-foreground",
                )}
              >
                {link.name}
              </Link>
            )
          })}
          <span aria-hidden="true" className="ml-2 mr-2.5 h-5 w-px bg-border" />
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
          >
            {themeIcon}
          </Button>
        </div>
      </nav>

      {/* Mobile menu */}
        <div id="mobile-navigation" hidden={!mobileMenuOpen} className="border-t border-border xl:hidden">
          <div className="mx-auto max-w-7xl space-y-1 px-6 py-4">
            {content.links.map((link) => {
              const active = isActivePath(pathname, link.href)
              return (
              <div key={link.name}>
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "block rounded-md px-3 py-2 text-base font-medium transition-colors",
                    active ? "bg-secondary text-foreground" : "text-muted-foreground hover:text-primary-text",
                  )}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
                {link.children && link.children.length > 0 ? (
                  <div className="ml-6 border-l border-border pl-3">
                    {link.children.map((child) => (
                      <Link
                        key={child.name}
                        href={child.href}
                        className="block py-1.5 text-sm text-muted-foreground transition-colors hover:text-primary-text"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        {child.name}
                      </Link>
                    ))}
                  </div>
                ) : null}
              </div>
              )
            })}
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
              className="mt-2"
            >
              {themeIcon}
            </Button>
          </div>
        </div>
    </header>
    </>
  )
}
