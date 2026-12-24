"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Download, ExternalLink, FileText, Printer } from "lucide-react";
import type { ResumeData } from "@/data/portfolio";
import { cn } from "@/lib/utils";

interface ResumeViewerProps {
  resume: ResumeData;
  hasResumePdf: boolean;
}

type ViewMode = "document" | "pdf";

/**
 * Interactive resume viewer defaulting to crisp web-native typography
 * with a clean toggle to inspect, open, download, or print the PDF file.
 */
export function ResumeViewer({ resume, hasResumePdf }: ResumeViewerProps) {
  const [mode, setMode] = useState<ViewMode>("document");

  return (
    <div className="mx-auto max-w-4xl px-6 sm:px-8 space-y-6">
      <div className="no-print flex flex-wrap items-center justify-between gap-4 border-b border-border pb-5">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-3.5 py-2 text-xs font-medium text-ink hover:border-border-strong hover:bg-surface-subtle transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Portfolio</span>
        </Link>

        <div className="flex flex-wrap items-center gap-2.5">
          {hasResumePdf ? (
            <div
              role="group"
              aria-label="Resume view mode"
              className="inline-flex rounded-md border border-border bg-surface-subtle p-0.5"
            >
              <button
                type="button"
                onClick={() => setMode("document")}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded px-3 py-1.5 text-xs font-medium transition-colors",
                  mode === "document"
                    ? "bg-surface text-ink shadow-xs"
                    : "text-ink-muted hover:text-ink"
                )}
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Document View</span>
              </button>
              <button
                type="button"
                onClick={() => setMode("pdf")}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded px-3 py-1.5 text-xs font-medium transition-colors",
                  mode === "pdf"
                    ? "bg-surface text-ink shadow-xs"
                    : "text-ink-muted hover:text-ink"
                )}
              >
                <span>PDF View</span>
              </button>
            </div>
          ) : null}

          {hasResumePdf ? (
            <>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface px-3.5 py-2 text-xs font-medium text-ink hover:border-border-strong hover:bg-surface-subtle transition-colors"
              >
                <span>Open PDF</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <a
                href="/resume.pdf"
                download="Vinay_Joshi_Resume.pdf"
                className="inline-flex items-center gap-1.5 rounded-md bg-ink px-4 py-2 text-xs font-medium text-surface hover:bg-ink/90 transition-colors"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download PDF</span>
              </a>
            </>
          ) : null}

          <button
            type="button"
            onClick={() => window.print()}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-xs font-medium transition-colors",
              hasResumePdf
                ? "border border-border bg-surface text-ink hover:border-border-strong hover:bg-surface-subtle"
                : "bg-ink text-surface hover:bg-ink/90"
            )}
          >
            <Printer className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Print</span>
          </button>
        </div>
      </div>

      {mode === "pdf" && hasResumePdf ? (
        <section className="space-y-3">
          <div className="overflow-hidden rounded-xl border border-border bg-surface">
            <iframe
              src="/resume.pdf#view=FitH"
              title={`${resume.name} Resume PDF`}
              className="h-[82vh] w-full"
            />
          </div>
          <p className="text-center text-xs text-ink-subtle">
            Viewing embedded PDF. On mobile browsers, use{" "}
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-ink"
            >
              Open PDF
            </a>{" "}
            or{" "}
            <a
              href="/resume.pdf"
              download="Vinay_Joshi_Resume.pdf"
              className="underline hover:text-ink"
            >
              Download PDF
            </a>{" "}
            for full-screen viewing.
          </p>
        </section>
      ) : (
        <article className="rounded-xl border border-border bg-surface p-7 sm:p-12 space-y-8 print:border-none print:p-0">
          <header className="border-b border-border pb-6 space-y-2.5">
            <h1 className="text-3xl font-semibold tracking-tight text-ink">
              {resume.name}
            </h1>
            <p className="text-base font-medium text-ink-muted">
              {resume.headline}
            </p>
            <div className="flex flex-wrap gap-x-3 gap-y-1 pt-1 font-mono text-xs text-ink-subtle">
              <span>{resume.location}</span>
              <span aria-hidden="true">·</span>
              <a href={`mailto:${resume.email}`} className="hover:text-ink">
                {resume.email}
              </a>
              <span aria-hidden="true">·</span>
              <span>{resume.phone}</span>
              <span aria-hidden="true">·</span>
              <a
                href={resume.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-ink"
              >
                GitHub
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={resume.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-ink"
              >
                LinkedIn
              </a>
            </div>
          </header>

          <section className="space-y-2">
            <h2 className="font-mono text-xs uppercase tracking-wider text-ink-subtle">
              Summary
            </h2>
            <p className="text-sm leading-relaxed text-ink-muted">
              {resume.summary}
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-mono text-xs uppercase tracking-wider text-ink-subtle border-b border-border pb-2">
              Technical Skills
            </h2>
            <div className="grid gap-2.5 sm:grid-cols-2 text-xs text-ink-muted">
              {resume.skills.map((group) => (
                <div key={group.category} className="leading-relaxed">
                  <span className="font-semibold text-ink">
                    {group.category}:{" "}
                  </span>
                  <span>{group.items}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="font-mono text-xs uppercase tracking-wider text-ink-subtle border-b border-border pb-2">
              Professional Experience
            </h2>
            <div className="space-y-5">
              {resume.experience.map((item) => (
                <div key={item.company} className="space-y-2.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <span className="text-sm font-semibold text-ink">
                        {item.company}
                      </span>
                      <span className="text-sm text-ink-muted">
                        {" "}
                        — {item.role}
                      </span>
                    </div>
                    <span className="font-mono text-xs text-ink-subtle">
                      {item.period}
                    </span>
                  </div>
                  <ul className="space-y-1.5 text-sm leading-relaxed text-ink-muted">
                    {item.highlights.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <span aria-hidden="true">•</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="font-mono text-xs uppercase tracking-wider text-ink-subtle border-b border-border pb-2">
              Projects & Open Source
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {resume.projects.map((project) => (
                <div key={project.name} className="space-y-1">
                  <div className="text-sm font-semibold text-ink">
                    {project.name}
                  </div>
                  <p className="text-xs leading-relaxed text-ink-muted">
                    {project.description}
                  </p>
                </div>
              ))}
            </div>
            <p className="text-xs leading-relaxed text-ink-muted border-t border-border pt-3">
              <span className="font-semibold text-ink">Open Source: </span>
              {resume.openSourceNote}
            </p>
          </section>

          <section className="grid gap-6 sm:grid-cols-2">
            <div className="space-y-2">
              <h2 className="font-mono text-xs uppercase tracking-wider text-ink-subtle border-b border-border pb-2">
                Education
              </h2>
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-sm font-semibold text-ink">
                  {resume.education.degree}
                </span>
                <span className="font-mono text-xs text-ink-subtle">
                  {resume.education.period}
                </span>
              </div>
              <div className="font-mono text-xs text-ink-muted">
                {resume.education.cgpa}
              </div>
              <p className="text-xs leading-relaxed text-ink-muted">
                {resume.education.note}
              </p>
            </div>

            <div className="space-y-2">
              <h2 className="font-mono text-xs uppercase tracking-wider text-ink-subtle border-b border-border pb-2">
                Certifications
              </h2>
              <ul className="space-y-1 text-xs text-ink-muted">
                {resume.certifications.map((cert) => (
                  <li key={cert} className="flex items-start gap-2">
                    <span aria-hidden="true">•</span>
                    <span>{cert}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </article>
      )}
    </div>
  );
}
