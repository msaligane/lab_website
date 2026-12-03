import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import { contentSocialImage, pageMetadata } from "@/lib/metadata"
import { Badge } from "@/components/ui/badge"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { Markdown } from "@/components/markdown"
import { getPageContent, getResearchDetail, getResearchSlugs } from "@/lib/content"

export async function generateStaticParams() {
  const slugs = await getResearchSlugs()
  return slugs.map((slug) => ({ slug }))
}

type ResearchDetailPageProps = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({
  params,
}: ResearchDetailPageProps): Promise<Metadata> {
  const { slug } = await params
  const detail = await getResearchDetail(slug)
  if (!detail) return {}
  const { area } = detail
  const description =
    area.description?.replace(/\s+/g, " ").trim().slice(0, 200) ??
    `${area.title} — research from the ReaLLMASIC Lab.`
  return pageMetadata({
    title: area.title,
    description,
    path: `/research/${slug}`,
    image: await contentSocialImage(detail.html),
    article: true,
  })
}

export default async function ResearchDetailPage({ params }: ResearchDetailPageProps) {
  const { slug } = await params
  const content = await getPageContent()
  const detail = await getResearchDetail(slug)

  if (!detail) {
    notFound()
  }

  const { area, html } = detail

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header content={content.header.data} />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <article className="mx-auto max-w-4xl px-6 pt-8 pb-16 sm:pt-12 lg:px-8">
          <Link
            href="/research"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-text underline-offset-4 hover:underline"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Research
          </Link>

          <header className="mt-6">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-primary-text">
              {area.catchPhrase ?? "Research Focus"}
            </p>
            <h1 className="mt-2.5 font-serif text-3xl font-medium tracking-[-0.02em] text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12] text-balance">
              {area.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              {area.description}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {area.tags.map((tag) => (
                <Badge key={tag} variant="secondary" className="font-mono text-[11px] font-medium">
                  {tag}
                </Badge>
              ))}
            </div>
          </header>

          <Markdown
            html={html}
            className="mt-8 border-t border-border pt-4 text-base leading-relaxed text-foreground/90 [&_h2]:mt-10 [&_h2]:font-serif [&_h2]:text-2xl [&_h2]:font-medium [&_h3]:mt-7 [&_h3]:text-lg [&_h3]:font-semibold [&_p]:mt-4 [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:mt-4 [&_ol]:list-decimal [&_ol]:pl-6 [&_li]:mt-1.5 [&_a]:text-primary-text [&_a]:underline [&_a]:underline-offset-4 [&_img]:mt-6 [&_img]:rounded-xl [&_img]:border [&_img]:border-border [&_p>em]:block [&_p>em]:text-center [&_p>em]:text-sm [&_p>em]:text-muted-foreground"
          />
        </article>
      </main>
      <Footer content={content.footer.data} compact />
    </div>
  )
}
