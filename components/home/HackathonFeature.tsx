import Button from "@/components/ui/Button";
import { hackathon } from "@/lib/content";
import { hackathonPhase, hackathonStatus, shortDate } from "@/lib/hackathon";

// After the winners are announced, the homepage keeps pointing at the
// results for two more weeks, then drops the section.
const LINGER_MS = 14 * 86400000;

/** The club's hackathon, near the top of the homepage while it's on. Renders nothing between hackathons. */
export default function HackathonFeature() {
  if (!hackathon) return null;
  const h = hackathon;
  const now = new Date();
  if (now.getTime() > Date.parse(h.winnersAnnounced) + LINGER_MS) return null;
  const phase = hackathonPhase(h, now);
  const prizeCount = h.prizes.reduce((n, p) => n + p.places.length, 0);

  return (
    <section aria-labelledby="hackathon-title" className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
      <div className="grid gap-6 rounded-lg bg-white p-6 shadow-card sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-12">
        <div>
          <h2 id="hackathon-title" className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            {h.name}
          </h2>
          <p className="mt-1 font-mono text-sm text-ink-muted">
            Our winter hackathon, online, {shortDate(h.submissionsOpen)} to {shortDate(h.submissionsDue)}
          </p>
          <p className="mt-4 max-w-2xl leading-relaxed text-ink-muted">
            Build software that uses AI to help with an everyday problem, alone or with a team. Any student 13 or older can enter, and
            there are {prizeCount} prizes from sponsors like Brilliant, Scrimba, and CodeCrafters.{" "}
            {phase === "before" ? "You can sign up on Devpost now." : hackathonStatus(h, now)}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button href="/hackathon" icon="arrow">
            {phase === "done" ? "See the results" : "See the details"}
          </Button>
          {(phase === "before" || phase === "open") && (
            <Button href={h.devpost} external variant="secondary">
              Sign up on Devpost
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
