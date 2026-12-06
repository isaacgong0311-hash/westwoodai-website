// The club's online hackathon, from data/hackathon.json: its building days,
// where it stands today (in club time), and its dates as calendar events.
// Everything is worked out from the four dates in the file, so officers only
// change those.
import hackathonData from "@/data/hackathon.json";
import type { ClubEvent, Hackathon, HackathonSession } from "@/lib/types";
import { CLUB_TZ, clubTime, dateKey, toDate } from "@/lib/utils";

export const hackathon = hackathonData as Hackathon;

const DAY_MS = 86400000;
const addDays = (day: string, n: number) => new Date(Date.parse(day) + n * DAY_MS).toISOString().slice(0, 10);
const daysBetween = (from: string, to: string) => Math.round((Date.parse(to) - Date.parse(from)) / DAY_MS);

/** "Dec 26", in club time. */
export function shortDay(day: string): string {
  return toDate(day).toLocaleDateString("en-US", { timeZone: CLUB_TZ, month: "short", day: "numeric" });
}

/** "Saturday, December 26", in club time. */
export function longDay(day: string): string {
  return toDate(day).toLocaleDateString("en-US", { timeZone: CLUB_TZ, weekday: "long", month: "long", day: "numeric" });
}

/** Every building day as "YYYY-MM-DD", Day 1 first. */
export function buildDays(): string[] {
  const days: string[] = [];
  for (let d = hackathon.dates.start; d <= hackathon.dates.lastBuildDay; d = addDays(d, 1)) days.push(d);
  return days;
}

export type HackathonPhase =
  | { phase: "before"; daysToGo: number }
  | { phase: "building"; day: number; of: number }
  | { phase: "grace"; daysLeft: number }
  | { phase: "judging" }
  | { phase: "winners" }
  | { phase: "over" };

/** Where the hackathon stands on a given day (club time). */
export function hackathonPhase(now = new Date()): HackathonPhase {
  const today = dateKey(now);
  const { start, lastBuildDay, submissionsClose, winners } = hackathon.dates;
  if (today < start) return { phase: "before", daysToGo: daysBetween(today, start) };
  if (today <= lastBuildDay) return { phase: "building", day: daysBetween(start, today) + 1, of: buildDays().length };
  if (today <= submissionsClose) return { phase: "grace", daysLeft: daysBetween(today, submissionsClose) };
  if (today < winners) return { phase: "judging" };
  if (today === winners) return { phase: "winners" };
  return { phase: "over" };
}

/** A headline and one line of detail for the current phase, used on /hackathon and the home page. */
export function phaseText(p: HackathonPhase): { headline: string; detail: string } {
  const { dates } = hackathon;
  const close = longDay(dates.submissionsClose);
  switch (p.phase) {
    case "before":
      return {
        headline: `Starts ${longDay(dates.start)}`,
        detail: p.daysToGo === 1 ? "Building starts tomorrow." : `Building starts in ${p.daysToGo} days. Register now so you get the updates.`,
      };
    case "building":
      return { headline: `Day ${p.day} of ${p.of}`, detail: `Building is on. Submissions close ${close}.` };
    case "grace":
      return {
        headline: "Grace period",
        detail: p.daysLeft === 0 ? "Submissions close today." : `Submissions close ${close}, in ${p.daysLeft} ${p.daysLeft === 1 ? "day" : "days"}.`,
      };
    case "judging":
      return { headline: "Judging", detail: `Submissions are closed. Winners are announced ${longDay(dates.winners)}.` };
    case "winners":
      return { headline: "Winners today", detail: "The winners are announced today on Devpost and in the Discord." };
    case "over":
      return { headline: "That's a wrap", detail: "Thanks to everyone who built something. The projects are on Devpost." };
  }
}

/** A session's start and end, as a calendar event would hold them. */
function sessionTimes(s: HackathonSession) {
  return s.time
    ? { start: clubTime(s.date, s.time.start), end: clubTime(s.date, s.time.end), allDay: false }
    : { start: s.date, end: addDays(s.date, 1), allDay: true };
}

/**
 * The building days, the submission deadline, winners day, and any sessions,
 * as calendar events. IDs start with "hackathon-" so they can't collide with
 * Google's.
 */
export function hackathonEvents(): ClubEvent[] {
  const { name, dates, devpost } = hackathon;
  const related = { label: `About ${name}`, href: "/hackathon" };
  const events: ClubEvent[] = [
    {
      id: "hackathon-build",
      title: name,
      type: "hackathon",
      start: dates.start,
      end: addDays(dates.lastBuildDay, 1),
      allDay: true,
      location: "Online",
      description: `${hackathon.theme}, the club's online hackathon: ${buildDays().length} days to build something with AI that helps people. Register on Devpost: ${devpost}`,
      related,
    },
    {
      id: "hackathon-submit",
      title: `${name} submissions close`,
      type: "deadline",
      start: dates.submissionsClose,
      end: addDays(dates.submissionsClose, 1),
      allDay: true,
      description: `The last day to submit on Devpost, at the end of the grace period: ${devpost}`,
      related,
    },
    {
      id: "hackathon-winners",
      title: `${name} winners`,
      type: "hackathon",
      start: dates.winners,
      end: addDays(dates.winners, 1),
      allDay: true,
      location: "Online",
      description: "The winners are announced on Devpost and in the Discord.",
      related,
    },
  ];
  hackathon.sessions.forEach((s) =>
    events.push({
      // From the date and title, so a session keeps its page address when the list is reordered.
      id: `hackathon-${s.date}-${s.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`,
      title: `${name}: ${s.title}`,
      type: "hackathon",
      ...sessionTimes(s),
      location: s.where ?? "Online",
      description: s.text,
      related,
    }),
  );
  return events;
}
