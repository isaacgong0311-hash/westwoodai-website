import { hashSeed } from "@/lib/art";
import { seededRandom } from "@/lib/ml";
import type { Member } from "@/lib/types";

const SIZE = 5;

/**
 * A 5x5 mirrored pixel badge generated from a name, in the logo's copper and
 * blue. Same name, same badge, every build. A stand-in until the officers
 * want real headshots on the site.
 */
function Badge({ name }: { name: string }) {
  const rand = seededRandom(hashSeed(name));
  const copperFirst = rand() < 0.5;
  const cells: { x: number; y: number; fill: string }[] = [];
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < Math.ceil(SIZE / 2); x++) {
      const r = rand();
      if (r < 0.45) continue;
      const fill = (r < 0.75) === copperFirst ? "#e0864f" : "#7aa2ec";
      cells.push({ x, y, fill });
      if (x !== SIZE - 1 - x) cells.push({ x: SIZE - 1 - x, y, fill });
    }
  }
  return (
    <svg viewBox={`-1 -1 ${SIZE + 2} ${SIZE + 2}`} aria-hidden="true" className="h-14 w-14 shrink-0 rounded-md bg-night">
      {cells.map((c) => (
        <rect key={`${c.x}-${c.y}`} x={c.x + 0.06} y={c.y + 0.06} width=".88" height=".88" rx=".1" fill={c.fill} />
      ))}
    </svg>
  );
}

/** The current officer team, each with a pixel badge made from their name. */
export default function OfficerCards({ officers }: { officers: Member[] }) {
  return (
    <ul className="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
      {officers.map((m) => (
        <li key={m.id} className="flex items-center gap-4 border-t border-rule pt-5">
          <Badge name={m.name} />
          <div className="min-w-0">
            <p className="font-display text-lg font-bold leading-tight tracking-tight text-ink">{m.name}</p>
            <p className="mt-0.5 text-sm leading-snug text-ink-muted">{m.role}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
