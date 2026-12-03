import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
}

export function isExternalHref(href?: string | null): boolean {
  if (!href) return false
  return /^https?:\/\//i.test(href)
}

export function parseNewsTimestamp(dateStr: string): number {
  const trimmed = dateStr.trim()
  const utc = Date.parse(`${trimmed} UTC`)
  if (!Number.isNaN(utc)) return utc
  const fallback = Date.parse(trimmed)
  if (!Number.isNaN(fallback)) return fallback
  return 0
}

export function formatNewsDateTimeAttr(dateStr: string): string | undefined {
  const ts = parseNewsTimestamp(dateStr)
  if (!ts) return undefined
  return new Date(ts).toISOString().slice(0, 10)
}

export function extractYear(dateStr: string): string {
  const match = dateStr.match(/\b(20\d{2})\b/)
  if (match) return match[1]
  const ts = parseNewsTimestamp(dateStr)
  return ts ? String(new Date(ts).getUTCFullYear()) : ""
}
