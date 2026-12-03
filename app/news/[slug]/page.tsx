import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react"
import { contentSocialImage, pageMetadata } from "@/lib/metadata"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { Markdown } from "@/components/markdown"
import { NewsCarousel } from "@/components/news-carousel"
import { getNewsDetail, getNewsSlugs, getPageContent } from "@/lib/content"
import { formatNewsDateTimeAttr, isExternalHref } from "@/lib/utils"
import { siteUrl } from "@/lib/metadata"

export async function generateStaticParams() {
  const slugs = await getNewsSlugs()
  return slugs.map((slug) => ({ slug }))
}

type NewsDetailPageProps = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({
  params,
}: NewsDetailPageProps): Promise<Metadata> {
  const { slug } = await params
  const detail = await getNewsDetail(slug)
  if (!detail) return {}
  const { item } = detail
  const description =
    item.summary?.replace(/\s+/g, " ").trim().slice(0, 200) ??
    `${item.title} — Prof. Mehdi Saligane, ReaLLMASIC Lab.`
  return pageMetadata({
    title: item.title,
    description,
    path: `/news/${slug}`,
    image: await contentSocialImage(detail.html, detail.images),
    article: true,
  })
}

export default async function NewsDetailPage({ params }: NewsDetailPageProps) {
  const { slug } = await params
  const content = await getPageContent()
  const detail = await getNewsDetail(slug)

  if (!detail) {
    notFound()
  }

  const { item, html, images } = detail
  const socialImage = await contentSocialImage(html, images)
  const isoDate = formatNewsDateTimeAttr(item.date)
  const linkAlreadyInBody = Boolean(item.link && html.includes(item.link.href))
  const linkIsExternal = isExternalHref(item.link?.href)

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: item.title,
    description: item.summary,
    datePublished: isoDate,
    url: `${siteUrl}/news/${slug}`,
    image: socialImage ? `${siteUrl}${socialImage}` : `${siteUrl}/og-default.png`,
    publisher: {
      "@type": "Organization",
      name: "ReaLLMASIC Lab",
      url: siteUrl,
    },
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <Header content={content.header.data} />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <article className="mx-auto max-w-4xl px-6 pt-8 pb-16 sm:pt-12 lg:px-8">
          <Link
            href="/news"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-text underline-offset-4 hover:underline"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to News &amp; Talks
          </Link>

          <header className="mt-6">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-primary-text">
              {item.category}
            </p>
            <h1 className="mt-2.5 font-serif text-3xl font-medium tracking-[-0.02em] text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12] text-balance">
              {item.title}
            </h1>
            <p className="mt-3 font-mono text-xs text-muted-foreground">
              <time dateTime={isoDate}>{item.date}</time>
              {item.location ? ` · ${item.location}` : ""}
            </p>
          </header>

          {images.length > 0 ? (
            <NewsCarousel images={images} altPrefix={item.title} />
          ) : null}

          <Markdown
            html={html}
            className="mt-8 text-base leading-relaxed text-foreground/90 [&_h2]:mt-10 [&_h2]:font-serif [&_h2]:text-2xl [&_h2]:font-medium [&_h3]:mt-8 [&_h3]:text-lg [&_h3]:font-semibold [&_p]:mt-4 [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:mt-4 [&_ol]:list-decimal [&_ol]:pl-6 [&_a]:text-primary-text [&_a]:underline [&_a]:underline-offset-4 [&_img]:mt-6 [&_img]:rounded-xl [&_img]:border [&_img]:border-border"
          />

          {item.link && !linkAlreadyInBody ? (
            <p className="mt-8 border-t border-border pt-6">
              {linkIsExternal ? (
                <a
                  href={item.link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-primary-text underline underline-offset-4 hover:text-primary-text-hover"
                >
                  {item.link.label}
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  <span className="sr-only"> (opens in new tab)</span>
                </a>
              ) : (
                <Link
                  href={item.link.href}
                  className="inline-flex items-center gap-1.5 font-semibold text-primary-text underline underline-offset-4 hover:text-primary-text-hover"
                >
                  {item.link.label}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              )}
            </p>
          ) : null}
        </article>
      </main>
      <Footer content={content.footer.data} compact />
    </div>
  )
}
