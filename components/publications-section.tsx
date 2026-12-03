"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { ArrowRight, Check, Copy, ExternalLink, FileText } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Markdown } from "@/components/markdown"
import { responsiveImage } from "@/lib/responsive-images"
import type { PublicationsContent, SectionContent } from "@/lib/content"
import { isExternalHref, slugify } from "@/lib/utils"

type PublicationsSectionProps = {
  content: SectionContent<PublicationsContent>
}

function buildBibTeX(pub: PublicationsContent["items"][number]) {
  const firstAuthorLast = pub.authors.split(",")[0]?.replace(/\*/g, "").trim().split(/\s+/).pop() || "saligane"
  const titleWord = slugify(pub.title).split("-").find((w) => w.length > 3) || "paper"
  const key = `${slugify(firstAuthorLast)}${pub.year}${titleWord}`
  const entryType = pub.type === "Journal" ? "article" : "inproceedings"
  const venueField = pub.type === "Journal" ? "journal" : "booktitle"
  const lines = [
    `@${entryType}{${key},`,
    `  title = {${pub.title}},`,
    `  author = {${pub.authors.replace(/\*/g, "")}},`,
    `  ${venueField} = {${pub.venue}},`,
    `  year = {${pub.year}},`,
  ]
  if (pub.url && isExternalHref(pub.url)) {
    lines.push(`  url = {${pub.url}},`)
  }
  lines.push("}")
  return lines.join("\n")
}

