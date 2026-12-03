import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { responsiveImage } from "@/lib/responsive-images"

const tapeoutRecords = [
  {
    chip: "CryoSieve QEC Syndrome Co-Processor",
    node: "22 nm FDSOI / Cryo-CMOS",
    year: "2026–2027",
    venue: "ISSCC 2027 (Paper 38.2) & DAC 2026",
    href: "/research/quantum-and-cryogenic-circuits#cryosieve",
  },
  {
    chip: "SIMFONY Multi-Function Health Monitoring Node",
    node: "Low-Power CMOS",
    year: "2026",
    venue: "ESSERC 2026",
    href: "/research/biomedical-sensing#simfony",
  },
  {
    chip: "EdgeLLM rDXE Transformer Accelerator",
    node: "16 nm FinFET",
    year: "2024–2026",
    venue: "CICC 2026",
    href: "/research/edge-ai-llm-systems-co-design#edgellm",
  },
  {
    chip: "Body-Coupled Resonance Transceiver (15 Mb/s)",
    node: "16 nm FinFET",
    year: "2024–2026",
    venue: "CICC 2026 & IEEE TBioCAS",
    href: "/research/biomedical-sensing#human-body-communication",
  },
  {
    chip: "Chip Security Probe-Attack Detector",
    node: "12 / 16 nm FinFET",
    year: "2025–2026",
    venue: "Hardware Security",
    href: "/research/hardware-security",
  },
  {
    chip: "Body-Coupled Communication & Edge AI + eDRAM",
    node: "65 nm / 22 nm FDSOI",
    year: "2025",
    venue: "Biomedical & Memory",
    href: "/research/biomedical-sensing",
  },
  {
    chip: "DNA Synthesis & Sequencing Microelectrode Array",
    node: "130 / 180 nm CMOS",
    year: "2024",
    venue: "SecSenSyn",
    href: "/research/molecular-synthesis-sensing-and-sequencing#secsensyn",
  },
  {
    chip: "Open Se Cura Hardware Root of Trust",
    node: "16 nm FinFET",
    year: "2023–2024",
    venue: "IEEE SSCM 2024",
    href: "/research/hardware-security#open-se-cura",
  },
  {
    chip: "Automated Cryogenic DC–DC Converter & OpenFASOC Sensors",
    node: "12 nm FinFET & 130/180 nm",
    year: "2021–2024",
    venue: "SSCL 2022/2024, ISCAS 2023, SSCM 2024",
    href: "/research/ai-powered-eda-and-circuit-exploration",
  },
]

export function TapeoutsSection() {
  return (
    <section
      id="tapeouts"
      className="scroll-mt-24 border-t border-border py-12"
      aria-labelledby="tapeouts-title"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-primary-text">
            Silicon Portfolio
          </p>
          <h2
            id="tapeouts-title"
            className="mt-1.5 font-serif text-2xl font-medium tracking-[-0.02em] text-foreground sm:text-3xl"
          >
            Chip tapeouts (2021–2026)
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Fabricated test chips spanning 180 nm open-source PDKs to 22 nm FDSOI and 12/16 nm
            FinFET technologies.
          </p>
        </div>

        <figure className="mt-6 rounded-xl border border-border bg-white p-3 sm:p-4">
          <img
            {...responsiveImage(
              "/images/research/tapeouts.png",
              "(max-width: 1024px) calc(100vw - 64px), 1024px",
            )}
            alt="Timeline of ReaLLMASIC Lab chip tapeouts from 2021 to 2026 across 180/130 nm, 65 nm, 22 nm FDSOI, and 16/12 nm processes including OpenFASOC sensors, DNA synthesis, body-coupled communication, EdgeLLM, cryogenic QEC, and probe-attack detection"
            className="mx-auto w-full max-w-5xl object-contain"
          />
          <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-border/60 pt-3 text-xs text-slate-600">
            <span>Tapeout roadmap organized by process node (180/130 nm down to 12/16 nm).</span>
            <a
              href="/images/research/tapeouts.png"
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-[#844518] underline underline-offset-4"
            >
              Open full-resolution image <span className="sr-only">(new tab)</span>
            </a>
          </figcaption>
        </figure>

        <div className="mt-8 overflow-x-auto rounded-xl border border-border shadow-2xs">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-secondary/40 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-muted-foreground">
                <th className="px-4 py-3">Chip / System</th>
                <th className="px-4 py-3">Process</th>
                <th className="px-4 py-3">Year</th>
                <th className="px-4 py-3">Publication / Area</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border bg-card">
              {tapeoutRecords.map((row) => (
                <tr key={row.chip} className="transition-colors hover:bg-secondary/20">
                  <td className="px-4 py-3 font-medium text-foreground">
                    <Link
                      href={row.href}
                      className="inline-flex items-center gap-1.5 hover:text-primary-text hover:underline underline-offset-4"
                    >
                      {row.chip}
                      <ArrowRight className="size-3.5 shrink-0 text-primary-text" aria-hidden="true" />
                    </Link>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 font-mono text-xs text-muted-foreground">
                    {row.node}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 font-mono text-xs tabular-nums text-muted-foreground">
                    {row.year}
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">{row.venue}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
