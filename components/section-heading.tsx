import type React from "react"
import { Reveal } from "@/components/reveal"

export function SectionHeading({
  label,
  title,
  children,
}: {
  label: string
  title: React.ReactNode
  children?: React.ReactNode
}) {
  return (
    <Reveal as="header" className="mb-12 max-w-2xl md:mb-16">
      <p className="label mb-4 flex items-center gap-3">
        <span className="h-px w-8 bg-primary" aria-hidden />
        {label}
      </p>
      <h2 className="text-3xl font-semibold leading-[1.1] sm:text-4xl md:text-5xl">{title}</h2>
      {children && <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{children}</p>}
    </Reveal>
  )
}
