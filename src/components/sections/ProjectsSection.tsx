import Link from "next/link";
import { ArrowUpRight, Code2, ExternalLink } from "lucide-react";
import { FEATURED_PROJECTS } from "@/data/portfolio";
import { FadeIn } from "@/components/FadeIn";
import { SectionHeader } from "@/components/SectionHeader";

/**
 * Section 04 — Projects: Curated software engineering, SaaS, and AI projects.
 */
export function ProjectsSection() {
  const [featuredProject, ...gridProjects] = FEATURED_PROJECTS;

  return (
    <section id="projects" className="arch-section">
      <div className="arch-frame arch-frame-ticks py-20 sm:py-24">
        <FadeIn>
          <SectionHeader
            number="05"
            title="Projects"
            subtitle="Selected software engineering, SaaS, systems, and AI-powered applications."
          />

          <div className="grid gap-px bg-border border border-border md:grid-cols-2">
            {featuredProject ? (
              <article className="group md:col-span-2 grid gap-6 md:grid-cols-12 bg-surface p-6 sm:p-8 transition-colors hover:bg-surface-subtle/40">
                <div className="md:col-span-7 space-y-4">
                  <span className="block font-mono text-xs text-ink-subtle">
                    {featuredProject.number} · {featuredProject.category}
                  </span>

                  <div className="space-y-2">
                    <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-ink">
                      <Link
                        href={`/projects/${featuredProject.slug}`}
                        className="inline-flex items-center gap-1.5 hover:underline"
                      >
                        <span>{featuredProject.title}</span>
                        <ArrowUpRight
                          className="h-4 w-4 text-ink-subtle transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </Link>
                    </h3>
                    <p className="text-sm sm:text-base leading-relaxed text-ink-muted">
                      {featuredProject.shortDescription}
                    </p>
                  </div>

                  <p className="border-l border-border-strong pl-3 text-xs leading-relaxed text-ink-muted">
                    {featuredProject.contribution}
                  </p>
                </div>

                <div className="md:col-span-5 md:border-l md:border-border md:pl-6 flex flex-col justify-between gap-5">
                  <div className="flex flex-wrap gap-1.5">
                    {featuredProject.stack.map((tech) => (
                      <span
                        key={tech}
                        className="border border-border bg-bg px-2 py-0.5 font-mono text-[11px] text-ink-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-4 border-t border-border pt-4 text-xs font-medium text-ink">
                    <Link
                      href={`/projects/${featuredProject.slug}`}
                      className="inline-flex items-center gap-1 text-ink hover:text-ink-muted transition-colors"
                    >
                      <span>Case Study</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>

                    {featuredProject.liveUrl ? (
                      <a
                        href={featuredProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-ink-muted hover:text-ink transition-colors"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Live Site</span>
                      </a>
                    ) : null}

                    {featuredProject.githubUrl ? (
                      <a
                        href={featuredProject.githubUrl}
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
            ) : null}

            {gridProjects.map((project) => (
              <article
                key={project.slug}
                className="group flex flex-col justify-between bg-surface p-6 transition-colors hover:bg-surface-subtle/40"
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

                  <p className="border-l border-border-strong pl-3 text-xs leading-relaxed text-ink-muted">
                    {project.contribution}
                  </p>
                </div>

                <div className="mt-6 space-y-4 border-t border-border pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="border border-border bg-bg px-2 py-0.5 font-mono text-[11px] text-ink-muted"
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
