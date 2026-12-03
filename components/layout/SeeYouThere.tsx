import DiscordCard from "@/components/club/DiscordCard";
import Button from "@/components/ui/Button";
import { LINKS } from "@/lib/site";

/** The closing call to action on every page, signed the way the club signs its emails, with the live Discord card. */
export default function SeeYouThere() {
  return (
    <section aria-labelledby="see-you" className="bg-sand">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-20 sm:px-6 md:grid-cols-[1.3fr_1fr] md:items-end lg:py-24">
        <div>
          <h2 id="see-you" className="text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
            See you at the next meeting!
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-muted">
            Fill out the interest form to get meeting reminders by email, or just show up to Room E1307 after school. Questions?
            Email us at{" "}
            <a href="mailto:wwhs.aiexploration@gmail.com" className="link">
              wwhs.aiexploration@gmail.com
            </a>
            .
          </p>
          <p className="mt-6 text-sm text-ink-muted">Your Westwood AI Club Officers</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/join" icon="arrow">Join the club</Button>
            <Button href={LINKS.instagram} external variant="secondary">
              Instagram
            </Button>
          </div>
        </div>
        <DiscordCard />
      </div>
    </section>
  );
}
