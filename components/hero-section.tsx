"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { ArrowRight, Download, Github, Linkedin, Mail } from "lucide-react"
import { site } from "@/lib/site"

const facts = [
  { term: "Based in", value: "Philadelphia, PA" },
  { term: "Education", value: "B.Tech CSE, JNTUH ’25" },
  { term: "Currently", value: "Co-founder, Lupyd" },
  { term: "Looking for", value: "Entry-level SWE roles" },
]

const ease = [0.22, 1, 0.36, 1] as const
const rise = (delay: number) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.6, ease },
})

export function HeroSection() {
  return (
    <section id="top" className="px-4 pb-20 pt-28 sm:px-6 md:pb-28 md:pt-36">
      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16 [&>*]:min-w-0">
          <div className="lg:col-span-7">
            <motion.p {...rise(0)} className="mb-6 text-[15px] text-muted-foreground">
              <span className="font-medium text-foreground">{site.name}</span>
              <span className="mx-2 text-border" aria-hidden>/</span>
              <span className="whitespace-nowrap">Full-stack developer</span>
            </motion.p>

            <motion.h1
              {...rise(0.06)}
              className="text-[2.6rem] font-semibold leading-[1.04] sm:text-6xl lg:text-[4.25rem]"
            >
              I build web apps end to end, <span className="text-primary">interface to inference.</span>
            </motion.h1>

            <motion.p {...rise(0.14)} className="mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground">
              Computer Science graduate and co-founder of Lupyd, a privacy-first collaboration platform. I work across
              the stack — React and TypeScript on the front, FastAPI and PostgreSQL on the back — and build AI tools
              like ATLAS, a RAG assistant that answers from your own documents.
            </motion.p>

            <motion.div {...rise(0.22)} className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="group inline-flex h-12 items-center gap-2 rounded-md bg-primary px-5 font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                See my work
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
              </a>
              <a
                href={site.resume}
                download
                className="inline-flex h-12 items-center gap-2 rounded-md border border-border bg-card px-5 font-medium transition-colors hover:border-primary/50 hover:text-primary"
              >
                <Download className="h-4 w-4" aria-hidden />
                Download résumé
              </a>
              <div className="flex items-center gap-1 sm:ml-2">
                <a
                  href={site.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="grid h-11 w-11 place-items-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                >
                  <Github className="h-5 w-5" />
                </a>
                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="grid h-11 w-11 place-items-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
                <a
                  href={`mailto:${site.email}`}
                  aria-label="Send me an email"
                  className="grid h-11 w-11 place-items-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                >
                  <Mail className="h-5 w-5" />
                </a>
              </div>
            </motion.div>
          </div>

          <motion.figure
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease }}
            className="relative w-[calc(100%-1rem)] max-w-[20rem] sm:mx-auto sm:max-w-[22rem] lg:col-span-5 lg:mr-0 lg:max-w-[24rem]"
          >
            {/* Offset color block — echoes the navy suit and anchors the photo */}
            <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-lg sm:translate-x-4 sm:translate-y-4 bg-primary" aria-hidden />
            <Image
              src="/FAWAZ.jpg"
              alt="Mohammed Fawaz Haneef"
              width={720}
              height={900}
              priority
              className="relative aspect-[4/5] w-full rounded-lg object-cover object-top"
            />
          </motion.figure>
        </div>

        <motion.dl
          {...rise(0.3)}
          className="mt-20 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-border pt-8 md:mt-24 lg:grid-cols-4"
        >
          {facts.map((f) => (
            <div key={f.term}>
              <dt className="label mb-2">{f.term}</dt>
              <dd className="font-medium">{f.value}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  )
}
