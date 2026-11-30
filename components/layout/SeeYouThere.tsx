import Button from "@/components/ui/Button";
import { LINKS } from "@/lib/site";

/** The closing call to action, signed the way the club signs its emails. */
export default function SeeYouThere() {
  return (
    <section aria-labelledby="see-you" className="bg-copper text-ink">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-16 sm:px-6 md:grid-cols-[1.3fr_1fr] md:items-end">
        <div>
          <h2 id="see-you" className="text-4xl font-bold tracking-tight text-ink sm:text-6xl">
            See you at the next meeting!
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink">
            Fill out the interest form to get meeting reminders by email, or just show up to Room E1307 after school. Questions?
            Email us at{" "}
            <a href="mailto:wwhs.aiexploration@gmail.com" className="font-medium text-ink underline underline-offset-4">
              wwhs.aiexploration@gmail.com
            </a>
            .
          </p>
          <p className="mt-6 font-mono text-xs text-ink">Your Westwood AI Club Officers</p>
        </div>
        <div className="flex flex-wrap gap-3 md:justify-end">
          <Button href={LINKS.interestForm} external>
            Join the club
          </Button>
          <Button href={LINKS.discord} external className="border border-ink !bg-transparent !text-ink hover:!bg-white/30">
            Discord
          </Button>
          <Button href={LINKS.instagram} external className="border border-ink !bg-transparent !text-ink hover:!bg-white/30">
            Instagram
          </Button>
        </div>
      </div>
    </section>
  );
}
