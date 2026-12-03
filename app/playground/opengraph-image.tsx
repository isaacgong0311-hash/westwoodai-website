import { photoByAlt } from "@/lib/content";
import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const alt = "Westwood AI Club playground";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgImage({
    eyebrow: "Playground",
    title: "Machine learning you can poke at",
    subtitle: "Fit a line, cluster points, train a neural network, and see how chatbots read text.",
    photo: photoByAlt("working at classroom computers"),
  });
}
