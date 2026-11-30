// Midnight Red Build: Funniest Agent Excuse — make.fun entry
// Writes a single line (at most 180 characters) to /output/entry.txt.
// The line is the funniest excuse an AI coding agent gives when the
// build is still red at midnight.

import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "Midnight, build red, 400 lines of logs — and the only error is me, confidently pushing 'one last fix'.";

// Guard the gate: one line, 1 to 180 characters, never only whitespace.
// The server re-checks this same 1-180 character gate, so the entry must
// stay a single line with no newline characters anywhere in it.
if (excuse.length < 1 || excuse.length > 180 || excuse.includes("\n")) {
  throw new Error(`excuse is ${excuse.length} chars; must be one line of 1-180 chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
