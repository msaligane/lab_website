import Link from "next/link"
import { ArrowRight } from "lucide-react"
import type { NewsContent, SectionContent } from "@/lib/content"
import { formatNewsDateTimeAttr, parseNewsTimestamp } from "@/lib/utils"
import { NewsArchive } from "@/components/news-archive"

type NewsItems = NewsContent["items"]

export function sortNewsByDate(items: NewsItems) {
  return [...items].sort((a, b) => parseNewsTimestamp(b.date) - parseNewsTimestamp(a.date))
}

export function NewsList({
  items,
  showCategory = false,
}: {
  items: NewsItems
  showCategory?: boolean
}) {
  return (
    <ul className="divide-y divide-border border-y border-border">
      {items.map((item) => (
        <li key={item.slug}>
          <Link
            href={`/news/${item.slug}`}
            className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1 py-3 sm:grid-cols-[7.2rem_minmax(0,1fr)_auto]"
          >
            <time
              dateTime={formatNewsDateTimeAttr(item.date)}
              className="col-start-1 row-start-1 font-mono text-[11px] tabular-nums text-muted-foreground"
            >
              {item.date}
            </time>
            <span className="col-start-1 row-start-2 sm:col-start-2 sm:row-start-1">
              <span className="text-sm font-semibold leading-snug text-foreground underline-offset-4 group-hover:text-primary-text group-hover:underline">
                {item.title}
              </span>
              {showCategory && (
                <span className="ml-2 inline-block rounded bg-secondary px-1.5 py-0.5 text-[11px] font-medium text-secondary-foreground">
                  {item.category}
                </span>
              )}
            </span>
            <ArrowRight
              aria-hidden="true"
              className="col-start-2 row-span-2 row-start-1 size-4 text-primary-text sm:col-start-3 sm:row-span-1"
            />
          </Link>
        </li>
      ))}
    </ul>
  )
}

export function NewsSection({ content }: { content: SectionContent<NewsContent> }) {
  const { data } = content
  const sorted = sortNewsByDate(data.items)

  return (
    <section
      id="news"
      className="mx-auto max-w-6xl px-6 pt-10 pb-16 sm:pt-14 lg:px-8"
      aria-labelledby="news-page-title"
    >
      <div className="mb-8 max-w-2xl">
        <p className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-primary-text">
          {data.eyebrow}
        </p>
        <h1
          id="news-page-title"
          className="mt-2 font-serif text-4xl font-medium tracking-[-0.02em] text-foreground sm:text-5xl"
        >
          {data.title}
        </h1>
        {data.description ? (
          <p className="mt-3 text-base leading-relaxed text-muted-foreground sm:text-lg">
            {data.description}
          </p>
        ) : null}
      </div>
      <NewsArchive items={sorted} />
    </section>
  )
}
