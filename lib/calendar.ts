// Reads the club's public Google Calendar (plus competition deadlines from
// data/competitions.json, so they show up without double entry). Officers edit events in Google
// Calendar; the site picks changes up within 15 minutes. See README
// "Events & meetings" for the description conventions parsed below.
//
// Two ways in. With just the calendar's ID (CLUB_CALENDAR_ID in lib/site.ts
// or the GOOGLE_CALENDAR_ID env var), the site reads the calendar's public
// iCal feed (lib/ics.ts). With a GOOGLE_CALENDAR_API_KEY too, it uses the
// Calendar API, which adds an "Open in Google Calendar" link per event.
//
// Server-only: the API key is read from a non-NEXT_PUBLIC env var, so it's
// never bundled for the browser. Any failure (no calendar ID, Google down,
// bad key, calendar not public) logs and returns no events. Pages fall back
// to empty states instead of failing the build.
import configData from "@/data/config.json";
import { competitions, hackathon, speakerLine, talks, upcomingTalks } from "@/lib/content";
import type { ClubEvent, SiteConfig, Talk } from "@/lib/types";
import { isEventType, isPast } from "@/lib/events";
import { eventsFromIcs, type GoogleEvent } from "@/lib/ics";
import { CLUB_CALENDAR_ID } from "@/lib/site";
import { clubTime, dateKey, formatTime } from "@/lib/utils";

const API = "https://www.googleapis.com/calendar/v3/calendars";
const REVALIDATE_SECONDS = 900;

/** The env var if it's set, otherwise the ID in lib/site.ts. */
function calendarId(): string | null {
  return process.env.GOOGLE_CALENDAR_ID?.trim() || CLUB_CALENDAR_ID;
}

/**
 * The fetch window: July 1 of the current school year through Aug 31 of the
 * next. Fixed per season (not "now ± N days") so the request URL — and so
 * the cache entry — stays the same between renders.
 */
function seasonWindow(now = new Date()): { timeMin: string; timeMax: string } {
  const [y, m] = dateKey(now).split("-").map(Number);
  const startYear = m >= 7 ? y : y - 1;
  return {
    timeMin: `${startYear}-07-01T00:00:00Z`,
    timeMax: `${startYear + 1}-09-01T00:00:00Z`,
  };
}

const ENTITIES: Record<string, string> = {
  "&amp;": "&",
  "&lt;": "<",
  "&gt;": ">",
  "&quot;": '"',
  "&#39;": "'",
  "&nbsp;": " ",
};

/** Google's web editor saves descriptions as light HTML; flatten to plain text. */
function htmlToText(html: string): string {
  return html
    .replace(/<a\s[^>]*href="([^"]+)"[^>]*>[\s\S]*?<\/a>/gi, "$1")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/(p|div|li)>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&(amp|lt|gt|quot|#39|nbsp);/g, (e) => ENTITIES[e]);
}

const FIELD = /^\s*(type|presenter|slides)\s*:\s*(.+?)\s*$/i;

/**
 * Pulls `type:` / `presenter:` / `slides:` lines off the top of a
 * description; everything after them is the public description.
 */
export function parseDescription(raw: string): { fields: Record<string, string>; body: string } {
  const lines = htmlToText(raw).split("\n");
  const fields: Record<string, string> = {};
  let i = 0;
  for (; i < lines.length; i++) {
    const match = lines[i].match(FIELD);
    if (match) fields[match[1].toLowerCase()] = match[2];
    else if (lines[i].trim() !== "") break;
  }
  return { fields, body: lines.slice(i).join("\n").trim() };
}

function safeUrl(value: string | undefined): string | undefined {
  if (!value) return undefined;
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:" ? url.href : undefined;
  } catch {
    return undefined;
  }
}

function toClubEvent(e: GoogleEvent): ClubEvent {
  const { fields, body } = parseDescription(e.description ?? "");
  const type = fields.type?.toLowerCase() ?? "meeting";
  return {
    id: e.id,
    title: e.summary?.trim() || "Untitled event",
    type: isEventType(type) ? type : "meeting",
    start: (e.start.dateTime ?? e.start.date)!,
    end: (e.end.dateTime ?? e.end.date)!,
    allDay: !e.start.dateTime,
    location: e.location?.trim() || undefined,
    presenter: fields.presenter,
    slidesUrl: safeUrl(fields.slides),
    description: body || undefined,
    htmlLink: e.htmlLink,
  };
}

/** The day after a "YYYY-MM-DD", since an all-day event's `end` is exclusive. */
const nextDay = (day: string) => new Date(Date.parse(day) + 86400000).toISOString().slice(0, 10);

/** Competition deadlines as all-day "deadline" events. IDs are prefixed so they can't collide with Google's. */
function competitionDeadlines(): ClubEvent[] {
  return competitions.flatMap((c) => {
    if (!c.deadline) return [];
    return {
      id: `comp-${c.id}`,
      title: `${c.name} deadline`,
      type: "deadline",
      start: c.deadline,
      end: nextDay(c.deadline),
      allDay: true,
      description: [c.description, c.link && `Details: ${c.link}`].filter(Boolean).join("\n\n"),
      related: c.page ? { label: `About ${c.name}`, href: c.page } : { label: "All competitions", href: "/competitions" },
    } satisfies ClubEvent;
  });
}

/**
 * The hackathon's first day and its winners day. Its deadline is already a
 * competition deadline. All-day, so a 12:00 AM start doesn't read as an event at midnight.
 */
