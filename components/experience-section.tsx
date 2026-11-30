import { ArrowUpRight } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"
import { Reveal } from "@/components/reveal"

type Entry = {
  when: string
  role: string
  org: string
  href?: string
  points: string[]
}

const work: Entry[] = [
  {
    when: "2023 — Present",
    role: "Co-founder & Software Engineer",
    org: "Lupyd — privacy-first collaboration platform",
    href: "https://lupyd.com",
    points: [
      "Co-founded and built the platform across web, desktop and mobile with React/TypeScript and backend services.",
      "Implemented REST APIs, database schemas, authentication, real-time messaging, notifications and encrypted communication.",
      "Work across frontend, backend, database and mobile code to debug issues and take features from implementation to deployment.",
    ],
  },
  {
    when: "6-month program",
    role: "Graduate IT Trainee",
    org: "Tata Consultancy Services (TCS)",
    points: [
      "Graduate IT training with hands-on software development projects alongside senior engineers.",
      "Collaborated on implementation, debugging and structured problem-solving in a professional engineering workflow.",
    ],
  },
  {
    when: "2021 — 2025",
    role: "B.Tech, Computer Science & Engineering",
    org: "JNTUH University College of Engineering, Manthani",
    points: ["Coursework in data structures & algorithms, OOP, DBMS, operating systems, computer networks, AI and ML."],
  },
]

const certifications = [
  "TCS Graduate IT Program — Software Engineering Training",
  "Cisco Networking Academy — Networking Basics",
  "IBM SkillsBuild — Mastering Data with Machine Learning (internship certificate)",
]

const leadership = [
  "Overall Coordinator, College Tech & Cultural Fest",
  "Team Lead, team BEATS at the Finerva Hackathon",
  "Community Lead — ran technical and English communication training for students",
]

export function ExperienceSection() {
  return (
    <section id="experience" className="border-t border-border px-4 py-24 sm:px-6 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading label="Experience" title="Work, education and leadership" />

        <ol className="border-t border-border">
          {work.map((t, i) => (
            <Reveal
              as="li"
              key={t.role}
              delay={i * 0.04}
              className="grid gap-2 border-b border-border py-8 md:grid-cols-12 md:gap-8 [&>*]:min-w-0"
            >
              <p className="font-mono text-sm text-muted-foreground md:col-span-3 md:pt-1">{t.when}</p>
              <div className="md:col-span-9">
                <h3 className="text-xl font-semibold">{t.role}</h3>
                {t.href ? (
                  <a
                    href={t.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1 text-sm font-medium text-primary"
                  >
                    <span className="link">{t.org}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                  </a>
                ) : (
                  <p className="mt-1 text-sm font-medium text-primary">{t.org}</p>
                )}
                <ul className="mt-4 max-w-2xl space-y-2 leading-relaxed text-muted-foreground">
                  {t.points.map((p) => (
                    <li key={p} className="flex gap-3">
                      <span className="mt-[0.7rem] h-1 w-3 shrink-0 rounded-full bg-primary/60" aria-hidden />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </ol>

        <div className="mt-16 grid gap-12 md:grid-cols-2 [&>*]:min-w-0">
          <Reveal>
            <h3 className="label mb-5">Certifications</h3>
            <ul className="divide-y divide-border border-y border-border">
              {certifications.map((c) => (
                <li key={c} className="py-3.5 text-[15px]">
                  {c}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.06}>
            <h3 className="label mb-5">Leadership</h3>
            <ul className="divide-y divide-border border-y border-border">
              {leadership.map((c) => (
                <li key={c} className="py-3.5 text-[15px]">
                  {c}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
