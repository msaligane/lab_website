import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { Markdown } from "@/components/markdown"
import type { HeroContent, SectionContent } from "@/lib/content"

export function HeroSection({ content }: { content: SectionContent<HeroContent> }) {
  const { data, html } = content

  return (
    <section className="mx-auto max-w-6xl px-6 pt-8 pb-7 sm:pt-12 sm:pb-9 lg:px-8">
      <p className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-primary-text">
        {data.eyebrow}
      </p>
      <h1 className="mt-2.5 font-serif text-4xl font-medium leading-[1.08] tracking-[-0.025em] text-foreground sm:text-[3.35rem]">
        {data.headline}
      </h1>
      <Markdown
        html={html}
        className="mt-3.5 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg"
      />
      <nav
        aria-label="Lab shortcuts"
        className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-semibold text-primary-text"
      >
        <Link href="#research" className="underline-offset-4 hover:underline md:hidden">
          Projects
        </Link>
        <Link href="#in-the-news" className="underline-offset-4 hover:underline md:hidden">
          News
        </Link>
        <Link href="/publications" className="underline-offset-4 hover:underline">
          Publications
        </Link>
        <Link href="/team" className="underline-offset-4 hover:underline">
          Team
        </Link>
        <a
          href="https://github.com/ReaLLMASIC"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 underline-offset-4 hover:underline"
        >
          Open-source tools
          <ArrowUpRight className="size-3.5" aria-hidden="true" />
          <span className="sr-only"> (opens in new tab)</span>
        </a>
      </nav>
    </section>
  )
}
