import Link from "next/link"
import { ArrowDown, ArrowRight } from "lucide-react"
import type { ResearchContent, SectionContent } from "@/lib/content"
import { slugify } from "@/lib/utils"

type ResearchLinks = ResearchContent["projects"]

function ResearchList({ items }: { items: ResearchLinks }) {
  return (
    <ul className="divide-y divide-border border-y border-border">
      {items.map(({ title, description, href }) => (
        <li key={href}>
          <Link href={href} className="group flex items-center justify-between gap-4 py-3">
            <span>
              <span className="block font-semibold leading-snug text-foreground underline-offset-4 group-hover:text-primary-text group-hover:underline">
                {title}
              </span>
              <span className="mt-1 block text-sm leading-snug text-muted-foreground">
                {description}
              </span>
            </span>
            <ArrowRight aria-hidden="true" className="size-4 shrink-0 text-primary-text" />
          </Link>
        </li>
      ))}
    </ul>
  )
}

export function ResearchProjects({
  projects,
  home = false,
}: {
  projects: ResearchLinks
  home?: boolean
}) {
  return (
    <section
      id={home ? "research" : "research-projects"}
      className="min-w-0 scroll-mt-24"
      aria-labelledby="research-projects-title"
    >
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <h2
          id="research-projects-title"
          className="font-serif text-2xl font-medium tracking-[-0.02em] text-foreground sm:text-[1.65rem]"
        >
          Research projects
        </h2>
        {home && (
          <Link
            href="/research"
            className="text-sm font-semibold text-primary-text underline-offset-4 hover:underline"
          >
            All research
          </Link>
        )}
      </div>
      <ResearchList items={projects} />
    </section>
  )
}

export function ResearchSection({ content }: { content: SectionContent<ResearchContent> }) {
  const { data } = content
  const areas = data.areas.map(({ title, description }) => ({
    title,
    description,
    href: `/research/${slugify(title)}`,
  }))

  return (
    <section
      id="research"
      className="mx-auto max-w-6xl px-6 pt-10 pb-8 sm:pt-14 lg:px-8"
      aria-labelledby="research-page-title"
    >
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-primary-text">
            {data.eyebrow}
          </p>
          <h1
            id="research-page-title"
            className="mt-2 font-serif text-4xl font-medium tracking-[-0.02em] text-foreground sm:text-5xl"
          >
            {data.title}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground sm:text-lg">
            {data.description}
          </p>
        </div>
        <Link
          href="#tapeouts"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-text underline-offset-4 hover:underline"
        >
          Chip tapeouts <ArrowDown className="size-4" aria-hidden="true" />
        </Link>
      </div>

      {/* Featured projects grid */}
      <section aria-labelledby="featured-projects-title" className="mb-12">
        <h2
          id="featured-projects-title"
          className="mb-4 font-serif text-2xl font-medium tracking-[-0.02em] text-foreground sm:text-[1.65rem]"
        >
          Featured projects
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data.projects.map(({ title, area, description, href }) => (
            <Link
              key={href}
              href={href}
              className="group flex flex-col justify-between rounded-xl border border-border bg-card p-5 shadow-2xs transition-colors hover:border-primary/60"
            >
              <div>
                {area ? (
                  <p className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-primary-text">
                    {area}
                  </p>
                ) : null}
                <h3 className="mt-1.5 text-base font-semibold text-foreground group-hover:text-primary-text">
                  {title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {description}
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-primary-text">
                Read overview <ArrowRight className="size-3.5" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Six research pillars */}
      <section aria-labelledby="research-areas-title">
        <h2
          id="research-areas-title"
          className="mb-4 font-serif text-2xl font-medium tracking-[-0.02em] text-foreground sm:text-[1.65rem]"
        >
          Research areas
        </h2>
        <ResearchList items={areas} />
      </section>
    </section>
  )
}
