"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { TECH_ELEMENTS, type TechElement } from "@/config/exhibition";
import { SplitText } from "@/components/ui/SplitText";
import { cn } from "@/lib/utils";

const CATEGORIES: Array<{
  id: "all" | TechElement["category"];
  label: string;
}> = [
  { id: "all", label: "ALL ELEMENTS" },
  { id: "frontend", label: "FRONTEND" },
  { id: "backend", label: "BACKEND" },
  { id: "ai", label: "AI & INTELLIGENT SYSTEMS" },
  { id: "infrastructure", label: "TOOLS & INFRASTRUCTURE" },
];

const CATEGORY_ACCENT: Record<TechElement["category"], string> = {
  frontend: "bg-orange text-ivory",
  backend: "bg-ink text-ivory",
  ai: "bg-cobalt text-ivory",
  infrastructure: "bg-paper text-ink border border-ink/30",
};

/**
 * Room 05 — Technical Expertise rendered as an experimental periodic table & constellation.
 */
export function ExpertiseMatrixSection() {
  const [activeCategory, setActiveCategory] = useState<
    "all" | TechElement["category"]
  >("all");
  const [selected, setSelected] = useState<TechElement>(TECH_ELEMENTS[0]);

  const visibleElements =
    activeCategory === "all"
      ? TECH_ELEMENTS
      : TECH_ELEMENTS.filter((el) => el.category === activeCategory);

  return (
    <section
      id="room-05"
      className="relative bg-ivory text-ink museum-grid px-4 py-24 sm:px-8 lg:px-14 border-b border-ink/20 overflow-x-clip"
    >
      <div className="mx-auto max-w-[90rem] space-y-12">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-ink/20 pb-8">
          <div>
            <span className="font-mono text-xs tracking-[0.22em] uppercase text-orange block mb-3">
              ROOM 05 {"//"} TECHNICAL EXPERTISE
            </span>
            <SplitText
              as="h2"
              text="PERIODIC TABLE OF SYSTEMS"
              className="font-display text-[clamp(1.65rem,4.8vw,3.75rem)] font-extrabold tracking-tight"
            />
          </div>

          <div
            role="tablist"
            aria-label="Filter technologies by discipline"
            className="flex flex-wrap gap-2"
          >
            {CATEGORIES.map((category) => {
              const isCurrent = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  onClick={() => {
                    setActiveCategory(category.id);
                    const first =
                      category.id === "all"
                        ? TECH_ELEMENTS[0]
                        : TECH_ELEMENTS.find((t) => t.category === category.id);
                    if (first) setSelected(first);
                  }}
                  className={cn(
                    "px-3 py-1.5 border font-mono text-[11px] tracking-[0.16em] uppercase transition-colors",
                    isCurrent
                      ? "bg-ink text-ivory border-ink"
                      : "border-ink/25 text-ink hover:border-orange hover:text-orange"
                  )}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)] items-start">
          {/* Periodic Table Grid */}
          <div className="min-w-0 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-3">
            {visibleElements.map((element) => {
              const isSelected = selected.symbol === element.symbol;
              return (
                <motion.button
                  layout
                  key={element.symbol}
                  type="button"
                  data-cursor="ELEMENT"
                  onClick={() => setSelected(element)}
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.18 }}
                  className={cn(
                    "text-left border p-4 flex flex-col justify-between min-h-[132px] transition-colors",
                    isSelected
                      ? "bg-ink text-ivory border-ink"
                      : "bg-paper/65 text-ink border-ink/25 hover:border-ink"
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] tracking-widest opacity-70">
                      {element.atomicNumber}
                    </span>
                    <span
                      className={cn(
                        "px-1.5 py-0.5 font-mono text-[9px] tracking-widest uppercase",
                        CATEGORY_ACCENT[element.category]
                      )}
                    >
                      {element.category.slice(0, 3)}
                    </span>
                  </div>

                  <div className="font-serif text-4xl leading-none my-2">
                    {element.symbol}
                  </div>

                  <div className="font-mono text-xs tracking-wide truncate">
                    {element.name}
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Element Readout Plaque */}
          <aside
            aria-live="polite"
            className="min-w-0 border-2 border-ink bg-paper p-6 sm:p-8 space-y-6 lg:sticky lg:top-24"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink/20 pb-3 font-mono text-[11px] tracking-[0.2em] uppercase">
              <span className="text-orange">ELEMENT {selected.atomicNumber}</span>
              <span className="text-ink-muted">{selected.categoryLabel}</span>
            </div>

            <div className="flex flex-wrap items-baseline gap-3 sm:gap-4">
              <span className="font-serif text-5xl sm:text-6xl text-ink leading-none">
                {selected.symbol}
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight break-words">
                {selected.name}
              </h3>
            </div>

            <p className="text-base leading-relaxed text-ink/85">
              {selected.role}
            </p>

            <div className="border-t border-ink/20 pt-4 font-mono text-[11px] tracking-[0.16em] uppercase text-ink-muted">
              DISCIPLINE CLUSTER // {selected.categoryLabel}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
