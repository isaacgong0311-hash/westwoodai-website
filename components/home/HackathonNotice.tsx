import Button from "@/components/ui/Button";
import { hackathon, hackathonPhase, phaseText, shortDay } from "@/lib/hackathon";

/**
 * A short note about the hackathon for the home page, from the day the page
 * goes up until winners day. It disappears on its own after that.
 */
export default function HackathonNotice() {
  const now = hackathonPhase();
  if (now.phase === "over") return null;
  const { name, theme, dates } = hackathon;
  // "Starts Saturday, December 26" would repeat the dates beside it, so count down instead.
  const status = now.phase === "before" ? (now.daysToGo === 1 ? "Starts tomorrow" : `Starts in ${now.daysToGo} days`) : phaseText(now).headline;

  return (
    <section aria-labelledby="hackathon-title" className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
      <div className="flex flex-col gap-6 rounded-lg bg-white p-6 shadow-card sm:p-8 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 id="hackathon-title" className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            {name}: {theme}
          </h2>
          <p className="mt-2 max-w-2xl leading-relaxed text-ink-muted">
            Our online hackathon over winter break. Build something with AI that helps people, on your own or with a team. Open to high
            school students and recent graduates anywhere.
          </p>
          <p className="mt-3 font-mono text-xs text-ink-muted">
            {status} &middot; {shortDay(dates.start)} to {shortDay(dates.winners)}
          </p>
        </div>
        <Button href="/hackathon" icon="arrow" variant="secondary" className="self-start md:self-center">
          See the hackathon
        </Button>
      </div>
    </section>
  );
}
