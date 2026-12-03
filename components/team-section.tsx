"use client"

import { useState } from "react"
import { ArrowUpRight, Linkedin, Mail, Minus, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Markdown } from "@/components/markdown"
import type { SectionContent, TeamContent } from "@/lib/content"
import { responsiveImage } from "@/lib/responsive-images"

type TeamSectionProps = {
  content: SectionContent<TeamContent>
}

function normalizeEmailLink(email?: string) {
  if (!email || email === "#") return null
  if (email.startsWith("mailto:") || email.startsWith("http")) return email
  return `mailto:${email}`
}

function normalizeExternalLink(href?: string) {
  return href && href !== "#" ? href : null
}

function MemberPortrait({
  image,
  name,
  initials,
  sizeClass = "h-24 w-24",
  sizes = "96px",
}: {
  image?: string
  name: string
  initials: string
  sizeClass?: string
  sizes?: string
}) {
  const [failed, setFailed] = useState(false)

  if (image && !failed) {
    return (
      <div
        className={`${sizeClass} relative shrink-0 overflow-hidden rounded-full border border-border/60 bg-secondary/40`}
      >
        <img
          {...responsiveImage(image, sizes, 192)}
          alt={name}
          onError={() => setFailed(true)}
          className="h-full w-full object-cover object-center"
        />
      </div>
    )
  }

  return (
    <div
      aria-hidden="true"
      className={`${sizeClass} flex shrink-0 items-center justify-center rounded-full bg-primary/15 text-lg font-semibold text-primary-text`}
    >
      {initials}
    </div>
  )
}

