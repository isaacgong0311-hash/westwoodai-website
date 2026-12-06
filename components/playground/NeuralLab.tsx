"use client";

import { useEffect, useRef, useState } from "react";
import LabFrame, { ControlGroup, LabButton, Sparkline } from "@/components/playground/LabFrame";
import PlotPad, { PlotHint, type UnitPoint } from "@/components/playground/PlotPad";
import { px, useLoop } from "@/components/playground/useLoop";
import {
  classificationPoints,
  createNetwork,
  evaluate,
  predict,
  seededRandom,
  trainStep,
  type DatasetName,
  type LabeledPoint,
  type Network,
} from "@/lib/ml";

const DATASETS: { name: DatasetName; label: string }[] = [
  { name: "blobs", label: "Two groups" },
  { name: "circle", label: "Circle" },
  { name: "xor", label: "XOR" },
  { name: "moons", label: "Moons" },
];
const RATES = [0.1, 0.5, 1.5];
const GRID = 48;
// About 6 training steps per 60fps frame, scaled by real elapsed time.
const STEPS_PER_MS = 6 / 16;
const MAX_STEPS_PER_TICK = 240;

// Class 1 is blue circles, class 0 is rust squares, so shape carries the class as well as color.
// The tints are the workshop and meeting colors from app/globals.css, read at
// draw time so the plot follows light or dark mode. These are the fallbacks.
const BLUE = [36, 88, 184];
const RUST = [168, 77, 37];

function cssColor(el: Element, name: string, fallback: number[]): number[] {
  const hex = /^#([0-9a-f]{6})$/i.exec(getComputedStyle(el).getPropertyValue(name).trim());
  return hex ? [0, 2, 4].map((i) => parseInt(hex[1].slice(i, i + 2), 16)) : fallback;
}

function drawBoundary(canvas: HTMLCanvasElement, net: Network) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const blue = cssColor(canvas, "--color-event-workshop", BLUE);
  const rust = cssColor(canvas, "--color-event-meeting", RUST);
  const image = ctx.createImageData(GRID, GRID);
  for (let row = 0; row < GRID; row++) {
    for (let col = 0; col < GRID; col++) {
      const x = (col + 0.5) / GRID * 2 - 1;
      const y = 1 - (row + 0.5) / GRID * 2;
      const p = predict(net, x, y);
      const tint = p >= 0.5 ? blue : rust;
      const strength = Math.abs(p - 0.5) * 2; // 0 at the boundary, 1 when sure
      const alpha = 0.12 + strength * 0.38;
      const i = (row * GRID + col) * 4;
      // A see-through tint, so the plot's own background (white, or deep navy
      // in dark mode) shows through where the network isn't sure.
      image.data[i] = tint[0];
      image.data[i + 1] = tint[1];
      image.data[i + 2] = tint[2];
      image.data[i + 3] = Math.round(alpha * 255);
    }
  }
  ctx.putImageData(image, 0, 0);
}

/** The network itself: line thickness is weight size, color is its sign. */
function NetworkDiagram({ net }: { net: Network }) {
  const H = net.w1.length;
  const hy = (j: number) => 10 + (j + 0.5) * (80 / H);
  const width = (w: number) => Math.min(3.2, 0.3 + Math.abs(w) * 0.7);
  const color = (w: number) => (w >= 0 ? "var(--color-accent)" : "var(--color-accent-warm)");
  return (
    <figure>
      <figcaption className="mb-1 text-xs text-ink-muted">
        The network: 2 inputs, {H} hidden neurons, 1 output
      </figcaption>
      <svg viewBox="0 0 100 100" className="h-36 w-full" aria-hidden="true">
        {net.w1.map((w, j) =>
          [35, 65].map((iy, k) => <line key={`a${j}${k}`} x1="12" y1={iy} x2="50" y2={hy(j)} stroke={color(w[k])} strokeWidth={width(w[k])} strokeOpacity=".75" />),
        )}
        {net.w2.map((w, j) => <line key={`b${j}`} x1="50" y1={hy(j)} x2="88" y2="50" stroke={color(w)} strokeWidth={width(w)} strokeOpacity=".75" />)}
        {[35, 65].map((iy, k) => (
          <g key={k}>
            <circle cx="12" cy={iy} r="5" fill="var(--color-white)" stroke="var(--color-ink)" strokeWidth="1" />
            <text x="12" y={iy + 1.6} textAnchor="middle" fontSize="5" fontWeight="700" fill="var(--color-ink)">{k === 0 ? "x" : "y"}</text>
          </g>
        ))}
        {net.w1.map((_, j) => <circle key={j} cx="50" cy={hy(j)} r="3.6" fill="var(--color-ink)" />)}
        <circle cx="88" cy="50" r="5" fill="var(--color-white)" stroke="var(--color-ink)" strokeWidth="1" />
      </svg>
    </figure>
  );
}

