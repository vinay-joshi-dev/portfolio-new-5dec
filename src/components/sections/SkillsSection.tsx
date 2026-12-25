import { SKILL_GROUPS } from "@/data/portfolio";
import { FadeIn } from "@/components/FadeIn";
import { SectionHeader } from "@/components/SectionHeader";

/**
 * Section 05 — Technical Skills: Languages, frontend, backend, databases, AI, and cloud.
 */
export function SkillsSection() {
  return (
    <section id="skills" className="arch-section">
      <div className="arch-frame arch-frame-ticks py-20 sm:py-24">
        <FadeIn>
          <SectionHeader
            number="06"
            title="Technical Skills"
            subtitle="Core technologies used across production web apps, APIs, databases, AI, and cloud."
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border border border-border">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.id}
                className="bg-surface p-6 space-y-4"
              >
                <h3 className="border-b border-border pb-3 font-mono text-xs font-medium uppercase tracking-wider text-ink-subtle">
                  {group.title}
                </h3>

                <ul className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="border border-border bg-bg px-2.5 py-1 text-xs font-medium text-ink"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
