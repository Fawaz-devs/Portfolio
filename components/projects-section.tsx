import type React from "react"
import { ArrowUpRight, Github } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"
import { Reveal } from "@/components/reveal"
import { ApiVisual, AssistantVisual, AtlasVisual, CabaVisual, LangLensVisual } from "@/components/project-visuals"
import { site } from "@/lib/site"

type Project = {
  title: string
  kind: string
  summary: string
  points: string[]
  stack: string[]
  githubUrl: string
  liveUrl?: string
  visual: React.ReactNode
}

const projects: Project[] = [
  {
    title: "ATLAS — RAG Knowledge Assistant",
    kind: "AI · Full stack",
    summary:
      "Upload your documents and ask questions about them. ATLAS answers from the passages it retrieves and cites where each answer came from.",
    points: [
      "Ingestion pipeline that chunks documents and stores semantic embeddings in ChromaDB",
      "Retrieval + generation with LangChain and Hugging Face models, returning answers with source attribution",
      "React/TypeScript front end on a FastAPI backend; deployed it and worked through CORS, dependency, memory and health-check issues",
    ],
    stack: ["React", "TypeScript", "FastAPI", "LangChain", "ChromaDB", "Hugging Face"],
    githubUrl: "https://github.com/Fawaz-devs/ATLAS-AI",
    liveUrl: "https://atlasaibyfawaz.vercel.app/",
    visual: <AtlasVisual />,
  },
  {
    title: "CABA — Cognitive Attendance & Behaviour Analysis",
    kind: "Computer vision",
    summary:
      "Takes attendance from a live camera feed and measures how engaged people are, using face recognition and emotion analysis.",
    points: [
      "Face enrollment and recognition pipeline with OpenCV and face_recognition",
      "Real-time emotion detection with DeepFace to estimate attentiveness",
      "Flask app with login, attendance records and face-count views",
    ],
    stack: ["Python", "Flask", "OpenCV", "DeepFace", "NumPy"],
    githubUrl: "https://github.com/Fawaz-devs/COGNITIVE-ATTENDANCE-AND-BEHAVIOUR-ANALYSIS",
    visual: <CabaVisual />,
  },
  {
    title: "E-Commerce REST API",
    kind: "Backend",
    summary:
      "The backend for an online store: auth, product catalogue, per-user carts and full order processing.",
    points: [
      "JWT authentication with role-based admin routes for product management",
      "Cart and order flow backed by PostgreSQL through SQLAlchemy",
      "Stripe payments; containerised with Docker and served by Uvicorn",
    ],
    stack: ["FastAPI", "PostgreSQL", "SQLAlchemy", "JWT", "Stripe", "Docker"],
    githubUrl: "https://github.com/Fawaz-devs/RESTful-API-for-E-Commerce",
    visual: <ApiVisual />,
  },
  {
    title: "AI Developer Assistant",
    kind: "Full stack · LLM",
    summary:
      "A web app that generates, explains and refactors code from plain-English prompts.",
    points: [
      "React + TypeScript interface with input panels and state management",
      "FastAPI service wrapping the OpenAI API with structured prompts",
      "Prompt and response history logged to MongoDB",
    ],
    stack: ["React", "TypeScript", "FastAPI", "OpenAI API", "MongoDB"],
    githubUrl: "https://github.com/Fawaz-devs/FullStack-AI-Application",
    visual: <AssistantVisual />,
  },
  {
    title: "LANG-LENS",
    kind: "OCR · NLP",
    summary:
      "Pulls text out of photos and scans in English and Hindi, then lets you search it.",
    points: [
      "Bilingual text extraction with EasyOCR",
      "Keyword search with highlighted matches in the extracted text",
      "One-click JSON export for storing digitised documents",
    ],
    stack: ["Python", "Streamlit", "EasyOCR", "Pillow", "Regex"],
    githubUrl: "https://github.com/Fawaz-devs/hindi-english-ocr",
    visual: <LangLensVisual />,
  },
]

export function ProjectsSection() {
  return (
    <section id="work" className="border-t border-border px-4 py-24 sm:px-6 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading label="Selected work" title="Things I’ve built">
          A mix of web platforms, APIs and applied machine learning. Each one is on GitHub if you want to read the code.
        </SectionHeading>

        <div className="space-y-24 md:space-y-32">
          {projects.map((p, i) => (
            <ProjectRow key={p.title} project={p} index={i} />
          ))}
        </div>

        <Reveal className="mt-24 flex flex-col gap-4 rounded-lg border border-border bg-card p-6 sm:flex-row sm:items-center sm:justify-between md:mt-32">
          <div>
            <p className="font-medium">And this site.</p>
            <p className="text-sm text-muted-foreground">Next.js, TypeScript, Tailwind CSS and Framer Motion, deployed on Vercel.</p>
          </div>
          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary"
          >
            <span className="link">More on GitHub</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </a>
        </Reveal>
      </div>
    </section>
  )
}

function ProjectRow({ project, index }: { project: Project; index: number }) {
  const flip = index % 2 === 1
  return (
    <article className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14 [&>*]:min-w-0">
      <Reveal className={`lg:col-span-7 ${flip ? "lg:order-2" : ""}`}>{project.visual}</Reveal>

      <Reveal delay={0.08} className={`lg:col-span-5 ${flip ? "lg:order-1" : ""}`}>
        <p className="label mb-3">
          <span className="text-primary">{String(index + 1).padStart(2, "0")}</span>
          <span className="mx-2" aria-hidden>·</span>
          {project.kind}
        </p>
        <h3 className="text-2xl font-semibold leading-tight md:text-3xl">{project.title}</h3>
        <p className="mt-4 leading-relaxed text-muted-foreground">{project.summary}</p>

        <ul className="mt-6 space-y-2.5 text-[15px]">
          {project.points.map((pt) => (
            <li key={pt} className="flex gap-3">
              <span className="mt-[0.6rem] h-1 w-3 shrink-0 rounded-full bg-primary" aria-hidden />
              <span>{pt}</span>
            </li>
          ))}
        </ul>

        <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[13px] text-muted-foreground" aria-label="Tech stack">
          {project.stack.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>

        <div className="mt-7 flex flex-wrap gap-3">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
              aria-label={`Open the live demo of ${project.title}`}
            >
              Live demo
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
          )}
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center gap-2 rounded-md border border-border bg-card px-4 text-sm font-medium transition-colors hover:border-primary/50 hover:text-primary"
            aria-label={`View ${project.title} source on GitHub`}
          >
            <Github className="h-4 w-4" aria-hidden />
            View source
          </a>
        </div>
      </Reveal>
    </article>
  )
}
