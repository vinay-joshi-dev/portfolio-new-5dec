import Link from "next/link";
import { ArrowUpRight, Code2, ExternalLink } from "lucide-react";
import { FEATURED_PROJECTS } from "@/data/portfolio";
import { FadeIn } from "@/components/FadeIn";
import { SectionHeader } from "@/components/SectionHeader";

/**
 * Section 04 — Projects: Curated software engineering, SaaS, and AI projects.
 */
export function ProjectsSection() {
  return (
    <section id="projects" className="border-t border-border py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-6 sm:px-8">
        <FadeIn>
          <SectionHeader
            number="05"
            title="Projects"
            subtitle="Selected software engineering, SaaS, and AI-powered applications."
          />

          <div className="grid gap-6 md:grid-cols-2">
            {FEATURED_PROJECTS.map((project) => (
              <article
                key={project.slug}
                className="group flex flex-col justify-between rounded-xl border border-border bg-surface p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-border-strong"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs text-ink-subtle">
                      {project.number} · {project.category}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-xl font-semibold tracking-tight text-ink">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-1.5 hover:underline"
                      >
                        <span>{project.title}</span>
                        <ArrowUpRight
                          className="h-4 w-4 text-ink-subtle transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </Link>
                    </h3>
                    <p className="text-sm leading-relaxed text-ink-muted">
                      {project.shortDescription}
                    </p>
                  </div>

                  <p className="border-l-2 border-border pl-3 text-xs leading-relaxed text-ink-muted">
                    {project.contribution}
                  </p>
                </div>

                <div className="mt-6 space-y-4 border-t border-border pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-border bg-surface-subtle px-2 py-0.5 font-mono text-[11px] text-ink-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-ink">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1 text-ink hover:text-ink-muted transition-colors"
                    >
                      <span>Case Study</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>

                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-ink-muted hover:text-ink transition-colors"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Live Site</span>
                      </a>
                    ) : null}

                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-ink-muted hover:text-ink transition-colors"
                      >
                        <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>GitHub</span>
                      </a>
                    ) : null}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
