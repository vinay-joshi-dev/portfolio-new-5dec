import { ArrowUpRight, GitPullRequest } from "lucide-react";
import {
  ACHIEVEMENTS,
  GITHUB_FALLBACK_SNAPSHOT,
  type GitHubProfileSnapshot,
} from "@/data/portfolio";
import { getGitHubProfile } from "@/lib/github";
import { FadeIn } from "@/components/FadeIn";
import { SectionHeader } from "@/components/SectionHeader";

function AchievementsGitHubView({
  snapshot,
}: {
  snapshot: GitHubProfileSnapshot;
}) {
  const primaryLang = snapshot.languageDistribution[0];

  return (
    <section id="github" className="arch-section">
      <div className="arch-frame arch-frame-ticks py-20 sm:py-24">
        <FadeIn className="space-y-10">
          <SectionHeader
            number="03"
            title="Achievements & GitHub"
            subtitle="Key engineering milestones, commit activity, and open-source contributions."
          />

          {/* Key Achievements */}
          <div className="grid md:grid-cols-3 gap-px bg-border border border-border">
            {ACHIEVEMENTS.map((item) => (
              <article
                key={item.title}
                className="bg-surface p-6 space-y-2.5"
              >
                <span className="inline-block font-mono text-xs text-ink-subtle">
                  {item.metric}
                </span>
                <h3 className="text-base font-semibold text-ink">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-ink-muted">
                  {item.detail}
                </p>
              </article>
            ))}
          </div>

          {/* GitHub Activity Summary & Open-Source Contributions */}
          <div className="border border-border bg-surface">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border px-6 py-5 sm:px-8">
              <div className="space-y-1">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-ink-subtle">
                  <span>GitHub Activity</span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {snapshot.source === "live" ? "Live Sync" : "Verified Snapshot"}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-ink">
                  @{snapshot.username}
                </h3>
              </div>

              <a
                href={snapshot.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-sm border border-border bg-surface-subtle px-3.5 py-2 font-mono text-xs font-medium text-ink hover:border-border-strong transition-colors"
              >
                <span>View Profile</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-border border-b border-border">
              <div className="bg-surface px-6 py-4 sm:px-8">
                <div className="font-mono text-[11px] uppercase text-ink-subtle">
                  Commits (1 Year)
                </div>
                <div className="mt-1 text-xl font-semibold text-ink">
                  {snapshot.contributionsLastYear.toLocaleString("en-US")}
                </div>
              </div>
              <div className="bg-surface px-6 py-4 sm:px-8">
                <div className="font-mono text-[11px] uppercase text-ink-subtle">
                  Public Repos
                </div>
                <div className="mt-1 text-xl font-semibold text-ink">
                  {snapshot.publicRepos}
                </div>
              </div>
              <div className="bg-surface px-6 py-4 sm:px-8">
                <div className="font-mono text-[11px] uppercase text-ink-subtle">
                  Followers
                </div>
                <div className="mt-1 text-xl font-semibold text-ink">
                  {snapshot.followers}
                </div>
              </div>
              <div className="bg-surface px-6 py-4 sm:px-8">
                <div className="font-mono text-[11px] uppercase text-ink-subtle">
                  Primary
                </div>
                <div className="mt-1 text-xl font-semibold text-ink">
                  {primaryLang
                    ? `${primaryLang.language} (${primaryLang.percentage}%)`
                    : "—"}
                </div>
              </div>
            </div>

            <div className="px-6 py-4 sm:px-8 border-b border-border bg-bg/50">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-ink-subtle">
                <GitPullRequest className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Open-Source Contributions</span>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-border">
              {snapshot.openSourceContributions.map((item) => (
                <a
                  key={item.url}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between gap-4 bg-surface p-6 sm:p-8 transition-colors hover:bg-surface-subtle/50"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs text-ink-subtle">
                        {item.repo}
                      </span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 shrink-0 text-ink-subtle group-hover:text-ink transition-colors"
                        aria-hidden="true"
                      />
                    </div>

                    <h4 className="text-base font-semibold text-ink group-hover:underline">
                      {item.title}
                    </h4>

                    <p className="text-xs leading-relaxed text-ink-muted">
                      {item.description}
                    </p>
                  </div>

                  <div className="border-t border-border pt-3">
                    <span className="inline-block border border-border bg-bg px-2 py-0.5 font-mono text-[11px] text-ink-muted">
                      {item.badge}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

/**
 * Section 09 — Achievements & GitHub (Server Component with cached live GitHub data).
 */
export async function AchievementsGitHubSection() {
  const snapshot = await getGitHubProfile();
  return <AchievementsGitHubView snapshot={snapshot} />;
}

/**
 * Fallback view for Suspense boundary while GitHub telemetry streams.
 */
export function AchievementsGitHubFallback() {
  return <AchievementsGitHubView snapshot={GITHUB_FALLBACK_SNAPSHOT} />;
}
