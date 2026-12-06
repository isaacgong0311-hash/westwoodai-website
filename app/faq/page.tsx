import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import Button from "@/components/ui/Button";
import { faq } from "@/lib/content";
import FaqList from "@/components/ui/FaqList";

export const metadata: Metadata = {
  title: "FAQ",
  description: "How to join the Westwood AI Club, what you need to know beforehand (nothing), and why we use Python and Google Colab.",
};

export default function FaqPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
      <PageHeader
        title="Questions people ask before their first meeting"
        description="The short answer to most of these: yes, you can join, and no, you don't need to know how to code yet."
      />
      <div className="grid gap-10 lg:grid-cols-[1fr_18rem]">
        <FaqList items={faq} />
        <aside className="self-start rounded-lg bg-white p-6 shadow-card lg:sticky lg:top-24">
          <h2 className="text-xl font-bold tracking-tight text-ink">Ready to come to one?</h2>
          <p className="mt-2 text-sm leading-relaxed text-ink">
            Fill out the interest form to get meeting reminders, then just show up to Room E1307. If you want a feel for what we
            cover first, try the <Link href="/playground" className="link">playground</Link>.
          </p>
          <Button href="/join" icon="arrow" className="mt-5 w-full">
            Join the club
          </Button>
          <Link href="/calendar" className="mt-3 block text-center text-sm link">
            See the calendar
          </Link>
        </aside>
      </div>
    </div>
  );
}
