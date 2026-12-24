import { SKILL_GROUPS } from "@/data/portfolio";
import { FadeIn } from "@/components/FadeIn";
import { SectionHeader } from "@/components/SectionHeader";

/**
 * Section 05 — Technical Skills: Languages, frontend, backend, databases, AI, and cloud.
 */
export function SkillsSection() {
  return (
    <section id="skills" className="border-t border-border py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-6 sm:px-8">
        <FadeIn>
          <SectionHeader
            number="06"
            title="Technical Skills"
            subtitle="Core technologies used across production web apps, APIs, databases, AI, and cloud."
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.id}
                className="rounded-xl border border-border bg-surface p-6 space-y-4"
              >
                <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-ink-subtle">
                  {group.title}
                </h3>

                <ul className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-md border border-border bg-surface-subtle px-2.5 py-1 text-xs font-medium text-ink"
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
