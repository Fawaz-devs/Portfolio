import type React from "react"
import Image from "next/image"

/** A plain window chrome: a title strip with a path, no fake traffic-light dots. */
function Frame({ path, children, className = "" }: { path: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`min-w-0 overflow-hidden rounded-lg border border-border bg-card shadow-[0_1px_0_hsl(var(--border)),0_24px_48px_-32px_hsl(var(--foreground)/0.35)] ${className}`}>
      <div className="flex items-center gap-2 border-b border-border bg-secondary/60 px-4 py-2.5">
        <span className="h-2 w-2 rounded-full bg-primary" aria-hidden />
        <span className="min-w-0 truncate font-mono text-xs text-muted-foreground">{path}</span>
      </div>
      {children}
    </div>
  )
}

export function CabaVisual() {
  return (
    <Frame path="caba / dashboard">
      <Image
        src="/CABA.png"
        alt="CABA dashboard with options to enroll faces, start behaviour analysis and view attendance"
        width={1920}
        height={910}
        className="aspect-[16/9] w-full bg-white object-cover"
      />
    </Frame>
  )
}

const endpoints = [
  { method: "POST", path: "/auth/token", note: "JWT login" },
  { method: "GET", path: "/products", note: "list + filter" },
  { method: "POST", path: "/admin/products", note: "admin only" },
  { method: "POST", path: "/cart/items", note: "per-user cart" },
  { method: "POST", path: "/orders/checkout", note: "Stripe intent" },
  { method: "GET", path: "/orders/{id}", note: "order status" },
]

export function ApiVisual() {
  return (
    <Frame path="ecommerce-api  ·  FastAPI + PostgreSQL">
      <div className="bg-[hsl(225_32%_7%)] p-5 font-mono text-[13px] leading-7 text-[hsl(220_25%_88%)] sm:p-6">
        <p className="text-[hsl(221_14%_55%)]"># core routes</p>
        <ul>
          {endpoints.map((e) => (
            <li key={e.path} className="flex gap-3">
              <span className={`w-12 shrink-0 ${e.method === "GET" ? "text-[hsl(152_60%_60%)]" : "text-[hsl(217_92%_70%)]"}`}>
                {e.method}
              </span>
              <span className="min-w-0 flex-1 truncate">{e.path}</span>
              <span className="hidden text-[hsl(221_14%_55%)] sm:inline">{e.note}</span>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-[hsl(221_14%_55%)]">
          <span className="text-[hsl(217_92%_70%)]">$</span> docker compose up{" "}
          <span className="text-[hsl(152_60%_60%)]">✓ api · db</span>
        </p>
      </div>
    </Frame>
  )
}

export function AssistantVisual() {
  return (
    <Frame path="dev-assistant  ·  React + FastAPI + OpenAI">
      <div className="space-y-4 bg-card p-5 text-sm sm:p-6">
        <div className="ml-auto max-w-[85%] rounded-lg bg-primary px-4 py-3 text-primary-foreground">
          Refactor this to async and explain what changed.
        </div>
        <div className="max-w-[92%] space-y-3 rounded-lg border border-border bg-secondary/50 px-4 py-3">
          <pre className="overflow-x-auto font-mono text-[12.5px] leading-6 text-foreground">
            <span className="text-primary">async def</span> fetch_user(id: int):{"\n"}
            {"    "}
            <span className="text-primary">async with</span> session() <span className="text-primary">as</span> db:{"\n"}
            {"        "}
            <span className="text-primary">return await</span> db.get(User, id)
          </pre>
          <p className="text-muted-foreground">
            The DB call no longer blocks the event loop, so other requests are served while it waits.
          </p>
        </div>
      </div>
    </Frame>
  )
}

export function LangLensVisual() {
  return (
    <Frame path="lang-lens  ·  EasyOCR · English + हिन्दी">
      <div className="grid gap-4 bg-card p-5 sm:grid-cols-5 sm:p-6">
        <div className="flex items-center justify-center rounded-md border border-dashed border-border bg-secondary/50 p-4 sm:col-span-2">
          <div className="w-full space-y-2" aria-hidden>
            <div className="h-2 w-4/5 rounded bg-foreground/15" />
            <div className="h-2 w-full rounded bg-foreground/15" />
            <div className="h-2 w-3/5 rounded bg-primary/50" />
            <div className="h-2 w-11/12 rounded bg-foreground/15" />
            <div className="h-2 w-2/3 rounded bg-foreground/15" />
          </div>
        </div>
        <div className="space-y-3 sm:col-span-3">
          <div className="flex items-center justify-between gap-2 rounded-md border border-border px-3 py-2 text-xs">
            <span className="text-muted-foreground">Search</span>
            <span className="font-mono">invoice</span>
          </div>
          <p className="text-sm leading-6">
            Please find the attached <mark className="rounded bg-primary/20 px-0.5 text-foreground">invoice</mark> for
            March. कृपया संलग्न <mark className="rounded bg-primary/20 px-0.5 text-foreground">चालान</mark> देखें।
          </p>
          <span className="inline-block rounded border border-border px-2 py-1 font-mono text-[11px] text-muted-foreground">
            ↓ export .json
          </span>
        </div>
      </div>
    </Frame>
  )
}

const sources = [
  { file: "onboarding-guide.pdf", page: "p. 4", score: "0.91" },
  { file: "security-policy.md", page: "§2.1", score: "0.87" },
]

export function AtlasVisual() {
  return (
    <Frame path="atlas  ·  React + FastAPI + LangChain + ChromaDB">
      <div className="space-y-4 bg-card p-5 text-sm sm:p-6">
        <div className="flex items-center justify-between gap-3 rounded-md border border-border px-3 py-2 text-xs text-muted-foreground">
          <span>12 documents indexed</span>
          <span className="hidden font-mono sm:inline">embeddings · ChromaDB</span>
        </div>
        <div className="ml-auto max-w-[85%] rounded-lg bg-primary px-4 py-3 text-primary-foreground">
          How long do new hires have to finish security training?
        </div>
        <div className="max-w-[94%] space-y-3 rounded-lg border border-border bg-secondary/50 px-4 py-3">
          <p className="leading-6">
            New hires must complete security training within their first 14 days
            <sup className="ml-0.5 font-mono text-[10px] text-primary">[1]</sup>, and access to production systems is
            granted only after it&apos;s done<sup className="ml-0.5 font-mono text-[10px] text-primary">[2]</sup>.
          </p>
          <ul className="space-y-1.5 border-t border-border pt-3">
            {sources.map((s, i) => (
              <li key={s.file} className="flex items-center gap-3 font-mono text-[12px] text-muted-foreground">
                <span className="text-primary">[{i + 1}]</span>
                <span className="min-w-0 flex-1 truncate text-foreground">{s.file}</span>
                <span className="hidden sm:inline">{s.page}</span>
                <span>{s.score}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Frame>
  )
}
