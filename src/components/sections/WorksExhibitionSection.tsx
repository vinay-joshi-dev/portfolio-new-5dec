"use client";

import Link from "next/link";
import { ArrowUpRight, Code2, ExternalLink } from "lucide-react";
import { WORKS_ARCHIVE } from "@/config/exhibition";
import { ArtworkCover } from "@/components/ui/ArtworkCover";
import { MagneticElement } from "@/components/ui/MagneticElement";
import { SplitText } from "@/components/ui/SplitText";
import { cn } from "@/lib/utils";

/**
 * Room 03 — Digital Exhibition displaying selected projects as contemporary museum artworks.
 */
export function WorksExhibitionSection() {
  return (
    <section
      id="room-03"
      className="relative bg-ivory text-ink museum-grid px-4 py-24 sm:px-8 lg:px-14 border-b border-ink/20 overflow-x-clip"
    >
      <div className="mx-auto max-w-[90rem] space-y-16">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-ink/20 pb-8">
          <div>
            <span className="font-mono text-xs tracking-[0.22em] uppercase text-orange block mb-3">
              ROOM 03 {"//"} REAL-WORLD PROJECTS
            </span>
            <SplitText
              as="h2"
              text="DIGITAL EXHIBITION"
              className="font-display text-[clamp(1.8rem,5vw,3.75rem)] font-extrabold tracking-tight"
            />
          </div>
          <p className="max-w-sm font-mono text-xs uppercase tracking-[0.16em] text-ink-muted leading-relaxed">
            FOUR CURATED WORKS WITH ORIGINAL EXHIBITION PLATES. CLICK ANY WORK
            TO ENTER ITS FULL MONOGRAPH.
          </p>
        </div>

        <div className="space-y-24">
          {WORKS_ARCHIVE.map((work, idx) => {
            const isEven = idx % 2 === 1;
            return (
              <article
                key={work.slug}
                className="group grid gap-8 lg:grid-cols-12 items-center border-b border-ink/15 pb-16 last:border-b-0 last:pb-0"
              >
                {/* Artwork Plate */}
                <div
                  className={cn(
                    "min-w-0 lg:col-span-7 relative",
                    isEven ? "lg:order-2" : "lg:order-1"
                  )}
                >
                  <Link
                    href={`/works/${work.slug}`}
                    data-cursor="INSPECT"
                    className="block"
                  >
                    <ArtworkCover
                      variant={work.artworkVariant}
                      number={work.number}
                    />
                  </Link>
                  <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] tracking-[0.18em] uppercase text-ink-muted">
                    <span>{work.visualCaption}</span>
                    <span>{work.yearLabel}</span>
                  </div>
                </div>

                {/* Curatorial Plaque */}
                <div
                  className={cn(
                    "min-w-0 lg:col-span-5 space-y-6",
                    isEven ? "lg:order-1 lg:pr-6" : "lg:order-2 lg:pl-6"
                  )}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-ink/20 pb-3">
                    <span
                      className="font-serif text-6xl sm:text-7xl leading-none"
                      style={{ color: work.accentColor }}
                    >
                      {work.number}
                    </span>
                    <span className="font-mono text-[11px] tracking-[0.16em] uppercase text-ink-muted sm:text-right">
                      {work.category}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-[clamp(1.45rem,4.5vw,3rem)] font-extrabold tracking-tight break-words">
                      <Link
                        href={`/works/${work.slug}`}
                        className="hover:text-orange transition-colors"
                      >
                        {work.title}
                      </Link>
                    </h3>
                    <p className="font-editorial text-xl italic text-ink-muted mt-1">
                      {work.subtitle}
                    </p>
                  </div>

                  <p className="text-base leading-relaxed text-ink/85">
                    {work.summary}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {work.stack.map((tech) => (
                      <span
                        key={tech}
                        className="border border-ink/25 bg-paper/70 px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <MagneticElement>
                      <Link
                        href={`/works/${work.slug}`}
                        data-cursor="OPEN"
                        className="inline-flex items-center gap-2 bg-ink text-ivory px-4 py-2.5 font-mono text-xs tracking-[0.16em] uppercase hover:bg-orange transition-colors"
                      >
                        <span>VIEW MONOGRAPH</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </MagneticElement>

                    {work.liveUrl ? (
                      <a
                        href={work.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 border border-ink px-3.5 py-2.5 font-mono text-xs tracking-[0.14em] uppercase hover:border-orange hover:text-orange transition-colors"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        <span>LIVE</span>
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 border border-ink/20 px-3 py-2 font-mono text-[11px] tracking-[0.14em] uppercase text-ink-muted">
                        LIVE // ON REQUEST
                      </span>
                    )}

                    {work.sourceUrl ? (
                      <a
                        href={work.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 border border-ink px-3.5 py-2.5 font-mono text-xs tracking-[0.14em] uppercase hover:border-orange hover:text-orange transition-colors"
                      >
                        <Code2 className="h-3.5 w-3.5" />
                        <span>SOURCE</span>
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 border border-ink/20 px-3 py-2 font-mono text-[11px] tracking-[0.14em] uppercase text-ink-muted">
                        SOURCE // PRIVATE
                      </span>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
