"use client"

import type { FormEvent } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Markdown } from "@/components/markdown"
import { CopyEmailButton } from "@/components/copy-email-button"
import type { ContactContent, SectionContent } from "@/lib/content"
import { MapPin, Mail, Phone, Clock } from "lucide-react"

const iconMap = { MapPin, Mail, Phone, Clock }

type ContactSectionProps = {
  content: SectionContent<ContactContent>
}

export function ContactSection({ content }: ContactSectionProps) {
  const { data, html } = content

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const firstName = String(formData.get("firstName") ?? "").trim()
    const lastName = String(formData.get("lastName") ?? "").trim()
    const senderEmail = String(formData.get("email") ?? "").trim()
    const subject = String(formData.get("subject") ?? "Research inquiry").trim()
    const message = String(formData.get("message") ?? "").trim()
    const name = [firstName, lastName].filter(Boolean).join(" ")
    const body = [`Name: ${name}`, `Reply-to: ${senderEmail}`, "", message].join("\n")

    window.location.href = `mailto:${data.recipientEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 pt-10 pb-16 sm:pt-14 lg:px-8">
      <div className="max-w-2xl">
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

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.9fr)]">
        {/* Contact Form */}
        <Card className="bg-card">
          <CardHeader>
            <h2 className="font-serif text-xl font-medium leading-none tracking-[-0.015em] text-foreground">
              {data.formTitle}
            </h2>
            <CardDescription className="text-muted-foreground">
              {data.formDescription}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-5" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="firstName">{data.labels.firstName}</Label>
                  <Input
                    id="firstName"
                    name="firstName"
                    autoComplete="given-name"
                    placeholder="First name"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">{data.labels.lastName}</Label>
                  <Input
                    id="lastName"
                    name="lastName"
                    autoComplete="family-name"
                    placeholder="Last name"
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">{data.labels.email}</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="name@institution.edu"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="subject">{data.labels.subject}</Label>
                <Input
                  id="subject"
                  name="subject"
                  placeholder="Research collaboration"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">{data.labels.message}</Label>
                <Textarea
                  id="message"
                  name="message"
                  placeholder="Tell us about your interest in our research..."
                  rows={4}
                  required
                />
              </div>
              <Button type="submit" className="w-full">
                {data.labels.submit}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Contact Info */}
        <div className="space-y-5">
          {data.info.map((info) => {
            const Icon = iconMap[info.icon as keyof typeof iconMap] ?? MapPin

            return (
              <Card key={info.title} className="bg-card">
                <CardContent className="flex items-start gap-4 pt-6">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <Icon className="h-5 w-5 text-primary-text" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h2 className="font-serif text-lg font-medium tracking-[-0.015em] text-foreground">
                      {info.title}
                    </h2>
                    {info.details.map((detail, index) =>
                      info.icon === "Mail" ? (
                        <div key={index} className="mt-1.5 flex flex-wrap items-center gap-2.5">
                          <a
                            href={`mailto:${detail}`}
                            className="text-sm font-medium text-primary-text underline-offset-4 hover:underline"
                          >
                            {detail}
                          </a>
                          <CopyEmailButton email={detail} />
                        </div>
                      ) : (
                        <p key={index} className="mt-1 text-sm text-muted-foreground">
                          {detail}
                        </p>
                      ),
                    )}
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
