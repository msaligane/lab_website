import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { responsiveImage } from "@/lib/responsive-images"

const featuredChips = [
  {
    name: "EdgeLLM rDXE Accelerator",
    process: "16 nm FinFET",
    venue: "CICC 2026",
    summary: "11.16 μJ/token scalable ring-based decoder for on-device LLMs.",
    image: "/images/gds/edgellm.png",
    alt: "16 nm FinFET layout of the EdgeLLM rDXE accelerator chip",
    href: "/research/edge-ai-llm-systems-co-design#edgellm",
  },
  {
    name: "Body-Coupled Transceiver",
    process: "16 nm FinFET",
    venue: "CICC & TBioCAS 2026",
    summary: "2.2 pJ/b, 15 Mb/s self-calibrating resonance transceiver for wearables.",
    image: "/images/gds/bcc.png",
    alt: "16 nm FinFET layout of the human-body communication transceiver",
    href: "/research/biomedical-sensing#human-body-communication",
  },
  {
    name: "Cryogenic Power Converter",
    process: "12 nm FinFET",
    venue: "SSCL 2024",
    summary: "Automatically generated integrated DC–DC converter down to 23 K.",
    image: "/images/gds/sscl2024.png",
    alt: "12 nm FinFET layout of the automatically generated cryogenic DC-DC converter",
    href: "/research/ai-powered-eda-and-circuit-exploration",
  },
  {
    name: "Probe-Attack Detector",
    process: "16 nm FinFET",
    venue: "Hardware Security",
    summary: "Physical tamper-sensing silicon built alongside open-source HRoT flows.",
    image: "/images/gds/probe_attack_detector.png",
    alt: "16 nm FinFET layout of the hardware security probe-attack detector chip",
    href: "/research/hardware-security#open-se-cura",
  },
]

export function SiliconShowcase() {
  return (
    <section
      id="silicon"
      aria-labelledby="selected-silicon-title"
      className="mx-auto max-w-6xl px-6 pb-12 lg:px-8"
    >
      <div className="border-t border-border pt-10">
        <div className="mb-5 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          <div>
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-primary-text">
              From design to silicon
            </p>
            <h2
              id="selected-silicon-title"
              className="mt-1 font-serif text-2xl font-medium tracking-[-0.02em] text-foreground sm:text-[1.65rem]"
            >
              Selected chip tapeouts
            </h2>
          </div>
          <Link
            href="/research#tapeouts"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-text underline-offset-4 hover:underline"
          >
            Full tapeout timeline <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featuredChips.map((chip) => (
            <Link
              key={chip.name}
              href={chip.href}
              className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-2xs transition-colors hover:border-primary/60"
            >
              <div className="relative flex h-52 items-center justify-center bg-secondary/40 p-4">
                <img
                  {...responsiveImage(
                    chip.image,
                    "(max-width: 640px) calc(100vw - 80px), (max-width: 1024px) 45vw, 240px",
                    384,
                  )}
                  alt={chip.alt}
                  className="h-full w-full rounded object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <span className="absolute bottom-2.5 left-2.5 rounded bg-background/90 px-2 py-0.5 font-mono text-[11px] font-medium tracking-[0.01em] text-foreground shadow-2xs backdrop-blur-xs">
                  {chip.process}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-4">
                <p className="font-mono text-[11px] font-medium text-primary-text">{chip.venue}</p>
                <h3 className="mt-1 text-sm font-semibold leading-snug text-foreground group-hover:text-primary-text">
                  {chip.name}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                  {chip.summary}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
