"use client";

import { MeshGradient } from "@paper-design/shaders-react";
import { useReducedMotion } from "@/lib/useReducedMotion";

export const PALETTES = {
  /** Orangey-red: vermilion on warm cream */
  ember: ["#ebe5e1", "#f6d3c0", "#ff4d21", "#220b39"],
  /** Electric blue: ultramarine on cool cream */
  electric: ["#ebe5e1", "#cfd8ff", "#2b4bff", "#16131a"],
} as const;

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

export function RiseOne({
  lines,
  palette = "ember",
}: {
  lines: readonly string[];
  palette?: keyof typeof PALETTES;
}) {
  const reduced = useReducedMotion();

  // Explicit line breaks on sm+ only; phones wrap naturally.
  const text = lines.map((line, i) => (
    <span key={line} className="sm:block">
      {line}
      {i < lines.length - 1 ? " " : ""}
    </span>
  ));

  return (
    <section className="relative h-[100svh] overflow-hidden bg-page">
      {/* Outer: one-time rise-in on load. Inner: oversized canvas drifting upward forever. */}
      <div className="rise-in absolute inset-0">
        <div className="rise-drift absolute inset-x-0 -inset-y-[6%]">
          <MeshGradient
            className="absolute inset-0 h-full w-full"
            colors={[...PALETTES[palette]]}
            distortion={0.8}
            swirl={0.5}
            grainMixer={0.35}
            grainOverlay={0.15}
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
