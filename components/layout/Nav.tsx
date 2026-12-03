"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import type { SiteLink } from "@/lib/content";
import { cn } from "@/lib/cn";

// The join page embeds the interest form, so people sign up without leaving the site.
const JOIN_URL = "/join";

/** The light bar at the top of every page: logo and pixel wordmark, links, and the join button. */
export default function Nav({ links }: { links: SiteLink[] }) {
  const pathname = usePathname();

  function isActive(href: string) {
    if (href === "/") return pathname === "/";
    if (href.includes("#")) return false;
    return pathname.startsWith(href);
  }

  const closeMenu = (event: React.MouseEvent<HTMLAnchorElement>) => event.currentTarget.closest("details")?.removeAttribute("open");

  return (
    <header className="sticky top-0 z-50 border-b border-rule bg-paper/90 backdrop-blur-md print:hidden">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link href="/" className="flex min-w-0 items-center gap-2.5 sm:gap-3">
          <Image src="/logo.png" alt="" width={36} height={36} className="h-8 w-8 shrink-0 rounded-full sm:h-9 sm:w-9" />
          <span className="font-pixel text-[13px] uppercase leading-none text-ink sm:text-base sm:tracking-wide">Westwood AI Club</span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {links.map(({ href, label }) => {
            const active = isActive(href);
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "inline-flex h-9 items-center gap-2 rounded-md px-3 text-sm transition-colors",
                  active ? "bg-copper/15 font-medium text-ink" : "text-ink-muted hover:bg-sand hover:text-ink",
                )}
              >
                {active && <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-copper-deep" />}
                {label}
              </Link>
            );
          })}
        </nav>

        <Link
          href={JOIN_URL}
          className="hidden h-9 items-center rounded-md bg-ink px-4 text-sm font-semibold text-white transition-colors hover:bg-copper-deep lg:inline-flex"
        >
          Join the club
        </Link>

        <details className="group shrink-0 lg:hidden">
          <summary className="flex cursor-pointer list-none items-center gap-2 rounded-md border border-rule bg-white px-3 py-2 text-sm font-medium text-ink [&::-webkit-details-marker]:hidden">
            <span aria-hidden="true" className="grid grid-cols-2 gap-[3px]">
              <span className="h-1.5 w-1.5 bg-copper" />
              <span className="h-1.5 w-1.5 bg-cornflower" />
              <span className="h-1.5 w-1.5 bg-cornflower" />
              <span className="h-1.5 w-1.5 bg-copper" />
            </span>
            Menu
          </summary>
          <nav aria-label="Mobile navigation" className="absolute left-0 right-0 top-full flex flex-col border-b border-rule bg-paper px-4 pb-4 pt-2 shadow-card">
            {links.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                onClick={closeMenu}
                aria-current={isActive(href) ? "page" : undefined}
                className={cn(
                  "flex items-center gap-2 border-b border-rule py-3 text-[15px] last:border-b-0",
                  isActive(href) ? "font-medium text-ink" : "text-ink-muted",
                )}
              >
                {isActive(href) && <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-copper-deep" />}
                {label}
              </Link>
            ))}
            <Link
              href={JOIN_URL}
              onClick={closeMenu}
              className="mt-3 rounded-md bg-ink px-3 py-3 text-center text-sm font-semibold text-white"
            >
              Join the club
            </Link>
          </nav>
        </details>
      </div>
    </header>
  );
}
