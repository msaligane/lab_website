import Link from "next/link"
import { ArrowRight } from "lucide-react"

export function RecruitmentAnnouncement() {
  return (
    <section aria-labelledby="recruit-title" className="mx-auto max-w-6xl px-6 pb-12 lg:px-8">
      <div className="flex flex-col items-start justify-between gap-4 rounded-xl border border-border border-l-4 border-l-primary bg-card px-6 py-5 shadow-2xs sm:flex-row sm:items-center">
        <div>
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-primary-text">
            Join our group
          </p>
          <h2
            id="recruit-title"
            className="mt-1 font-serif text-xl font-medium tracking-[-0.015em] text-foreground"
          >
            PhD students, postdoctoral researchers &amp; Brown students
          </h2>
          <p className="mt-1 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            We welcome motivated researchers excited about analog/mixed-signal circuits, AI for chip
            design, biosensors, DNA memory, and cryogenic computing.
          </p>
        </div>
        <Link
          href="/join"
          className="inline-flex shrink-0 items-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:brightness-95"
        >
          Explore opportunities
          <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </div>
    </section>
  )
}
