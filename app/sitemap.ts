import type { MetadataRoute } from "next"
import { getNewsContent, getResearchSlugs } from "@/lib/content"
import { siteUrl } from "@/lib/metadata"
import { parseNewsTimestamp } from "@/lib/utils"

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [newsContent, researchSlugs] = await Promise.all([
    getNewsContent(),
    getResearchSlugs(),
  ])

  const latestNewsDate = newsContent.data.items.reduce((max, item) => {
    const ts = parseNewsTimestamp(item.date)
    return ts > max ? ts : max
  }, 0)

  const defaultLastMod = latestNewsDate ? new Date(latestNewsDate) : undefined

  const staticRoutes: { path: string; priority: number }[] = [
    { path: "", priority: 1 },
    { path: "/research", priority: 0.9 },
    { path: "/team", priority: 0.9 },
    { path: "/publications", priority: 0.8 },
    { path: "/news", priority: 0.7 },
    { path: "/join", priority: 0.7 },
    { path: "/contact", priority: 0.5 },
  ]

  return [
    ...staticRoutes.map(({ path, priority }) => ({
      url: `${siteUrl}${path}`,
      lastModified: defaultLastMod,
      changeFrequency: "monthly" as const,
      priority,
    })),
    ...newsContent.data.items.map((item) => {
      const ts = parseNewsTimestamp(item.date)
      return {
        url: `${siteUrl}/news/${item.slug}`,
        lastModified: ts ? new Date(ts) : defaultLastMod,
        changeFrequency: "monthly" as const,
        priority: 0.6,
      }
    }),
    ...researchSlugs.map((slug) => ({
      url: `${siteUrl}/research/${slug}`,
      lastModified: defaultLastMod,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ]
}
