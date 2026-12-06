"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import type { SiteLink } from "@/lib/content";
import { cn } from "@/lib/cn";
import { buttonClass } from "@/components/ui/buttonStyles";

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

  // The open menu covers the top of the page, so it closes when focus leaves
  // it (Tab past the last link, or a click elsewhere) and on Escape. Otherwise
  // a keyboard user could tab onto a link hidden underneath it (WCAG 2.4.11).
  function closeOnLeave(event: React.FocusEvent<HTMLDetailsElement>) {
    if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.removeAttribute("open");
  }
  function closeOnEscape(event: React.KeyboardEvent<HTMLDetailsElement>) {
    if (event.key !== "Escape" || !event.currentTarget.open) return;
    event.currentTarget.removeAttribute("open");
    event.currentTarget.querySelector("summary")?.focus();
  }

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
                  "inline-flex h-9 items-center gap-2 rounded-full px-3.5 text-sm transition-colors",
                  active ? "bg-copper/15 font-medium text-ink" : "text-ink-muted hover:bg-sand hover:text-ink",
                )}
              >
                {active && <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-copper-deep" />}
                {label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:block">
          <Link href={JOIN_URL} className={buttonClass("primary", "sm")}>
            Join the club
          </Link>
        </div>

        <details className="group shrink-0 lg:hidden" onBlur={closeOnLeave} onKeyDown={closeOnEscape}>
          <summary className="flex h-10 cursor-pointer list-none items-center gap-2 rounded-full bg-white px-4 text-sm font-medium text-ink shadow-[0_1px_2px_rgb(17_26_51/0.06)] ring-1 ring-inset ring-ink/15 transition-[scale] duration-150 ease-out active:scale-[0.97] motion-reduce:transition-none motion-reduce:active:scale-100 [&::-webkit-details-marker]:hidden">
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
              className={buttonClass("primary", "md", "mt-3 w-full")}
            >
              Join the club
            </Link>
          </nav>
        </details>
      </div>
    </header>
  );
}
