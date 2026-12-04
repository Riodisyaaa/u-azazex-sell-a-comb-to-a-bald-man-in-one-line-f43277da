import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Penguin, fly with confidence — this parachute, only $12.99, opens before you hit the ground. Probably.";

// Gate: the entry must be 1 to 199 characters, not only whitespace.
if (line.length < 1 || line.length > 199 || line.trim().length === 0) {
  throw new Error(`entry length ${line.length} is outside the 1-199 character gate`);
}

mkdirSync("/output", { recursive: true });
// No trailing newline: the character count must be exact.
writeFileSync("/output/entry.txt", line, "utf8");
