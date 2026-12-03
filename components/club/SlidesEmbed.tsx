"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { buttonClass } from "@/components/ui/buttonStyles";
import { useHydrated } from "@/lib/useHydrated";

// Shows a meeting's deck on the page instead of only linking out. It starts as
// a picture of the first slide, resized and served by this site, so nothing
// loads from Google (and Google sets no cookies) until someone asks for the
// deck. Then it swaps in Google's own viewer to flip through every slide.
// Works for Google Slides and for PowerPoint or PDF files kept in Google Drive,
// as long as they're shared as "anyone with the link can view". Without
// JavaScript it stays a picture, and the caption's link opens the deck.

function fileId(url: string): { kind: "slides" | "drive"; id: string } | null {
  const slides = url.match(/docs\.google\.com\/presentation\/d\/([\w-]+)/);
  if (slides) return { kind: "slides", id: slides[1] };
  const drive = url.match(/drive\.google\.com\/file\/d\/([\w-]+)/);
  if (drive) return { kind: "drive", id: drive[1] };
  return null;
}

/** Google's embeddable URL for a deck link, or null if it isn't a Google file. */
export function embedUrl(url: string): string | null {
  const file = fileId(url);
  if (!file) return null;
  return file.kind === "slides"
    ? `https://docs.google.com/presentation/d/${file.id}/embed?start=false&loop=false`
    : `https://drive.google.com/file/d/${file.id}/preview`;
}

interface SlidesEmbedProps {
  url: string;
  title: string;
  className?: string;
}

export default function SlidesEmbed({ url, title, className = "" }: SlidesEmbedProps) {
  const hydrated = useHydrated();
  const [live, setLive] = useState(false);
  const [posterFailed, setPosterFailed] = useState(false);
  const frame = useRef<HTMLIFrameElement>(null);

  // Keyboard users land in the viewer they just opened.
  useEffect(() => {
    if (live) frame.current?.focus();
  }, [live]);

  const file = fileId(url);
  const src = embedUrl(url);
  if (!file || !src) return null;

  return (
    <div className={`relative aspect-video overflow-hidden rounded-lg bg-white shadow-card ${className}`}>
      {live ? (
        <iframe
          ref={frame}
          src={src}
          title={`Slides: ${title}`}
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          className="absolute inset-0 h-full w-full border-0"
        />
      ) : (
        <>
          {posterFailed ? (
            <p className="absolute inset-0 flex items-center justify-center bg-sand p-6 text-center font-display text-xl font-semibold tracking-tight text-ink">
              {title}
            </p>
          ) : (
            <Image
              src={`https://drive.google.com/thumbnail?id=${file.id}&sz=w1280`}
              alt={`First slide of "${title}"`}
              fill
              sizes="(min-width: 1024px) 680px, 100vw"
              className="object-contain"
              onError={() => setPosterFailed(true)}
            />
          )}
          {hydrated && (
            <button
              type="button"
              onClick={() => setLive(true)}
              className="group/slides absolute inset-0 flex items-end p-4 focus-visible:outline-offset-[-6px] sm:p-5"
            >
              <span className={buttonClass("primary", "md", "group-hover/slides:bg-ink-soft group-active/slides:scale-[0.97] motion-reduce:group-active/slides:scale-100")}>
                <svg aria-hidden="true" viewBox="0 0 16 16" className="h-3.5 w-3.5 fill-current">
                  <path d="M4 2.5v11l9-5.5z" />
                </svg>
                Flip through the slides
                <span className="sr-only"> for {title}</span>
              </span>
            </button>
          )}
        </>
      )}
    </div>
  );
}
