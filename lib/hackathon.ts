// Where the club's hackathon stands right now, in words. Computed at render
// time; pages that show it regenerate hourly or more often.
import type { Hackathon } from "@/lib/types";
import { CLUB_TZ, daysUntil, formatTime } from "@/lib/utils";

export type HackathonPhase = "before" | "open" | "judging" | "done";

export function hackathonPhase(h: Hackathon, now = new Date()): HackathonPhase {
  const t = now.getTime();
  if (t < Date.parse(h.submissionsOpen)) return "before";
  if (t < Date.parse(h.submissionsDue)) return "open";
  if (t < Date.parse(h.winnersAnnounced)) return "judging";
  return "done";
}

/** "Friday, December 25", in club time. */
export function weekdayDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", { timeZone: CLUB_TZ, weekday: "long", month: "long", day: "numeric" });
}

/** "Dec 25", in club time. */
export function shortDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", { timeZone: CLUB_TZ, month: "short", day: "numeric" });
}

/** One or two plain sentences on what someone can do right now. */
export function hackathonStatus(h: Hackathon, now = new Date()): string {
  const due = `${weekdayDate(h.submissionsDue)} at ${formatTime(h.submissionsDue)} Central time`;
  switch (hackathonPhase(h, now)) {
    case "before":
      return `You can sign up on Devpost now. Submissions open ${weekdayDate(h.submissionsOpen)}, and they're due ${due}.`;
    case "open": {
      const days = daysUntil(h.submissionsDue);
      if (days <= 0) return `Submissions are open and due tonight at ${formatTime(h.submissionsDue)} Central time.`;
      return `Submissions are open. They're due ${due}, ${days === 1 ? "1 day" : `${days} days`} from now.`;
    }
    case "judging":
      return `Submissions are closed and the judges are reviewing projects. Winners are announced ${weekdayDate(h.winnersAnnounced)}.`;
    case "done":
      return "The winners have been announced. You can see them and every project on Devpost.";
  }
}
