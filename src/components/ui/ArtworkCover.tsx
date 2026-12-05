import type { WorkItem } from "@/config/exhibition";
import { cn } from "@/lib/utils";

interface ArtworkCoverProps {
  variant: WorkItem["artworkVariant"];
  number: string;
  className?: string;
}

/**
 * Original Swiss-modernist & geometric artwork plates used in place of fabricated screenshots.
 */
export function ArtworkCover({
  variant,
  number,
  className,
}: ArtworkCoverProps) {
  return (
    <div
      className={cn(
        "relative w-full aspect-[16/10] overflow-hidden border border-ink bg-paper select-none",
        className
      )}
    >
      <div className="paper-grain pointer-events-none absolute inset-0 z-10 opacity-70" />

      {variant === "duochat" && (
        <svg
          viewBox="0 0 800 500"
          className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          aria-hidden="true"
        >
          <rect width="800" height="500" fill="#F0EDE5" />
          <line x1="0" y1="250" x2="800" y2="250" stroke="#171717" strokeWidth="1.5" strokeDasharray="6 6" />
          <line x1="400" y1="0" x2="400" y2="500" stroke="#171717" strokeWidth="1.5" />
          <circle cx="295" cy="250" r="145" fill="#FF5429" />
          <circle cx="505" cy="250" r="145" fill="none" stroke="#171717" strokeWidth="3" />
          <circle cx="400" cy="250" r="56" fill="#171717" />
          <path d="M 160 110 L 640 390" stroke="#2744D6" strokeWidth="2.5" />
          <rect x="52" y="48" width="96" height="28" fill="#171717" />
          <text x="64" y="67" fill="#F0EDE5" fontSize="13" fontFamily="monospace" letterSpacing="3">
            SIGNAL
          </text>
        </svg>
      )}

      {variant === "ai-support" && (
        <svg
          viewBox="0 0 800 500"
          className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          aria-hidden="true"
        >
          <rect width="800" height="500" fill="#171717" />
          <g stroke="#F0EDE5" strokeOpacity="0.18" strokeWidth="1">
            <line x1="120" y1="0" x2="120" y2="500" />
            <line x1="280" y1="0" x2="280" y2="500" />
            <line x1="440" y1="0" x2="440" y2="500" />
            <line x1="600" y1="0" x2="600" y2="500" />
            <line x1="0" y1="140" x2="800" y2="140" />
            <line x1="0" y1="360" x2="800" y2="360" />
          </g>
          <polygon points="400,72 620,400 180,400" fill="none" stroke="#2744D6" strokeWidth="4" />
          <polygon points="400,130 550,360 250,360" fill="#2744D6" fillOpacity="0.88" />
          <circle cx="400" cy="255" r="44" fill="#FF5429" />
          <circle cx="215" cy="180" r="14" fill="#F0EDE5" />
          <circle cx="585" cy="180" r="14" fill="#F0EDE5" />
          <line x1="215" y1="180" x2="400" y2="255" stroke="#F0EDE5" strokeWidth="1.5" />
          <line x1="585" y1="180" x2="400" y2="255" stroke="#F0EDE5" strokeWidth="1.5" />
        </svg>
      )}

      {variant === "wapplyzer" && (
        <svg
          viewBox="0 0 800 500"
          className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          aria-hidden="true"
        >
          <rect width="800" height="500" fill="#E5E1D7" />
          <rect x="90" y="70" width="620" height="360" fill="none" stroke="#171717" strokeWidth="3" />
          <rect x="135" y="115" width="530" height="270" fill="none" stroke="#171717" strokeWidth="1.5" />
          <rect x="185" y="160" width="220" height="180" fill="#171717" />
          <rect x="425" y="160" width="190" height="82" fill="#FF5429" />
          <rect x="425" y="258" width="190" height="82" fill="#2744D6" />
          <line x1="90" y1="250" x2="710" y2="250" stroke="#F0EDE5" strokeWidth="2" />
          <circle cx="295" cy="250" r="32" fill="#F0EDE5" />
        </svg>
      )}

      {variant === "experimental" && (
        <svg
          viewBox="0 0 800 500"
          className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          aria-hidden="true"
        >
          <rect width="800" height="500" fill="#F0EDE5" />
          <g fill="none" stroke="#171717" strokeWidth="1.75">
            <circle cx="400" cy="250" r="190" />
            <circle cx="400" cy="250" r="145" strokeDasharray="10 8" />
            <circle cx="400" cy="250" r="100" stroke="#2744D6" strokeWidth="2.5" />
          </g>
          <rect
            x="315"
            y="165"
            width="170"
            height="170"
            transform="rotate(24 400 250)"
            fill="#FF5429"
            fillOpacity="0.92"
          />
          <rect
            x="335"
            y="185"
            width="130"
            height="130"
            transform="rotate(-14 400 250)"
            fill="none"
            stroke="#171717"
            strokeWidth="3"
          />
          <line x1="70" y1="430" x2="730" y2="70" stroke="#171717" strokeWidth="1.5" />
        </svg>
      )}

      <span className="absolute bottom-3 left-3 z-20 bg-ink text-ivory px-2.5 py-1 font-mono text-[10px] tracking-[0.22em] uppercase">
        PLATE {number}
      </span>
    </div>
  );
}
