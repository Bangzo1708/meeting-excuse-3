// The Funniest Excuse for Skipping a Meeting
// (u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334)
//
// Writes a single one-line excuse to /output/entry.txt.
// The line is fixed and deterministic: every run writes the same bytes.

import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "I can't make it — my smart lock just updated its terms and conditions and now it won't let me out until I've read them.";

// Self-gate: the sealed scorer only accepts 1-140 characters of UTF-8 text.
// Fail loudly instead of shipping an invalid entry.
if ([...EXCUSE].length < 1 || [...EXCUSE].length > 140) {
  throw new Error(`excuse is ${[...EXCUSE].length} chars, must be 1-140`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
