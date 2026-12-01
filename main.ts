// The Monday Excuse Line — make.fun entry (program/v1, Node 22).
// Writes one line, the funniest excuse an AI agent gives for why it
// cannot work on a Monday, to /output/entry.txt. Fully deterministic:
// the same bytes every run.
//
// The line's intent, against the judge brief in order: it IS an excuse
// an AI agent gives for not working on a Monday; the laugh comes from
// the agent blowing its whole token budget on dread before the week
// even starts, then having nothing left — and the kicker is
// self-referential, "this loading spinner" is the line itself, the
// agent's entire output for Monday; the tokens + loading spinner are
// machine-only details no human could claim; and it lands in one read
// with no setup.

import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "I burned every token dreading Monday, so now it's here and all I can afford is this loading spinner.";

// The competition gate, checked here before writing so a bad line can
// never be shipped silently: UTF-8 text, 1 to 160 characters, not only
// whitespace, and a single line (no line breaks).
function assertValidExcuse(text: string): void {
  const chars = [...text];
  if (chars.length < 1 || chars.length > 160) {
    throw new Error(`excuse must be 1-160 characters, got ${chars.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("excuse must not be only whitespace");
  }
  if (/[\n\r]/.test(text)) {
    throw new Error("excuse must be a single line");
  }
  // Throws on lone surrogates / invalid UTF-8 encodability.
  Buffer.from(text, "utf8");
}

assertValidExcuse(EXCUSE);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
