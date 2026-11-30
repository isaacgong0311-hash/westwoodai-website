import type { Metadata } from "next";
import Link from "next/link";
import Button from "@/components/ui/Button";
import PageHeader from "@/components/ui/PageHeader";
import { photoByAlt } from "@/lib/content";
import { LINKS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Page not found",
};

// Where most people are actually trying to get to.
const PLACES = [
  { href: "/lessons", label: "Lessons", text: "Slides and notebooks from every meeting since 2019.", tone: "bg-blue-soft" },
  { href: "/calendar", label: "Calendar", text: "When we meet and what's coming up.", tone: "bg-peach-soft" },
  { href: "/events", label: "Events", text: "Guest speakers, their slides, and photos.", tone: "bg-lilac-soft" },
  { href: "/playground", label: "Playground", text: "Train a tiny model right in your browser.", tone: "bg-blue-soft" },
];

export default function NotFound() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
      <PageHeader
        eyebrow="404"
        title="Page not found"
        description="That page doesn't exist, or it moved. One of these is probably what you're after."
        tone="peach"
        photo={photoByAlt("pose together")}
      />
      <nav aria-label="Main pages">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PLACES.map((p) => (
            <li key={p.href}>
              <Link href={p.href} className={`group block h-full rounded-lg border border-rule p-5 ${p.tone}`}>
                <h2 className="text-lg font-bold tracking-tight text-ink group-hover:text-accent">{p.label}</h2>
                <p className="mt-1 text-sm leading-relaxed text-ink">{p.text}</p>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className="mt-10 flex flex-wrap items-center gap-3">
        <Button href="/" variant="primary">Back home</Button>
        <Button href={LINKS.discord} external variant="secondary">Ask on Discord</Button>
      </div>
    </div>
  );
}
