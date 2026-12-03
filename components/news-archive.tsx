"use client"

import Link from "next/link"
import { useMemo, useState } from "react"
import { ArrowRight } from "lucide-react"
import type { NewsContent } from "@/lib/content"
import { extractYear, formatNewsDateTimeAttr } from "@/lib/utils"

type NewsItems = NewsContent["items"]

const filterGroups = [
  { id: "all", label: "All" },
  { id: "publications", label: "Publications", categories: ["Publication", "Conference"] },
  {
    id: "talks",
    label: "Talks & Panels",
    categories: ["Distinguished Lecture", "Invited Talk", "Seminar", "Talk", "Panel", "Tutorial", "Workshop"],
  },
  {
    id: "awards",
    label: "Awards & Milestones",
    categories: ["Award", "Internship", "Spotlight", "Acknowledgement", "Announcement"],
  },
] as const

export function NewsArchive({ items }: { items: NewsItems }) {
  const [activeFilter, setActiveFilter] = useState<string>("all")

  const filtered = useMemo(() => {
    if (activeFilter === "all") return items
    const group = filterGroups.find((g) => g.id === activeFilter)
    if (!group || !("categories" in group)) return items
    return items.filter((item) => (group.categories as readonly string[]).includes(item.category))
  }, [activeFilter, items])

  const groupedByYear = useMemo(() => {
    const map = new Map<string, NewsItems>()
    for (const item of filtered) {
      const year = extractYear(item.date) || "Other"
      const list = map.get(year) ?? []
      list.push(item)
      map.set(year, list)
    }
    return [...map.entries()].sort((a, b) => Number(b[0]) - Number(a[0]))
  }, [filtered])

  return (
    <div>
      <div
        role="group"
        aria-label="Filter news by topic"
        className="mb-8 flex flex-wrap gap-2"
      >
        {filterGroups.map((group) => {
          const active = activeFilter === group.id
          return (
            <button
              key={group.id}
              type="button"
              aria-pressed={active}
              onClick={() => setActiveFilter(group.id)}
              className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${
                active
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-muted-foreground hover:border-primary/60 hover:text-foreground"
              }`}
            >
              {group.label}
            </button>
          )
        })}
      </div>

      <div className="space-y-10">
        {groupedByYear.map(([year, yearItems]) => (
          <div key={year}>
            <div className="mb-3 flex items-center gap-4">
              <h2 className="font-serif text-2xl font-medium tracking-[-0.015em] tabular-nums text-foreground">
                {year}
              </h2>
              <div className="h-px flex-1 bg-border" />
              <span className="font-mono text-xs tabular-nums text-muted-foreground">
                {yearItems.length} {yearItems.length === 1 ? "item" : "items"}
              </span>
            </div>

            <ul className="divide-y divide-border border-y border-border">
              {yearItems.map((item) => {
                const isoDate = formatNewsDateTimeAttr(item.date)
                return (
                  <li key={item.slug}>
                    <Link
                      href={`/news/${item.slug}`}
                      className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1.5 py-3.5 sm:grid-cols-[7.4rem_minmax(0,1fr)_auto]"
                    >
                      <time
                        dateTime={isoDate}
                        className="col-start-1 row-start-1 font-mono text-[11px] tabular-nums text-muted-foreground"
                      >
                        {item.date}
                      </time>
                      <span className="col-start-1 row-start-2 flex flex-wrap items-baseline gap-x-2.5 gap-y-1 sm:col-start-2 sm:row-start-1">
                        <span className="text-sm font-semibold leading-snug text-foreground underline-offset-4 group-hover:text-primary-text group-hover:underline">
                          {item.title}
                        </span>
                        <span className="inline-flex items-center rounded bg-secondary px-2 py-0.5 text-[11px] font-medium text-secondary-foreground">
                          {item.category}
                        </span>
                      </span>
                      <ArrowRight
                        aria-hidden="true"
                        className="col-start-2 row-span-2 row-start-1 size-4 text-primary-text sm:col-start-3 sm:row-span-1"
                      />
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}
