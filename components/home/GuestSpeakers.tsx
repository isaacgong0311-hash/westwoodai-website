import Image from "next/image";
import Link from "next/link";
import { talkPhotos, talks } from "@/lib/content";
import { formatShortDate } from "@/lib/utils";

// The four newest talks that have photos get a row each; everyone else is named below them.
const featured = talks.filter((t) => talkPhotos(t).length > 0).slice(0, 4);
const others = talks.filter((t) => !featured.includes(t));

export default function GuestSpeakers() {
  return (
    <section id="speakers" aria-labelledby="speakers-title" className="scroll-mt-24">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 id="speakers-title" className="text-4xl font-bold tracking-tight text-ink sm:text-5xl">
          Who&apos;s come to talk
        </h2>
        <p className="font-mono text-xs text-ink-muted">
          {talks.length} guest speakers since {talks[talks.length - 1].date.slice(0, 4)}
        </p>
      </div>
      <ul className="mt-10 border-t border-ink/80">
        {featured.map((t) => {
          const photo = talkPhotos(t)[0];
          return (
            <li key={t.id} className="border-b border-rule">
              <Link
                href={`/events#${t.id}`}
                className="group flex items-center gap-5 py-6 md:grid md:grid-cols-[7.5rem_1fr_13rem_9rem] md:gap-8"
              >
                <div className="min-w-0 flex-1 md:contents">
                  <time dateTime={t.date} className="block font-mono text-xs text-ink-muted">
                    {formatShortDate(t.date)}
                  </time>
                  <h3 className="mt-1 text-xl font-bold leading-snug tracking-tight text-ink group-hover:text-accent md:mt-0 md:text-2xl">
                    {t.title}
                  </h3>
                  <p className="mt-1 text-sm text-ink-muted md:mt-0">
                    <span className="font-medium text-ink">{t.speaker}</span>
                    {t.org && (
                      <>
                        <span className="md:hidden">, </span>
                        <span className="md:block">{t.org}</span>
                      </>
                    )}
                  </p>
                </div>
                <div className="relative aspect-[4/3] w-24 shrink-0 overflow-hidden rounded-md shadow-card md:w-full">
                  {/* The row's text names the talk, so the photo doesn't need to repeat it to a screen reader. */}
                  <Image src={photo.src} alt="" fill sizes="(min-width: 768px) 144px, 96px" className="photo object-cover" />
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
      <p className="mt-6 text-sm leading-relaxed text-ink-muted">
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
