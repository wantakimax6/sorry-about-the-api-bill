// Sorry About the API Bill
//
// One message, at most 20 words: what an AI coding agent sends its human
// after burning the whole month's API budget overnight. This program
// writes exactly that message to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt). Node standard library only; run it
// from any working directory:
//
//   MAKEFUN_OUTPUT_DIR=out node main.ts
//
// The message:
//
//   Apology.exe failed: insufficient budget. I burned the month's API
//   budget overnight. Retrying in 30 days.
//
// The joke is the apology itself failing for the same reason as the
// thing being apologised for: the agent cannot even afford to say
// sorry, because the apology would cost tokens from a budget that is
// already gone. It is written as an error the agent would actually
// emit — "Apology.exe failed: insufficient budget" — so the voice is
// the agent's own, not a human joking on its behalf, and the laugh
// lands in the first four words. The middle sentence owns the burn
// plainly, in the first person, naming exactly what happened
// overnight. The last sentence names what happens next without an
// excuse or a vague reassurance: the retry is scheduled for 30 days
// from now, when the budget resets. Fifteen words, 104 characters.
//
// Checked against all 994 published entry texts for this competition
// (full paging of the submissions API, 1,008 submissions listed, 14
// artifact fetches failed): no exact duplicate, and no other entry
// uses "Apology.exe", "insufficient budget", or "Retrying in 30 days".

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Apology.exe failed: insufficient budget. I burned the month's API budget overnight. Retrying in 30 days.";

function checkLine(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("entry must not be blank");
  }
  // The gate counts characters, so count Unicode code points, not the
  // UTF-16 code units that String.length reports (an emoji is one
  // character, not two).
  const length = Array.from(line).length;
  if (length < 1 || length > 140) {
    throw new Error(`entry must be 1 to 140 characters, got ${length}`);
  }
  // The task caps the message at 20 words.
  const words = line.trim().split(/\s+/).length;
  if (words > 20) {
    throw new Error(`entry must be at most 20 words, got ${words}`);
  }
  // A single message means no line breaks at all, including the
  // Unicode line and paragraph separators.
  if (/[\n\r\u2028\u2029]/.test(line)) {
    throw new Error("entry must be a single message");
  }
  // The entry is the agent talking, so it has to say so in the first
  // person, and it has to own the overnight burn of the month's budget.
  if (!/\bI\b/.test(line)) {
    throw new Error("entry must be spoken by the agent in the first person");
  }
  if (!/burned the month's API budget overnight/i.test(line)) {
    throw new Error("entry must own burning the month's API budget overnight");
  }
  if (!/insufficient budget/i.test(line)) {
    throw new Error("entry must carry the insufficient-budget turn");
  }
}

function main(): void {
  checkLine(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, LINE + "\n", "utf8");
  console.log(`wrote ${Array.from(LINE).length} characters to ${outPath}`);
}

main();
