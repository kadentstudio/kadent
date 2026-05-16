import type { CSSProperties } from "react";

type Variant = "paper-on-ink" | "ink-on-paper";

type Band = {
  variant: Variant;
  direction: "left" | "right";
  duration: number;
};

// Strictly alternating — paper, ink, paper, ink.
const bands: Band[] = [
  { variant: "paper-on-ink", direction: "left", duration: 75 },
  { variant: "ink-on-paper", direction: "right", duration: 55 },
  { variant: "paper-on-ink", direction: "left", duration: 95 },
  { variant: "ink-on-paper", direction: "right", duration: 65 },
];

const VARIANTS: Record<Variant, { bg: string; img: string }> = {
  "paper-on-ink": {
    bg: "var(--color-ink)",
    img: "/logo_files/KADENT_LOGOS/wordmark/kadent-wordmark-paper.png",
  },
  "ink-on-paper": {
    bg: "var(--color-alabaster)",
    img: "/logo_files/KADENT_LOGOS/wordmark/kadent-wordmark-ink.png",
  },
};

export function WordmarkRibbon() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden flex flex-col"
    >
      {bands.map((band, i) => {
        const cfg = VARIANTS[band.variant];
        const style: CSSProperties = {
          backgroundColor: cfg.bg,
          backgroundImage: `url(${cfg.img})`,
          ["--tile-w" as string]: "clamp(280px, 32vw, 560px)",
          ["--ribbon-dur" as string]: `${band.duration}s`,
          ["--ribbon-anim" as string]:
            band.direction === "left" ? "ribbon-left" : "ribbon-right",
        };
        return <div key={i} className="ribbon-row flex-1" style={style} />;
      })}

      {/* Edge fades to soften the band seams at viewport edges */}
      <div className="absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-ink/40 to-transparent" />
      <div className="absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-ink/40 to-transparent" />
    </div>
  );
}
