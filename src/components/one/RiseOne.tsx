"use client";

import { useEffect, useRef, useState } from "react";
import { MeshGradient } from "@paper-design/shaders-react";
import { useReducedMotion } from "@/lib/useReducedMotion";

export const PALETTES = {
  /** Saturated vermilion against warm pastels — no dark spot */
  ember: ["#ebe5e1", "#f6d3c0", "#ff4d21", "#ff4d21", "#ff9e78"],
  /** Electric blue against cool pastels */
  electric: ["#ebe5e1", "#cfd8ff", "#2b4bff", "#8fa5ff"],
} as const;

/** Composition bias: pushes the saturated mass off-centre. */
const BASE = { ox: 0.15, oy: -0.1, swirl: 0.5, scale: 1.05 };

const TEXT_CLASSES = "text-center font-denim text-[18px] font-light leading-[1.65]";
const REVEAL_STYLE = { animationDelay: "900ms", animationDuration: "1.2s" };

/*
 * Near-binary black/white inversion. Identical glyph layers, in order:
 * difference (invert backdrop) -> saturation (strip colour) -> a
 * color-dodge/color-burn pair at 50% grey that steepens the tone curve
 * so the text snaps toward black or white.
 */
const BLEND_LAYERS = [
  "mix-blend-saturation text-white",
  "mix-blend-color-dodge text-[#808080]",
  "mix-blend-color-burn text-[#808080]",
] as const;

/**
 * Pointer / touch reaction: an exponential spring follows the pointer,
 * leaning the field toward it (offsetX/offsetY) while movement speed
 * feeds a decaying swirl boost. Runs on pointer events, so mouse and
 * touch both drive it; disabled under prefers-reduced-motion.
 */
function usePointerField(reduced: boolean) {
  const [dyn, setDyn] = useState({ ox: BASE.ox, oy: BASE.oy, swirl: BASE.swirl });

  useEffect(() => {
    if (reduced) {
      setDyn({ ox: BASE.ox, oy: BASE.oy, swirl: BASE.swirl });
      return;
    }
    const pt = { tx: 0, ty: 0, vel: 0, lastX: 0, lastY: 0, lastT: 0, seen: false };
    const cur = { ox: BASE.ox, oy: BASE.oy, swirl: BASE.swirl };
    let raf = 0;
    let last = performance.now();

    const onPointer = (event: PointerEvent) => {
      pt.tx = event.clientX / window.innerWidth - 0.5;
      pt.ty = event.clientY / window.innerHeight - 0.5;
      const t = performance.now();
      if (pt.seen) {
        const dist = Math.hypot(event.clientX - pt.lastX, event.clientY - pt.lastY);
        pt.vel = Math.min(1, pt.vel + dist / Math.max(1, t - pt.lastT) / 3);
      }
      pt.lastX = event.clientX;
      pt.lastY = event.clientY;
      pt.lastT = t;
      pt.seen = true;
    };

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const follow = 1 - Math.exp(-dt * 3.5);
      cur.ox += (BASE.ox + pt.tx * 0.12 - cur.ox) * follow;
      cur.oy += (BASE.oy - pt.ty * 0.12 - cur.oy) * follow;
      pt.vel *= Math.exp(-dt * 1.8);
      cur.swirl += (BASE.swirl + pt.vel * 0.45 - cur.swirl) * (1 - Math.exp(-dt * 2.5));
      setDyn((prev) =>
        Math.abs(prev.ox - cur.ox) + Math.abs(prev.oy - cur.oy) + Math.abs(prev.swirl - cur.swirl) > 0.0008
          ? { ox: cur.ox, oy: cur.oy, swirl: cur.swirl }
          : prev,
      );
      raf = requestAnimationFrame(frame);
    };

    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("pointerdown", onPointer, { passive: true });
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, [reduced]);

  return dyn;
}

export function RiseOne({
  lines,
  palette = "ember",
}: {
  lines: readonly string[];
  palette?: keyof typeof PALETTES;
}) {
  const reduced = useReducedMotion();
  const dyn = usePointerField(reduced);

  // Explicit line breaks on sm+ only; phones wrap naturally.
  const text = lines.map((line, i) => (
    <span key={line} className="sm:block">
      {line}
      {i < lines.length - 1 ? " " : ""}
    </span>
  ));

  return (
    <section className="relative h-[100svh] touch-none overflow-hidden bg-page">
      {/* Outer: one-time rise-in on load. Inner: oversized canvas drifting upward forever. */}
      <div className="rise-in absolute inset-0">
        <div className="rise-drift absolute inset-x-0 -inset-y-[6%]">
          <MeshGradient
            className="absolute inset-0 h-full w-full"
            colors={[...PALETTES[palette]]}
            distortion={0.8}
            swirl={dyn.swirl}
            grainMixer={0.35}
            grainOverlay={0.15}
            scale={BASE.scale}
            offsetX={dyn.ox}
            offsetY={dyn.oy}
            speed={reduced ? 0 : 0.4}
          />
        </div>
      </div>

      {/* No z-index here: a stacking context would isolate the blend modes from the canvas. */}
      <div className="relative flex h-full items-center justify-center px-6">
        <div className="relative max-w-[36rem]">
          <h1
            className={`reveal ${TEXT_CLASSES} text-white mix-blend-difference`}
            style={REVEAL_STYLE}
          >
            {text}
          </h1>
          {BLEND_LAYERS.map((layer) => (
            <span
              key={layer}
              aria-hidden="true"
              className={`reveal pointer-events-none absolute inset-0 block select-none ${TEXT_CLASSES} ${layer}`}
              style={REVEAL_STYLE}
            >
              {text}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
