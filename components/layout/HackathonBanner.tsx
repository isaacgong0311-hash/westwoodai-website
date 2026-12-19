"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useHydrated } from "@/lib/useHydrated";

// The home page has its own hackathon section, and /hackathon is where this goes.
const HIDE_ON = new Set(["/", "/hackathon"]);

interface Props {
  name: string;
  /** "Dec 25" and "Jan 13", in club time. */
  opens: string;
  due: string;
  /** ISO time submissions close. */
  dueIso: string;
}

/**
 * A one-line note above the header on every other page while people can still
 * enter the club's hackathon. The layout only renders it before the deadline,
 * but most pages are built ahead of time, so once JavaScript is running it
 * also checks the clock and hides itself after the deadline.
 */
export default function HackathonBanner({ name, opens, due, dueIso }: Props) {
  const pathname = usePathname();
  const hydrated = useHydrated();
  if (HIDE_ON.has(pathname)) return null;
  // eslint-disable-next-line react-hooks/purity -- only after hydration, so server and client HTML still match
  if (hydrated && Date.now() > Date.parse(dueIso)) return null;

  return (
    <div className="border-b border-rule bg-white print:hidden">
      <p className="mx-auto flex max-w-6xl flex-wrap items-baseline gap-x-2 gap-y-0.5 px-4 py-2 text-sm text-ink sm:px-6">
        <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 self-center rounded-full bg-copper-deep" />
        <span>
          {name}, our online hackathon for students 13 and up, runs {opens} to {due}.
        </span>
        <Link href="/hackathon" className="link">
          See the prizes and sign up
        </Link>
      </p>
    </div>
  );
}
