import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Code2, ExternalLink } from "lucide-react";
import { WORKS_ARCHIVE } from "@/config/exhibition";
import { ArtworkCover } from "@/components/ui/ArtworkCover";

export function generateStaticParams() {
  return WORKS_ARCHIVE.map((work) => ({ slug: work.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const work = WORKS_ARCHIVE.find((item) => item.slug === slug);

  if (!work) {
    return { title: "Exhibit Not Found" };
  }

  return {
    title: `${work.title} — ${work.subtitle}`,
    description: work.summary,
  };
}

export default async function WorkDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const work = WORKS_ARCHIVE.find((item) => item.slug === slug);

  if (!work) {
    notFound();
  }

  return (
    <main
      id="exhibition-main"
      className="min-h-screen bg-ivory text-ink museum-grid px-4 py-14 sm:px-8 lg:px-14 overflow-x-clip"
    >
      <div className="mx-auto max-w-5xl space-y-12">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ink/20 pb-4">
          <Link
            href="/#room-03"
            className="font-mono text-xs tracking-[0.18em] uppercase hover:text-orange transition-colors"
          >
            ← Return to Exhibition
          </Link>
          <span
            className="font-mono text-xs tracking-[0.2em] uppercase"
            style={{ color: work.accentColor }}
          >
            {work.yearLabel} {"//"} {work.category}
          </span>
        </div>

        <header className="space-y-4">
          <div className="font-mono text-xs tracking-[0.2em] uppercase text-ink-muted">
            PLATE {work.number}
          </div>
          <h1 className="font-display text-[clamp(1.6rem,5.5vw,3.75rem)] font-extrabold tracking-tight break-words">
            {work.title}
          </h1>
          <p className="font-editorial text-2xl italic text-ink-muted">
            {work.subtitle}
          </p>
        </header>

        <div className="space-y-3">
          <ArtworkCover variant={work.artworkVariant} number={work.number} />
          <div className="font-mono text-[11px] tracking-[0.18em] uppercase text-ink-muted">
            {work.visualCaption}
          </div>
        </div>

        <section className="border border-ink/25 bg-paper/70 p-6 sm:p-8 space-y-6">
          <p className="text-base sm:text-lg leading-relaxed text-ink">
            {work.summary}
          </p>

          <div className="flex flex-wrap gap-3">
            {work.liveUrl ? (
              <a
                href={work.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-ink text-ivory px-4 py-2.5 font-mono text-xs tracking-[0.16em] uppercase hover:bg-orange transition-colors"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>LIVE PROJECT</span>
              </a>
            ) : (
              <span className="inline-flex items-center border border-ink/25 px-3.5 py-2 font-mono text-xs tracking-[0.14em] uppercase text-ink-muted">
                LIVE LINK // ON REQUEST
              </span>
            )}

            {work.sourceUrl ? (
              <a
                href={work.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-ink px-4 py-2.5 font-mono text-xs tracking-[0.16em] uppercase hover:border-orange hover:text-orange transition-colors"
              >
                <Code2 className="h-3.5 w-3.5" />
                <span>SOURCE CODE</span>
              </a>
            ) : (
              <span className="inline-flex items-center border border-ink/25 px-3.5 py-2 font-mono text-xs tracking-[0.14em] uppercase text-ink-muted">
                SOURCE CODE // PRIVATE
              </span>
            )}
          </div>
        </section>

        <section className="grid gap-8 md:grid-cols-2">
          <div className="border border-ink/20 bg-ivory p-6 space-y-4">
            <h2 className="font-mono text-xs tracking-[0.2em] uppercase text-orange">
              Curatorial Notes
            </h2>
            <ul className="space-y-3 text-sm leading-relaxed text-ink/85">
              {work.editorialNotes.map((note) => (
                <li key={note} className="border-l-2 border-ink/30 pl-3">
                  {note}
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-ink/20 bg-ivory p-6 space-y-6">
            <div>
              <h2 className="font-mono text-xs tracking-[0.2em] uppercase text-cobalt mb-3">
                Focus Areas
              </h2>
              <ul className="space-y-1.5 font-mono text-xs">
                {work.focusAreas.map((area) => (
                  <li key={area}>— {area}</li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-mono text-xs tracking-[0.2em] uppercase text-ink-muted mb-3">
                Technical Stack
              </h2>
              <div className="flex flex-wrap gap-2">
                {work.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 border border-ink/25 bg-paper/60 font-mono text-xs"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