function hackathonEvents(): ClubEvent[] {
  if (!hackathon) return [];
  const h = hackathon;
  const marker = (id: string, title: string, at: string, description: string): ClubEvent => {
    const day = dateKey(new Date(at));
    return {
      id: `hack-${h.id}-${id}`,
      title,
      type: "competition",
      start: day,
      end: nextDay(day),
      allDay: true,
      location: "Online",
      description: `${description}\n\nSign up and submit on Devpost: ${h.devpost}`,
      related: { label: `About ${h.name}`, href: "/hackathon" },
    };
  };
  return [
    marker("opens", `${h.name} opens`, h.submissionsOpen, `Submissions open at ${formatTime(h.submissionsOpen)} Central time. ${h.summary}`),
    marker("winners", `${h.name} winners announced`, h.winnersAnnounced, `Winners are announced at ${formatTime(h.winnersAnnounced)} Central time.`),
  ];
}

const config = configData as SiteConfig;

/**
 * A guest talk from data/special-events.json as a "speaker" event, so it's on
 * the calendar as soon as it's announced, even before it's in Google
 * Calendar. Null for talks without a time.
 */
export function talkEvent(t: Talk): ClubEvent | null {
  if (!t.time) return null;
  return {
    id: `talk-${t.id}`,
    title: t.title,
    type: "speaker",
    start: clubTime(t.date, t.time.start),
    end: clubTime(t.date, t.time.end),
    allDay: false,
    location: `Room ${t.room ?? config.nextMeeting.room}`,
    presenter: speakerLine(t),
    slidesUrl: t.slides?.url,
    description: t.about,
    related: { label: "All guest talks", href: "/events" },
  };
}

const overlaps = (a: ClubEvent, b: ClubEvent) =>
  Date.parse(a.start) < Date.parse(b.end) && Date.parse(b.start) < Date.parse(a.end);

/** Sort key: all-day events sort from the start of their day (05:00 UTC ≈ midnight in Austin). */
function sortKey(e: ClubEvent): number {
  return e.allDay ? Date.parse(`${e.start}T05:00:00Z`) : Date.parse(e.start);
}

/** Every event this season (calendar, guest talks with a time, competition deadlines, and the hackathon), oldest first. */
export async function getAllEvents(): Promise<ClubEvent[]> {
  const calendar = await fetchCalendarEvents();
  const { timeMin, timeMax } = seasonWindow();
  const inSeason = (e: ClubEvent) => e.start >= timeMin && e.start < timeMax;
  // This season's talks. Once a talk is also on Google Calendar, that copy wins.
  const talkEvents = [...upcomingTalks, ...talks]
    .map(talkEvent)
    .filter((t): t is ClubEvent => t !== null && inSeason(t) && !calendar.some((e) => !e.allDay && overlaps(e, t)));
  const events = [...calendar, ...talkEvents, ...competitionDeadlines(), ...hackathonEvents().filter(inSeason)];
  return events.sort((a, b) => sortKey(a) - sortKey(b));
}

async function fetchCalendarEvents(): Promise<ClubEvent[]> {
  const id = calendarId();
  if (!id) return [];
  const key = process.env.GOOGLE_CALENDAR_API_KEY;

  try {
    const items = key ? await fromApi(id, key) : await fromFeed(id);
    return items
      .filter((e) => e.status !== "cancelled" && e.visibility !== "private" && e.start && e.end)
      .map(toClubEvent);
  } catch (err) {
    console.error("[calendar] Failed to fetch events:", err);
    return [];
  }
}

async function fromApi(calendarId: string, key: string): Promise<GoogleEvent[]> {
  const params = new URLSearchParams({
    key,
    ...seasonWindow(),
    singleEvents: "true", // expands recurring series into individual meetings
    orderBy: "startTime",
    maxResults: "2500",
  });
  const res = await fetch(`${API}/${encodeURIComponent(calendarId)}/events?${params}`, {
    next: { revalidate: REVALIDATE_SECONDS, tags: ["calendar"] },
  });
  if (!res.ok) {
    // Don't log the URL. It carries the API key.
    const body = (await res.json().catch(() => null)) as { error?: { message?: string } } | null;
    console.error(`[calendar] Google Calendar API returned ${res.status}: ${body?.error?.message ?? "no details"}`);
    return [];
  }
  const data = (await res.json()) as { items?: GoogleEvent[] };
  return data.items ?? [];
}

async function fromFeed(calendarId: string): Promise<GoogleEvent[]> {
  const res = await fetch(icsUrl(calendarId), {
    next: { revalidate: REVALIDATE_SECONDS, tags: ["calendar"] },
  });
  if (!res.ok) {
    console.error(`[calendar] The public calendar feed returned ${res.status}. Is the calendar set to public?`);
    return [];
  }
  return eventsFromIcs(await res.text(), seasonWindow());
}

const icsUrl = (calendarId: string) =>
  `https://calendar.google.com/calendar/ical/${encodeURIComponent(calendarId)}/public/basic.ics`;

export async function getUpcomingEvents(): Promise<ClubEvent[]> {
  const now = new Date();
  return (await getAllEvents()).filter((e) => !isPast(e, now));
}

export async function getEvent(id: string): Promise<ClubEvent | null> {
  return (await getAllEvents()).find((e) => e.id === id) ?? null;
}

/** Subscribe links for the whole calendar, or null if it isn't configured. */
export function getSubscribeLinks(): { google: string; ical: string } | null {
  const id = calendarId();
  if (!id) return null;
  return {
    google: `https://calendar.google.com/calendar/render?cid=${encodeURIComponent(id)}`,
    ical: icsUrl(id).replace(/^https:/, "webcal:"),
  };
}
