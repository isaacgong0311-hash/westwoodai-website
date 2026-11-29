import Image from "next/image";
import type { Photo } from "@/lib/types";

const TONES = {
  blue: "bg-blue-soft",
  peach: "bg-peach-soft",
  lilac: "bg-lilac-soft",
} as const;

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  centered?: boolean;
  /** Plain facts shown under the description, e.g. "72 lessons". */
  stats?: { value: string; label: string }[];
  /** Background fill for the header panel. */
  tone?: keyof typeof TONES;
  /** A club photo shown beside the text on wide screens. */
  photo?: Photo;
}

/** The colored panel every page opens with: label, h1, lede, optional stats and photo. */
export default function PageHeader({ eyebrow, title, description, centered = false, stats, tone = "blue", photo }: PageHeaderProps) {
  return (
    <header className={`mb-12 overflow-hidden rounded-lg border border-rule ${TONES[tone]}`}>
      <div className={`grid items-stretch ${photo ? "lg:grid-cols-[1fr_22rem]" : ""}`}>
        <div className={`px-6 py-9 sm:px-10 sm:py-12 ${centered ? "text-center" : ""}`}>
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-rule bg-white px-3 py-1 text-xs font-medium text-ink-muted">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent-warm" />
            {eyebrow}
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-ink sm:text-5xl">{title}</h1>
          {description && (
            <p className={`mt-4 max-w-2xl text-lg leading-relaxed text-ink-muted ${centered ? "mx-auto" : ""}`}>{description}</p>
          )}
          {stats && stats.length > 0 && (
            <dl className={`mt-8 flex flex-wrap gap-3 ${centered ? "justify-center" : ""}`}>
              {stats.map((s) => (
                <div key={s.label} className="flex min-w-[7.5rem] flex-col-reverse rounded-lg border border-rule bg-white px-4 py-3">
                  <dt className="text-sm text-ink-muted">{s.label}</dt>
                  <dd className="font-display text-3xl font-bold tabular-nums tracking-tight text-ink">{s.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
        {photo && (
          <Image
            src={photo.src}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            priority
            sizes="352px"
            className="hidden h-full w-full border-l border-rule object-cover lg:block"
          />
        )}
      </div>
    </header>
  );
}
