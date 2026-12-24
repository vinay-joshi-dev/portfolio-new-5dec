import { cacheLife } from "next/cache";
import {
  GITHUB_FALLBACK_SNAPSHOT,
  type GitHubProfileSnapshot,
  type OpenSourceContribution,
} from "@/data/portfolio";

interface GitHubUserApiResponse {
  login: string;
  html_url: string;
  name: string | null;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
}

interface GitHubRepoApiResponse {
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  fork: boolean;
  updated_at: string;
}

interface GitHubPrSearchItem {
  number: number;
  title: string;
  state: string;
  html_url: string;
  repository_url: string;
  pull_request?: {
    merged_at: string | null;
  };
}

interface GitHubPrSearchResponse {
  items: GitHubPrSearchItem[];
}

const GITHUB_USERNAME = "vinay-joshi-dev";

function extractContributionsCount(html: string): number | null {
  const match = html.match(/([\d,]+)\s+contributions?\s+in\s+the\s+last\s+year/i);
  if (!match) return null;
  const parsed = Number.parseInt(match[1].replaceAll(",", ""), 10);
  return Number.isFinite(parsed) ? parsed : null;
}

function repoFullNameFromUrl(repositoryUrl: string): string {
  const marker = "/repos/";
  const idx = repositoryUrl.indexOf(marker);
  return idx >= 0 ? repositoryUrl.slice(idx + marker.length) : repositoryUrl;
}

/**
 * Fetches and caches public GitHub profile telemetry, 12-month commit/contribution count,
 * and top open-source contributions on the server, falling back cleanly if unavailable.
 */
export async function getGitHubProfile(): Promise<GitHubProfileSnapshot> {
  "use cache";
  cacheLife("hours");

  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    "User-Agent": "vinay-joshi-portfolio",
  };

  try {
    const [userRes, reposRes, prsRes, contribRes] = await Promise.all([
      fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, { headers }),
      fetch(
        `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=30`,
        { headers }
      ),
      fetch(
        `https://api.github.com/search/issues?q=author:${GITHUB_USERNAME}+type:pr&per_page=10`,
        { headers }
      ),
      fetch(`https://github.com/users/${GITHUB_USERNAME}/contributions`, {
        headers: { "User-Agent": "vinay-joshi-portfolio" },
      }),
    ]);

    if (!userRes.ok || !reposRes.ok) {
      return GITHUB_FALLBACK_SNAPSHOT;
    }

    const user = (await userRes.json()) as GitHubUserApiResponse;
    const rawRepos = (await reposRes.json()) as GitHubRepoApiResponse[];

    const originalRepos = rawRepos.filter(
      (r) => !r.fork && r.name !== GITHUB_USERNAME
    );
    const forkedRepos = rawRepos.filter((r) => r.fork);

    const langCounts = new Map<string, number>();
    for (const repo of originalRepos) {
      if (!repo.language) continue;
      langCounts.set(repo.language, (langCounts.get(repo.language) ?? 0) + 1);
    }

    const totalWithLang = Array.from(langCounts.values()).reduce(
      (sum, count) => sum + count,
      0
    );

    const languageDistribution = Array.from(langCounts.entries())
      .sort((a, b) => b[1] - a[1])
      .map(([language, count]) => ({
        language,
        count,
        percentage:
          totalWithLang > 0 ? Math.round((count / totalWithLang) * 100) : 0,
      }));

    let contributionsLastYear = GITHUB_FALLBACK_SNAPSHOT.contributionsLastYear;
    if (contribRes.ok) {
      const html = await contribRes.text();
      const parsed = extractContributionsCount(html);
      if (parsed !== null) {
        contributionsLastYear = parsed;
      }
    }

    const excludedOssRepos = new Set(["lingdojo/kana-dojo", "kana-dojo"]);
    const contributions: OpenSourceContribution[] = [];
    const seenRepoNames = new Set<string>();

    if (prsRes.ok) {
      const prsData = (await prsRes.json()) as GitHubPrSearchResponse;
      for (const pr of prsData.items) {
        const fullName = repoFullNameFromUrl(pr.repository_url);
        if (
          fullName.startsWith(`${GITHUB_USERNAME}/`) ||
          excludedOssRepos.has(fullName.toLowerCase())
        ) {
          continue;
        }
        const shortName = fullName.split("/")[1] ?? fullName;
        seenRepoNames.add(shortName.toLowerCase());
        const isMerged = Boolean(pr.pull_request?.merged_at);
        contributions.push({
          repo: fullName,
          title: pr.title,
          description: `${isMerged ? "Merged" : "Submitted"} PR #${pr.number} to ${fullName}.`,
          badge: isMerged ? `Merged PR #${pr.number}` : `PR #${pr.number}`,
          url: pr.html_url,
        });
        if (contributions.length >= 2) break;
      }
    }

    for (const fork of forkedRepos) {
      if (contributions.length >= 2) break;
      const lowerName = fork.name.toLowerCase();
      if (excludedOssRepos.has(lowerName) || seenRepoNames.has(lowerName)) {
        continue;
      }
      contributions.push({
        repo: fork.name,
        title: `${fork.name} Open-Source Fork`,
        description:
          fork.description ?? `Forked open-source repository on GitHub.`,
        badge: "Open-Source Fork",
        url: fork.html_url,
      });
    }

    return {
      username: user.login,
      profileUrl: user.html_url,
      name: user.name ?? "Vinay Joshi",
      bio: user.bio,
      publicRepos: user.public_repos,
      followers: user.followers,
      following: user.following,
      contributionsLastYear,
      openSourceContributions:
        contributions.length > 0
          ? contributions.slice(0, 2)
          : GITHUB_FALLBACK_SNAPSHOT.openSourceContributions,
      languageDistribution:
        languageDistribution.length > 0
          ? languageDistribution
          : GITHUB_FALLBACK_SNAPSHOT.languageDistribution,
      source: "live",
    };
  } catch {
    return GITHUB_FALLBACK_SNAPSHOT;
  }
}
