"use client";

import dynamic from "next/dynamic";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

const SculptureScene = dynamic(
  () => import("@/components/three/SculptureScene"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center font-mono text-[11px] tracking-[0.2em] uppercase opacity-60">
        INITIALIZING 3D FORM...
      </div>
    ),
  }
);

interface LazySculptureProps {
  variant: "hero" | "lab";
  className?: string;
}

/**
 * Client-only lazy loader for Three.js / React Three Fiber canvases.
 */
export function LazySculpture({ variant, className }: LazySculptureProps) {
  const reducedMotion = useReducedMotion();

  return (
    <div
      data-cursor="3D OBJECT"
      className={cn("relative h-full w-full", className)}
      aria-label="Interactive abstract 3D sculpture"
    >
      <SculptureScene variant={variant} reducedMotion={reducedMotion} />
    </div>
  );
}
