import { mkdirSync, writeFileSync } from "node:fs";

// The Alarm Clock's Funniest Excuse: one line, at most 100 characters,
// spoken by the clock itself as its excuse for letting its owner sleep in.
// The clock takes sides: last-night you, who set the alarm with total
// confidence, outranks morning you, who negotiates like it never happened.
const MAX_CHARS = 100;
const excuse =
  "Last night you told me to ignore your morning self. I take orders from the confident one.";

if (excuse.length > MAX_CHARS) {
  throw new Error(`excuse is ${excuse.length} chars, over the ${MAX_CHARS} cap`);
}
if (excuse.includes("\n")) {
  throw new Error("excuse must be a single line");
}
if (excuse.trim().length === 0) {
  throw new Error("excuse must not be blank");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
console.log(`wrote ${excuse.length} chars to /output/entry.txt`);
