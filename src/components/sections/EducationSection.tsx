import { GraduationCap } from "lucide-react";
import { EDUCATION_ITEMS } from "@/data/portfolio";
import { FadeIn } from "@/components/FadeIn";
import { SectionHeader } from "@/components/SectionHeader";

/**
 * Section 06 — Education: Academic background and computer science foundations.
 */
export function EducationSection() {
  return (
    <section id="education" className="border-t border-border py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-6 sm:px-8">
        <FadeIn>
          <SectionHeader
            number="07"
            title="Education"
            subtitle="Academic computer science foundations and structured technical study."
          />

          <div className="grid gap-6 md:grid-cols-2">
            {EDUCATION_ITEMS.map((item) => (
              <article
                key={item.id}
                className="rounded-xl border border-border bg-surface p-6 sm:p-7 space-y-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <h3 className="text-lg font-semibold text-ink">
                      {item.title}
                    </h3>
                    <p className="text-sm text-ink-muted">{item.institution}</p>
                  </div>
                  <GraduationCap
                    className="h-5 w-5 text-ink-subtle shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-ink-subtle">
                  <span>{item.period}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.location}</span>
                </div>

                <p className="text-sm leading-relaxed text-ink-muted">
                  {item.summary}
                </p>

                <ul className="space-y-2 border-t border-border pt-4 text-sm text-ink-muted">
                  {item.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 rounded-full bg-ink-subtle shrink-0"
                        aria-hidden="true"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
