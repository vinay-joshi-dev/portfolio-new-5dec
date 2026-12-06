"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import * as THREE from "three";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

interface TextParticleDissolveProps {
  children: ReactNode;
  className?: string;
  accentColor?: string;
  cursorLabel?: string;
  disabled?: boolean;
}

interface SampledWord {
  text: string;
  rect: DOMRect;
  font: string;
  color: string;
}

interface ParticleSystem {
  count: number;
  anchorLeft: number;
  anchorTop: number;
  homeX: Float32Array;
  homeY: Float32Array;
  pos: Float32Array;
  vel: Float32Array;
  scatterX: Float32Array;
  scatterY: Float32Array;
  scatterZ: Float32Array;
  seed: Float32Array;
  baseColors: Float32Array;
  accentColors: Float32Array;
  colors: Float32Array;
  baseSizes: Float32Array;
  sizes: Float32Array;
  alphas: Float32Array;
  delays: Float32Array;
  elapsed: number;
  hoverStart: number;
  reconstructStart: number | null;
}

const VERTEX_SHADER = /* glsl */ `
  attribute float aSize;
  attribute float aAlpha;
  attribute float aSeed;
  attribute vec3 aColor;

  uniform float uPixelRatio;
  uniform float uTime;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vColor = aColor;
    vAlpha = aAlpha;

    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    float breath = 1.0 + 0.06 * sin(uTime * 2.2 + aSeed * 18.0);
    gl_PointSize = aSize * uPixelRatio * breath;
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  uniform float uOpacity;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float dist = length(gl_PointCoord - vec2(0.5));
    if (dist > 0.5) discard;
    float core = smoothstep(0.5, 0.18, dist);
    float halo = exp(-dist * 7.0) * 0.12;
    gl_FragColor = vec4(vColor, min(1.0, vAlpha * (core + halo) * uOpacity));
  }
`;

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function collectWords(root: HTMLElement): SampledWord[] {
  const words: SampledWord[] = [];
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);

  let currentNode = walker.nextNode();
  while (currentNode) {
    const parent = currentNode.parentElement;
    const raw = currentNode.textContent ?? "";

    if (parent && !parent.closest(".sr-only") && raw.trim().length > 0) {
      const style = window.getComputedStyle(parent);
      const font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
      const color = style.color || "#171717";

      const regex = /\S+/g;
      let match: RegExpExecArray | null = regex.exec(raw);
      while (match) {
        const range = document.createRange();
        range.setStart(currentNode, match.index);
        range.setEnd(currentNode, match.index + match[0].length);
        const rect = range.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          words.push({
            text: match[0],
            rect,
            font,
            color,
          });
        }
        match = regex.exec(raw);
      }
    }
    currentNode = walker.nextNode();
  }

  return words;
}

