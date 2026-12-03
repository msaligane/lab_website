import type { Metadata } from "next"
import fs from "node:fs/promises"
import path from "node:path"

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.saliganelab.com"

export const defaultSocialImage = "/og-default.png"

/** Use an existing local photo/figure; otherwise retain the 1200x630 branded card. */
export async function contentSocialImage(html: string, photos: string[] = []) {
  const inline = [...html.matchAll(/<img\b[^>]*\bsrc=["']([^"']+)["']/gi)].map((match) => match[1])
  const publicRoot = path.resolve(process.cwd(), "public")
  for (const source of [...photos, ...inline]) {
    if (!source.startsWith("/images/") || !/\.(png|jpe?g|webp)$/i.test(source)) continue
    const file = path.resolve(publicRoot, `.${source}`)
    if (!file.startsWith(`${publicRoot}${path.sep}`)) continue
    try {
      const stat = await fs.stat(file)
      if (stat.isFile() && stat.size < 5_000_000) return source
    } catch {
      // Missing editorial images should not remove the default social image.
    }
  }
  return undefined
}

/** Supply complete social objects: Next.js replaces nested metadata rather than merging it. */
export function pageMetadata({
  title,
  description,
  path: pathname,
  image,
  imageAlt,
  article = false,
}: {
  title: string
  description: string
  path: string
  image?: string
  imageAlt?: string
  article?: boolean
}): Metadata {
  const socialImage = {
    url: image || defaultSocialImage,
    alt: image ? imageAlt || title : "ReaLLMASIC Lab — Prof. Mehdi Saligane (Brown University)",
  }
  return {
    title,
    description,
    alternates: { canonical: pathname },
    openGraph: {
      type: article ? "article" : "website",
      siteName: "ReaLLMASIC Lab",
      title,
      description,
      url: pathname,
      images: [socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [socialImage],
    },
  }
}
