"use client";

import { useMemo, useState } from "react";
import LabFrame, { ControlGroup, LabButton } from "@/components/playground/LabFrame";
import { encode } from "@/lib/tokenizer";

const PRESETS = [
  { label: "A sentence", text: "We meet after school to learn how neural networks work." },
  { label: "Typos", text: "we meat aftr skool to lern how nueral netwrks wrk" },
  { label: "A made-up word", text: "Westwoodification" },
];

// Spaces belong to the token after them (" neural"), so show them as a dot.
const show = (token: string) => token.replace(/ /g, "·").replace(/\n/g, "↵");

interface TokenizerLabProps {
  /** Merges learned on the server from the club's own meeting titles, in order. */
  merges: [string, string][];
  /** How many titles it learned from. */
  titles: number;
  /** How many different single characters were in those titles. */
  alphabet: number;
}

export default function TokenizerLab({ merges, titles, alphabet }: TokenizerLabProps) {
  const [text, setText] = useState(PRESETS[0].text);
  const [count, setCount] = useState(merges.length);
  const tokens = useMemo(() => encode(text, merges, count), [text, merges, count]);
  const characters = [...text].length;
  const newest = merges.slice(Math.max(0, count - 6), count).reverse();

  return (
    <LabFrame
      id="read-like-a-chatbot"
      index="04"
      kicker="Language models · tokenization"
      title="Read like a chatbot"
      description={
        <>
          <p>
            Chatbots don&apos;t read letters or whole words. They read tokens: chunks of text that a tokenizer learned from
            data. This one learned its chunks from the titles of {titles} Westwood AI Club slide decks, notebooks, and talks,
            by gluing together whichever pair of pieces showed up most often, over and over.
          </p>
          <p className="mt-2">
            Drag the slider to zero to see plain letters, then slide it back and watch pieces like &ldquo;tion&rdquo; and
            &ldquo;·neural&rdquo; form. Misspelled words cost more tokens, which is one reason typos confuse models.
          </p>
        </>
      }
      plot={
        <div>
          <div className="min-h-[12rem] rounded-md border border-rule bg-white p-5">
            <ol aria-label={`${tokens.length} tokens`} className="flex flex-wrap gap-1.5 font-mono text-[15px] leading-relaxed">
              {tokens.map((t, i) => (
                <li key={i} className={`rounded-sm px-1.5 py-0.5 text-ink ${i % 2 ? "bg-cornflower/35" : "bg-copper/30"}`}>
                  {show(t)}
                </li>
              ))}
            </ol>
          </div>
          {newest.length > 0 && (
            <div className="mt-4">
              <p className="mb-2 text-xs text-ink-muted">Newest merges it learned</p>
              <ul className="flex flex-wrap gap-x-5 gap-y-1 font-mono text-xs text-ink">
                {newest.map(([a, b], i) => (
                  <li key={`${a}${b}${i}`}>
                    {show(a)} + {show(b)} → <span className="font-medium">{show(a + b)}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      }
      controls={
        <>
          <div>
            <label htmlFor="tok-text" className="mb-2 block text-xs text-ink-muted">
              Text to tokenize
            </label>
            <textarea
              id="tok-text"
              rows={3}
              maxLength={400}
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="w-full resize-y rounded-md border border-rule bg-white p-3 text-sm text-ink focus:border-ink focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="tok-merges" className="mb-2 flex items-baseline justify-between text-xs text-ink-muted">
              <span>Merges learned</span>
              <span className="font-mono text-ink">
                {count} of {merges.length}
              </span>
            </label>
            <input
              id="tok-merges"
              type="range"
              min={0}
              max={merges.length}
              value={count}
              onChange={(e) => setCount(Number(e.target.value))}
              className="w-full accent-[var(--color-copper-deep)]"
            />
          </div>
          <ControlGroup label="Try">
            {PRESETS.map((p) => (
              <LabButton key={p.label} onClick={() => setText(p.text)} pressed={text === p.text}>
                {p.label}
              </LabButton>
            ))}
          </ControlGroup>
        </>
      }
      stats={[
        { label: "Tokens", value: String(tokens.length) },
        { label: "Characters", value: String(characters) },
        { label: "Characters per token", value: tokens.length ? (characters / tokens.length).toFixed(1) : "0" },
        { label: "Vocabulary size", value: String(alphabet + count) },
      ]}
      lesson={{ label: "Lesson: transformers and tokenization", href: "/lessons#year-2025-26" }}
    />
  );
}
