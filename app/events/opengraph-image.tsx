import { photoByAlt } from "@/lib/content";
import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const alt = "Westwood AI Club events";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgImage({
    eyebrow: "Events",
    title: "Guest speakers and outreach",
    subtitle: "People who use AI at work came to tell us how. Their slides and photos are posted.",
    photo: photoByAlt("Bryan Mishkin speaks beside"),
    photoPosition: "right",
  });
}
