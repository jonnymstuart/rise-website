"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { GrainGradient, MeshGradient } from "@paper-design/shaders-react";
import { Container } from "@/components/ui/Container";
import Aurora from "./Aurora";

/** Respect prefers-reduced-motion for the Paper shaders (Aurora handles it internally). */
function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(media.matches);
    const onChange = (event: MediaQueryListEvent) => setReduced(event.matches);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);
  return reduced;
}

const PANELS = [
  { id: "grain", index: "01", name: "Grain Gradient", credit: "Paper Shaders" },
  { id: "mesh", index: "02", name: "Mesh Gradient", credit: "Paper Shaders" },
  { id: "aurora", index: "03", name: "Aurora", credit: "ReactBits — adapted" },
] as const;

function PanelMeta({
  index,
  name,
  credit,
  tone,
}: {
  index: string;
  name: string;
  credit: string;
  tone: "light" | "dark";
}) {
  const base = tone === "light" ? "text-page" : "text-ink";
  return (
    <div className={`flex items-baseline justify-between text-[11px] uppercase tracking-[0.18em] ${base}`}>
      <span className="flex items-baseline gap-3">
        <span className="opacity-50">{index}</span>
        <span>{name}</span>
      </span>
      <span className="opacity-50">{credit}</span>
    </div>
  );
}

function PanelCopy({
  headline,
  accent,
  sub,
  tone,
}: {
  headline: string;
  accent: string;
  sub: string;
  tone: "light" | "dark";
}) {
  const base = tone === "light" ? "text-page" : "text-ink";
  const subTone = tone === "light" ? "text-page/70" : "text-ink/70";
  return (
    <div>
      <h2
        className={`font-display font-normal tracking-[-0.03em] text-[clamp(2.8rem,8.5vw,7.5rem)] leading-[0.94] ${base}`}
      >
        {headline} <em className="font-accent italic">{accent}</em>
      </h2>
      <p className={`mt-5 max-w-xl text-[clamp(1rem,1.6vw,1.3rem)] leading-snug ${subTone}`}>{sub}</p>
    </div>
  );
}

export function LabPanels() {
  const reduced = useReducedMotion();
  const motion = (speed: number) => (reduced ? 0 : speed);

  return (
    <div className="bg-dark">
      {/* 01 — Grain Gradient */}
      <section id="grain" className="relative flex min-h-[100svh] flex-col overflow-hidden bg-dark pt-[88px]">
        <GrainGradient
          className="absolute inset-0 h-full w-full"
          colorBack="#16131a"
          colors={["#3b1c63", "#fa32a0", "#ebe5e1"]}
          shape="wave"
          softness={0.4}
          intensity={0.45}
          noise={0.55}
          speed={motion(0.6)}
        />
        <Container className="relative z-10 flex flex-1 flex-col justify-between pb-24 pt-6 sm:pb-14">
          <PanelMeta index="01" name="Grain Gradient" credit="Paper Shaders" tone="light" />
          <PanelCopy
            headline="Texture"
            accent="speaks."
            sub="Risograph grain, moving like weather. Softness, intensity and noise are three sliders — this is one of seven shapes."
            tone="dark"
          />
        </Container>
      </section>

      {/* 02 — Mesh Gradient */}
      <section id="mesh" className="relative flex min-h-[100svh] flex-col overflow-hidden bg-page">
        <MeshGradient
          className="absolute inset-0 h-full w-full"
          colors={["#ebe5e1", "#f3c9e0", "#fa32a0", "#220b39"]}
          distortion={0.8}
          swirl={0.5}
          grainMixer={0.35}
          grainOverlay={0.15}
          speed={motion(0.5)}
        />
        <Container className="relative z-10 flex flex-1 flex-col justify-between pb-24 pt-8 sm:pb-14">
          <PanelMeta index="02" name="Mesh Gradient" credit="Paper Shaders" tone="dark" />
          <PanelCopy
            headline="Colour,"
            accent="unhurried."
            sub="Ten colour spots on distinct trajectories, warped organically. The Paper signature — here in the Rise palette."
            tone="dark"
          />
        </Container>
      </section>

      {/* 03 — Aurora */}
      <section id="aurora" className="relative flex min-h-[100svh] flex-col overflow-hidden bg-dark">
        <Aurora
          className="absolute inset-0"
          colorStops={["#fa32a0", "#9a6cff", "#ffd7ef"]}
          amplitude={1.1}
          blend={0.6}
          glow={0.8}
          layers={2}
          height={0.5}
          speed={0.9}
        />
        <Container className="relative z-10 flex flex-1 flex-col justify-between pb-24 pt-8 sm:pb-14">
          <PanelMeta index="03" name="Aurora" credit="ReactBits — adapted" tone="light" />
          <PanelCopy
            headline="Light that"
            accent="listens."
            sub="Move your cursor — the veil leans toward it. Raw WebGL2, no dependencies, ported from ReactBits."
            tone="light"
          />
        </Container>
      </section>

      {/* Closing strip */}
      <section className="bg-dark">
        <Container className="flex flex-wrap items-center justify-between gap-4 py-8 text-[11px] uppercase tracking-[0.18em] text-page/50">
          <span>Rise — Lab · shader studies, not production</span>
          <Link href="/" className="text-page/80 transition-colors hover:text-magenta">
            Back to site
          </Link>
        </Container>
      </section>

      {/* Floating index dock */}
      <nav
        aria-label="Lab panels"
        className="fixed bottom-5 left-1/2 z-40 flex -translate-x-1/2 items-center gap-1 rounded-full border border-page/15 bg-dark/60 px-2 py-1.5 backdrop-blur-md"
      >
        {PANELS.map((panel) => (
          <a
            key={panel.id}
            href={`#${panel.id}`}
            className="rounded-full px-3 py-1 text-[11px] tracking-[0.14em] text-page/70 transition-colors hover:bg-page/10 hover:text-page"
          >
            {panel.index}
          </a>
        ))}
      </nav>
    </div>
  );
}
