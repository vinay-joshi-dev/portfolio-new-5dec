"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { EXHIBITION_CONFIG, EXHIBITION_ROOMS } from "@/config/exhibition";
import { useActiveRoom } from "@/hooks/useActiveRoom";
import { cn } from "@/lib/utils";

/**
 * Unconventional Swiss gallery frame & collapsible catalog index (no generic SaaS navbar).
 */
export function ExhibitionChrome() {
  const [indexOpen, setIndexOpen] = useState(false);
  const { activeId, activeNumber, activeTitle, activeSurface, progress } =
    useActiveRoom();
  const isDark = activeSurface === "ink" || activeSurface === "cobalt";

  return (
    <>
      <header
        className={cn(
          "fixed top-0 inset-x-0 z-50 border-b transition-colors duration-300",
          isDark
            ? "bg-ink/92 text-ivory border-ivory/15"
            : "bg-ivory/92 text-ink border-ink/15"
        )}
      >
        <div className="mx-auto flex max-w-[90rem] items-center justify-between gap-2 sm:gap-4 px-4 py-3 sm:px-8">
          <div className="min-w-0 flex items-center gap-4">
            <a
              href="#room-01"
              data-cursor="HOME"
              className="truncate font-mono text-xs tracking-[0.2em] sm:tracking-[0.22em] uppercase font-medium hover:text-orange transition-colors"
            >
              {EXHIBITION_CONFIG.artistName}
            </a>
            <span className="hidden lg:inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.18em] uppercase opacity-75">
              <span className="h-1.5 w-1.5 bg-orange" aria-hidden="true" />
              {EXHIBITION_CONFIG.hero.availability}
            </span>
          </div>

          <div className="hidden md:flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] uppercase">
            <span className="text-orange">ROOM {activeNumber}</span>
            <span aria-hidden="true">{"//"}</span>
            <span className="opacity-80">{activeTitle}</span>
          </div>

          <div className="shrink-0 flex items-center gap-3">
            <span className="hidden sm:inline font-mono text-[11px] tracking-[0.16em] opacity-70">
              {String(Math.round(progress * 100)).padStart(3, "0")}%
            </span>
            <button
              type="button"
              onClick={() => setIndexOpen((prev) => !prev)}
              aria-expanded={indexOpen}
              aria-controls="exhibition-index-drawer"
              data-cursor={indexOpen ? "CLOSE" : "INDEX"}
              className={cn(
                "inline-flex items-center gap-2 border px-3 py-1.5 font-mono text-[11px] tracking-[0.18em] uppercase transition-colors",
                isDark
                  ? "border-ivory/25 hover:border-orange hover:text-orange"
                  : "border-ink/25 hover:border-orange hover:text-orange"
              )}
            >
              {indexOpen ? <X className="h-3.5 w-3.5" /> : <Menu className="h-3.5 w-3.5" />}
              <span>{indexOpen ? "CLOSE" : "CATALOG"}</span>
            </button>
          </div>
        </div>

        <div className="h-[2px] w-full bg-current/10" aria-hidden="true">
          <div
            className="h-full bg-orange transition-[width] duration-75"
            style={{ width: `${Math.round(progress * 100)}%` }}
          />
        </div>
      </header>

      <AnimatePresence>
        {indexOpen && (
          <motion.div
            id="exhibition-index-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Exhibition Catalog Index"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed inset-0 z-40 bg-ink text-ivory pt-20 pb-10 px-5 sm:px-8 overflow-y-auto"
          >
            <div className="mx-auto max-w-6xl space-y-8">
              <div className="flex items-center justify-between border-b border-ivory/20 pb-4 font-mono text-xs tracking-[0.2em] uppercase text-silver">
                <span>EXHIBITION INDEX {"//"} ROOMS 01—07</span>
                <span>{EXHIBITION_CONFIG.profession}</span>
              </div>

              <nav aria-label="Full exhibition rooms" className="divide-y divide-ivory/15">
                {EXHIBITION_ROOMS.map((room) => {
                  const isCurrent = room.id === activeId;
                  return (
                    <a
                      key={room.id}
                      href={`#${room.id}`}
                      onClick={() => setIndexOpen(false)}
                      className="group flex items-baseline justify-between gap-4 py-5 transition-colors hover:text-orange"
                    >
                      <div className="flex items-baseline gap-6 sm:gap-10">
                        <span className="font-mono text-sm text-orange">
                          {room.number}
                        </span>
                        <div>
                          <div className="font-display text-2xl sm:text-5xl font-bold tracking-tight uppercase">
                            {room.title}
                          </div>
                          <div className="font-mono text-xs text-silver mt-1">
                            {room.subtitle}
                          </div>
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-2 font-mono text-xs tracking-widest uppercase">
                        {isCurrent ? "ACTIVE" : "ENTER"}
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </a>
                  );
                })}
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
