// Reads a public Google Calendar's iCal feed (the "Public address in iCal
// format" in the calendar's settings). The site uses it when it has the
// calendar's ID but no API key, so turning the calendar on only takes the
// ID. ical.js expands repeating events, skipped dates, and one-off changes
// to a single date the way Google does.
import ICAL from "ical.js";

/** One event, in the shape the Google Calendar API returns it. */
export interface GoogleEvent {
  id: string;
  status?: string;
  visibility?: string;
  summary?: string;
  description?: string;
  location?: string;
  htmlLink?: string;
  start: { date?: string; dateTime?: string };
  end: { date?: string; dateTime?: string };
}

type Time = InstanceType<typeof ICAL.Time>;
type Event = InstanceType<typeof ICAL.Event>;
type Component = InstanceType<typeof ICAL.Component>;

// Enough for a daily event that started years before the window. It stops
// a "repeat forever" rule from running on and on.
const MAX_OCCURRENCES = 5000;

const ms = (t: Time) => t.toJSDate().getTime();

/** "2026-10-05" for all-day dates, a UTC timestamp for everything else. */
function toValue(t: Time): GoogleEvent["start"] {
  return t.isDate ? { date: t.toString() } : { dateTime: t.toJSDate().toISOString() };
}

/**
 * Google's own event IDs, so event pages keep the same address if the site
 * later switches to the API: the UID without "@google.com", plus the date
 * the occurrence was first scheduled for when it's part of a series.
 */
function eventId(uid: string, recurrenceId?: Time | null): string {
  const base = uid.replace(/@google\.com$/, "");
  if (!recurrenceId) return base;
  const stamp = recurrenceId.isDate
    ? recurrenceId.toString().replace(/-/g, "")
    : recurrenceId.toJSDate().toISOString().replace(/[-:]|\.\d{3}/g, "");
  return `${base}_${stamp}`;
}

function toGoogleEvent(item: Event, id: string, start: Time, end: Time): GoogleEvent {
  const c = item.component;
  const access = String(c.getFirstPropertyValue("class") ?? "PUBLIC").toUpperCase();
  const status = String(c.getFirstPropertyValue("status") ?? "").toLowerCase();
  return {
    id,
    status: status || undefined,
    visibility: access === "PUBLIC" ? undefined : "private",
    summary: item.summary ?? undefined,
    description: item.description ?? undefined,
    location: item.location ?? undefined,
    start: toValue(start),
    end: toValue(end),
  };
}

/** Every event in the feed that overlaps the window, with repeating events expanded into single dates. */
export function eventsFromIcs(text: string, window: { timeMin: string; timeMax: string }): GoogleEvent[] {
  const root = new ICAL.Component(ICAL.parse(text));
  // Google lists the time zones it uses (America/Chicago for the club), so
  // "4:30 PM" turns into the right moment.
  for (const tz of root.getAllSubcomponents("vtimezone")) ICAL.TimezoneService.register(tz);

  const min = Date.parse(window.timeMin);
  const max = Date.parse(window.timeMax);
  const overlaps = (start: Time, end: Time) => ms(end) > min && ms(start) < max;

  // A changed date in a series is its own VEVENT with the same UID and a RECURRENCE-ID.
  const series = new Map<string, Component>();
  const changes = new Map<string, Component[]>();
  for (const c of root.getAllSubcomponents("vevent")) {
    const uid = String(c.getFirstPropertyValue("uid") ?? "");
    if (!uid) continue;
    if (c.hasProperty("recurrence-id")) changes.set(uid, [...(changes.get(uid) ?? []), c]);
    else series.set(uid, c);
  }

  const events: GoogleEvent[] = [];
  for (const [uid, c] of series) {
    const event = new ICAL.Event(c, { exceptions: changes.get(uid) ?? [] });
    if (!event.isRecurring()) {
      if (overlaps(event.startDate, event.endDate)) events.push(toGoogleEvent(event, eventId(uid), event.startDate, event.endDate));
      continue;
    }
    const dates = event.iterator();
    for (let n = 0, next = dates.next(); next && n < MAX_OCCURRENCES; n++, next = dates.next()) {
      if (ms(next) >= max) break;
      const o = event.getOccurrenceDetails(next);
      if (overlaps(o.startDate, o.endDate)) events.push(toGoogleEvent(o.item, eventId(uid, o.recurrenceId), o.startDate, o.endDate));
    }
  }

  // A changed date whose series isn't in the feed still gets shown.
  for (const [uid, list] of changes) {
    if (series.has(uid)) continue;
    for (const c of list) {
      const event = new ICAL.Event(c);
      if (overlaps(event.startDate, event.endDate)) events.push(toGoogleEvent(event, eventId(uid, event.recurrenceId), event.startDate, event.endDate));
    }
  }
  return events;
}
