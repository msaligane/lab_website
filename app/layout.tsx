import React from "react"
import type { Metadata } from "next"
import { IBM_Plex_Mono, Inter, Newsreader } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { siteUrl } from "@/lib/metadata"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  axes: ["opsz"],
  style: ["normal", "italic"],
})
const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-plex-mono",
})

const siteDescription =
  "Led by Prof. Mehdi Saligane at Brown University, the ReaLLMASIC Lab advances AI-driven chip design (gLayout, OpenROAD, OpenFASOC), edge AI accelerators (EdgeLLM, AdaMX), biomedical sensing (SIMFONY), DNA memory, and cryogenic CMOS (CryoSieve)."

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "ReaLLMASIC Lab — Prof. Mehdi Saligane (Brown University)",
    template: "%s · ReaLLMASIC Lab — Prof. Mehdi Saligane",
  },
  description: siteDescription,
  applicationName: "ReaLLMASIC Lab",
  keywords: [
    "Mehdi Saligane",
    "ReaLLMASIC",
    "ReaLLMASIC Lab",
    "Brown University",
    "open-source silicon",
    "analog layout automation",
    "gLayout",
    "OpenROAD",
    "OpenFASOC",
    "AI accelerator",
    "EdgeLLM",
    "AdaMX",
    "SIMFONY",
    "CryoSieve",
    "cryogenic CMOS",
    "quantum error correction",
    "biomedical sensing",
    "DNA memory",
    "chip design",
    "EDA",
  ],
  authors: [{ name: "Mehdi Saligane", url: "https://vivo.brown.edu/display/msaligan" }],
  creator: "Mehdi Saligane",
  publisher: "ReaLLMASIC Lab",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "ReaLLMASIC Lab",
    title: "ReaLLMASIC Lab — Prof. Mehdi Saligane (Brown University)",
    description: siteDescription,
    images: [
      {
        url: "/og-default.png",
        width: 1200,
        height: 630,
        alt: "ReaLLMASIC Lab — Prof. Mehdi Saligane (Brown University)",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ReaLLMASIC Lab — Prof. Mehdi Saligane (Brown University)",
    description: siteDescription,
    images: ["/og-default.png"],
  },
  robots: { index: true, follow: true },
  verification: {
    google: "ld-nRURMtvsKIvSY_efSS35sQLgs9Dh5Iklp77vPaPE",
  },
  icons: {
    icon: [
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/reallmasic_icon.png", sizes: "512x499", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${newsreader.variable} ${ibmPlexMono.variable}`}
    >
      <body className="font-sans antialiased">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          {children}
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  )
}
