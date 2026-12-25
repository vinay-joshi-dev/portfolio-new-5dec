import { ArrowUpRight, Award } from "lucide-react";
import { CERTIFICATIONS } from "@/data/portfolio";
import { FadeIn } from "@/components/FadeIn";
import { SectionHeader } from "@/components/SectionHeader";

/**
 * Section 07 — Certifications: Verified cloud, AI, and core skill credentials.
 */
export function CertificationsSection() {
  return (
    <section id="certifications" className="arch-section">
      <div className="arch-frame arch-frame-ticks py-20 sm:py-24">
        <FadeIn>
          <SectionHeader
            number="08"
            title="Certifications"
            subtitle="Credentials across AWS, Google Cloud, Microsoft Azure, Oracle, and McKinsey."
          />

          <div className="border border-border bg-surface divide-y divide-border">
            {CERTIFICATIONS.map((cert) => (
              <article
                key={cert.id}
                className="grid md:grid-cols-12 md:divide-x md:divide-border transition-colors hover:bg-surface-subtle/40"
              >
                <div className="md:col-span-2 flex items-center gap-2 px-5 py-3.5 md:py-5 font-mono text-[11px] uppercase tracking-wider text-ink-subtle border-b md:border-b-0 border-border">
                  <Award className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{cert.category}</span>
                </div>

                <div className="md:col-span-5 px-5 py-4 md:py-5 space-y-1">
                  <h3 className="text-base font-semibold leading-snug text-ink">
                    {cert.name}
                  </h3>
                  <p className="text-xs font-medium text-ink-muted">
                    {cert.issuer}
                  </p>
                </div>

                <div className="md:col-span-5 flex items-center justify-between gap-4 px-5 pb-4 md:py-5">
                  <p className="text-xs leading-relaxed text-ink-muted">
                    {cert.focus}
                  </p>

                  {cert.verificationUrl ? (
                    <a
                      href={cert.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center gap-1 font-mono text-xs font-medium text-ink hover:text-ink-muted transition-colors"
                    >
                      <span>Verify</span>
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