export default function NeuralLab() {
  const [dataset, setDataset] = useState<DatasetName>("circle");
  const [points, setPoints] = useState<LabeledPoint[]>(() => classificationPoints("circle", 5));
  const [hidden, setHidden] = useState(4);
  const [rate, setRate] = useState(0.5);
  const [net, setNet] = useState<Network>(() => createNetwork(4, seededRandom(3)));
  const [epoch, setEpoch] = useState(0);
  const [running, setRunning] = useState(false);
  const [brush, setBrush] = useState(1);
  const [history, setHistory] = useState<number[]>([]);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const { loss, accuracy } = evaluate(net, points);

  useEffect(() => {
    if (canvasRef.current) drawBoundary(canvasRef.current, net);
  }, [net]);

  useLoop(running, (elapsedMs) => {
    const steps = Math.min(MAX_STEPS_PER_TICK, Math.max(1, Math.round(elapsedMs * STEPS_PER_MS)));
    let next = net;
    for (let i = 0; i < steps; i++) next = trainStep(next, points, rate);
    setNet(next);
    setEpoch((e) => e + steps);
    setHistory((h) => [...h, evaluate(next, points).loss].slice(-200));
  });

  function addPoint(u: UnitPoint) {
    setPoints([...points, { x: u.x * 2 - 1, y: u.y * 2 - 1, label: brush }]);
  }

  // The colored background is the network's guess at every spot. Screen
  // readers get the point counts here and the accuracy in the readout.
  const circles = points.filter((p) => p.label === 1).length;
  const plotLabel = `${circles} circles and ${points.length - circles} squares, over the network's decision regions.`;

  function reset(nextHidden = hidden) {
    setRunning(false);
    setNet(createNetwork(nextHidden));
    setEpoch(0);
    setHistory([]);
  }

  return (
    <LabFrame
      id="train-a-network"
      index="03"
      kicker="Neural networks · classification"
      title="Train a tiny neural network"
      description={
        <p>
          A real neural network, trained by backpropagation right here in your browser. The background shows what it currently believes:
          blue where it predicts circles, rust where it predicts squares, pale where it isn&apos;t sure. A straight line can&apos;t separate
          the circle or XOR data, so watch how the hidden neurons bend the boundary.
        </p>
      }
      plot={
        <>
          <div className="relative aspect-square w-full max-w-[34rem] overflow-hidden rounded-md border border-rule bg-white">
            <canvas ref={canvasRef} width={GRID} height={GRID} className="absolute inset-0 size-full [image-rendering:auto]" aria-hidden="true" />
            <PlotPad label={plotLabel} onAdd={addPoint}>
              {points.map((p, i) => {
                const cx = px((p.x + 1) * 50);
                const cy = px((1 - p.y) * 50);
                return p.label === 1 ? (
                  <circle key={i} cx={cx} cy={cy} r="1.5" fill="var(--color-event-workshop)" stroke="var(--color-white)" strokeWidth=".5" />
                ) : (
                  <rect key={i} x={px(cx - 1.3)} y={px(cy - 1.3)} width="2.6" height="2.6" fill="var(--color-event-meeting)" stroke="var(--color-white)" strokeWidth=".5" />
                );
              })}
            </PlotPad>
          </div>
          <PlotHint />
        </>
      }
      stats={[
        { label: "Epoch", value: String(epoch) },
        { label: "Accuracy", value: `${Math.round(accuracy * 100)}%` },
        { label: "Loss", value: loss.toFixed(3) },
        { label: "Hidden neurons", value: String(hidden) },
      ]}
      controls={
        <>
          <div className="flex flex-wrap gap-2">
            <LabButton variant="primary" onClick={() => setRunning((r) => !r)}>
              {running ? "Pause" : epoch === 0 ? "Train" : "Keep training"}
            </LabButton>
            <LabButton onClick={() => reset()}>New random weights</LabButton>
          </div>
          <ControlGroup label="Dataset">
            {DATASETS.map((d) => (
              <LabButton
                key={d.name}
                pressed={dataset === d.name}
                onClick={() => {
                  setDataset(d.name);
                  setPoints(classificationPoints(d.name, Math.floor(Math.random() * 1e6)));
                  reset();
                }}
              >
                {d.label}
              </LabButton>
            ))}
          </ControlGroup>
          <ControlGroup label="Hidden neurons">
            {[1, 2, 4, 8].map((n) => (
              <LabButton
                key={n}
                pressed={hidden === n}
                onClick={() => {
                  setHidden(n);
                  reset(n);
                }}
              >
                {n}
              </LabButton>
            ))}
          </ControlGroup>
          <ControlGroup label="Learning rate">
            {RATES.map((r) => (
              <LabButton key={r} pressed={rate === r} onClick={() => setRate(r)}>{r}</LabButton>
            ))}
          </ControlGroup>
          <ControlGroup label="New points are">
            <LabButton pressed={brush === 1} onClick={() => setBrush(1)}><span aria-hidden="true">●</span> Circles</LabButton>
            <LabButton pressed={brush === 0} onClick={() => setBrush(0)}><span aria-hidden="true">■</span> Squares</LabButton>
            <LabButton onClick={() => addPoint({ x: 0.05 + Math.random() * 0.9, y: 0.05 + Math.random() * 0.9 })}>
              Add one at random
            </LabButton>
          </ControlGroup>
          <NetworkDiagram net={net} />
          <Sparkline values={history} label="Loss over time" />
        </>
      }
      lesson={{ label: "Lesson: neural networks and perceptrons", href: "/lessons#year-2024-25" }}
      running={running}
    />
  );
}
