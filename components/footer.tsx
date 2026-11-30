import { site } from "@/lib/site"

export function Footer() {
  return (
    <footer className="border-t border-border px-4 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {site.name} · {site.location}
        </p>
        <div className="flex gap-5">
          <a href={site.github} target="_blank" rel="noopener noreferrer" className="link hover:text-foreground">
            GitHub
          </a>
          {site.linkedin && (
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="link hover:text-foreground">
              LinkedIn
            </a>
          )}
          <a href={`mailto:${site.email}`} className="link hover:text-foreground">
            Email
          </a>
          <a href="#top" className="link hover:text-foreground">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  )
}
