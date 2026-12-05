"use client";

import { EXHIBITION_CONFIG } from "@/config/exhibition";
import { SplitText } from "@/components/ui/SplitText";

/**
 * Room 02 — Editorial magazine-inspired About spread ("ENGINEERING MEETS IMAGINATION.")
 */
export function AboutSection() {
  return (
    <section
      id="room-02"
      className="relative bg-paper text-ink px-5 py-24 sm:px-8 lg:px-14 border-b border-ink/20 overflow-hidden"
    >
      <div className="paper-grain pointer-events-none absolute inset-0 opacity-60" />

      <div className="relative z-10 mx-auto max-w-[90rem] grid gap-10 lg:gap-12 lg:grid-cols-[minmax(0,0.22fr)_minmax(0,1fr)_minmax(0,0.75fr)] items-start">
        {/* Rotated editorial margin column */}
        <div className="min-w-0 flex lg:flex-col justify-between gap-6 border-b lg:border-b-0 lg:border-r border-ink/20 pb-6 lg:pb-0 lg:pr-6">
          <span className="font-mono text-xs tracking-[0.22em] uppercase text-orange">
            ROOM 02 {"//"} ABOUT
          </span>
          <div className="font-serif text-7xl sm:text-8xl leading-none text-ink/20 select-none">
            02
          </div>
          <span className="hidden lg:block vertical-specimen font-mono text-[10px] tracking-[0.24em] uppercase text-ink-muted">
            EDITORIAL MANIFESTO
          </span>
        </div>

        {/* Primary editorial typography & asymmetric columns */}
        <div className="min-w-0 space-y-10">
          <SplitText
            as="h2"
            text={EXHIBITION_CONFIG.about.headline}
            className="font-serif text-4xl sm:text-6xl xl:text-[4.75rem] leading-[0.94] tracking-tight"
          />

          <div className="grid gap-8 sm:grid-cols-2 pt-4 border-t border-ink/20">
            <p className="min-w-0 text-lg sm:text-xl leading-relaxed text-ink">
              <span className="float-left mr-3 mt-1 font-serif text-5xl leading-[0.78] text-orange">
                I
              </span>
              {EXHIBITION_CONFIG.about.lead.slice(1)}
            </p>
            <div className="min-w-0 space-y-6">
              <p className="text-base sm:text-lg leading-relaxed text-ink-muted">
                {EXHIBITION_CONFIG.about.secondary}
              </p>

              <div className="border-l-2 border-cobalt pl-4 space-y-1.5">
                {EXHIBITION_CONFIG.about.marginalia.map((line) => (
                  <p key={line} className="font-hand text-2xl text-cobalt">
                    — {line}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Original abstract collage visual plate */}
        <div className="min-w-0 relative border border-ink bg-ivory p-5 space-y-4">
          <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.2em] uppercase text-ink-muted">
            <span>FIG 02 // DISCIPLINE STUDY</span>
            <span className="text-orange">MIXED MEDIA</span>
          </div>

          <svg
            viewBox="0 0 420 480"
            className="w-full h-auto border border-ink/20 bg-paper"
            aria-hidden="true"
          >
            <rect width="420" height="480" fill="#F0EDE5" />
            <line x1="0" y1="160" x2="420" y2="160" stroke="#171717" strokeWidth="1" />
            <line x1="0" y1="320" x2="420" y2="320" stroke="#171717" strokeWidth="1" />
            <line x1="140" y1="0" x2="140" y2="480" stroke="#171717" strokeWidth="1" />
            <line x1="280" y1="0" x2="280" y2="480" stroke="#171717" strokeWidth="1" />
            <circle cx="210" cy="210" r="118" fill="#171717" />
            <circle cx="262" cy="182" r="64" fill="#FF5429" />
            <rect x="74" y="290" width="160" height="120" fill="#2744D6" fillOpacity="0.9" />
            <path d="M 60 95 L 360 390" stroke="#F0EDE5" strokeWidth="2.5" />
            <circle cx="154" cy="350" r="26" fill="#F0EDE5" />
          </svg>

          <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider">
            <span>LOGIC + INTUITION</span>
            <span className="text-ink-muted">SWISS / BRUTALIST</span>
          </div>
        </div>
      </div>
    </section>
  );
}