function sampleParticlesFromDom(
  textEl: HTMLElement,
  accentColor: string,
  entryClientX: number,
  entryClientY: number
): ParticleSystem | null {
  const textRect = textEl.getBoundingClientRect();
  const width = Math.max(1, Math.ceil(textRect.width));
  const height = Math.max(1, Math.ceil(textRect.height));

  const words = collectWords(textEl);
  if (!words.length) return null;

  const offscreen = document.createElement("canvas");
  offscreen.width = width;
  offscreen.height = height;
  const ctx = offscreen.getContext("2d", { willReadFrequently: true });
  if (!ctx) return null;

  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";

  for (const word of words) {
    ctx.font = word.font;
    ctx.fillStyle = word.color;
    const metrics = ctx.measureText(word.text);
    const ascent = metrics.actualBoundingBoxAscent || word.rect.height * 0.72;
    const descent = metrics.actualBoundingBoxDescent || word.rect.height * 0.18;

    const x = word.rect.left - textRect.left;
    const y =
      word.rect.top -
      textRect.top +
      word.rect.height / 2 +
      (ascent - descent) / 2;

    ctx.fillText(word.text, x, y);
  }

  const imageData = ctx.getImageData(0, 0, width, height).data;

  // Adapt stride to keep particle counts crisp and 60fps across all viewport sizes
  const area = width * height;
  const step = area > 340000 ? 4 : area > 140000 ? 3 : 2;

  const tempIndices: number[] = [];
  for (let y = 0; y < height; y += step) {
    for (let x = 0; x < width; x += step) {
      const alpha = imageData[(y * width + x) * 4 + 3];
      if (alpha > 80) {
        tempIndices.push(x, y);
      }
    }
  }

  const count = tempIndices.length / 2;
  if (count === 0) return null;

  const homeX = new Float32Array(count);
  const homeY = new Float32Array(count);
  const pos = new Float32Array(count * 3);
  const vel = new Float32Array(count * 3);
  const scatterX = new Float32Array(count);
  const scatterY = new Float32Array(count);
  const scatterZ = new Float32Array(count);
  const seed = new Float32Array(count);
  const baseColors = new Float32Array(count * 3);
  const accentColors = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const baseSizes = new Float32Array(count);
  const sizes = new Float32Array(count);
  const alphas = new Float32Array(count);
  const delays = new Float32Array(count);

  const accent = new THREE.Color(accentColor);
  const maxDist = Math.hypot(width, height) || 1;
  const vpW = window.innerWidth;
  const vpH = window.innerHeight;

  for (let i = 0; i < count; i++) {
    const px = tempIndices[i * 2];
    const py = tempIndices[i * 2 + 1];

    // Exact permanent offset relative to textRect top-left
    homeX[i] = px;
    homeY[i] = py;

    const clientX = textRect.left + px;
    const clientY = textRect.top + py;
    pos[i * 3] = clientX - vpW / 2;
    pos[i * 3 + 1] = vpH / 2 - clientY;
    pos[i * 3 + 2] = 0;

    // Each particle gets an individual organic equilibrium cloud offset around its home
    // so hovered particles disperse cleanly instead of collapsing into one central cluster
    const dx = clientX - entryClientX;
    const dy = entryClientY - clientY;
    const distNorm = Math.min(1, Math.hypot(dx, dy) / maxDist);
    const radialAngle = Math.atan2(dy, dx);
    const randomAngle = Math.random() * Math.PI * 2;
    const angle = radialAngle * 0.45 + randomAngle * 0.55;
    const spreadRadius = 18 + Math.random() * 54;

    scatterX[i] = Math.cos(angle) * spreadRadius;
    scatterY[i] = Math.sin(angle) * spreadRadius;
    scatterZ[i] = (Math.random() - 0.5) * 18;

    const rSeed = Math.random();
    seed[i] = rSeed;
    delays[i] = distNorm * 0.22 + Math.random() * 0.14;

    const bSize = step * (0.85 + Math.random() * 0.35);
    baseSizes[i] = bSize;
    sizes[i] = bSize;

    const pixelIdx = (py * width + px) * 4;
    const pixelAlpha = imageData[pixelIdx + 3] / 255;
    alphas[i] = Math.min(1, pixelAlpha * (0.78 + Math.random() * 0.22));

    const r = imageData[pixelIdx] / 255;
    const g = imageData[pixelIdx + 1] / 255;
    const b = imageData[pixelIdx + 2] / 255;
    baseColors[i * 3] = r;
    baseColors[i * 3 + 1] = g;
    baseColors[i * 3 + 2] = b;

    if (rSeed > 0.88) {
      accentColors[i * 3] = accent.r;
      accentColors[i * 3 + 1] = accent.g;
      accentColors[i * 3 + 2] = accent.b;
    } else {
      accentColors[i * 3] = r;
      accentColors[i * 3 + 1] = g;
      accentColors[i * 3 + 2] = b;
    }

    colors[i * 3] = r;
    colors[i * 3 + 1] = g;
    colors[i * 3 + 2] = b;
  }

  return {
    count,
    anchorLeft: textRect.left,
    anchorTop: textRect.top,
    homeX,
    homeY,
    pos,
    vel,
    scatterX,
    scatterY,
    scatterZ,
    seed,
    baseColors,
    accentColors,
    colors,
    baseSizes,
    sizes,
    alphas,
    delays,
    elapsed: 0,
    hoverStart: 0,
    reconstructStart: null,
  };
}

