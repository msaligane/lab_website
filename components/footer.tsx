import Link from "next/link"
import { responsiveImage } from "@/lib/responsive-images"
import type { FooterContent } from "@/lib/content"
import { isExternalHref } from "@/lib/utils"
import { Github, Linkedin, Mail } from "lucide-react"

const iconMap = { Linkedin, Github, Mail }

type FooterProps = {
  content: FooterContent
  compact?: boolean
}

export function Footer({ content, compact = false }: FooterProps) {
  const showAccent = content.brand.includes(content.brandAccent)
  const brandRemainder = showAccent
    ? content.brand.replace(content.brandAccent, "").trim()
    : content.brand

  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-6xl px-6 py-10 lg:px-8">
        {!compact && content.fundingTitle && content.fundingNote ? (
          <div className="pb-10">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-primary-text">
              {content.fundingTitle}
            </p>
            <p className="mt-2.5 max-w-4xl text-sm leading-relaxed text-muted-foreground">
              {content.fundingNote}
            </p>
            {content.fundingLogos && content.fundingLogos.length > 0 ? (
              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:gap-4">
                {content.fundingLogos.map((funder) => {
                  const imgProps = responsiveImage(funder.image, "144px", 192)
                  const external = isExternalHref(funder.href)
                  const inner = (
                    <span className="flex flex-col items-center gap-1.5">
                      <span className="flex h-16 w-full items-center justify-center rounded-lg border border-border/60 bg-white px-5 py-3 shadow-2xs transition-colors group-hover:border-primary/60 dark:bg-[#EFECE6]">
                        <img
                          {...imgProps}
                          alt={funder.name}
                          className={`w-auto object-contain ${
                            funder.name === "NIST"
                              ? "max-h-7 max-w-[7rem]"
                              : funder.name.includes("NSF")
                                ? "max-h-12 max-w-[8.5rem]"
                                : "max-h-10 max-w-[8.5rem]"
                          }`}
                        />
                      </span>
                      {funder.caption ? (
                        <span className="text-center text-xs text-muted-foreground group-hover:text-primary-text">
                          {funder.caption}
                        </span>
                      ) : null}
                    </span>
                  )

                  if (!funder.href) {
                    return <div key={funder.name}>{inner}</div>
                  }

                  return external ? (
                    <a
                      key={funder.name}
                      href={funder.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group block rounded-lg"
                      title={funder.caption ? `${funder.name} — ${funder.caption}` : funder.name}
                    >
                      {inner}
                    </a>
                  ) : (
                    <Link
                      key={funder.name}
                      href={funder.href}
                      className="group block rounded-lg"
                      title={funder.caption ? `${funder.name} — ${funder.caption}` : funder.name}
                    >
                      {inner}
                    </Link>
                  )
                })}
              </div>
            ) : null}
          </div>
        ) : null}

        <div
          className={`flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center ${
            !compact && content.fundingTitle ? "border-t border-border pt-8" : ""
          }`}
        >
          <div className="flex flex-col gap-1.5">
            <Link href="/" className="inline-flex items-center gap-2.5">
              {content.logoPath ? (
                <img
                  {...responsiveImage(content.logoPath, "32px", 192)}
                  alt=""
                  aria-hidden="true"
                  className="h-8 w-auto shrink-0 object-contain"
                />
              ) : null}
              <span className="whitespace-nowrap font-serif text-lg font-semibold tracking-[-0.015em] text-foreground">
                {showAccent ? (
                  <>
                    <span className="text-primary-text">{content.brandAccent}</span>{" "}
                    {brandRemainder}
                  </>
                ) : (
                  content.brand
                )}
              </span>
            </Link>
            <p className="text-xs text-muted-foreground">
              &copy; {new Date().getFullYear()} {content.brand} · Brown University
            </p>
          </div>

          <div className="flex items-center gap-4">
            {content.social.map((link) => {
              const Icon = iconMap[link.icon as keyof typeof iconMap] ?? Mail
              const external = isExternalHref(link.href)

              return external ? (
                <a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-md p-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-primary-text"
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                  <span className="sr-only">{link.name} (opens in new tab)</span>
                </a>
              ) : (
                <a
                  key={link.name}
                  href={link.href}
                  className="rounded-md p-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-primary-text"
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                  <span className="sr-only">{link.name}</span>
                </a>
              )
            })}
          </div>
        </div>
      </div>
    </footer>
  )
}
