"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

interface SplitTextProps {
  text: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  className?: string;
  mode?: "chars" | "words";
  delay?: number;
  stagger?: number;
  scrollTrigger?: boolean;
}

export function SplitText({
  text,
  as: Tag = "h2",
  className,
  mode = "words",
  delay = 0,
  stagger = 0.035,
  scrollTrigger = true,
}: SplitTextProps) {
  const rootRef = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const el = rootRef.current;
    if (!el || reducedMotion) return;

    const tokens = el.querySelectorAll<HTMLElement>("[data-split-token]");
    if (!tokens.length) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        tokens,
        {
          yPercent: 110,
          opacity: 0,
        },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.72,
          delay,
          stagger,
          ease: "power3.out",
          clearProps: "transform",
          ...(scrollTrigger
            ? {
                scrollTrigger: {
                  trigger: el,
                  start: "top 86%",
                  once: true,
                },
              }
            : {}),
        }
      );
    }, rootRef);

    return () => ctx.revert();
  }, [delay, reducedMotion, scrollTrigger, stagger]);

  const lines = text.split("\n");

  return (
    <Tag
      ref={rootRef as never}
      className={cn("block max-w-full", className)}
      aria-label={text.replace(/\n/g, " ")}
    >
      {lines.map((line, lineIdx) => {
        const units =
          mode === "chars" ? Array.from(line) : line.split(" ").filter(Boolean);

        return (
          <span key={`line-${lineIdx}`} className="block max-w-full overflow-hidden">
            {units.map((unit, unitIdx) => (
              <span
                key={`unit-${lineIdx}-${unitIdx}`}
                className="inline-block max-w-full overflow-hidden align-top"
              >
                <span
                  data-split-token
                  className="inline-block will-change-transform"
                  aria-hidden="true"
                >
                  {unit === " " ? "\u00A0" : unit}
                </span>
                {mode === "words" && unitIdx < units.length - 1 ? "\u00A0" : null}
              </span>
            ))}
          </span>
        );
      })}
    </Tag>
  );
}
