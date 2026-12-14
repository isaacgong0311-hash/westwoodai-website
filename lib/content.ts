// Typed access to the officer-edited JSON in /data, plus which pages have
// anything to show. Nav, footer, and sitemap all read `siteLinks()` so an
// empty section never gets linked (the page itself stays live, so old links
// don't 404 — it just shows its empty state).
import competitionsData from "@/data/competitions.json";
import faqData from "@/data/faq.json";
import hackathonData from "@/data/hackathon.json";
import lessonsData from "@/data/lessons.json";
import membersData from "@/data/members.json";
import newsData from "@/data/news.json";
import officersData from "@/data/officers.json";
import projectsData from "@/data/projects.json";
import promptData from "@/data/prompt.json";
import specialEventsData from "@/data/special-events.json";
import photosData from "@/data/photos.json";
import studentProjectsData from "@/data/student-projects.json";
import type {
  Competition,
  FaqItem,
  Hackathon,
  LessonYear,
  PathStep,
  Member,
  NewsItem,
  OfficerTeam,
  OutreachEvent,
  PhotosData,
  Project,
  PromptChallenge,
  Talk,
} from "@/lib/types";
import { dateKey, yearSlug } from "@/lib/utils";

export const members = membersData as Member[];
export const projects = projectsData as Project[];
/** The club's own hackathon (data/hackathon.json), or null between hackathons. */
export const hackathon = (hackathonData.current as Hackathon | null) ?? null;
/**
 * competitions.json, with the club's hackathon listed first. Its entry is built
 * from hackathon.json so the deadline is only written down once; it reaches the
 * calendar the same way as every other competition deadline.
 */
export const competitions: Competition[] = [
  ...(hackathon
    ? [
        {
          id: hackathon.id,
          name: hackathon.name,
          organizer: "Westwood AI Club",
          type: "internal",
          deadline: dateKey(new Date(hackathon.submissionsDue)),
          difficulty: "beginner",
          status: "open",
          description:
            "Our own winter-break hackathon, held online. Build software that uses AI to help with an everyday problem, alone or with a team. Open to students 13 and up. Submissions are due at 11:45 PM Central time.",
          link: hackathon.devpost,
          page: "/hackathon",
        } satisfies Competition,
      ]
    : []),
  ...(competitionsData as Competition[]),
];
export const news = newsData as NewsItem[];
export const promptChallenge = (promptData.current as PromptChallenge | null) ?? null;
// Every deck gets a page on the site (app/lessons/[year]/[n]) with the slide
// viewer, numbered by its place in that year's list.
export const lessonYears: LessonYear[] = (lessonsData.years as LessonYear[]).map((y) => ({
  ...y,
  lessons: y.lessons.map((l, i) => ({ ...l, href: `/lessons/${yearSlug(y.year)}/${i + 1}` })),
}));

/** One deck by its URL parts, with the decks before and after it that year. */
export function findLesson(yearParam: string, nParam: string) {
  const year = lessonYears.find((y) => yearSlug(y.year) === yearParam);
  const index = Number(nParam) - 1;
  const lesson = year && Number.isInteger(index) ? year.lessons[index] : undefined;
  if (!year || !lesson) return null;
  return { year, lesson, prev: year.lessons[index - 1] ?? null, next: year.lessons[index + 1] ?? null };
}
export const resourcesDoc = lessonsData.resourcesDoc;
export const learningPath = lessonsData.path as PathStep[];
export const talks = specialEventsData.talks as Talk[];
/** Announced talks that haven't happened yet. After a talk, move it into `talks` and add its slides and photos. */
export const upcomingTalks = specialEventsData.upcoming as Talk[];
export const outreach = specialEventsData.outreach as OutreachEvent[];
export const faq = faqData as FaqItem[];
export const photos = photosData as PhotosData;
/** How the student-project program works; shown on /projects whether or not any projects are posted. */
export const studentProjects = studentProjectsData;
export const sponsor = officersData.sponsor;
export const pastTeams = officersData.pastTeams as OfficerTeam[];

/** One row per school year with who led it — the current year comes from members.json. */
export function clubHistory(): { year: string; presidents: string }[] {
  const presidents = (officers: { role: string; name: string }[]) =>
    officers.filter((o) => /president/i.test(o.role) && !/vice/i.test(o.role)).map((o) => o.name).join(" & ");
  return [
    { year: lessonYears[0].year, presidents: presidents(members) },
    ...pastTeams.map((t) => ({ year: t.year, presidents: presidents(t.officers) })),
  ];
}

/** True once the Vercel env vars for the live leaderboard are set. */
const leaderboardConfigured = Boolean(process.env.LEADERBOARD_SHEET_ID && process.env.GOOGLE_SERVICE_ACCOUNT_KEY);

export interface SiteLink {
  href: string;
  label: string;
  /** Shown in the header nav; everything is in the footer. */
  primary: boolean;
}

export function siteLinks(): SiteLink[] {
  const links: (SiteLink & { show: boolean })[] = [
    { href: "/", label: "Home", primary: true, show: true },
    { href: "/calendar", label: "Calendar", primary: true, show: true },
    { href: "/lessons", label: "Lessons", primary: true, show: true },
    { href: "/playground", label: "Playground", primary: true, show: true },
    { href: "/events", label: "Events", primary: true, show: true },
    { href: "/projects", label: "Projects", primary: true, show: true },
    { href: "/competitions", label: "Competitions", primary: true, show: competitions.length > 0 },
    // Footer only: the header has no room for a ninth link. The homepage and Competitions point to it.
    { href: "/hackathon", label: "Hackathon", primary: false, show: hackathon !== null },
    // Only linked once live scoring is set up (see README "Leaderboard"); until then the page
    // shows a zero-point preview that would look broken to visitors.
    { href: "/leaderboard", label: "Leaderboard", primary: true, show: leaderboardConfigured },
    { href: "/about", label: "About", primary: true, show: true },
    { href: "/faq", label: "FAQ", primary: false, show: true },
    { href: "/news", label: "News", primary: false, show: news.length > 0 },
    { href: "/prompt", label: "Prompt of the Week", primary: false, show: promptChallenge !== null },
    { href: "/join", label: "Join", primary: false, show: true },
    { href: "/flyer", label: "Printable flyer", primary: false, show: true },
    { href: "/accessibility", label: "Accessibility", primary: false, show: true },
  ];
  return links.filter((l) => l.show).map(({ href, label, primary }) => ({ href, label, primary }));
}

export function memberName(id: string): string {
  return members.find((m) => m.id === id)?.name ?? id;
}

/** "Name, Role at Org", dropping "at Org" for speakers without one. */
export function speakerLine(t: Talk): string {
  return t.org ? `${t.speaker}, ${t.role} at ${t.org}` : `${t.speaker}, ${t.role}`;
}

export function talkPhotos(t: Talk) {
  return t.photos ? photos.events[t.photos] ?? [] : [];
}

/** A club or event photo found by a phrase in its alt text, so pages don't depend on array order. */
export function photoByAlt(phrase: string) {
  const all = [...photos.club, ...Object.values(photos.events).flat()];
  return all.find((p) => p.alt.includes(phrase));
}
