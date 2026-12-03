import { RecruitmentAnnouncement } from "@/components/recruitment-announcement"
import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { ResearchProjects } from "@/components/research-section"
import { InTheNewsSection } from "@/components/in-the-news-section"
import { SiliconShowcase } from "@/components/silicon-showcase"
import { Footer } from "@/components/footer"
import { getPageContent } from "@/lib/content"
import { siteUrl } from "@/lib/metadata"

export default async function Home() {
  const content = await getPageContent()

  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "ResearchOrganization",
    name: "ReaLLMASIC Lab",
    alternateName: "Saligane Lab",
    url: siteUrl,
    logo: `${siteUrl}/og-default.png`,
    email: content.contact.data.recipientEmail,
    parentOrganization: {
      "@type": "CollegeOrUniversity",
      name: "Brown University",
      url: "https://www.brown.edu",
    },
    founder: {
      "@type": "Person",
      name: content.team.data.pi.name,
      url: content.team.data.pi.moreInfoUrl,
    },
    sameAs: content.footer.data.social
      .map((item) => item.href)
      .filter((href) => href.startsWith("https://")),
  }

  return (
    <div className="min-h-screen bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
      />
      <Header content={content.header.data} />
      <main id="main-content" tabIndex={-1}>
        <HeroSection content={content.hero} />
        <div className="mx-auto grid max-w-6xl gap-8 px-6 pt-2 pb-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-14 lg:px-8">
          <ResearchProjects projects={content.research.data.projects} home />
          <InTheNewsSection content={content.news} />
        </div>
        <SiliconShowcase />
        <RecruitmentAnnouncement />
      </main>
      <Footer content={content.footer.data} />
    </div>
  )
}