/**
 * Reusable interactive text particle disintegration & reconstruction wrapper.
 * Renders real accessible DOM text at rest, and portals a fixed viewport-level
 * WebGL/GLSL canvas (with 2D Canvas fallback) during active particle physics.
 * Uses critically damped spring physics so every particle travels directly back
 * to its exact character pixel without intermediate clustering or abrupt snapping.
 */
export function TextParticleDissolve({
  children,
  className,
  accentColor = "#FF5429",
  cursorLabel = "DISSOLVE",
  disabled = false,
}: TextParticleDissolveProps) {
  const reducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const textRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [portalActive, setPortalActive] = useState(false);

  const phaseRef = useRef<"idle" | "active" | "reconstructing">("idle");
  const systemRef = useRef<ParticleSystem | null>(null);
  const domOpacityRef = useRef<number>(1);
  const pointerTargetRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });
  const pointerSmoothRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const rafRef = useRef<number>(0);
  const touchTimerRef = useRef<number>(0);
  const cleanupGlRef = useRef<(() => void) | null>(null);
  const pendingEntryRef = useRef<{ x: number; y: number } | null>(null);

  const applyDomOpacity = useCallback((alpha: number) => {
    const textEl = textRef.current;
    if (!textEl) return;
    domOpacityRef.current = alpha;
    textEl.style.transition = "none";
    textEl.style.opacity = String(alpha);
  }, []);

  const stopSimulation = useCallback(() => {
    if (rafRef.current) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    if (touchTimerRef.current) {
      window.clearTimeout(touchTimerRef.current);
      touchTimerRef.current = 0;
    }
    if (cleanupGlRef.current) {
      cleanupGlRef.current();
      cleanupGlRef.current = null;
    }
    systemRef.current = null;
    pendingEntryRef.current = null;
    phaseRef.current = "idle";
    applyDomOpacity(1);
    setPortalActive(false);
  }, [applyDomOpacity]);

  const updatePointerViewport = useCallback(
    (clientX: number, clientY: number) => {
      pointerTargetRef.current = {
        x: clientX - window.innerWidth / 2,
        y: window.innerHeight / 2 - clientY,
        active: true,
      };
    },
    []
  );

  // Start WebGL / 2D simulation once portal canvas mounts
  useEffect(() => {
    if (!portalActive) return;
    const canvas = canvasRef.current;
    const textEl = textRef.current;
    const entry = pendingEntryRef.current;
    if (!canvas || !textEl || !entry) return;

    const system = sampleParticlesFromDom(
      textEl,
      accentColor,
      entry.x,
      entry.y
    );
    if (!system) {
      rafRef.current = window.requestAnimationFrame(stopSimulation);
      return;
    }
    systemRef.current = system;

    const vpX = entry.x - window.innerWidth / 2;
    const vpY = window.innerHeight / 2 - entry.y;
    pointerTargetRef.current = { x: vpX, y: vpY, active: true };
    pointerSmoothRef.current = { x: vpX, y: vpY };

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let vpW = window.innerWidth;
    let vpH = window.innerHeight;

    let renderer: THREE.WebGLRenderer | null = null;
    let scene: THREE.Scene | null = null;
    let camera: THREE.OrthographicCamera | null = null;
    let geometry: THREE.BufferGeometry | null = null;
    let material: THREE.ShaderMaterial | null = null;
    let posAttr: THREE.BufferAttribute | null = null;
    let colorAttr: THREE.BufferAttribute | null = null;
    let sizeAttr: THREE.BufferAttribute | null = null;
    let ctx2d: CanvasRenderingContext2D | null = null;

    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: false,
        powerPreference: "high-performance",
      });
      renderer.setPixelRatio(dpr);
      renderer.setSize(vpW, vpH, false);

      scene = new THREE.Scene();
      camera = new THREE.OrthographicCamera(
        -vpW / 2,
        vpW / 2,
        vpH / 2,
        -vpH / 2,
        -500,
        500
      );
      camera.position.z = 10;

      geometry = new THREE.BufferGeometry();
      posAttr = new THREE.BufferAttribute(system.pos, 3);
      posAttr.setUsage(THREE.DynamicDrawUsage);

      colorAttr = new THREE.BufferAttribute(system.colors, 3);
      colorAttr.setUsage(THREE.DynamicDrawUsage);

      sizeAttr = new THREE.BufferAttribute(system.sizes, 1);
      sizeAttr.setUsage(THREE.DynamicDrawUsage);

      geometry.setAttribute("position", posAttr);
      geometry.setAttribute("aColor", colorAttr);
      geometry.setAttribute("aSize", sizeAttr);
      geometry.setAttribute("aAlpha", new THREE.BufferAttribute(system.alphas, 1));
      geometry.setAttribute("aSeed", new THREE.BufferAttribute(system.seed, 1));

      material = new THREE.ShaderMaterial({
        vertexShader: VERTEX_SHADER,
        fragmentShader: FRAGMENT_SHADER,
        transparent: true,
        depthWrite: false,
        uniforms: {
          uPixelRatio: { value: dpr },
          uTime: { value: 0 },
          uOpacity: { value: 1 },
        },
      });

      const points = new THREE.Points(geometry, material);
      points.frustumCulled = false;
      scene.add(points);

      // Render frame 0 at exact glyph coordinates before hiding DOM text
      renderer.render(scene, camera);
      applyDomOpacity(0);

      cleanupGlRef.current = () => {
        geometry?.dispose();
        material?.dispose();
        renderer?.dispose();
      };
    } catch {
      renderer = null;
      canvas.width = vpW * dpr;
      canvas.height = vpH * dpr;
      ctx2d = canvas.getContext("2d");
      ctx2d?.setTransform(dpr, 0, 0, dpr, 0, 0);
      applyDomOpacity(0);

      cleanupGlRef.current = () => {
        ctx2d?.clearRect(0, 0, vpW, vpH);
      };
    }

    const handleResize = () => {
      vpW = window.innerWidth;
      vpH = window.innerHeight;
      if (renderer && camera) {
        renderer.setSize(vpW, vpH, false);
        camera.left = -vpW / 2;
        camera.right = vpW / 2;
        camera.top = vpH / 2;
        camera.bottom = -vpH / 2;
        camera.updateProjectionMatrix();
      } else if (ctx2d) {
        canvas.width = vpW * dpr;
        canvas.height = vpH * dpr;
        ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
    };
    window.addEventListener("resize", handleResize);

    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.032, Math.max(0.004, (now - lastTime) / 1000));
      lastTime = now;
      system.elapsed += dt;
      const t = system.elapsed;

      // Keep home targets locked to live DOM viewport position even during smooth scroll
      const currentRect = textEl.getBoundingClientRect();
      const scrollDeltaX = currentRect.left - system.anchorLeft;
      const scrollDeltaY = currentRect.top - system.anchorTop;
      if (scrollDeltaX !== 0 || scrollDeltaY !== 0) {
        system.anchorLeft = currentRect.left;
        system.anchorTop = currentRect.top;
      }

      // Smooth pointer tracking
      const pTarget = pointerTargetRef.current;
      const pSmooth = pointerSmoothRef.current;
      const pointerAlpha = 1 - Math.exp(-16 * dt);
      pSmooth.x += (pTarget.x - pSmooth.x) * pointerAlpha;
      pSmooth.y += (pTarget.y - pSmooth.y) * pointerAlpha;

      const isReconstructing = phaseRef.current === "reconstructing";
      if (isReconstructing && system.reconstructStart === null) {
        system.reconstructStart = t;
      } else if (!isReconstructing) {
        system.reconstructStart = null;
      }

      const repulseRadius = 125;
      const repulseRadiusSq = repulseRadius * repulseRadius;

      // Sub-step physics at <= 1/120s for unconditional spring stability
      const subSteps = dt > 0.014 ? 2 : 1;
      const h = dt / subSteps;

      let sumDist = 0;
      let maxDist = 0;

      for (let i = 0; i < system.count; i++) {
        const i3 = i * 3;
        let x = system.pos[i3] + scrollDeltaX;
        let y = system.pos[i3 + 1] - scrollDeltaY;
        let z = system.pos[i3 + 2];

        let vx = system.vel[i3];
        let vy = system.vel[i3 + 1];
        let vz = system.vel[i3 + 2];

        const hx = currentRect.left + system.homeX[i] - vpW / 2;
        const hy = vpH / 2 - (currentRect.top + system.homeY[i]);
        const s = system.seed[i];

        if (isReconstructing) {
          // Critically damped spring directly toward this particle's own exact (hx, hy, 0)
          // omega = 6.2..9.4 rad/s, c = 2 * omega -> zero overshoot, zero central clustering
          const omega = 6.2 + s * 3.2;
          const k = omega * omega;
          const c = 2 * omega;

          for (let stepIdx = 0; stepIdx < subSteps; stepIdx++) {
            const dx = hx - x;
            const dy = hy - y;
            const dz = -z;

            // Gentle individualized arc that strictly vanishes as dx, dy -> 0
            const swirl = (s - 0.5) * 1.4;
            const ax = k * dx - c * vx - swirl * dy;
            const ay = k * dy - c * vy + swirl * dx;
            const az = k * dz - c * vz;

            vx += ax * h;
            vy += ay * h;
            vz += az * h;

            x += vx * h;
            y += vy * h;
            z += vz * h;
          }
        } else {
          const hoverAge = t - system.hoverStart - system.delays[i];
          if (hoverAge > 0) {
            // Smooth 0 -> 1 detachment ramp so letters peel gradually into particles
            const detach = smoothstep(0, 0.38, hoverAge);

            // Unique floating equilibrium target per particle (prevents central clustering)
            const phase = t * (1.1 + s * 0.9) + s * 6.28318;
            const targetX =
              hx +
              system.scatterX[i] * detach +
              Math.cos(phase) * 9 * detach;
            const targetY =
              hy +
              system.scatterY[i] * detach +
              Math.sin(phase * 0.87 + 1.1) * 9 * detach;
            const targetZ = system.scatterZ[i] * detach;

            // Critically damped attraction to individual floating equilibrium + cursor repulsion
            const omega = 3.2 + s * 1.4;
            const k = omega * omega;
            const c = 2 * omega;

            for (let stepIdx = 0; stepIdx < subSteps; stepIdx++) {
              let ax = k * (targetX - x) - c * vx;
              let ay = k * (targetY - y) - c * vy;
              const az = k * (targetZ - z) - c * vz;

              if (pTarget.active) {
                const pdx = x - pSmooth.x;
                const pdy = y - pSmooth.y;
                const distSq = pdx * pdx + pdy * pdy;
                if (distSq < repulseRadiusSq && distSq > 0.25) {
                  const dist = Math.sqrt(distSq);
                  const falloff = 1 - dist / repulseRadius;
                  const repulse = falloff * falloff * 2400;
                  ax += (pdx / dist) * repulse;
                  ay += (pdy / dist) * repulse;
                }
              }

              vx += ax * h;
              vy += ay * h;
              vz += az * h;

              x += vx * h;
              y += vy * h;
              z += vz * h;
            }
          }
        }

        system.pos[i3] = x;
        system.pos[i3 + 1] = y;
        system.pos[i3 + 2] = z;

        system.vel[i3] = vx;
        system.vel[i3 + 1] = vy;
        system.vel[i3 + 2] = vz;

        const distFromHome = Math.hypot(hx - x, hy - y);
        sumDist += distFromHome;
        if (distFromHome > maxDist) maxDist = distFromHome;

        // Smoothly morph particle size & color based on distance from exact glyph origin
        const colorMix = smoothstep(1.5, 16, distFromHome);
        system.colors[i3] =
          system.baseColors[i3] +
          (system.accentColors[i3] - system.baseColors[i3]) * colorMix;
        system.colors[i3 + 1] =
          system.baseColors[i3 + 1] +
          (system.accentColors[i3 + 1] - system.baseColors[i3 + 1]) * colorMix;
        system.colors[i3 + 2] =
          system.baseColors[i3 + 2] +
          (system.accentColors[i3 + 2] - system.baseColors[i3 + 2]) * colorMix;

        system.sizes[i] = system.baseSizes[i] * (1 + 0.28 * colorMix);
      }

      const avgDist = sumDist / system.count;

      // Progressive synchronization: DOM text emerges smoothly as particles arrive
      // at their exact positions while particles fade out in exact complement
      let particleLayerOpacity = 1;
      if (isReconstructing) {
        const emerge = smoothstep(5.5, 0.35, avgDist);
        applyDomOpacity(emerge);
        particleLayerOpacity = 1 - emerge * 0.92;
      } else if (domOpacityRef.current > 0) {
        const dissolveHide = smoothstep(0.4, 3.0, avgDist);
        applyDomOpacity(1 - dissolveHide);
      }

      if (renderer && scene && camera && posAttr && colorAttr && sizeAttr && material) {
        posAttr.needsUpdate = true;
        colorAttr.needsUpdate = true;
        sizeAttr.needsUpdate = true;
        material.uniforms.uTime.value = t;
        material.uniforms.uOpacity.value = particleLayerOpacity;
        renderer.render(scene, camera);
      } else if (ctx2d) {
        ctx2d.clearRect(0, 0, vpW, vpH);
        for (let i = 0; i < system.count; i++) {
          const i3 = i * 3;
          const r = Math.round(system.colors[i3] * 255);
          const g = Math.round(system.colors[i3 + 1] * 255);
          const b = Math.round(system.colors[i3 + 2] * 255);
          ctx2d.fillStyle = `rgba(${r},${g},${b},${system.alphas[i] * particleLayerOpacity})`;
          const sx = system.pos[i3] + vpW / 2;
          const sy = vpH / 2 - system.pos[i3 + 1];
          const sz = system.sizes[i];
          ctx2d.beginPath();
          ctx2d.arc(sx, sy, sz * 0.5, 0, Math.PI * 2);
          ctx2d.fill();
        }
      }

      const reconstructElapsed =
        system.reconstructStart !== null ? t - system.reconstructStart : 0;
      if (
        isReconstructing &&
        ((avgDist < 0.25 && maxDist < 0.9) || reconstructElapsed > 2.4)
      ) {
        stopSimulation();
        return;
      }

      rafRef.current = window.requestAnimationFrame(tick);
    };

    rafRef.current = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("resize", handleResize);
      if (rafRef.current) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = 0;
      }
      if (cleanupGlRef.current) {
        cleanupGlRef.current();
        cleanupGlRef.current = null;
      }
    };
  }, [accentColor, applyDomOpacity, portalActive, stopSimulation]);

  const triggerDissolve = useCallback(
    (clientX: number, clientY: number) => {
      if (disabled || reducedMotion) return;

      // Rapid hover back in during reconstruction: seamlessly resume from current positions
      if (phaseRef.current === "reconstructing" && systemRef.current) {
        phaseRef.current = "active";
        systemRef.current.hoverStart = systemRef.current.elapsed;
        updatePointerViewport(clientX, clientY);
        return;
      }

      if (phaseRef.current === "active") return;

      pendingEntryRef.current = { x: clientX, y: clientY };
      phaseRef.current = "active";
      setPortalActive(true);
    },
    [disabled, reducedMotion, updatePointerViewport]
  );

  const handlePointerEnter = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch") return;
    triggerDissolve(event.clientX, event.clientY);
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch") return;
    updatePointerViewport(event.clientX, event.clientY);
  };

  const handlePointerLeave = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch") return;
    pointerTargetRef.current.active = false;
    if (phaseRef.current === "active") {
      phaseRef.current = "reconstructing";
    }
  };

  const handlePointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "touch") return;
    if (phaseRef.current === "idle") {
      triggerDissolve(event.clientX, event.clientY);
      touchTimerRef.current = window.setTimeout(() => {
        if (phaseRef.current === "active") {
          phaseRef.current = "reconstructing";
        }
      }, 1450);
    } else if (phaseRef.current === "active") {
      phaseRef.current = "reconstructing";
    }
  };

  useEffect(() => {
    return () => {
      stopSimulation();
    };
  }, [stopSimulation]);

  return (
    <>
      <div
        ref={containerRef}
        data-cursor={disabled || reducedMotion ? undefined : cursorLabel}
        onPointerEnter={handlePointerEnter}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onPointerUp={handlePointerUp}
        className={cn("relative", className)}
      >
        <div ref={textRef}>{children}</div>
      </div>

      {portalActive && typeof document !== "undefined"
        ? createPortal(
            <canvas
              ref={canvasRef}
              aria-hidden="true"
              className="pointer-events-none fixed inset-0 z-[45] h-full w-full"
            />,
            document.body
          )
        : null}
    </>
  );
}
