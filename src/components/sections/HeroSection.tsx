import Link from "next/link";
import { ArrowUpRight, FileText, Mail } from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";

/**
 * Section 01 — Hero: Minimal introduction, current role, and direct Resume / Contact actions.
 */
export function HeroSection() {
  return (
    <section id="hero" className="pt-20 pb-20 sm:pt-28 sm:pb-24">
      <div className="mx-auto max-w-5xl px-6 sm:px-8">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs text-ink-muted">
            <span className="h-2 w-2 rounded-full bg-emerald" aria-hidden="true" />
            <span>
              {SITE_CONFIG.availability} · {SITE_CONFIG.location}
            </span>
          </div>

          <div className="space-y-4">
            <h1 className="text-4xl sm:text-6xl font-semibold tracking-tight text-ink leading-[1.08]">
              {SITE_CONFIG.name}
            </h1>
            <p className="text-lg sm:text-2xl font-medium text-ink-muted">
              {SITE_CONFIG.title} — {SITE_CONFIG.roleLine}
            </p>
            <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-ink-muted">
              {SITE_CONFIG.hero.intro}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href={SITE_CONFIG.resumeHref}
              className="inline-flex items-center gap-2 rounded-md bg-ink px-5 py-2.5 text-sm font-medium text-surface hover:bg-ink/90 transition-colors"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              <span>Resume</span>
            </Link>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-5 py-2.5 text-sm font-medium text-ink hover:border-border-strong hover:bg-surface-subtle transition-colors"
            >
              <Mail className="h-4 w-4 text-ink-muted" aria-hidden="true" />
              <span>Contact</span>
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-sm text-ink-muted">
            <a
              href={SITE_CONFIG.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-ink transition-colors"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={SITE_CONFIG.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-ink transition-colors"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={`mailto:${SITE_CONFIG.contact.email}`}
              className="inline-flex items-center gap-1 hover:text-ink transition-colors"
            >
              <span>{SITE_CONFIG.contact.email}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
