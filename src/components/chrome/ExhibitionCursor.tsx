"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * Contextual gallery cursor active only on fine-pointer desktop devices.
 */
export function ExhibitionCursor() {
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [isPressed, setIsPressed] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const x = useSpring(cursorX, { stiffness: 460, damping: 32, mass: 0.35 });
  const y = useSpring(cursorY, { stiffness: 460, damping: 32, mass: 0.35 });

  useEffect(() => {
    if (reducedMotion || typeof window === "undefined") return;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!finePointer) return;

    document.documentElement.classList.add("art-cursor-enabled");

    const onMove = (event: MouseEvent) => {
      cursorX.set(event.clientX);
      cursorY.set(event.clientY);
      setVisible(true);

      const target = event.target as HTMLElement | null;
      const cursorTarget = target?.closest("[data-cursor]") as HTMLElement | null;
      if (cursorTarget) {
        setLabel(cursorTarget.getAttribute("data-cursor"));
      } else if (target?.closest("a, button")) {
        setLabel("OPEN");
      } else {
        setLabel(null);
      }
    };

    const onLeave = () => setVisible(false);
    const onDown = () => setIsPressed(true);
    const onUp = () => setIsPressed(false);

    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseleave", onLeave);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);

    return () => {
      document.documentElement.classList.remove("art-cursor-enabled");
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
    };
  }, [cursorX, cursorY, reducedMotion]);

  if (reducedMotion || !visible) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x, y }}
      className="pointer-events-none fixed top-0 left-0 z-[150] -translate-x-1/2 -translate-y-1/2"
    >
      <div
        className={`flex items-center justify-center border border-ink transition-all duration-150 ${
          label
            ? "h-12 px-3 bg-orange text-ivory border-orange"
            : isPressed
              ? "h-4 w-4 bg-orange border-orange"
              : "h-6 w-6 bg-ivory/80 backdrop-blur-[1px]"
        }`}
      >
        {label ? (
          <span className="font-mono text-[10px] tracking-[0.2em] uppercase whitespace-nowrap">
            {label}
          </span>
        ) : (
          <span className="h-1 w-1 bg-ink" />
        )}
      </div>
    </motion.div>
  );
}
