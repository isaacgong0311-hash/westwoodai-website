import Image from "next/image";
import type { Photo } from "@/lib/types";

interface PageHeaderProps {
  title: string;
  description?: string;
  centered?: boolean;
  /** Plain facts shown under the description, e.g. "72 lessons". */
  stats?: { value: string; label: string }[];
  /** A club photo shown beside the text on wide screens, captioned like a figure. */
  photo?: Photo;
}

const caption = (alt: string) => alt.charAt(0).toLowerCase() + alt.slice(1).replace(/\.$/, "");

/** Every page opens the same way: big title, lede, optional stats, and a captioned photo on wide screens. */
export default function PageHeader({ title, description, centered = false, stats, photo }: PageHeaderProps) {
  return (
    <header className="mb-16 sm:mb-20">
      <div className={`grid gap-10 ${photo ? "lg:grid-cols-[1fr_19rem] lg:items-end" : ""}`}>
        <div className={centered ? "text-center" : ""}>
          <h1 className="text-[clamp(2.25rem,7vw,4rem)] font-bold leading-[1.04] tracking-tight text-ink hyphens-auto">{title}</h1>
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
            <div className="relative aspect-[4/5] overflow-hidden rounded-lg shadow-card">
              {/* Not priority: it's hidden on phones, and a preload there would steal bandwidth from what's on screen. */}
              <Image src={photo.src} alt="" fill sizes="304px" className="photo object-cover" />
            </div>
            <figcaption className="mt-2 font-mono text-xs leading-snug text-ink-muted">fig. 1, {caption(photo.alt)}</figcaption>
          </figure>
        )}
      </div>
    </header>
  );
}
