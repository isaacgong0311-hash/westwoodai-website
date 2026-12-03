import { BINS, modelArt, type ArtDataset } from "@/lib/art";

// Confidence bins from "sure it's copper" (0) to "sure it's blue" (BINS - 1).
// The middle bin is where the network can't decide, so it fades into the page.
const PALETTES = {
  light: {
    bins: ["#e3925f", "#ecb08a", "#f4d3bc", "#f3ede4", "#d0ddf7", "#adc5f2", "#86a9ec"],
    copper: "#8f4318",
    blue: "#244f9e",
    stroke: "#f8f6ef",
  },
  // Pastel version for calm pages: same picture, a third of the intensity.
  // Its colors are CSS variables (--art-* in app/globals.css), so it follows
  // the visitor's light or dark mode.
  soft: {
    bins: ["var(--art-0)", "var(--art-1)", "var(--art-2)", "var(--art-3)", "var(--art-4)", "var(--art-5)", "var(--art-6)"],
    copper: "var(--art-copper)",
    blue: "var(--art-blue)",
    stroke: "var(--art-stroke)",
  },
  dark: {
    bins: ["#e0864f", "#b0623a", "#5e3b2c", "#1a2340", "#2f4478", "#4c6cb6", "#7aa2ec"],
    copper: "#ffd9bf",
    blue: "#e2ebff",
    stroke: "#111a33",
  },
} as const;

const CELL = 0.84;
const r2 = (v: number) => Math.round(v * 100) / 100;

interface ModelFieldProps {
  dataset: ArtDataset;
  seed: number;
  cols: number;
  rows: number;
  tone?: keyof typeof PALETTES;
  showPoints?: boolean;
  /** Describe the picture for screen readers. Leave it out when it's decoration. */
  label?: string;
  className?: string;
}

/**
 * A neural network's predictions as a grid of square pixels, with the points
 * it was trained on drawn on top. Rendered on the server; no JavaScript.
 */
export default function ModelField({ dataset, seed, cols, rows, tone = "light", showPoints = true, label, className = "" }: ModelFieldProps) {
  const art = modelArt({ dataset, seed, cols, rows, showPoints: Math.round((cols * rows) / 18) });
  const palette = PALETTES[tone];

  // One path per confidence bin keeps the markup small.
  const paths = Array.from({ length: BINS }, () => [] as string[]);
  art.cells.forEach((row, y) =>
    row.forEach((bin, x) => {
      paths[bin].push(`M${x + (1 - CELL) / 2} ${y + (1 - CELL) / 2}h${CELL}v${CELL}h-${CELL}z`);
    }),
  );

  return (
    <svg
      viewBox={`0 0 ${cols} ${rows}`}
      preserveAspectRatio="xMidYMid slice"
      className={`block ${className}`}
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
    >
      {/* Colors go through `style`, since CSS variables don't work in SVG presentation attributes everywhere. */}
      {paths.map((d, bin) => d.length > 0 && <path key={bin} d={d.join("")} style={{ fill: palette.bins[bin] }} />)}
      {showPoints &&
        art.points.map((p, i) =>
          p.label === 1 ? (
            <circle key={i} cx={r2(p.x)} cy={r2(p.y)} r=".3" strokeWidth=".1" style={{ fill: palette.blue, stroke: palette.stroke }} />
          ) : (
            <rect key={i} x={r2(p.x - 0.28)} y={r2(p.y - 0.28)} width=".56" height=".56" strokeWidth=".1" style={{ fill: palette.copper, stroke: palette.stroke }} />
          ),
        )}
    </svg>
  );
}

/** The accuracy line used in captions, e.g. "16 neurons, 97% right". */
export function artStats(dataset: ArtDataset, seed: number, cols: number, rows: number) {
  const art = modelArt({ dataset, seed, cols, rows, showPoints: Math.round((cols * rows) / 18) });
  return { hidden: art.hidden, accuracy: Math.round(art.accuracy * 100) };
}
