import { ABOUT_CONTENT } from "@/data/portfolio";
import { FadeIn } from "@/components/FadeIn";
import { SectionHeader } from "@/components/SectionHeader";

/**
 * Section 02 — About Me: Concise professional summary and core details.
 */
export function AboutSection() {
  return (
    <section id="about" className="border-t border-border py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-6 sm:px-8">
        <FadeIn>
          <SectionHeader
            number="02"
            title="About Me"
            subtitle="Engineering reliable web products with simplicity and clarity."
          />

          <div className="grid gap-10 lg:grid-cols-12 items-start">
            <div className="lg:col-span-8 space-y-5 text-base leading-relaxed text-ink-muted">
              {ABOUT_CONTENT.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <dl className="lg:col-span-4 grid grid-cols-2 lg:grid-cols-1 gap-4 rounded-xl border border-border bg-surface p-6">
              {ABOUT_CONTENT.facts.map((fact) => (
                <div key={fact.label} className="space-y-1">
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-subtle">
                    {fact.label}
                  </dt>
                  <dd className="text-sm font-medium text-ink">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
