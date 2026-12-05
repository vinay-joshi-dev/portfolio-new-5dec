"use client";

import { useEffect, useState } from "react";
import { EXHIBITION_ROOMS } from "@/config/exhibition";

export interface RoomTelemetry {
  activeId: string;
  activeNumber: string;
  activeTitle: string;
  activeSurface: "ivory" | "ink" | "paper" | "cobalt";
  progress: number;
}

/**
 * Tracks the currently active exhibition room and overall scroll progress.
 */
export function useActiveRoom(): RoomTelemetry {
  const [telemetry, setTelemetry] = useState<RoomTelemetry>({
    activeId: EXHIBITION_ROOMS[0].id,
    activeNumber: EXHIBITION_ROOMS[0].number,
    activeTitle: EXHIBITION_ROOMS[0].title,
    activeSurface: EXHIBITION_ROOMS[0].surface,
    progress: 0,
  });

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const scrollTop = window.scrollY;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const progress = Math.min(1, Math.max(0, scrollTop / maxScroll));
      const probeY = window.innerHeight * 0.35;

      let current = EXHIBITION_ROOMS[0];
      for (const room of EXHIBITION_ROOMS) {
        const el = document.getElementById(room.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= probeY * 0.35) {
          current = room;
        }
      }

      setTelemetry((prev) => {
        if (
          prev.activeId === current.id &&
          Math.abs(prev.progress - progress) < 0.002
        ) {
          return prev;
        }
        return {
          activeId: current.id,
          activeNumber: current.number,
          activeTitle: current.title,
          activeSurface: current.surface,
          progress,
        };
      });
    };

    const schedule = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return telemetry;
}
