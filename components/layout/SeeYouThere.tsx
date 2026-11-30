import Button from "@/components/ui/Button";
import { LINKS } from "@/lib/site";

/** The closing call to action, signed the way the club signs its emails. */
export default function SeeYouThere() {
  return (
    <section aria-labelledby="see-you" className="bg-night text-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-20 sm:px-6 md:grid-cols-[1.3fr_1fr] md:items-end lg:py-24">
        <div>
          <h2 id="see-you" className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
            See you at the next meeting!
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/80">
            Fill out the interest form to get meeting reminders by email, or just show up to Room E1307 after school. Questions?
            Email us at{" "}
            <a href="mailto:wwhs.aiexploration@gmail.com" className="font-medium text-white underline underline-offset-4">
              wwhs.aiexploration@gmail.com
            </a>
            .
          </p>
          <p className="mt-6 text-sm text-white/70">Your Westwood AI Club Officers</p>
        </div>
        <div className="flex flex-wrap gap-3 md:justify-end">
          <Button href={LINKS.interestForm} external>
            Join the club
          </Button>
          <Button href={LINKS.discord} external className="!bg-transparent !text-white !shadow-none !ring-white/40 hover:!ring-white" variant="secondary">
            Discord
          </Button>
          <Button href={LINKS.instagram} external className="!bg-transparent !text-white !shadow-none !ring-white/40 hover:!ring-white" variant="secondary">
            Instagram
          </Button>
        </div>
      </div>
    </section>
  );
}
