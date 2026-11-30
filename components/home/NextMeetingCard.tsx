import Link from "next/link";
import type { ClubEvent, SiteConfig } from "@/lib/types";
import { EVENT_TYPES, eventStartKey, formatEventTime, formatEventWhen } from "@/lib/events";
import { daysUntil, formatDate } from "@/lib/utils";
import { eventHref } from "@/components/calendar/EventChip";
import { LINKS } from "@/lib/site";
import NewTabNote from "@/components/ui/NewTabNote";

interface NextMeetingCardProps {
  event: ClubEvent | null;
  /** Room/teacher/note fallbacks from data/config.json. */
  defaults: SiteConfig["nextMeeting"];
  checkinUrl: SiteConfig["checkinUrl"];
}

export default function NextMeetingCard({ event, defaults, checkinUrl }: NextMeetingCardProps) {
  const days = event ? daysUntil(eventStartKey(event)) : null;

  return (
    <div className="rounded-lg bg-white p-6 shadow-card">
      <div className="mb-4 flex items-baseline justify-between gap-3">
        <p className="text-sm font-semibold text-copper-deep">Next meeting</p>
        {days !== null && days >= 0 && (
          <span className="rounded-sm bg-copper px-1.5 py-0.5 font-mono text-xs text-ink">{days === 0 ? "today" : days === 1 ? "tomorrow" : `in ${days} days`}</span>
        )}
      </div>

      {event ? (
        <div className="space-y-1.5">
          {event.type !== "meeting" && <p className="text-xs font-medium text-copper-deep">{EVENT_TYPES[event.type].label}</p>}
          <Link href={eventHref(event)} className="block font-display text-2xl font-bold leading-snug tracking-tight text-ink hover:text-accent">
            {event.title}
          </Link>
          <p className="text-sm text-ink-muted">
            {event.allDay ? formatEventWhen(event) : <>{formatDate(event.start)}, {formatEventTime(event)}</>}
          </p>
          <p className="text-sm text-ink-muted">{event.location ?? `Room ${defaults.room}, ${defaults.teacher}`}</p>
          {event.presenter && <p className="text-sm text-ink-muted">{event.presenter}</p>}
        </div>
      ) : (
        <div className="space-y-2">
          <p className="font-display text-2xl font-bold tracking-tight text-ink">Not on the calendar yet</p>
          {defaults.note && <p className="text-sm leading-relaxed text-ink-muted">{defaults.note}</p>}
        </div>
      )}

      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-rule pt-4 text-sm">
        {days === 0 && checkinUrl && (
          <a href={checkinUrl} target="_blank" rel="noopener noreferrer" className="rounded-md bg-copper px-3 py-1.5 font-semibold text-ink hover:bg-copper-deep hover:text-white">
            Check in
            <NewTabNote />
          </a>
        )}
        {!event && (
          <a href={LINKS.interestForm} target="_blank" rel="noopener noreferrer" className="link">
            Get meeting emails
            <NewTabNote />
          </a>
        )}
        <Link href="/calendar" className="link">
          Full calendar
        </Link>
      </div>
    </div>
  );
}
