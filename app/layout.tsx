import type React from "react"
import type { Metadata } from "next"
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { MotionProvider } from "@/components/motion-provider"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

const sans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" })
const display = Space_Grotesk({ subsets: ["latin"], variable: "--font-display", display: "swap" })
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" })

const title = "Mohammed Fawaz Haneef — Full-Stack Developer"
const description =
  "Full-stack software engineer and co-founder of Lupyd. Builds with React, TypeScript, FastAPI and PostgreSQL, plus RAG and LLM tools. B.Tech CSE, JNTUH 2025. Based in Philadelphia, PA."

export const metadata: Metadata = {
  title,
  description,
  keywords: ["Mohammed Fawaz Haneef", "full-stack developer", "React", "Next.js", "FastAPI", "PostgreSQL", "portfolio"],
  authors: [{ name: "Mohammed Fawaz Haneef" }],
  openGraph: { title, description, siteName: "Mohammed Fawaz Haneef", type: "website" },
  twitter: { card: "summary_large_image", title, description },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${sans.variable} ${display.variable} ${mono.variable}`}>
      <body className="font-sans">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <MotionProvider>
            <a
              href="#main"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
            >
              Skip to content
            </a>
            <Navbar />
            <main id="main">{children}</main>
            <Footer />
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
