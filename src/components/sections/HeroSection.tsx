"use client";

import { useState } from "react";
import { ArrowDownRight } from "lucide-react";
import { EXHIBITION_CONFIG } from "@/config/exhibition";
import { LazySculpture } from "@/components/three/LazySculpture";
import { MagneticElement } from "@/components/ui/MagneticElement";
import { SplitText } from "@/components/ui/SplitText";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * Room 01 — Experimental Hero Composition with oversized brutalist typography and interactive 3D sculpture.
 */
export function HeroSection() {
  const reducedMotion = useReducedMotion();
  const [pointerOffset, setPointerOffset] = useState({ x: 0, y: 0 });

  return (
    <section
      id="room-01"
      onMouseMove={(event) => {
        if (reducedMotion) return;
        const rect = event.currentTarget.getBoundingClientRect();
        const nx = (event.clientX - rect.left) / rect.width - 0.5;
        const ny = (event.clientY - rect.top) / rect.height - 0.5;
        setPointerOffset({ x: nx, y: ny });
      }}
      className="relative min-h-screen overflow-hidden bg-ivory text-ink museum-grid pt-20 pb-12 px-5 sm:px-8 lg:px-14 border-b border-ink/20 flex flex-col justify-between"
    >
      <div className="paper-grain pointer-events-none absolute inset-0 opacity-65" />

      {/* Top exhibition strip */}
      <div className="relative z-10 mx-auto w-full max-w-[90rem] flex flex-wrap items-center justify-between gap-4 border-b border-ink/15 pb-4 font-mono text-[11px] tracking-[0.2em] uppercase">
        <div className="flex items-center gap-3">
          <span className="inline-block h-2 w-2 bg-orange" aria-hidden="true" />
          <span>{EXHIBITION_CONFIG.hero.availability}</span>
        </div>
        <span className="text-ink-muted">
          EXHIBITION 01 {"//"} {EXHIBITION_CONFIG.artistName}
        </span>
      </div>

      {/* Main broken-grid composition */}
      <div className="relative z-10 mx-auto w-full max-w-[90rem] my-6 lg:my-8 grid gap-8 lg:gap-10 lg:grid-cols-[minmax(0,1.22fr)_minmax(0,0.78fr)] items-center">
        <div className="relative min-w-0 space-y-5">
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <span className="font-mono text-xs tracking-[0.24em] uppercase bg-ink text-ivory px-2.5 py-1">
              {EXHIBITION_CONFIG.artistName}
            </span>
            <span className="font-hand text-xl sm:text-2xl text-cobalt -rotate-2">
              digital art + software engineering
            </span>
          </div>

          <h1 className="font-display font-extrabold uppercase tracking-[-0.04em] leading-[0.9] text-[clamp(1.85rem,4.8vw,5rem)] break-words">
            <SplitText
              as="span"
              text={"I TURN IMPOSSIBLE IDEAS INTO INTERACTIVE REALITIES."}
              mode="words"
              scrollTrigger={false}
              stagger={0.045}
            />
          </h1>

          <div className="grid gap-5 sm:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] items-end pt-4 border-t border-ink/20">
            <p className="min-w-0 font-editorial text-xl sm:text-2xl italic text-ink/90 leading-snug">
              {EXHIBITION_CONFIG.hero.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-3 sm:justify-end">
              <MagneticElement>
                <a
                  href="#room-03"
                  data-cursor="EXHIBITS"
                  className="inline-flex items-center gap-2 bg-ink text-ivory px-5 py-3 font-mono text-xs tracking-[0.18em] uppercase hover:bg-orange transition-colors"
                >
                  <span>VIEW EXHIBITION</span>
                  <ArrowDownRight className="h-4 w-4" />
                </a>
              </MagneticElement>
            </div>
          </div>
        </div>

        {/* Interactive 3D Sculpture + distorted geometric framing */}
        <div className="relative min-w-0 h-[300px] sm:h-[380px] lg:h-[460px] flex items-center justify-center">
          {/* Cursor-reactive distorted geometric backing */}
          <div
            aria-hidden="true"
            className="absolute inset-4 border border-ink/30 bg-paper/65 transition-transform duration-200 ease-out"
            style={{
              transform: reducedMotion
                ? undefined
                : `translate3d(${pointerOffset.x * -18}px, ${pointerOffset.y * -18}px, 0) rotate(-3deg)`,
            }}
          />
          <div
            aria-hidden="true"
            className="absolute right-4 top-6 h-24 w-24 bg-orange/90 transition-transform duration-200 ease-out"
            style={{
              clipPath: "polygon(0 12%, 100% 0, 88% 100%, 8% 85%)",
              transform: reducedMotion
                ? undefined
                : `translate3d(${pointerOffset.x * 26}px, ${pointerOffset.y * 26}px, 0)`,
            }}
          />
          <div
            aria-hidden="true"
            className="absolute left-2 bottom-8 h-16 w-16 border-2 border-cobalt transition-transform duration-200 ease-out"
            style={{
              transform: reducedMotion
                ? undefined
                : `translate3d(${pointerOffset.x * 16}px, ${pointerOffset.y * -16}px, 0) rotate(14deg)`,
            }}
          />

          <div className="relative z-10 h-full w-full">
            <LazySculpture variant="hero" />
          </div>

          <span className="vertical-specimen pointer-events-none absolute right-2 bottom-4 z-20 font-mono text-[10px] tracking-[0.26em] uppercase text-ink-muted">
            INTERACTIVE 3D MONOLITH
          </span>
        </div>
      </div>

      {/* Bottom annotations & unconventional scroll invitation */}
      <div className="relative z-10 mx-auto w-full max-w-[90rem] flex flex-wrap items-center justify-between gap-4 border-t border-ink/15 pt-4">
        <div className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-[10px] tracking-[0.2em] uppercase text-ink-muted">
          {EXHIBITION_CONFIG.hero.annotations.slice(0, 3).map((note) => (
            <span key={note}>{note}</span>
          ))}
        </div>

        <a
          href="#room-02"
          data-cursor="DESCEND"
          className="group inline-flex items-center gap-3 font-mono text-[11px] tracking-[0.22em] uppercase text-ink hover:text-orange transition-colors"
        >
          <span className="h-[1px] w-10 bg-current transition-all group-hover:w-16" />
          <span>ENTER GALLERY</span>
        </a>
      </div>
    </section>
  );
}
