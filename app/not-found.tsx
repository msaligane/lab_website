import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { getPageContent } from "@/lib/content"

export default async function NotFound() {
  const content = await getPageContent()

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header content={content.header.data} />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <section className="mx-auto max-w-6xl px-6 py-20 sm:py-28 lg:px-8">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.1em] text-primary-text">
            404 · Page Not Found
          </p>
          <h1 className="mt-3 font-serif text-4xl font-medium tracking-[-0.02em] text-foreground sm:text-5xl">
            We couldn’t find that page
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            The page may have moved or the URL may be outdated. Explore our research,
            publications, team, or latest news below.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild>
              <Link href="/">Back to Home</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/research">Research</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/publications">Publications</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/news">News &amp; Talks</Link>
            </Button>
          </div>
        </section>
      </main>
      <Footer content={content.footer.data} compact />
    </div>
  )
}
