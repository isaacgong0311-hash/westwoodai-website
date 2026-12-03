import type { Metadata } from "next";
import DiscordCard from "@/components/club/DiscordCard";
import NewTabNote from "@/components/ui/NewTabNote";
import PageHeader from "@/components/ui/PageHeader";
import configData from "@/data/config.json";
import { INTEREST_FORM_EMBED, LINKS } from "@/lib/site";
import type { SiteConfig } from "@/lib/types";

export const metadata: Metadata = {
  title: "Join",
  description: "Fill out the Westwood AI Club interest form to get meeting reminders, then come to a meeting. Free, and no experience needed.",
};

// The Discord counts refresh hourly.
export const revalidate = 3600;

const config = configData as SiteConfig;

const STEPS: { title: string; text: string; link?: { href: string; label: string } }[] = [
  { title: "Fill out the form", text: "It puts you on the mailing list, so meeting reminders come straight to your email." },
  {
    title: "Get a parent's OK",
    text: "Texas requires a parent's permission for every school club. A parent fills out the club's consent form once, and the sponsor keeps it on file.",
    link: { href: LINKS.consentForm, label: "Parent consent form" },
  },
  {
    title: "Come to a meeting",
    text: `Mondays or Wednesdays, ${config.nextMeeting.time} to 5:30 PM, in Room ${config.nextMeeting.room}. Missed the first few? Come anyway.`,
  },
  { title: "Say hi on Discord", text: "That's where reminders go up and where people ask questions between meetings." },
];

export default function JoinPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <PageHeader
        title="Join the club"
        description="It's free, and you don't need to know how to code. People join all through the year, so it isn't too late to start."
      />

      <div className="grid gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
        <section aria-labelledby="form-title">
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
            <h2 id="form-title" className="text-2xl font-semibold tracking-tight text-ink">
              Interest form
            </h2>
            <a href={LINKS.interestForm} target="_blank" rel="noopener noreferrer" className="text-sm link">
              Open it in a new tab instead
              <NewTabNote />
            </a>
          </div>
          <div className="overflow-hidden rounded-lg bg-white shadow-card">
            <iframe
              src={INTEREST_FORM_EMBED}
              title="Westwood AI Club interest form"
              loading="lazy"
              className="block h-[1150px] w-full border-0"
            />
          </div>
          <p className="mt-3 text-sm text-ink-muted">The form is a Google Form. If it doesn&apos;t load, use the link above.</p>
        </section>

        <div className="space-y-10 lg:sticky lg:top-24 lg:self-start">
          <section aria-labelledby="next-title">
            <h2 id="next-title" className="text-2xl font-semibold tracking-tight text-ink">
              What happens next
            </h2>
            <ol className="mt-5 space-y-5">
              {STEPS.map((s, i) => (
                <li key={s.title} className="flex gap-4">
                  <span aria-hidden="true" className="font-display text-2xl font-semibold leading-none text-copper-deep tabular-nums">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-semibold text-ink">{s.title}</h3>
                    <p className="mt-1 leading-relaxed text-ink-muted">{s.text}</p>
                    {s.link && (
                      <a href={s.link.href} target="_blank" rel="noopener noreferrer" className="link mt-1 inline-block text-sm">
                        {s.link.label}
                        <NewTabNote />
                      </a>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section aria-labelledby="channels-title" className="space-y-3">
            <h2 id="channels-title" className="sr-only">
              Club channels
            </h2>
            <DiscordCard />
            <a
              href={LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="lift group flex items-center gap-4 rounded-lg bg-white p-5 shadow-card"
            >
              <span aria-hidden="true" className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-sand font-display text-lg font-semibold text-copper-deep">
                @
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-display text-lg font-semibold tracking-tight text-ink group-hover:text-accent">@warriorai</span>
                <span className="mt-0.5 block text-sm text-ink-muted">Photos and recaps on Instagram.</span>
              </span>
              <span aria-hidden="true" className="text-xl text-ink-muted">→</span>
              <NewTabNote />
            </a>
          </section>
        </div>
      </div>
    </div>
  );
}
