// A tiny byte-pair encoding (BPE) tokenizer, the same idea GPT-style language
// models use to turn text into tokens. It starts from single characters and
// keeps gluing together the pair of symbols that shows up most often in its
// training text. Plain functions, no React, so the server can train it and
// the Playground lab can run it in the browser.

/** Split text into words that keep their leading space, the way GPT-2 does. */
export function pieces(text: string): string[] {
  return text.match(/ ?[^\s]+|\s+/g) ?? [];
}

const key = (a: string, b: string) => `${a}\u0000${b}`;

/**
 * Learn up to `maxMerges` merges from `corpus`. Ties go to the pair that sorts
 * first, so the same corpus always gives the same merges (the server and the
 * browser must agree, or hydration would see different tokens).
 */
export function trainBpe(corpus: string[], maxMerges: number): [string, string][] {
  const freq = new Map<string, number>();
  for (const line of corpus) {
    for (const word of pieces(line)) freq.set(word, (freq.get(word) ?? 0) + 1);
  }
  const words = [...freq].map(([word, count]) => ({ syms: [...word], count }));
  const merges: [string, string][] = [];

  for (let m = 0; m < maxMerges; m++) {
    const counts = new Map<string, number>();
    for (const { syms, count } of words) {
      for (let i = 0; i + 1 < syms.length; i++) {
        const k = key(syms[i], syms[i + 1]);
        counts.set(k, (counts.get(k) ?? 0) + count);
      }
    }
    let best: string | null = null;
    let bestCount = 1;
    for (const [k, c] of counts) {
      if (c > bestCount || (c === bestCount && best !== null && k < best)) {
        best = k;
        bestCount = c;
      }
    }
    // A pair that appears once isn't a pattern, it's just a word.
    if (best === null) break;
    const [a, b] = best.split("\u0000");
    for (const w of words) w.syms = mergePair(w.syms, a, b);
    merges.push([a, b]);
  }
  return merges;
}

function mergePair(syms: string[], a: string, b: string): string[] {
  const out: string[] = [];
  for (let i = 0; i < syms.length; i++) {
    if (i + 1 < syms.length && syms[i] === a && syms[i + 1] === b) {
      out.push(a + b);
      i++;
    } else {
      out.push(syms[i]);
    }
  }
  return out;
}

/** Tokenize `text` using the first `count` merges, applied in the order they were learned. */
export function encode(text: string, merges: [string, string][], count = merges.length): string[] {
  const rank = new Map<string, number>();
  merges.slice(0, count).forEach(([a, b], i) => rank.set(key(a, b), i));
  const tokens: string[] = [];
  for (const word of pieces(text)) {
    let syms = [...word];
    for (;;) {
      let bestRank = Infinity;
      let pair: [string, string] | null = null;
      for (let i = 0; i + 1 < syms.length; i++) {
        const r = rank.get(key(syms[i], syms[i + 1]));
        if (r !== undefined && r < bestRank) {
          bestRank = r;
          pair = [syms[i], syms[i + 1]];
        }
      }
      if (!pair) break;
      syms = mergePair(syms, pair[0], pair[1]);
    }
    tokens.push(...syms);
  }
  return tokens;
}
