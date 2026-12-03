"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { NavigationDropdown } from "@/components/navigation-dropdown"
import { responsiveImage } from "@/lib/responsive-images"
import { useRef, useState, useSyncExternalStore } from "react"
import { ChevronDown, Menu, Moon, Sun, X } from "lucide-react"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"
import type { HeaderContent } from "@/lib/content"

type HeaderProps = {
  content: HeaderContent
}

export function Header({ content }: HeaderProps) {
  const pathname = usePathname()
  const mobileTrigger = useRef<HTMLButtonElement>(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [mobileSubOpen, setMobileSubOpen] = useState<Record<string, boolean>>({})
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  )
  const { resolvedTheme, setTheme } = useTheme()

  const showAccent = content.brand.includes(content.brandAccent)
  const brandRemainder = showAccent
    ? content.brand.replace(content.brandAccent, "").trim()
    : content.brand
  const isDark = mounted && resolvedTheme === "dark"

  const toggleTheme = () => {
    setTheme(isDark ? "light" : "dark")
  }

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <header
        onKeyDown={(event) => {
          if (event.key === "Escape" && mobileMenuOpen) {
            setMobileMenuOpen(false)
            mobileTrigger.current?.focus()
          }
        }}
        className="sticky top-0 left-0 right-0 z-50 border-b border-border bg-background/90 backdrop-blur-md"
      >
        <nav
          aria-label="Main navigation"
          className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-3.5 lg:px-8"
        >
          <div className="flex shrink-0 items-center">
            <Link href="/" className="-m-1.5 flex items-center gap-2.5 p-1.5">
              <img
                {...responsiveImage("/images/lab_crest.png", "36px", 192)}
                loading="eager"
                alt=""
                aria-hidden="true"
                className="h-9 w-auto shrink-0"
              />
              <span className="whitespace-nowrap font-serif text-xl font-semibold tracking-[-0.015em] text-foreground sm:text-[1.3rem]">
                {showAccent ? (
                  <>
                    <span className="text-primary-text">{content.brandAccent}</span>{" "}
                    {brandRemainder}
                  </>
                ) : (
                  content.brand
                )}
              </span>
            </Link>
          </div>

          {/* Desktop navigation (lg and up: >=1024px) */}
          <div className="hidden lg:flex lg:items-center lg:gap-x-7">
            {content.links.map((link) => {
              const active = pathname === link.href || pathname.startsWith(`${link.href}/`)
              return link.children && link.children.length > 0 ? (
                <NavigationDropdown key={link.name} link={link} />
              ) : (
                <Link
                  key={link.name}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`whitespace-nowrap text-sm font-medium transition-colors ${
                    active
                      ? "font-semibold text-primary-text"
                      : "text-muted-foreground hover:text-primary-text"
                  }`}
                >
                  {link.name}
                </Link>
              )
            })}
          </div>

          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            >
              {isDark ? (
                <Sun className="h-5 w-5 transition-transform duration-300 ease-out hover:rotate-12" />
              ) : (
                <Moon className="h-5 w-5 transition-transform duration-300 ease-out hover:-rotate-12" />
              )}
            </Button>

            <div className="flex lg:hidden">
              <Button
                variant="ghost"
                size="icon"
                ref={mobileTrigger}
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-navigation"
              >
                <span className="sr-only">
                  {mobileMenuOpen ? "Close main menu" : "Open main menu"}
                </span>
                {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </Button>
            </div>
          </div>
        </nav>

        {/* Mobile menu */}
        <div
          id="mobile-navigation"
          hidden={!mobileMenuOpen}
          className="border-t border-border bg-background lg:hidden"
        >
          <div className="space-y-1 px-6 py-4">
            {content.links.map((link) => {
              const active = pathname === link.href || pathname.startsWith(`${link.href}/`)
              const hasChildren = Boolean(link.children && link.children.length > 0)
              const subOpen = Boolean(mobileSubOpen[link.name])

              return (
                <div key={link.name}>
                  <div className="flex items-center justify-between">
                    <Link
                      href={link.href}
                      aria-current={pathname === link.href ? "page" : undefined}
                      className={`block flex-1 py-2.5 text-base font-medium transition-colors ${
                        active
                          ? "font-semibold text-primary-text"
                          : "text-muted-foreground hover:text-primary-text"
                      }`}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {link.name}
                    </Link>
                    {hasChildren ? (
                      <button
                        type="button"
                        aria-label={`Toggle ${link.name} topics`}
                        aria-expanded={subOpen}
                        onClick={() =>
                          setMobileSubOpen((prev) => ({ ...prev, [link.name]: !prev[link.name] }))
                        }
                        className="flex h-10 w-10 items-center justify-center rounded text-muted-foreground hover:text-primary-text"
                      >
                        <ChevronDown
                          aria-hidden="true"
                          className={`h-4 w-4 transition-transform ${subOpen ? "rotate-180" : ""}`}
                        />
                      </button>
                    ) : null}
                  </div>
                  {hasChildren && subOpen ? (
                    <div className="mb-2 ml-3 border-l border-border pl-4">
                      {link.children?.map((child) => (
                        <Link
                          key={child.name}
                          href={child.href}
                          aria-current={pathname === child.href ? "page" : undefined}
                          className={`block py-2 text-sm transition-colors ${
                            pathname === child.href
                              ? "font-semibold text-primary-text"
                              : "text-muted-foreground hover:text-primary-text"
                          }`}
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
          </div>
        </div>
      </header>
    </>
  )
}
