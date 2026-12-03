import Link from "next/link"
import { NewsList, sortNewsByDate } from "@/components/news-section"
import type { NewsContent, SectionContent } from "@/lib/content"

export function InTheNewsSection({ content }: { content: SectionContent<NewsContent> }) {
  const recentItems = sortNewsByDate(content.data.items).slice(0, 6)

  return (
    <section id="in-the-news" className="min-w-0 scroll-mt-24" aria-labelledby="latest-news-title">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <h2
          id="latest-news-title"
          className="font-serif text-2xl font-medium tracking-[-0.02em] text-foreground sm:text-[1.65rem]"
        >
          Latest from the Lab
        </h2>
        <Link
          href="/news"
          className="text-sm font-semibold text-primary-text underline-offset-4 hover:underline"
        >
          All news
        </Link>
      </div>
      <NewsList items={recentItems} />
    </section>
  )
}
