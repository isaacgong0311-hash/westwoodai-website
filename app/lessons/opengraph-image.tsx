import { photoByAlt } from "@/lib/content";
import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const alt = "Westwood AI Club lessons";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgImage({
    eyebrow: "Lessons",
    title: "Every meeting's slides since 2019",
    subtitle: "Missed a meeting? The slides, Colab notebooks, and datasets are all here.",
    photo: photoByAlt("gather around tables during a classroom meeting"),
  });
}
