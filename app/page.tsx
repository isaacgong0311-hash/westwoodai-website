import Link from "next/link";
import Hero from "@/components/home/Hero";
import NextMeetingCard from "@/components/home/NextMeetingCard";
import GuestSpeakers from "@/components/home/GuestSpeakers";
import StartHere from "@/components/home/StartHere";
import MeetingFlow from "@/components/home/MeetingFlow";
import OfficerCards from "@/components/home/OfficerCards";
import AgendaList from "@/components/calendar/AgendaList";
import FileLink from "@/components/ui/FileLink";
import SlidesEmbed from "@/components/club/SlidesEmbed";
import { getUpcomingEvents } from "@/lib/calendar";
import configData from "@/data/config.json";
import type { SiteConfig } from "@/lib/types";
import JsonLd from "@/components/ui/JsonLd";
import PhotoMosaic from "@/components/home/PhotoMosaic";
import ClubNumbers from "@/components/home/ClubNumbers";
import HackathonNotice from "@/components/home/HackathonNotice";
import { lessonYears, members, photos } from "@/lib/content";
import { SITE_URL, LINKS } from "@/lib/site";

const config = configData as SiteConfig;

// The homepage is statically prerendered, but the next meeting comes from
// Google Calendar and NextMeetingCard's "in N days" badge is computed from
// `new Date()` at render time — regenerate every 15 minutes (matching the
// calendar fetch cache in lib/calendar.ts) so both stay current.
export const revalidate = 900;

const thisYear = lessonYears[0];
// Picked by alt text: the sharpest shots the hero doesn't already use. The
// dark lecture-hall photo and the two low-resolution ones are left out.
const MOSAIC = [
  "large room with tables",
  "Keith Moore presents",
  "Kyndryl Bridge",
  "student presents slides",
  "speaker presents AI slides",
];
const mosaicPhotos = MOSAIC.map((phrase) => photos.club.find((p) => p.alt.includes(phrase))).filter((p) => p !== undefined);
const [latest, ...earlier] = [...thisYear.lessons].reverse().slice(0, 4);

export default async function HomePage() {
  const upcoming = await getUpcomingEvents();
  // The card is for the next time the club meets; deadlines and the (online) hackathon go in the list below it.
  const cardEvent = upcoming.find((e) => e.type !== "deadline" && e.type !== "hackathon") ?? null;
  const rest = upcoming.filter((e) => e !== cardEvent).slice(0, 3);

  return (
    <div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Westwood AI Club",
          url: SITE_URL,
          logo: `${SITE_URL}/logo.png`,
          email: "wwhs.aiexploration@gmail.com",
          description: "A student-run club at Westwood High School in Austin, Texas, that teaches machine learning to students of any experience level.",
          foundingDate: "2019",
          parentOrganization: { "@type": "HighSchool", name: "Westwood High School", address: { "@type": "PostalAddress", addressLocality: "Austin", addressRegion: "TX", addressCountry: "US" } },
          sameAs: [LINKS.instagram, LINKS.github],
        }}
      />
      <Hero />

      <HackathonNotice />

      <ClubNumbers />

      <MeetingFlow />

      <section aria-labelledby="latest-title" className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 lg:pb-24">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <h2 id="latest-title" className="text-4xl font-bold tracking-tight text-ink sm:text-5xl">
            From the latest meeting
          </h2>
          <Link href="/lessons" className="text-sm link">
            All {lessonYears.reduce((n, y) => n + y.lessons.length, 0)} slide decks since 2019
          </Link>
        </div>
        <div className="grid gap-10 lg:grid-cols-[1.55fr_1fr] lg:gap-12">
          <figure>
            {/* The real deck, embedded from Google Slides, so you can flip through it here. */}
            <SlidesEmbed url={latest.url} title={latest.title} />
            <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <span className="font-display text-lg font-semibold tracking-tight text-ink">
                {latest.number ? `Meeting ${latest.number}: ` : ""}
                {latest.title}
              </span>
              <FileLink href={latest.url} format={latest.format}>Open the slides</FileLink>
            </figcaption>
          </figure>
          <div className="space-y-8">
            <NextMeetingCard event={cardEvent} defaults={config.nextMeeting} checkinUrl={config.checkinUrl} />
            {rest.length > 0 && (
              <div>
                <p className="mb-1 font-mono text-xs text-ink-muted">Also coming up</p>
                <AgendaList events={rest} groupByMonth={false} />
              </div>
            )}
            {earlier.length > 0 && (
              <div>
                <h3 className="text-lg font-semibold tracking-tight text-ink">Earlier this year</h3>
                <ol className="mt-2 border-t border-rule">
                  {earlier.map((l) => (
                    <li key={l.url} className="flex items-baseline gap-3 border-b border-rule py-3">
                      <span className="w-7 shrink-0 font-mono text-xs text-ink-muted">{l.number ? `#${l.number}` : ""}</span>
                      <FileLink href={l.url} format={l.format}>{l.title}</FileLink>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>
        </div>
      </section>

      <div className="border-y border-rule bg-white">
        <StartHere />
      </div>

      <section aria-labelledby="photos-title" className="mx-auto max-w-6xl px-4 pt-20 sm:px-6 lg:pt-24">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <h2 id="photos-title" className="text-4xl font-bold tracking-tight text-ink sm:text-5xl">Around the club</h2>
        </div>
        <PhotoMosaic photos={mosaicPhotos} startAt={4} />
      </section>

      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-24">
        <GuestSpeakers />
      </div>

      <section aria-labelledby="officers-title" className="mx-auto max-w-6xl px-4 pb-8 sm:px-6">
        <div className="mb-10 grid gap-4 lg:grid-cols-[1fr_1.4fr] lg:items-end">
          <h2 id="officers-title" className="text-4xl font-bold tracking-tight text-ink sm:text-5xl">Meet the officers</h2>
          <p className="max-w-xl text-ink-muted lg:justify-self-end">
            Everything here is run by students, this website included. The badges are made from each officer&apos;s name.
            Come say hi at a meeting.
          </p>
        </div>
        <OfficerCards officers={members} />
        <Link href="/about" className="mt-8 inline-block text-sm link">Past officers and how to reach us</Link>
      </section>
    </div>
  );
}
