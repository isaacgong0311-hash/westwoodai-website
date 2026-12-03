"use client";

import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import type { SiteLink } from "@/lib/content";
import { cn } from "@/lib/cn";
import { LINKS } from "@/lib/site";
import NewTabNote from "@/components/ui/NewTabNote";

const JOIN_URL = LINKS.interestForm;

/**
 * The dark bar at the top of every page. `ribbon` is a strip of model-drawn
 * pixels rendered on the server (see app/layout.tsx) and passed in, so this
 * client component doesn't have to train anything in the browser.
 */
export default function Nav({ links, ribbon }: { links: SiteLink[]; ribbon?: ReactNode }) {
  const pathname = usePathname();

  function isActive(href: string) {
    if (href === "/") return pathname === "/";
    if (href.includes("#")) return false;
    return pathname.startsWith(href);
  }

  const closeMenu = (event: React.MouseEvent<HTMLAnchorElement>) => event.currentTarget.closest("details")?.removeAttribute("open");

  return (
    <header className="sticky top-0 z-50 bg-night text-white print:hidden">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link href="/" className="flex min-w-0 items-center gap-2.5 sm:gap-3">
          <Image src="/logo.png" alt="" width={36} height={36} className="h-8 w-8 shrink-0 rounded-full bg-white sm:h-9 sm:w-9" />
          <span className="font-pixel text-[13px] uppercase leading-none text-white sm:text-base sm:tracking-wide">Westwood AI Club</span>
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
                  active ? "bg-white/10 font-medium text-white" : "text-white/75 hover:bg-white/5 hover:text-white",
                )}
              >
                {active && <span aria-hidden="true" className="h-1.5 w-1.5 bg-copper" />}
                {label}
              </Link>
            );
          })}
        </nav>

        <a
          href={JOIN_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden h-9 items-center rounded-md bg-copper px-4 text-sm font-semibold text-ink transition-colors hover:bg-white lg:inline-flex"
        >
          Join the club
          <NewTabNote />
        </a>

        <details className="group shrink-0 lg:hidden">
          <summary className="flex cursor-pointer list-none items-center gap-2 rounded-md border border-white/30 px-3 py-2 text-sm font-medium text-white [&::-webkit-details-marker]:hidden">
            <span aria-hidden="true" className="grid grid-cols-2 gap-[3px]">
              <span className="h-1.5 w-1.5 bg-copper" />
              <span className="h-1.5 w-1.5 bg-cornflower" />
              <span className="h-1.5 w-1.5 bg-cornflower" />
              <span className="h-1.5 w-1.5 bg-copper" />
            </span>
            Menu
          </summary>
          <nav aria-label="Mobile navigation" className="absolute left-0 right-0 top-full flex flex-col border-t border-white/10 bg-night px-4 pb-4 pt-2 shadow-lg">
            {links.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                onClick={closeMenu}
                aria-current={isActive(href) ? "page" : undefined}
                className={cn(
                  "flex items-center gap-2 border-b border-white/10 py-3 text-[15px] last:border-b-0",
                  isActive(href) ? "font-medium text-white" : "text-white/80",
                )}
              >
                {isActive(href) && <span aria-hidden="true" className="h-1.5 w-1.5 bg-copper" />}
                {label}
              </Link>
            ))}
            <a
              href={JOIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
              className="mt-3 rounded-md bg-copper px-3 py-3 text-center text-sm font-semibold text-ink"
            >
              Join the club
              <NewTabNote />
            </a>
          </nav>
        </details>
      </div>
      {ribbon}
    </header>
  );
}
