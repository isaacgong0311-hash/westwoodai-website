import { hackathon, shortDay } from "@/lib/hackathon";
import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const alt = `${hackathon.name}, the Westwood AI Club hackathon`;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  const { name, theme, dates } = hackathon;
  return renderOgImage({
    eyebrow: "Hackathon",
    title: name,
    subtitle: `${theme}. Online over winter break, ${shortDay(dates.start)} to ${shortDay(dates.winners)}. Build something with AI that helps people.`,
  });
}
