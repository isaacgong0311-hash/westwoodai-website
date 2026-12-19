import { hackathon } from "@/lib/content";
import { shortDate } from "@/lib/hackathon";
import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const alt = hackathon ? `${hackathon.name}, the Westwood AI Club hackathon` : "Westwood AI Club hackathon";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  if (!hackathon) {
    return renderOgImage({ eyebrow: "Hackathon", title: "Hackathon", subtitle: "Dates and sign-up go here when the next one is announced." });
  }
  return renderOgImage({
    eyebrow: `Hackathon, ${shortDate(hackathon.submissionsOpen)} to ${shortDate(hackathon.submissionsDue)}`,
    title: hackathon.name,
    subtitle: `Online, for students 13 and up. Build software that uses AI to help with an everyday problem, and compete for ${hackathon.prizes.reduce((n, p) => n + p.places.length, 0)} sponsor prizes.`,
  });
}
