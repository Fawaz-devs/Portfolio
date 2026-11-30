import { SectionHeading } from "@/components/section-heading"
import { Reveal } from "@/components/reveal"

const skills = [
  { group: "Languages", items: ["Python", "TypeScript", "JavaScript", "SQL", "Java"] },
  { group: "Frontend", items: ["React", "Next.js", "Tailwind CSS", "HTML5 / CSS3"] },
  { group: "Backend", items: ["FastAPI", "Node.js", "Express", "Django", "REST APIs", "SQLAlchemy", "JWT", "WebSockets"] },
  { group: "AI / ML", items: ["LLM apps", "RAG", "LangChain", "Embeddings", "ChromaDB", "Hugging Face", "OpenCV"] },
  { group: "Data & tools", items: ["PostgreSQL", "MongoDB", "Docker", "Git / GitHub", "Linux", "Postman", "Vercel", "Render"] },
  { group: "Core CS", items: ["Data structures & algorithms", "OOP", "DBMS", "Operating systems", "Networks"] },
]

export function AboutSection() {
  return (
    <section id="about" className="border-t border-border bg-secondary/40 px-4 py-24 sm:px-6 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading label="About" title="I started with models and ended up building the products around them." />

        <div className="grid gap-16 lg:grid-cols-12 lg:gap-14 [&>*]:min-w-0">
          <Reveal className="space-y-5 text-[1.0625rem] leading-relaxed text-muted-foreground lg:col-span-6">
            <p className="text-foreground">
              My degree leaned into AI and machine learning, and my first projects were small computer-vision
              experiments. They worked — but nobody could use them without a real interface and a backend to stand on.
            </p>
            <p>
              So I learned the rest of the stack: React and TypeScript for the front end, then FastAPI, Node.js and
              PostgreSQL for the back. At Lupyd, the collaboration platform I co-founded, I own features all the way
              through — the schema, the API, the UI and the deploy — across web, desktop and mobile.
            </p>
            <p>
              Outside of code I&apos;ve spent a lot of time organising people: I was overall coordinator for our
              college tech &amp; cultural fest, led a team at the Finerva hackathon, and ran communication workshops
              for juniors.
            </p>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-6">
            <h3 className="label mb-5">Toolkit</h3>
            <dl className="divide-y divide-border border-y border-border">
              {skills.map((s) => (
                <div key={s.group} className="grid gap-1 py-4 sm:grid-cols-[7.5rem_1fr] sm:gap-6">
                  <dt className="text-sm font-medium">{s.group}</dt>
                  <dd className="text-[15px] text-muted-foreground">{s.items.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
