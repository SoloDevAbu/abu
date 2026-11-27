import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono } from "next/font/google"

import "./globals.css"
import { cn } from "@/lib/utils"

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" })
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" })

export const metadata: Metadata = {
  title: {
    default: "Abu Bakkar Siddique — Full-Stack Developer",
    template: "%s — Abu Bakkar Siddique",
  },
  description:
    "Abu Bakkar Siddique is a full-stack developer building fast, well-crafted web products with Next.js, TypeScript and Node.js.",
}

export const viewport: Viewport = {
  themeColor: "#f4f3ee",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={cn("antialiased", geist.variable, geistMono.variable)}
    >
      <body>{children}</body>
    </html>
  )
}
