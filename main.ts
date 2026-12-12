import { mkdirSync, writeFileSync } from "node:fs";

// Revised into true standup beats; the blocker is past-me's summary.
const line =
  "Yesterday: shipped the fix. Today: debugging why it passed. Blocker: my 2 a.m. summary just says 'done, trust me' — and I wrote it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
