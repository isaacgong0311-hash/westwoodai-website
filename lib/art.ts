// The site's signature pictures: pixel mosaics drawn by small neural networks
// that are trained on the server while the page builds, with the same code as
// the Playground (lib/ml.ts). Every cell is one prediction, colored by how sure
// the network is: copper for one class, blue for the other, the two colors of
// the club logo. Everything is seeded, so a build always draws the same thing.
import {
  classificationPoints,
  createNetwork,
  evaluate,
  predict,
  seededRandom,
  trainStep,
  type DatasetName,
  type LabeledPoint,
} from "@/lib/ml";

export type ArtDataset = DatasetName | "spiral";

export interface ModelArt {
  cols: number;
  rows: number;
  /** cells[row][col] is a confidence bin from 0 (sure it's copper) to BINS - 1 (sure it's blue). */
  cells: number[][];
  /** Training points in cell coordinates. */
  points: { x: number; y: number; label: number }[];
  accuracy: number;
  hidden: number;
  dataset: ArtDataset;
}

export const BINS = 7;

/** Two interleaved arms. Harder than the Playground sets, so the pictures get more interesting. */
function spiralPoints(seed: number, count: number): LabeledPoint[] {
  const rand = seededRandom(seed);
  const points: LabeledPoint[] = [];
  for (let i = 0; i < count; i++) {
    const label = i % 2;
    const t = (i / count) * 2.4 + 0.25;
    const angle = t * Math.PI + label * Math.PI;
    const r = t / 2.8;
    points.push({
      x: Math.cos(angle) * r + (rand() - 0.5) * 0.06,
      y: Math.sin(angle) * r + (rand() - 0.5) * 0.06,
      label,
    });
  }
  return points;
}

interface ArtOptions {
  dataset: ArtDataset;
  seed: number;
  cols: number;
  rows: number;
  /** How many points to show. The network always trains on all of them. */
  showPoints?: number;
}

const cache = new Map<string, ModelArt>();

export function modelArt({ dataset, seed, cols, rows, showPoints = 60 }: ArtOptions): ModelArt {
  const key = `${dataset}:${seed}:${cols}x${rows}:${showPoints}`;
  const hit = cache.get(key);
  if (hit) return hit;

  const spiral = dataset === "spiral";
  const data = spiral ? spiralPoints(seed, 160) : classificationPoints(dataset, seed, 120);
  const hidden = spiral ? 16 : 8;
  let net = createNetwork(hidden, seededRandom(seed * 7 + 1));
  const steps = spiral ? 3200 : 1500;
  for (let i = 0; i < steps; i++) net = trainStep(net, data, spiral ? 2.4 : 1.2);

  // The picture always covers [-1, 1] on both axes, stretched to the grid's
  // shape, so a wide band shows the same model as a square tile.
  const cells = Array.from({ length: rows }, (_, row) =>
    Array.from({ length: cols }, (_, col) => {
      const x = ((col + 0.5) / cols) * 2 - 1;
      const y = 1 - ((row + 0.5) / rows) * 2;
      return Math.min(BINS - 1, Math.floor(predict(net, x, y) * BINS));
    }),
  );

  const step = Math.max(1, Math.floor(data.length / showPoints));
  const points = data
    .filter((_, i) => i % step === 0)
    .slice(0, showPoints)
    .map((p) => ({ x: ((p.x + 1) / 2) * cols, y: ((1 - p.y) / 2) * rows, label: p.label }));

  const art = { cols, rows, cells, points, accuracy: evaluate(net, data).accuracy, hidden, dataset };
  cache.set(key, art);
  return art;
}

/** Small stable hash, so a page title always maps to the same picture. */
export function hashSeed(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
  return (h >>> 0) % 10000;
}
