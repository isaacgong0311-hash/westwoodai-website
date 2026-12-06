"use client";

import { useId, useState, type ReactNode } from "react";
import { useHydrated } from "@/lib/useHydrated";

/** A spot on the plot, from (0, 0) at the bottom left to (1, 1) at the top right. */
export interface UnitPoint {
  x: number;
  y: number;
}

interface PlotPadProps {
  /** What the plot shows right now, for screen readers. */
  label: string;
  /** Called with the spot someone picked, by click, tap, or keyboard. */
  onAdd: (point: UnitPoint) => void;
  /** The plot's own marks, drawn in a 100 × 100 box with y pointing down. */
  children: ReactNode;
}

const STEP = 0.05;
const FINE_STEP = 0.01;
const MOVES: Record<string, [number, number]> = {
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  ArrowUp: [0, 1],
  ArrowDown: [0, -1],
};

const clamp = (v: number) => Math.min(1, Math.max(0, Math.round(v * 100) / 100));
const where = (p: UnitPoint) => `${Math.round(p.x * 100)}% from the left, ${Math.round(p.y * 100)}% up`;

/**
 * A square plot people can add points to. A click or tap adds one where it
 * lands. With a keyboard, Tab to the plot, move the crosshair with the arrow
 * keys (Shift for small steps), and press Enter or Space. A point is added
 * when the click finishes, not when it starts, so pressing by mistake and
 * sliding off adds nothing (WCAG 2.5.2). Without JavaScript it's a plain
 * labeled picture.
 */
export default function PlotPad({ label, onAdd, children }: PlotPadProps) {
  const hydrated = useHydrated();
  const hintId = useId();
  const [cursor, setCursor] = useState<UnitPoint>({ x: 0.5, y: 0.5 });
  const [keyboard, setKeyboard] = useState(false);
  const [said, setSaid] = useState("");

  function add(point: UnitPoint) {
    onAdd(point);
    setSaid(`Added a point ${where(point)}.`);
  }

  function onKeyDown(event: React.KeyboardEvent<SVGSVGElement>) {
    const move = MOVES[event.key];
    if (move) {
      event.preventDefault();
      const step = event.shiftKey ? FINE_STEP : STEP;
      const next = { x: clamp(cursor.x + move[0] * step), y: clamp(cursor.y + move[1] * step) };
      setKeyboard(true);
      setCursor(next);
      setSaid(where(next));
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setKeyboard(true);
      add(cursor);
    }
  }

  if (!hydrated) {
    return (
      <svg viewBox="0 0 100 100" className="absolute inset-0 size-full" role="img" aria-label={label}>
        {children}
      </svg>
    );
  }

  const cx = cursor.x * 100;
  const cy = (1 - cursor.y) * 100;
  return (
    <>
      <svg
        viewBox="0 0 100 100"
        className="inset-focus absolute inset-0 size-full cursor-crosshair"
        role="application"
        aria-roledescription="plot"
        aria-label={label}
        aria-describedby={hintId}
        tabIndex={0}
        onKeyDown={onKeyDown}
        onFocus={(e) => setKeyboard(e.currentTarget.matches(":focus-visible"))}
        onBlur={() => setKeyboard(false)}
        onClick={(e) => {
          // A click a screen reader sends has no real position, so it adds
          // the point at the crosshair.
          if (e.detail === 0) return add(cursor);
          const box = e.currentTarget.getBoundingClientRect();
          add({ x: clamp((e.clientX - box.left) / box.width), y: clamp(1 - (e.clientY - box.top) / box.height) });
        }}
      >
        {children}
        {keyboard && (
          <g aria-hidden="true" stroke="var(--color-ink)" strokeWidth=".5" fill="none">
            <line x1={cx} y1={0} x2={cx} y2={100} strokeDasharray="1.5 1.5" strokeOpacity=".6" />
            <line x1={0} y1={cy} x2={100} y2={cy} strokeDasharray="1.5 1.5" strokeOpacity=".6" />
            <circle cx={cx} cy={cy} r="2.6" strokeWidth=".8" />
          </g>
        )}
      </svg>
      <p id={hintId} className="sr-only">
        Use the arrow keys to move the crosshair, and press Enter to add a point there.
      </p>
      <p className="sr-only" aria-live="polite">
        {said}
      </p>
    </>
  );
}

/** The line under each plot that says how to add points, for mouse, touch, and keyboard. */
export function PlotHint() {
  const hydrated = useHydrated();
  if (!hydrated) return null;
  return (
    <p className="mt-2 text-xs leading-relaxed text-ink-muted">
      Click or tap the plot to add a point. With a keyboard, Tab to the plot, move with the arrow keys, and press Enter.
    </p>
  );
}
