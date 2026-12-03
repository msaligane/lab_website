"use client"

import { useMemo, useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { responsiveImage } from "@/lib/responsive-images"

type NewsCarouselProps = {
  images: string[]
  altPrefix?: string
}

export function NewsCarousel({ images, altPrefix = "Event photo" }: NewsCarouselProps) {
  const sanitized = useMemo(
    () => images.filter((src) => src && typeof src === "string"),
    [images],
  )
  const [index, setIndex] = useState(0)

  if (sanitized.length === 0) {
    return null
  }

  // Single photo: render a clean figure with no no-op prev/next controls or dots.
  if (sanitized.length === 1) {
    const src = sanitized[0]
    return (
      <figure className="mx-auto mt-8 w-full max-w-3xl overflow-hidden rounded-xl border border-border bg-card">
        <img
          {...responsiveImage(src, "(max-width: 820px) calc(100vw - 48px), 768px")}
          alt={`${altPrefix} photo`}
          className="h-auto w-full object-contain"
        />
      </figure>
    )
  }

  const goPrev = () => {
    setIndex((current) => (current - 1 + sanitized.length) % sanitized.length)
  }

  const goNext = () => {
    setIndex((current) => (current + 1) % sanitized.length)
  }

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={`${altPrefix} gallery`}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") {
          event.preventDefault()
          goPrev()
        } else if (event.key === "ArrowRight") {
          event.preventDefault()
          goNext()
        }
      }}
      className="relative mx-auto mt-8 w-full max-w-3xl overflow-hidden rounded-xl border border-border bg-card"
    >
      <div className="relative aspect-[16/9] bg-secondary/30">
        {sanitized.map((src, idx) =>
          idx === index ? (
            <img
              key={src}
              {...responsiveImage(src, "(max-width: 820px) calc(100vw - 48px), 768px")}
              alt={`${altPrefix} — photo ${idx + 1} of ${sanitized.length}`}
              className="absolute inset-0 h-full w-full object-contain"
            />
          ) : null,
        )}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-3 flex items-center">
        <button
          type="button"
          onClick={goPrev}
          className="pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full border border-border bg-background/95 text-foreground shadow-sm transition-colors hover:bg-secondary"
          aria-label="Previous photo"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
      <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center">
        <button
          type="button"
          onClick={goNext}
          className="pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full border border-border bg-background/95 text-foreground shadow-sm transition-colors hover:bg-secondary"
          aria-label="Next photo"
        >
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
      <p className="sr-only" aria-live="polite" aria-atomic="true">
        Photo {index + 1} of {sanitized.length}
      </p>
      <div className="flex flex-wrap items-center justify-center gap-1 border-t border-border bg-background px-4 py-1.5">
        {sanitized.map((_, idx) => (
          <button
            key={`dot-${idx}`}
            type="button"
            onClick={() => setIndex(idx)}
            className="flex h-11 w-11 items-center justify-center rounded-full"
            aria-current={idx === index ? "true" : undefined}
            aria-label={`Go to slide ${idx + 1}`}
          >
            <span
              aria-hidden="true"
              className={`h-2.5 w-2.5 rounded-full transition-colors ${
                idx === index ? "bg-primary-text" : "border border-foreground/60 bg-background"
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  )
}
