"use client"

import { useState } from "react"
import { ArrowUpRight, Check, Copy, Download } from "lucide-react"
import { Reveal } from "@/components/reveal"
import { site } from "@/lib/site"

export function ContactSection() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${site.email}`
    }
  }

  const links = [
    { label: "GitHub", value: `@${site.githubHandle}`, href: site.github },
    ...(site.linkedin ? [{ label: "LinkedIn", value: "Profile", href: site.linkedin }] : [])  ]

  return (
    <section id="contact" className="px-4 pb-24 sm:px-6 md:pb-32">
      <Reveal className="mx-auto max-w-6xl overflow-hidden rounded-xl bg-primary text-primary-foreground">
        <div className="grid gap-12 p-8 sm:p-12 lg:grid-cols-12 lg:p-16 [&>*]:min-w-0">
          <div className="lg:col-span-7">
            <p className="mb-5 font-mono text-xs uppercase tracking-[0.14em] opacity-75">Contact</p>
            <h2 className="text-4xl font-semibold leading-[1.05] sm:text-5xl md:text-6xl">
              Hiring for a developer role? Let&apos;s talk.
            </h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed opacity-85">
              I&apos;m looking for full-time software engineering roles — full-stack, backend or frontend. Email is
              the quickest way to reach me.
            </p>

            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href={`mailto:${site.email}`}
                className="inline-flex h-12 items-center gap-2 rounded-md bg-primary-foreground px-5 font-medium text-primary transition-opacity hover:opacity-90"
              >
                Email me
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </a>
              <a
                href={site.resume}
                download
                className="inline-flex h-12 items-center gap-2 rounded-md border border-primary-foreground/30 px-5 font-medium transition-colors hover:bg-primary-foreground/10"
              >
                <Download className="h-4 w-4" aria-hidden />
                Résumé (PDF)
              </a>
            </div>
          </div>

          <div className="flex flex-col justify-end lg:col-span-5">
            <button
              type="button"
              onClick={copyEmail}
              className="group mb-2 flex w-full items-center justify-between gap-4 border-b border-primary-foreground/25 py-4 text-left"
            >
              <span className="min-w-0">
                <span className="block font-mono text-xs uppercase tracking-[0.14em] opacity-70">Email</span>
                <span className="block truncate text-lg font-medium">{site.email}</span>
              </span>
              <span className="inline-flex shrink-0 items-center gap-1.5 text-sm opacity-80 group-hover:opacity-100" aria-live="polite">
                {copied ? <Check className="h-4 w-4" aria-hidden /> : <Copy className="h-4 w-4" aria-hidden />}
                {copied ? "Copied" : "Copy"}
              </span>
            </button>
            <ul>
              {links.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    target={l.href.startsWith("http") ? "_blank" : undefined}
                    rel={l.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="group flex items-center justify-between gap-4 border-b border-primary-foreground/25 py-4"
                  >
                    <span>
                      <span className="block font-mono text-xs uppercase tracking-[0.14em] opacity-70">{l.label}</span>
                      <span className="block text-lg font-medium">{l.value}</span>
                    </span>
                    <ArrowUpRight
                      className="h-5 w-5 opacity-70 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                      aria-hidden
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
