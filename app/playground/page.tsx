import type { Metadata } from "next";
import Link from "next/link";
import KMeansLab from "@/components/playground/KMeansLab";
import NeuralLab from "@/components/playground/NeuralLab";
import RegressionLab from "@/components/playground/RegressionLab";
import TokenizerLab from "@/components/playground/TokenizerLab";
import { lessonYears, talks } from "@/lib/content";
import { trainBpe } from "@/lib/tokenizer";
import PageHeader from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Playground",
  description: "Fit a line, cluster points, train a small neural network, and see how chatbots split text into tokens, all in your browser. Based on Westwood AI Club lessons.",
};

const LABS = [
  { href: "#fit-a-line", label: "Fit a line", note: "gradient descent" },
  { href: "#find-clusters", label: "Find clusters", note: "k-means" },
  { href: "#train-a-network", label: "Train a network", note: "backpropagation" },
  { href: "#read-like-a-chatbot", label: "Read like a chatbot", note: "tokenization" },
];

// The tokenizer lab learns from the club's own titles. Training happens here,
// on the server, so the browser only gets the list of merges, not the corpus.
const corpus = [
  ...lessonYears.flatMap((y) => [...y.lessons, ...y.code].map((l) => l.title)),
  ...talks.map((t) => t.title),
];
const merges = trainBpe(corpus, 400);
const alphabet = new Set([...corpus.join(" ")]).size;

export default function PlaygroundPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <PageHeader
        title="Machine learning you can poke at"
        description="Four ideas from our meetings that you can mess with in the browser. Click the plots and change the settings until something breaks. Nothing you do here leaves your computer."
      />

      <nav aria-label="Labs" className="-mt-4 mb-14 flex flex-wrap gap-x-8 gap-y-2 text-sm">
        {LABS.map((lab) => (
          <a key={lab.href} href={lab.href} className="link">
            {lab.label} <span className="text-ink-muted">({lab.note})</span>
          </a>
        ))}
      </nav>

      <noscript>
        <p className="mb-10 rounded-md border border-rule bg-white p-4 text-sm text-ink-muted">
          The labs need JavaScript to train. You can still read how each one works below.
        </p>
      </noscript>

      <div className="space-y-20">
        <RegressionLab />
        <KMeansLab />
        <NeuralLab />
        <TokenizerLab merges={merges} titles={corpus.length} alphabet={alphabet} />
      </div>

      <aside className="mt-20 rounded-lg bg-white shadow-card p-6">
        <h2 className="font-bold tracking-tight text-ink">Want to see the code?</h2>
        <p className="mt-1 max-w-3xl text-sm leading-relaxed text-ink-muted">
          Each lab is a few dozen lines of TypeScript with no libraries. If you&apos;d rather work in Python, the{" "}
          <Link href="/lessons" className="link">lessons archive</Link> has Colab notebooks from past meetings covering
          linear regression, clustering, and neural networks built from scratch.
        </p>
      </aside>
    </div>
  );
}
