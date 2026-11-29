import Image from "next/image";
import Link from "next/link";
import SectionHeader from "@/components/ui/SectionHeader";
import { talkPhotos, talks } from "@/lib/content";
import { formatShortDate } from "@/lib/utils";

// The three newest talks that have photos get cards; everyone else is named below them.
const featured = talks.filter((t) => talkPhotos(t).length > 0).slice(0, 3);
const others = talks.filter((t) => !featured.includes(t));

export default function GuestSpeakers() {
  return (
    <section id="speakers" aria-labelledby="speakers-title" className="scroll-mt-24">
      <SectionHeader
        id="speakers-title"
        title="Who's come to talk"
        count={`${talks.length} guest speakers since ${talks[talks.length - 1].date.slice(0, 4)}`}
      />
      <ul className="grid gap-4 md:grid-cols-3">
        {featured.map((t) => {
          const photo = talkPhotos(t)[0];
          return (
            <li key={t.id}>
              <Link
                href={`/events#${t.id}`}
                className="group flex h-full flex-col overflow-hidden rounded-lg border border-rule bg-white transition-colors hover:border-ink"
              >
                <div className="relative aspect-[4/3]">
                  {/* The card's text names the talk, so the photo doesn't need to repeat it to a screen reader. */}
                  <Image src={photo.src} alt="" fill sizes="(min-width: 768px) 360px, 100vw" className="object-cover" />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <time dateTime={t.date} className="font-mono text-xs text-ink-muted">{formatShortDate(t.date)}</time>
                  <h3 className="mt-2 text-lg font-bold leading-snug tracking-tight text-ink group-hover:text-accent">{t.title}</h3>
                  <p className="mt-1 text-sm text-ink-muted">
                    {t.speaker}
                    {t.org && `, ${t.org}`}
                  </p>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
      <p className="mt-5 text-sm leading-relaxed text-ink-muted">
        Also:{" "}
        {others.map((t, i) => (
          <span key={t.id}>
            <span className="text-ink">{t.speaker}</span>
            {t.org && ` (${t.org})`}
            {i < others.length - 1 ? ", " : ". "}
          </span>
        ))}
        <Link href="/events" className="link">See every talk and its slides</Link>
      </p>
    </section>
  );
}
