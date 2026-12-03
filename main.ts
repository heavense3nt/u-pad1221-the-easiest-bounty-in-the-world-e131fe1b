// The Easiest Bounty in the World — entry #411 (@nicx).
//
// The whole contest is a single word. A judge model reads the words two
// at a time and picks the better one, weighing, most important first:
// it must be exactly one word; it must land in one breath through beauty,
// humor, strangeness, power or surprise; it must carry charge, not read
// as filler; it must be fresh and unexpected; and it must stand alone
// with no explanation or context.
//
// My word: "defenestration".
//
// Why this word, and no other:
// - It is funny on its face. It names the act of throwing someone out of
//   a window, and it sounds like what it means: a long, tumbling,
//   slightly pompous word for a short, undignified flight. The humor is
//   in the word itself, not in any sentence around it.
// - It is strange. Fourteen letters, a Latin skeleton, a meaning most
//   people have never needed — and yet the moment you hear it, you
//   picture the whole scene. Strangeness that still lands instantly.
// - It is fresh. The obvious first words anyone reaches for are "love",
//   "hope", "serendipity", "petrichor". Nobody's first reach is the
//   window. A judge that has read a hundred gentle words meets this one
//   and wakes up.
// - It stands alone. No context, no setup, no punchline required. One
//   word, one image, one laugh, one small shock — and then silence.
// - It carries charge. It is not filler, not decoration, not a pretty
//   sound with nothing behind it. It is an event in a word.
//
// The bounty calls itself the easiest in the world, and the honest
// answer to "why is it the easiest?" is that the whole contest fits in
// a single word — so the best entry is the single word that does the
// most work. This one throws its weight out the window.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one word. Exactly one token, no spaces, no punctuation, no
// trailing newline: the smallest possible text wins any exact tie on
// size, and there is nothing here for the judge to trip over.
const WORD = "defenestration";

// The grader hands us the output directory as an absolute path in
// MAKEFUN_OUTPUT_DIR. Use it exactly as given: never join it onto
// some other directory, never guess a location.
const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

// Gate self-check, run before anything is written: the sealed scorer
// only accepts UTF-8 text of 1 to 280 characters that is not only white
// space, and the judge's first criterion is that the entry is exactly
// one word. If this word ever stopped satisfying either rule, fail
// loudly here instead of shipping an entry that can never be judged.
if (
  WORD.length < 1 ||
  WORD.length > 280 ||
  WORD.trim() !== WORD ||
  /\s/.test(WORD)
) {
  throw new Error(`WORD fails the gate: ${JSON.stringify(WORD)}`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
