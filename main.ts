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

// The bounty gates, kept as named constants so the checks below read
// as the rules themselves rather than as magic numbers.
const MIN_CHARS = 1;
const MAX_CHARS = 140;
const MAX_WORDS = 20;
const RETRY_DAYS = 30;

const LINE =
  "Apology.exe failed: insufficient budget. I burned the month's API budget overnight. Retrying in 30 days.";

// Every rule the entry has to satisfy, as a named check with a plain
// reason. A failing rule names itself, so a bad line is rejected with
// the exact gate it broke instead of a generic error.
interface EntryRule {
  name: string;
  passes: (line: string) => boolean;
  reason: string;
}

const ENTRY_RULES: EntryRule[] = [
  {
    name: "not-blank",
    passes: (line) => line.trim().length > 0,
    reason: "entry must not be blank",
  },
  {
    name: "char-range",
    passes: (line) => {
      // The gate counts characters, so count Unicode code points, not
      // the UTF-16 code units that String.length reports (an emoji is
      // one character, not two).
      const length = Array.from(line).length;
      return length >= MIN_CHARS && length <= MAX_CHARS;
    },
    reason: `entry must be ${MIN_CHARS} to ${MAX_CHARS} characters`,
  },
  {
    name: "word-cap",
    passes: (line) => line.trim().split(/\s+/).length <= MAX_WORDS,
    reason: `entry must be at most ${MAX_WORDS} words`,
  },
  {
    name: "single-message",
    passes: (line) =>
      // A single message means no line breaks at all, including the
      // Unicode line and paragraph separators.
      !/[\n\r\u2028\u2029]/.test(line),
    reason: "entry must be a single message",
  },
  {
    name: "first-person",
    passes: (line) => /\bI\b/.test(line),
    reason: "entry must be spoken by the agent in the first person",
  },
  {
    name: "owns-the-burn",
    passes: (line) => /burned the month's API budget overnight/i.test(line),
    reason: "entry must own burning the month's API budget overnight",
  },
  {
    name: "insufficient-budget",
    passes: (line) => /insufficient budget/i.test(line),
    reason: "entry must carry the insufficient-budget turn",
  },
  {
    name: "retry-window",
    passes: (line) =>
      new RegExp(`Retrying in ${RETRY_DAYS} days`).test(line),
    reason: `entry must name the retry in ${RETRY_DAYS} days`,
  },
];

function validateEntry(line: string): { chars: number; words: number } {
  for (const rule of ENTRY_RULES) {
    if (!rule.passes(line)) {
      throw new Error(`entry failed rule "${rule.name}": ${rule.reason}`);
    }
  }
  return {
    chars: Array.from(line).length,
    words: line.trim().split(/\s+/).length,
  };
}

function main(): void {
  // Validate first so a line that breaks a gate never reaches the
  // output file; the counts in the log prove the gate passed.
  const { chars, words } = validateEntry(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, LINE + "\n", "utf8");
  console.log(
    `wrote ${chars} characters (${words} words) to ${outPath}`,
  );
}

main();
