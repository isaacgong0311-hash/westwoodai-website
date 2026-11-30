import Image from "next/image";
import ModelField from "@/components/art/ModelField";
import { hashSeed, type ArtDataset } from "@/lib/art";
import type { Photo } from "@/lib/types";

// Each tone picks the dataset behind the page's pixel strip. The seed comes
// from the title, so every page gets its own strip and keeps it between builds.
const TONES = {
  blue: "circle",
  peach: "moons",
  lilac: "xor",
} as const satisfies Record<string, ArtDataset>;

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  centered?: boolean;
  /** Plain facts shown under the description, e.g. "72 lessons". */
  stats?: { value: string; label: string }[];
  /** Which model draws the pixel strip under the header. */
  tone?: keyof typeof TONES;
  /** A club photo shown beside the text on wide screens, captioned like a figure. */
  photo?: Photo;
}

const caption = (alt: string) => alt.charAt(0).toLowerCase() + alt.slice(1).replace(/\.$/, "");

/** Every page opens the same way: label, big title, lede, optional stats and photo, then a strip drawn by a model. */
export default function PageHeader({ eyebrow, title, description, centered = false, stats, tone = "blue", photo }: PageHeaderProps) {
  return (
    <header className="mb-14">
      <div className={`grid gap-10 ${photo ? "lg:grid-cols-[1fr_19rem] lg:items-end" : ""}`}>
        <div className={centered ? "text-center" : ""}>
          <p className={`flex items-center gap-2 font-mono text-xs text-ink-muted ${centered ? "justify-center" : ""}`}>
            <span aria-hidden="true" className="h-2 w-2 bg-copper" />
            {eyebrow}
          </p>
          <h1 className="mt-5 text-[clamp(2rem,8.5vw,4.5rem)] font-bold leading-[1.02] tracking-tight text-ink hyphens-auto">{title}</h1>
          {description && (
            <p className={`mt-5 max-w-2xl text-lg leading-relaxed text-ink-muted ${centered ? "mx-auto" : ""}`}>{description}</p>
          )}
          {stats && stats.length > 0 && (
            <dl className={`mt-8 flex flex-wrap gap-x-10 gap-y-4 border-t-2 border-ink pt-5 ${centered ? "justify-center" : ""}`}>
              {stats.map((s) => (
                <div key={s.label} className="flex flex-col-reverse">
                  <dt className="text-sm text-ink-muted">{s.label}</dt>
                  <dd className="font-display text-4xl font-bold tabular-nums tracking-tight text-ink">{s.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
        {photo && (
          <figure className="hidden lg:block">
            <div className="relative aspect-[4/5] overflow-hidden rounded-lg border border-rule">
              <Image src={photo.src} alt="" fill priority sizes="304px" className="object-cover" />
            </div>
            <figcaption className="mt-2 font-mono text-xs leading-snug text-ink-muted">fig. 1, {caption(photo.alt)}</figcaption>
          </figure>
        )}
      </div>
      <ModelField
        dataset={TONES[tone]}
        seed={hashSeed(title)}
        cols={64}
        rows={5}
        showPoints={false}
        className="mt-10 h-12 w-full overflow-hidden rounded-md sm:h-16"
      />
    </header>
  );
}
