import { ArrowUpRight, Award } from "lucide-react";
import { CERTIFICATIONS } from "@/data/portfolio";
import { FadeIn } from "@/components/FadeIn";
import { SectionHeader } from "@/components/SectionHeader";

/**
 * Section 07 — Certifications: Verified cloud, AI, and core skill credentials.
 */
export function CertificationsSection() {
  return (
    <section
      id="certifications"
      className="border-t border-border py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-6 sm:px-8">
        <FadeIn>
          <SectionHeader
            number="08"
            title="Certifications"
            subtitle="Credentials across AWS, Google Cloud, Microsoft Azure, Oracle, and McKinsey."
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CERTIFICATIONS.map((cert) => (
              <article
                key={cert.id}
                className="flex flex-col justify-between gap-4 rounded-xl border border-border bg-surface p-6 transition-colors hover:border-border-strong"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-ink-subtle">
                      <Award className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{cert.category}</span>
                    </span>
                    <span className="text-xs font-medium text-ink-muted">
                      {cert.issuer}
                    </span>
                  </div>

                  <h3 className="text-base font-semibold leading-snug text-ink">
                    {cert.name}
                  </h3>
                </div>

                <div className="space-y-3 border-t border-border pt-3">
                  <p className="text-xs leading-relaxed text-ink-muted">
                    {cert.focus}
                  </p>

                  {cert.verificationUrl ? (
                    <a
                      href={cert.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-ink hover:text-ink-muted transition-colors"
                    >
                      <span>Verify credential</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
