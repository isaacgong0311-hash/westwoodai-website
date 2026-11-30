import { photoByAlt } from "@/lib/content";
import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const alt = "Westwood AI Club";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgImage({
    eyebrow: "Westwood High School, Austin TX",
    title: "Hey! We're Westwood's AI club.",
    subtitle: "We meet after school to figure out how AI works. Come hang out!",
    photo: photoByAlt("pose together"),
  });
}
