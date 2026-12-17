"use client";

import { MeshGradient } from "@paper-design/shaders-react";
import { useReducedMotion } from "@/lib/useReducedMotion";

export const PALETTES = {
  /** Orangey-red: vermilion on warm cream */
  ember: ["#ebe5e1", "#f6d3c0", "#ff4d21", "#220b39"],
  /** Electric blue: ultramarine on cool cream */
  electric: ["#ebe5e1", "#cfd8ff", "#2b4bff", "#16131a"],
} as const;

export function RiseOne({
  statement,
  palette = "ember",
}: {
  statement: string;
  palette?: keyof typeof PALETTES;
}) {
  const reduced = useReducedMotion();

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
        {/*
         * Black-and-white inversion: white glyphs blended with `difference`
         * invert whatever the gradient shows beneath them; an identical
         * `saturation` layer on top strips the colour, leaving a high-contrast
         * desaturated read on light and dark regions alike.
         */}
        <div className="relative max-w-[34rem]">
          <h1
            className="reveal text-center font-denim text-[18px] font-light leading-[1.65] text-white mix-blend-difference"
            style={{ animationDelay: "900ms", animationDuration: "1.2s" }}
          >
            {statement}
          </h1>
          <h1
            aria-hidden="true"
            className="reveal pointer-events-none absolute inset-0 select-none text-center font-denim text-[18px] font-light leading-[1.65] text-white mix-blend-saturation"
            style={{ animationDelay: "900ms", animationDuration: "1.2s" }}
          >
            {statement}
          </h1>
        </div>
      </div>
    </section>
  );
}
