import { ArrowUpRight } from "lucide-react";
import { EXPERIENCE_TIMELINE } from "@/data/portfolio";
import { FadeIn } from "@/components/FadeIn";
import { SectionHeader } from "@/components/SectionHeader";

/**
 * Section 03 — Experience: DuoChat full-time and internship timeline.
 */
export function ExperienceSection() {
  return (
    <section id="experience" className="arch-section">
      <div className="arch-frame arch-frame-ticks py-20 sm:py-24">
        <FadeIn>
          <SectionHeader
            number="04"
            title="Experience"
            subtitle="Progression from Frontend Developer Intern to Full-Stack Developer at DuoChat."
          />

          <div className="relative space-y-6 sm:border-l sm:border-border sm:pl-8">
            {EXPERIENCE_TIMELINE.map((item) => (
              <article
                key={item.id}
                className="relative border border-border bg-surface p-6 sm:p-8 transition-colors hover:border-border-strong"
              >
                <span
                  className="hidden sm:block absolute -left-[33px] top-8 h-px w-8 bg-border-strong"
                  aria-hidden="true"
                />

                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between border-b border-border pb-5">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="text-lg sm:text-xl font-semibold text-ink">
                        {item.role}
                      </h3>
                      {item.status === "Current" ? (
                        <span className="border border-border bg-surface-subtle px-2 py-0.5 font-mono text-[11px] uppercase tracking-wider text-ink">
                          Current
                        </span>
                      ) : null}
                    </div>
                    <div className="flex flex-wrap items-center gap-2 text-sm text-ink-muted">
                      <a
                        href={item.companyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-ink hover:underline"
                      >
                        <span>{item.company}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                      <span aria-hidden="true">·</span>
                      <span>{item.location}</span>
                    </div>
                  </div>

                  <span className="font-mono text-xs text-ink-subtle shrink-0">
                    {item.period}
                  </span>
                </div>

                <div className="mt-5 space-y-4">
                  <p className="text-sm sm:text-base leading-relaxed text-ink-muted">
                    {item.summary}
                  </p>

                  <ul className="space-y-2 text-sm text-ink-muted">
                    {item.contributions.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-px w-2 bg-ink-subtle shrink-0"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2 border-t border-border pt-4">
                    {item.stack.map((tech) => (
                      <span
                        key={tech}
                        className="border border-border bg-bg px-2.5 py-1 font-mono text-[11px] text-ink-muted"
                      >
                        {tech}
                      </span>
                    ))}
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
