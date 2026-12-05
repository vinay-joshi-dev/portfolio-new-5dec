"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TIMELINE_PHASES } from "@/config/exhibition";
import { SplitText } from "@/components/ui/SplitText";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

/**
 * Room 06 — Editorial Experience Timeline with oversized markers and asymmetric blocks.
 */
export function TimelineSection() {
  const reducedMotion = useReducedMotion();
  const spineRef = useRef<HTMLDivElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (reducedMotion) return;
    const spine = spineRef.current;
    const container = containerRef.current;
    if (!spine || !container) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        spine,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          transformOrigin: "top center",
          scrollTrigger: {
            trigger: container,
            start: "top 72%",
            end: "bottom 78%",
            scrub: 0.6,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="room-06"
      className="relative bg-paper text-ink px-4 py-24 sm:px-8 lg:px-14 border-b border-ink/20 overflow-x-clip"
    >
      <div className="paper-grain pointer-events-none absolute inset-0 opacity-60" />

      <div className="relative z-10 mx-auto max-w-[90rem] space-y-16">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-ink/20 pb-8">
          <div>
            <span className="font-mono text-xs tracking-[0.22em] uppercase text-cobalt block mb-3">
              ROOM 06 {"//"} EXPERIENCE & JOURNEY
            </span>
            <SplitText
              as="h2"
              text="EVOLUTION IN PRACTICE"
              className="font-serif text-[clamp(2rem,5.5vw,4.5rem)] leading-none"
            />
          </div>
          <p className="max-w-sm font-mono text-xs uppercase tracking-[0.16em] text-ink-muted leading-relaxed">
            A CHRONICLE OF ENGINEERING FOCUS, SHIPPED SYSTEMS, AND CONTINUOUS
            EXPERIMENTATION.
          </p>
        </div>

        <div ref={containerRef} className="relative">
          {/* Central Swiss Spine */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[1px] -translate-x-1/2 bg-ink/15"
          />
          <div
            ref={spineRef}
            aria-hidden="true"
            className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2 bg-orange"
          />

          <div className="space-y-16">
            {TIMELINE_PHASES.map((phase) => {
              const isRight = phase.align === "right";
              return (
                <article
                  key={phase.marker}
                  className="relative grid gap-6 md:grid-cols-2 items-center"
                >
                  <div
                    className={cn(
                      "min-w-0 border border-ink/25 bg-ivory p-6 sm:p-8 space-y-4",
                      isRight ? "md:col-start-2 md:ml-10" : "md:col-start-1 md:mr-10"
                    )}
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-ink/15 pb-3">
                      <span className="font-serif text-6xl sm:text-7xl leading-none text-orange">
                        {phase.marker}
                      </span>
                      <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-cobalt">
                        {phase.phaseLabel}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
                        {phase.title}
                      </h3>
                      <p className="font-mono text-xs uppercase tracking-wider text-ink-muted mt-1">
                        {phase.discipline}
                      </p>
                    </div>

                    <p className="text-base leading-relaxed text-ink/85">
                      {phase.narrative}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {phase.artifacts.map((artifact) => (
                        <span
                          key={artifact}
                          className="border border-ink/20 bg-paper/70 px-2.5 py-1 font-mono text-[11px]"
                        >
                          {artifact}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
