import { WHAT_I_DO } from "@/data/portfolio";
import { FadeIn } from "@/components/FadeIn";
import { SectionHeader } from "@/components/SectionHeader";

/**
 * Section 08 — What I Do: Core engineering capabilities and product focus areas.
 */
export function WhatIDoSection() {
  return (
    <section id="services" className="arch-section">
      <div className="arch-frame arch-frame-ticks py-20 sm:py-24">
        <FadeIn>
          <SectionHeader
            number="09"
            title="What I Do"
            subtitle="Full-stack engineering, AI applications, SaaS platforms, and maintainable software."
          />

          <div className="grid sm:grid-cols-2 gap-px bg-border border border-border">
            {WHAT_I_DO.map((service) => (
              <article
                key={service.number}
                className="flex flex-col justify-between gap-5 bg-surface p-6 sm:p-7"
              >
                <div className="space-y-2.5">
                  <span className="block font-mono text-xs text-ink-subtle">
                    {service.number}
                  </span>
                  <h3 className="text-lg font-semibold text-ink">
                    {service.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-ink-muted">
                    {service.description}
                  </p>
                </div>

                <ul className="flex flex-wrap gap-2 border-t border-border pt-4">
                  {service.capabilities.map((cap) => (
                    <li
                      key={cap}
                      className="border border-border bg-bg px-2.5 py-1 font-mono text-[11px] text-ink-muted"
                    >
                      {cap}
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
