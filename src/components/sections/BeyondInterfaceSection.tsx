"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BEYOND_EXPERIMENTS } from "@/config/exhibition";
import { LazySculpture } from "@/components/three/LazySculpture";
import { SplitText } from "@/components/ui/SplitText";
import { useReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseSize: number;
  accent: boolean;
}

/**
 * Room 04 — "BEYOND THE INTERFACE."
 * Unites a generative particle canvas, mouse-reactive typography, a 3D wireframe object,
 * and a GSAP ScrollTrigger horizontal exhibition rail on desktop.
 */
export function BeyondInterfaceSection() {
  const reducedMotion = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });
  const [typeMotion, setTypeMotion] = useState({ skew: 0, tracking: 0 });
  const [pulseCount, setPulseCount] = useState(0);

  const pinWrapRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  // Interactive HTML5 Canvas particle interference field
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let width = 0;
    let height = 0;
    let particles: Particle[] = [];

    const initParticles = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(300, rect.width);
      height = Math.max(240, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = width < 640 ? 34 : 58;
      particles = Array.from({ length: count }, (_, idx) => ({
        x: ((idx * 73) % width) + (idx % 5) * 4,
        y: ((idx * 137) % height) + (idx % 3) * 6,
        vx: ((idx % 2 === 0 ? 1 : -1) * (0.25 + (idx % 4) * 0.12)),
        vy: ((idx % 3 === 0 ? 1 : -1) * (0.2 + (idx % 3) * 0.14)),
        baseSize: idx % 5 === 0 ? 3.5 : 2,
        accent: idx % 6 === 0,
      }));
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!reducedMotion) {
          if (pointerRef.current.active) {
            const dx = pointerRef.current.x - p.x;
            const dy = pointerRef.current.y - p.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 140 && dist > 1) {
              const force = (140 - dist) / 140;
              p.vx -= (dx / dist) * force * 0.18;
              p.vy -= (dy / dist) * force * 0.18;
            }
          }

          p.vx *= 0.992;
          p.vy *= 0.992;
          p.x += p.vx;
          p.y += p.vy;

          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;
          p.x = Math.max(0, Math.min(width, p.x));
          p.y = Math.max(0, Math.min(height, p.y));
        }

        // Connect neighboring particles
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < 105) {
            ctx.strokeStyle =
              p.accent || q.accent
                ? `rgba(255, 84, 41, ${(1 - d / 105) * 0.55})`
                : `rgba(240, 237, 229, ${(1 - d / 105) * 0.22})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }

        ctx.fillStyle = p.accent ? "#FF5429" : "#F0EDE5";
        ctx.fillRect(p.x - p.baseSize / 2, p.y - p.baseSize / 2, p.baseSize, p.baseSize);
      }

      if (!reducedMotion) {
        animId = window.requestAnimationFrame(drawFrame);
      }
    };

    initParticles();
    drawFrame();

    const onResize = () => {
      initParticles();
      if (reducedMotion) drawFrame();
    };
    window.addEventListener("resize", onResize);

    return () => {
      if (animId) window.cancelAnimationFrame(animId);
      window.removeEventListener("resize", onResize);
    };
  }, [pulseCount, reducedMotion]);

  // GSAP horizontal scrolling exhibition track on md+ viewports
  useEffect(() => {
    if (reducedMotion) return;
    const pinWrap = pinWrapRef.current;
    const track = trackRef.current;
    if (!pinWrap || !track) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      const getScrollWidth = () =>
        Math.max(0, track.scrollWidth - pinWrap.clientWidth);

      const tween = gsap.to(track, {
        x: () => -getScrollWidth(),
        ease: "none",
        scrollTrigger: {
          trigger: pinWrap,
          start: "top 16%",
          end: () => `+=${Math.max(420, getScrollWidth())}`,
          scrub: 0.75,
          pin: true,
          invalidateOnRefresh: true,
        },
      });

      return () => {
        tween.kill();
      };
    });

    return () => mm.revert();
  }, [reducedMotion]);

  return (
    <section
      id="room-04"
      className="relative bg-ink text-ivory museum-grid-dark py-24 px-4 sm:px-8 lg:px-14 border-b border-ivory/15 overflow-x-clip"
    >
      <div className="mx-auto max-w-[90rem] space-y-16">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-ivory/15 pb-8">
          <div>
            <span className="font-mono text-xs tracking-[0.22em] uppercase text-orange block mb-3">
              ROOM 04 {"//"} INTERACTION LABORATORY
            </span>
            <SplitText
              as="h2"
              text="BEYOND THE INTERFACE."
              className="font-display text-[clamp(1.65rem,4.8vw,3.75rem)] font-extrabold tracking-tight"
            />
          </div>
          <p className="max-w-sm font-mono text-xs uppercase tracking-[0.16em] text-silver leading-relaxed">
            GENERATIVE PARTICLE FIELD, POINTER-RESPONSIVE TYPE, PROCEDURAL 3D
            FORM, AND HORIZONTAL SCROLL CHOREOGRAPHY.
          </p>
        </div>

        {/* Interactive Particle Field + 3D Object */}
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)]">
          <div className="min-w-0 relative border border-ivory/25 bg-ink overflow-hidden min-h-[320px] sm:min-h-[420px]">
            <div className="absolute top-4 left-4 right-4 z-10 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] tracking-[0.2em] uppercase text-silver pointer-events-none">
              <span>EXP 01 // PARTICLE INTERFERENCE</span>
              <span>MOVE OR CLICK FIELD</span>
            </div>

            <canvas
              ref={canvasRef}
              data-cursor="PERTURB"
              onMouseMove={(event) => {
                const rect = event.currentTarget.getBoundingClientRect();
                pointerRef.current = {
                  x: event.clientX - rect.left,
                  y: event.clientY - rect.top,
                  active: true,
                };
              }}
              onMouseLeave={() => {
                pointerRef.current.active = false;
              }}
              onClick={() => setPulseCount((c) => c + 1)}
              className="block h-[340px] sm:h-[420px] w-full"
            />

            <div className="absolute bottom-4 left-4 z-10 font-mono text-[10px] tracking-[0.18em] uppercase text-orange pointer-events-none">
              HARMONIC SWARM // {pulseCount > 0 ? `REGENERATED ×${pulseCount}` : "LIVE CANVAS"}
            </div>
          </div>

          <div className="min-w-0 relative border border-ivory/25 bg-ivory/5 min-h-[320px] sm:min-h-[420px] flex flex-col justify-between p-4">
            <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.2em] uppercase text-silver">
              <span>EXP 03 // 3D ICOSAHEDRON</span>
              <span className="text-orange">WEBGL</span>
            </div>
            <div className="h-[270px] sm:h-[330px] w-full">
              <LazySculpture variant="lab" />
            </div>
            <div className="font-mono text-[10px] tracking-[0.18em] uppercase text-silver">
              POINTER-MODULATED GEOMETRY
            </div>
          </div>
        </div>

        {/* Mouse-Responsive Typography */}
        <div
          data-cursor="DISTORT"
          onMouseMove={(event) => {
            if (reducedMotion) return;
            const rect = event.currentTarget.getBoundingClientRect();
            const nx = (event.clientX - rect.left) / rect.width - 0.5;
            const ny = (event.clientY - rect.top) / rect.height - 0.5;
            setTypeMotion({
              skew: Number((nx * 14).toFixed(2)),
              tracking: Number((ny * 0.14).toFixed(3)),
            });
          }}
          onMouseLeave={() => setTypeMotion({ skew: 0, tracking: 0 })}
          className="border border-ivory/20 bg-ivory/[0.03] p-6 sm:p-10 overflow-hidden select-none"
        >
          <div className="font-mono text-[10px] tracking-[0.22em] uppercase text-silver mb-4">
            EXP 02 // POINTER-RESPONSIVE TYPOGRAPHY (HOVER ACROSS)
          </div>
          <div
            className="font-serif italic text-[clamp(1.6rem,5vw,3.75rem)] leading-none transition-transform duration-150 ease-out text-ivory"
            style={{
              transform: reducedMotion
                ? undefined
                : `skewX(${typeMotion.skew}deg)`,
              letterSpacing: reducedMotion ? undefined : `${typeMotion.tracking}em`,
            }}
          >
            FORM RESPONDS TO PRESENCE.
          </div>
        </div>

        {/* Horizontal Scroll Exhibition Track */}
        <div ref={pinWrapRef} className="space-y-5 overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] tracking-[0.2em] uppercase text-silver">
            <span>EXP 04 // HORIZONTAL EXHIBITION RAIL</span>
            <span className="text-orange">SCROLL DRIVEN</span>
          </div>

          <div
            ref={trackRef}
            className="grid gap-5 md:flex md:w-max md:gap-6"
          >
            {BEYOND_EXPERIMENTS.map((item) => (
              <article
                key={item.index}
                className="min-w-0 border border-ivory/25 bg-ink p-5 sm:p-8 md:w-[380px] lg:w-[440px] shrink-0 flex flex-col justify-between min-h-[240px]"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-ivory/15 pb-3">
                  <span className="font-serif text-5xl text-orange">
                    {item.index}
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-silver text-right">
                    {item.medium}
                  </span>
                </div>
                <div className="space-y-2 pt-6">
                  <h3 className="font-display text-2xl font-bold tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-sm text-silver leading-relaxed">
                    {item.note}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
