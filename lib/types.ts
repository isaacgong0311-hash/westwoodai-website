// All shared TypeScript interfaces.
// When you swap to Supabase, replace the JSON imports in each page with
// a fetch from your DB — these types stay the same.

export interface Member {
  id: string;
  name: string;
  role: string;
  attendance: number;
  projects: number;
  competitions: number;
  points: number;
}

export interface Project {
  id: string;
  title: string;
  author: string;
  authorId: string;
  description: string;
  category: "LLMs" | "CV" | "ML" | "RL" | "Other";
  tags: string[];
  status: "active" | "completed" | "demo";
  link?: string;
  date: string;
}

export type EventType =
  | "meeting"
  | "speaker"
  | "workshop"
  | "competition"
  | "social"
  | "deadline";

/**
 * One event from the club's Google Calendar (see lib/calendar.ts), normalized.
 * `start`/`end` are ISO datetimes for timed events, or bare "YYYY-MM-DD"
 * strings for all-day events — in which case `end` is exclusive, the way
 * Google stores it (a one-day event on Oct 5 has end "2026-10-06").
 */
export interface ClubEvent {
  id: string;
  title: string;
  type: EventType;
  start: string;
  end: string;
  allDay: boolean;
  location?: string;
  presenter?: string;
  slidesUrl?: string;
  description?: string;
  htmlLink?: string;
  /** An on-site page with more detail (e.g. /competitions for a deadline). */
  related?: { label: string; href: string };
}

export interface Competition {
  id: string;
  name: string;
  organizer: string;
  type: "internal" | "external";
  /** ISO date, only once it is announced; it also goes on the calendar. */
  deadline?: string;
  /** Plain-text timing while there is no firm deadline, e.g. "Registration opens January 2027". */
  timing?: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  prize?: string;
  status: "open" | "forming" | "closed" | "upcoming";
  description: string;
  link?: string;
  /** A page about it on this site, e.g. "/hackathon". "Details" links there instead of to `link`. */
  page?: string;
  participants?: string[];
}

/** The club's own hackathon, from data/hackathon.json. Times are ISO with Austin's offset. */
export interface Hackathon {
  id: string;
  name: string;
  summary: string;
  devpost: string;
  discord: string;
  submissionsOpen: string;
  submissionsDue: string;
  judging: { start: string; end: string };
  winnersAnnounced: string;
  /** `ideas` are a few example projects, shown to people who don't know where to start. */
  categories: { name: string; topics: string; question: string; ideas: string[] }[];
  build: { title: string; text: string }[];
  criteria: { name: string; weight: number; question: string }[];
  /** As Devpost lists them: `value` is Devpost's figure ("$12,768+"), `items` what the winners get. */
  prizes: { group: string; places: { name: string; value: string; items: string[] }[] }[];
  prizeNote: string;
  sponsors: { name: string; url: string }[];
  rules: string[];
}

export interface NewsItem {
  id: string;
  title: string;
  source: string;
  sourceUrl: string;
  date: string;
  summary: string;
  officerTake: string;
  officer: string;
  hot: boolean;
  category: string;
}

export interface PromptChallenge {
  id: string;
  title: string;
  description: string;
  context: string;
  postedBy: string;
  postedDate: string;
  deadline: string;
  difficulty: "easy" | "medium" | "hard";
  entries: PromptEntry[];
}

export interface PromptEntry {
  id: string;
  author: string;
  authorId: string;
  content: string;
  votes: number;
  submittedAt: string;
}

/** How a linked file opens — shown as a small label so nobody is surprised by a download. */
export type FileFormat = "slides" | "pptx" | "pdf" | "notebook" | "data";

export interface Lesson {
  /** The meeting number, for years that numbered their meetings. */
  number?: number;
  title: string;
  url: string;
  format: FileFormat;
  date?: string;
  /** This deck's page on the site, like /lessons/2026-27/3. Added by lib/content.ts, not set in lessons.json. */
  href?: string;
}

export interface LessonYear {
  /** School year, e.g. "2026–27". The first entry in lessons.json is the current year. */
  year: string;
  lessons: Lesson[];
  /** Colab notebooks and datasets used that year. */
  code: Lesson[];
}

/** One stop on the Lessons page's "Start here" path for new members. */
export interface PathStep {
  title: string;
  blurb: string;
  lesson: string;
  format: FileFormat;
  /** A /playground lab that pairs with the lesson. */
  lab?: string;
  notebook?: string;
}

export interface Talk {
  id: string;
  date: string;
  speaker: string;
  role: string;
  org: string;
  /** Short topic for the homepage card. */
  topic: string;
  /** The talk's full title, as it appears on the slides. */
  title: string;
  slides?: { url: string; format: FileFormat };
  /** Key into data/photos.json `events`. */
  photos?: string;
  /** Start and end in club time ("16:30"). A talk with a time goes on the calendar. */
  time?: { start: string; end: string };
  /** Only if it isn't the usual room in data/config.json. */
  room?: string;
  /** A few sentences about the talk and the speaker for its calendar page. Paragraphs split on a blank line. */
  about?: string;
}

export interface OutreachEvent {
  id: string;
  date: string;
  title: string;
  description: string;
  files?: { label: string; url: string; format: FileFormat }[];
}

export interface OfficerTeam {
  year: string;
  officers: { role: string; name: string }[];
}

export interface FaqItem {
  question: string;
  answer: string;
  link?: { label: string; href: string };
}

export interface SiteConfig {
  // Fallbacks for when the calendar has nothing scheduled (or an event has
  // no location). Actual dates live in Google Calendar, not here.
  nextMeeting: {
    time: string;
    room: string;
    teacher: string;
    note: string | null;
  };
  /** The meeting check-in Google Form (see README "Leaderboard"); null hides check-in links. */
  checkinUrl: string | null;
}

export interface Photo {
  src: string;
  width: number;
  height: number;
  /** Describes what's in the photo; required for every image. */
  alt: string;
}

export interface PhotosData {
  /** General club photos, shown on the homepage. */
  club: Photo[];
  /** Photos from specific events, keyed by the event's `photos` field. */
  events: Record<string, Photo[]>;
}