export function TeamSection({ content }: TeamSectionProps) {
  const { data, html } = content
  const [openAlumni, setOpenAlumni] = useState<Record<string, boolean>>({})
  const piEmailHref = normalizeEmailLink(data.pi.email)
  const piLinkedInHref = normalizeExternalLink(data.pi.linkedin)
  const piMoreInfoHref = normalizeExternalLink(data.pi.moreInfoUrl)

  const toggleAlumni = (name: string) => {
    setOpenAlumni((current) => ({ ...current, [name]: !current[name] }))
  }

  return (
    <section id="team" className="mx-auto max-w-6xl px-6 pt-10 pb-16 sm:pt-14 lg:px-8">
      <div className="max-w-3xl">
        <p className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-primary-text">
          {data.eyebrow}
        </p>
        <h1 className="mt-2 font-serif text-4xl font-medium tracking-[-0.02em] text-foreground sm:text-5xl">
          {data.title}
        </h1>
        <Markdown
          html={html}
          className="mt-3 text-base leading-relaxed text-muted-foreground sm:text-lg"
        />
      </div>

      {/* Group photos — proportional 1.5fr : 2.3fr matches their 3:2 and 2.3:1 aspect ratios at equal height with zero cropping */}
      <div className="mt-8 grid grid-cols-1 items-stretch gap-5 md:grid-cols-[1.5fr_2.3fr]">
        <img
          {...responsiveImage(
            data.groupPhoto?.image ?? "/images/team/group_photo.png",
            "(max-width: 767px) calc(100vw - 48px), (max-width: 1200px) 38vw, 430px",
          )}
          alt={data.groupPhoto?.alt ?? "ReaLLMASIC Lab group photo"}
          loading="eager"
          className="h-auto w-full rounded-xl border border-border/60"
        />
        {data.groupPhoto ? (
          <img
            {...responsiveImage(
              "/images/team/group_photo.png",
              "(max-width: 767px) calc(100vw - 48px), (max-width: 1200px) 58vw, 660px",
            )}
            alt="Earlier ReaLLMASIC Lab group portrait"
            className="h-auto w-full rounded-xl border border-border/60"
          />
        ) : null}
      </div>

      {/* Principal Investigator — dedicated horizontal feature card */}
      <div className="mt-14">
        <h2 className="mb-4 font-serif text-2xl font-medium tracking-[-0.02em] text-foreground sm:text-[1.65rem]">
          Principal Investigator
        </h2>
        <Card className="bg-card transition-colors hover:border-primary/50">
          <CardContent className="flex flex-col items-start gap-6 py-6 sm:flex-row sm:items-center">
            <MemberPortrait
              image={data.pi.image}
              name={data.pi.name}
              initials={data.pi.initials}
              sizeClass="h-28 w-28"
              sizes="112px"
            />
            <div className="min-w-0 flex-1">
              <h3 className="font-serif text-2xl font-medium tracking-[-0.015em] text-foreground">
                {data.pi.name}
              </h3>
              <p className="mt-0.5 text-sm font-semibold text-primary-text">{data.pi.role}</p>
              {data.pi.specialty ? (
                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">
                  {data.pi.specialty}
                </p>
              ) : null}
              <div className="mt-4 flex flex-wrap items-center gap-3">
                {piMoreInfoHref ? (
                  <a
                    href={piMoreInfoHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-md border border-border bg-background px-3 py-1.5 text-xs font-semibold text-primary-text transition-colors hover:border-primary/60 hover:bg-secondary"
                  >
                    Brown VIVO Profile
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="sr-only"> (opens in new tab)</span>
                  </a>
                ) : null}
                {piEmailHref ? (
                  <a
                    href={piEmailHref}
                    className="inline-flex items-center gap-1.5 rounded-md bg-secondary px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-primary/20 hover:text-primary-text"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    {data.pi.email}
                  </a>
                ) : null}
                {piLinkedInHref ? (
                  <a
                    href={piLinkedInHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md bg-secondary px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-primary/20 hover:text-primary-text"
                  >
                    <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                    LinkedIn
                    <span className="sr-only"> (opens in new tab)</span>
                  </a>
                ) : null}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Research groups & Alumni */}
      <div className="mt-12 space-y-12">
        {data.groups.map((group) => {
          if (!group.members.length) return null
          const isAlumni = group.title.toLowerCase().includes("alumni")

          return (
            <div key={group.title}>
              <h2 className="mb-5 font-serif text-2xl font-medium tracking-[-0.02em] text-foreground sm:text-[1.65rem]">
                {group.title}
              </h2>

              {isAlumni ? (
                <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                  {group.members.map((member) => {
                    const details = member.introduction || member.specialty
                    const expanded = Boolean(openAlumni[member.name])
                    return (
                      <div
                        key={member.name}
                        className="rounded-lg border border-border bg-card px-4 py-3"
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <p className="font-semibold text-foreground">{member.name}</p>
                            <p className="text-sm text-muted-foreground">{member.role}</p>
                          </div>
                          {details ? (
                            <Button
                              variant="outline"
                              size="icon"
                              onClick={() => toggleAlumni(member.name)}
                              aria-expanded={expanded}
                              aria-label={`Toggle bio for ${member.name}`}
                            >
                              {expanded ? (
                                <Minus className="h-4 w-4" aria-hidden="true" />
                              ) : (
                                <Plus className="h-4 w-4" aria-hidden="true" />
                              )}
                            </Button>
                          ) : null}
                        </div>
                        {expanded && details ? (
                          <p className="mt-3 border-t border-border/60 pt-3 text-sm leading-relaxed text-muted-foreground">
                            {details}
                          </p>
                        ) : null}
                      </div>
                    )
                  })}
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {group.members.map((member) => {
                    const emailHref = normalizeEmailLink(member.email)
                    const linkedInHref = normalizeExternalLink(member.linkedin)

                    return (
                      <Card
                        key={member.name}
                        className="flex flex-col bg-card transition-colors hover:border-primary/50"
                      >
                        <CardHeader className="items-center text-center">
                          <div className="mx-auto mb-2">
                            <MemberPortrait
                              image={member.image}
                              name={member.name}
                              initials={member.initials}
                            />
                          </div>
                          <CardTitle className="text-base text-foreground">{member.name}</CardTitle>
                          <CardDescription className="font-medium text-primary-text">
                            {member.role}
                            {member.started ? (
                              <span className="mt-1 block font-mono text-[11px] font-normal text-muted-foreground">
                                Started {member.started}
                              </span>
                            ) : null}
                          </CardDescription>
                        </CardHeader>
                        <CardContent className="flex flex-1 flex-col justify-between text-center">
                          {member.specialty ? (
                            <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
                              {member.specialty}
                            </p>
                          ) : (
                            <div />
                          )}
                          {emailHref || linkedInHref ? (
                            <div className="flex justify-center gap-3">
                              {emailHref ? (
                                <a
                                  href={emailHref}
                                  className="rounded-full bg-secondary p-2 text-muted-foreground transition-colors hover:bg-primary/20 hover:text-primary-text"
                                >
                                  <Mail className="h-4 w-4" aria-hidden="true" />
                                  <span className="sr-only">Email {member.name}</span>
                                </a>
                              ) : null}
                              {linkedInHref ? (
                                <a
                                  href={linkedInHref}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="rounded-full bg-secondary p-2 text-muted-foreground transition-colors hover:bg-primary/20 hover:text-primary-text"
                                >
                                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                                  <span className="sr-only">
                                    {member.name} on LinkedIn (opens in new tab)
                                  </span>
                                </a>
                              ) : null}
                            </div>
                          ) : null}
                        </CardContent>
                      </Card>
                    )
                  })}
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Life in the lab gallery */}
      {data.gallery ? (
        <section aria-labelledby="lab-gallery-title" className="mt-16 border-t border-border pt-12">
          <h2
            id="lab-gallery-title"
            className="font-serif text-2xl font-medium tracking-[-0.02em] text-foreground sm:text-3xl"
          >
            {data.gallery.title}
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            {data.gallery.photos.map((photo) => (
              <figure key={photo.image}>
                <a
                  href={photo.image}
                  target="_blank"
                  rel="noreferrer"
                  className="block overflow-hidden rounded-xl border border-border/60"
                >
                  <img
                    {...responsiveImage(
                      photo.image,
                      "(max-width: 768px) calc(100vw - 48px), (max-width: 1200px) calc(50vw - 44px), 544px",
                    )}
                    alt={photo.alt}
                    className="h-auto w-full transition-transform duration-300 hover:scale-[1.01]"
                  />
                  <span className="sr-only">Open full-resolution photo (opens in new tab)</span>
                </a>
              </figure>
            ))}
          </div>
        </section>
      ) : null}
    </section>
  )
}
