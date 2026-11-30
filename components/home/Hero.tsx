import Image from "next/image";
import Link from "next/link";
import ModelField, { artStats } from "@/components/art/ModelField";
import Button from "@/components/ui/Button";
import { photos } from "@/lib/content";
import { LINKS } from "@/lib/site";

// Photos are picked by alt text so reordering photos.json doesn't swap them.
const byAlt = (text: string) => photos.club.find((p) => p.alt.includes(text)) ?? photos.club[0];
const group = byAlt("pose together");
const meeting = byAlt("gather around tables during a classroom meeting");
const agents = byAlt("explain AI agents");

// The middle figure: a network trained on a two-arm spiral while the page builds.
const ART = { dataset: "spiral", seed: 3, cols: 20, rows: 20 } as const;
const stats = artStats(ART.dataset, ART.seed, ART.cols, ART.rows);

const FACTS = ["Mon or Wed, 4:30 to 5:30 PM", "Room E1307", "Free, no experience needed"];

/** A small picture set into the headline text, like a sticker on a notebook cover (but straight). */
function Chip({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`relative mx-[0.06em] inline-block h-[0.76em] w-[1.55em] -translate-y-[0.04em] overflow-hidden rounded-lg align-baseline ${className}`}
    >
      {children}
    </span>
  );
}

export default function Hero() {
  return (
    <section className="border-b border-rule">
      <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 sm:pt-14">
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-ink-muted">
          <span className="inline-flex items-center gap-2">
            <span aria-hidden="true" className="h-2 w-2 bg-copper" />
            Westwood High School, Austin TX
          </span>
          <span aria-hidden="true">/</span>
          <span>Student-run since 2019</span>
        </p>

        <h1 className="mt-6 text-[clamp(2.5rem,7.4vw,5.6rem)] font-bold leading-[1.02] tracking-tight text-ink [text-wrap:pretty]">
          Hey! We&apos;re{" "}
          <Chip>
            <Image src={group.src} alt="" fill priority sizes="140px" className="object-cover object-[50%_30%]" />
          </Chip>{" "}
          Westwood&apos;s AI{" "}
          <Chip className="bg-night">
            <ModelField dataset="spiral" seed={3} cols={14} rows={8} tone="dark" showPoints={false} className="h-full w-full" />
          </Chip>{" "}
          club.
        </h1>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.15fr_1fr] lg:items-end lg:gap-16">
          <p className="max-w-xl text-lg leading-relaxed text-ink-muted">
            We&apos;re a bunch of Westwood students who got curious about how AI works, so we meet after school to take it
            apart. One week it&apos;s a lesson on neural networks; the next we&apos;re training a model to tell big cats
            apart. You don&apos;t need to know how to code, and it&apos;s free.
          </p>
          <div>
            <ul className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-ink">
              {FACTS.map((f) => (
                <li key={f} className="inline-flex items-center gap-2">
                  <span aria-hidden="true" className="h-1.5 w-1.5 bg-cornflower" />
                  {f}
                </li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button href={LINKS.interestForm} external>Join the club</Button>
              <Button href={LINKS.discord} external variant="secondary">Say hi on Discord</Button>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-12 grid max-w-6xl grid-cols-2 gap-x-3 gap-y-5 px-4 pb-12 sm:gap-4 sm:px-6 lg:grid-cols-12">
        <figure className="col-span-2 lg:col-span-6">
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-rule lg:aspect-auto lg:h-80">
            <Image src={meeting.src} alt={meeting.alt} fill priority sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
          </div>
          <figcaption className="mt-2 font-mono text-xs text-ink-muted">fig. 1, a meeting in full swing</figcaption>
        </figure>
        <figure className="lg:col-span-3">
          <div className="overflow-hidden rounded-lg border border-night bg-night">
            <ModelField
              {...ART}
              tone="dark"
              label="A grid of colored pixels: a small neural network's guesses for two interleaved spiral arms, copper and blue, with the training points on top."
              className="aspect-square w-full lg:aspect-auto lg:h-80"
            />
          </div>
          <figcaption className="mt-2 font-mono text-xs text-ink-muted">
            fig. 2, a {stats.hidden}-neuron network, trained when this page was built. {stats.accuracy}% right.{" "}
            <Link href="/playground#train-a-network" className="link">Train one</Link>
          </figcaption>
        </figure>
        <figure className="lg:col-span-3">
          <div className="relative aspect-square overflow-hidden rounded-lg border border-rule lg:aspect-auto lg:h-80">
            <Image src={agents.src} alt={agents.alt} fill sizes="(min-width: 1024px) 270px, 50vw" className="object-cover" />
          </div>
          <figcaption className="mt-2 font-mono text-xs text-ink-muted">fig. 3, a lesson on AI agents</figcaption>
        </figure>
      </div>
    </section>
  );
}
