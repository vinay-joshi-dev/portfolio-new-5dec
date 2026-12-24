import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Code2, ExternalLink } from "lucide-react";
import { FEATURED_PROJECTS } from "@/data/portfolio";
import { Navbar } from "@/components/Navbar";

export function generateStaticParams() {
  return FEATURED_PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = FEATURED_PROJECTS.find((item) => item.slug === slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: `${project.title} — ${project.category}`,
    description: project.shortDescription,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = FEATURED_PROJECTS.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <>
      <Navbar />
      <main id="main-content" className="min-h-screen py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-6 sm:px-8 space-y-10">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-5">
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-3.5 py-2 text-xs font-medium text-ink hover:border-border-strong hover:bg-surface-subtle transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Projects</span>
            </Link>

            <span className="font-mono text-xs text-ink-subtle">
              Project {project.number} · {project.category}
            </span>
          </div>

          <header className="space-y-4">
            <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-ink">
              {project.title}
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-ink-muted">
              {project.shortDescription}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-ink px-4 py-2 text-xs font-medium text-surface hover:bg-ink/90 transition-colors"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Live Website</span>
                </a>
              ) : null}

              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-4 py-2 text-xs font-medium text-ink hover:border-border-strong hover:bg-surface-subtle transition-colors"
                >
                  <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>GitHub Repository</span>
                </a>
              ) : null}
            </div>
          </header>

          <section className="rounded-xl border border-border bg-surface p-6 sm:p-8 space-y-3">
            <h2 className="font-mono text-xs uppercase tracking-wider text-ink-subtle">
              Contribution
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-ink">
              {project.contribution}
            </p>
          </section>

          <section className="grid gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-border bg-surface p-6 sm:p-7 space-y-4">
              <h2 className="font-mono text-xs uppercase tracking-wider text-ink-subtle border-b border-border pb-3">
                Key Highlights
              </h2>
              <ul className="space-y-3 text-sm leading-relaxed text-ink-muted">
                {project.highlights.map((note, idx) => (
                  <li key={note} className="flex items-start gap-3">
                    <span className="font-mono text-xs text-ink-subtle pt-0.5">
                      0{idx + 1}
                    </span>
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-border bg-surface p-6 sm:p-7 space-y-4">
              <h2 className="font-mono text-xs uppercase tracking-wider text-ink-subtle border-b border-border pb-3">
                Technology Stack
              </h2>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-border bg-surface-subtle px-2.5 py-1 font-mono text-xs text-ink"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