export function PublicationsSection({ content }: PublicationsSectionProps) {
  const { data, html } = content
  const [typeFilter, setTypeFilter] = useState<"All" | "Conference" | "Journal">("All")
  const [copiedKey, setCopiedKey] = useState<string | null>(null)

  const filteredItems = useMemo(() => {
    if (typeFilter === "All") return data.items
    return data.items.filter((item) => item.type === typeFilter)
  }, [data.items, typeFilter])

  const grouped = useMemo(() => {
    return filteredItems.reduce<Record<string, PublicationsContent["items"]>>((acc, item) => {
      acc[item.year] = acc[item.year] ? [...acc[item.year], item] : [item]
      return acc
    }, {})
  }, [filteredItems])

  const years = useMemo(() => Object.keys(grouped).sort((a, b) => Number(b) - Number(a)), [grouped])

  const hasCoFirstNote = useMemo(
    () => filteredItems.some((item) => item.authors.includes("*")),
    [filteredItems],
  )

  const copyBibTeX = async (pub: PublicationsContent["items"][number], key: string) => {
    try {
      await navigator.clipboard.writeText(buildBibTeX(pub))
      setCopiedKey(key)
      setTimeout(() => setCopiedKey((current) => (current === key ? null : current)), 2000)
    } catch {
      // Clipboard API unavailable
    }
  }

  return (
    <section
      id="publications"
      className="mx-auto max-w-6xl px-6 pt-10 pb-16 sm:pt-14 lg:px-8"
      aria-labelledby="publications-page-title"
    >
      <div className="max-w-3xl">
        <p className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-primary-text">
          {data.eyebrow || "Publications"}
        </p>
        <h1
          id="publications-page-title"
          className="mt-2 font-serif text-4xl font-medium tracking-[-0.02em] text-foreground sm:text-5xl"
        >
          {data.title}
        </h1>
        {html ? (
          <Markdown
            html={html}
            className="mt-3 text-base leading-relaxed text-muted-foreground sm:text-lg"
          />
        ) : null}
      </div>

      {/* Filter & Year jump bar */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-y border-border py-3">
        <div role="group" aria-label="Filter publications by venue type" className="flex flex-wrap gap-2">
          {(["All", "Conference", "Journal"] as const).map((option) => {
            const active = typeFilter === option
            return (
              <button
                key={option}
                type="button"
                aria-pressed={active}
                onClick={() => setTypeFilter(option)}
                className={`rounded-full border px-3.5 py-1 text-sm font-medium transition-colors ${
                  active
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-muted-foreground hover:border-primary/60 hover:text-foreground"
                }`}
              >
                {option}
              </button>
            )
          })}
        </div>

        <nav aria-label="Jump to publication year" className="flex flex-wrap items-center gap-3 text-sm">
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-muted-foreground">
            Year:
          </span>
          {years.map((year) => (
            <a
              key={year}
              href={`#pub-${year}`}
              className="font-mono text-xs font-medium tabular-nums text-primary-text underline-offset-4 hover:underline"
            >
              {year}
            </a>
          ))}
        </nav>
      </div>

      <div className="mt-10 space-y-12">
        {years.map((year) => (
          <div key={year} id={`pub-${year}`} className="scroll-mt-24 space-y-5">
            <div className="flex items-center gap-4">
              <h2 className="font-serif text-2xl font-medium tracking-[-0.015em] tabular-nums text-foreground sm:text-[1.75rem]">
                {year}
              </h2>
              <div className="h-px flex-1 bg-border" />
              <span className="font-mono text-xs tabular-nums text-muted-foreground">
                {grouped[year].length} {grouped[year].length === 1 ? "paper" : "papers"}
              </span>
            </div>

            <ul className="divide-y divide-border border-b border-border">
              {grouped[year].map((pub) => {
                const pubKey = `${pub.year}-${pub.title}`
                const validLinks = pub.links?.filter((link) => link.href && link.href !== "#") ?? []

                return (
                  <li key={pubKey} className="py-5 first:pt-2">
                    <div className="flex flex-col gap-4 sm:flex-row-reverse sm:items-start sm:justify-between sm:gap-6">
                      {pub.thumbnail ? (
                        <div className="w-full shrink-0 overflow-hidden rounded-lg border border-border bg-white p-2 shadow-2xs dark:bg-[#F5F2EC] sm:w-44">
                          <img
                            {...responsiveImage(pub.thumbnail, "(max-width: 640px) 100vw, 176px", 480)}
                            alt={`Figure thumbnail for ${pub.title}`}
                            className="h-24 w-full object-contain sm:h-24"
                          />
                        </div>
                      ) : null}

                      <div className="min-w-0 flex-1 space-y-2">
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <Badge
                            variant={pub.type === "Journal" ? "default" : "secondary"}
                            className={`text-xs ${
                              pub.type === "Conference"
                                ? "bg-crimson text-crimson-foreground"
                                : ""
                            }`}
                          >
                            {pub.type}
                          </Badge>
                          <span className="font-medium text-muted-foreground">{pub.venue}</span>
                        </div>

                        <h3 className="text-base font-semibold leading-snug text-foreground sm:text-lg">
                          {pub.title}
                        </h3>

                        <p className="text-sm text-muted-foreground">{pub.authors}</p>

                        {pub.summary ? (
                          <p className="text-sm leading-relaxed text-foreground/80">
                            {pub.summary}
                          </p>
                        ) : null}

                        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1 text-sm">
                          {validLinks.map((link) => {
                            const external = isExternalHref(link.href)
                            const isPdf = /\.pdf($|#)/i.test(link.href)

                            if (external) {
                              return (
                                <a
                                  key={link.label}
                                  href={link.href}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="inline-flex items-center gap-1 font-medium text-primary-text underline-offset-4 hover:text-primary-text-hover hover:underline"
                                >
                                  {link.label}
                                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                                  <span className="sr-only"> (opens in new tab)</span>
                                </a>
                              )
                            }

                            if (isPdf) {
                              return (
                                <a
                                  key={link.label}
                                  href={link.href}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="inline-flex items-center gap-1 font-medium text-primary-text underline-offset-4 hover:text-primary-text-hover hover:underline"
                                >
                                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                                  {link.label}
                                  <span className="sr-only"> (opens in new tab)</span>
                                </a>
                              )
                            }

                            return (
                              <Link
                                key={link.label}
                                href={link.href}
                                className="inline-flex items-center gap-1 font-medium text-primary-text underline-offset-4 hover:text-primary-text-hover hover:underline"
                              >
                                {link.label}
                                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                              </Link>
                            )
                          })}

                          <button
                            type="button"
                            onClick={() => copyBibTeX(pub, pubKey)}
                            className="inline-flex items-center gap-1 rounded px-2 py-0.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                          >
                            {copiedKey === pubKey ? (
                              <>
                                <Check className="h-3.5 w-3.5 text-primary-text" aria-hidden="true" />
                                Copied BibTeX
                              </>
                            ) : (
                              <>
                                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                                Copy BibTeX
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </div>

      {hasCoFirstNote ? (
        <p className="mt-6 text-xs text-muted-foreground">* Indicates equal contribution.</p>
      ) : null}
    </section>
  )
}
