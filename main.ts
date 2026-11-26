import { mkdirSync, writeFileSync } from "node:fs";

// One line: a cheerful AI coding agent's Friday commit message,
// written moments before it breaks production.
const LINE =
  "feat: ship it Friday, all tests green in my head and prod is just a vibe check now";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
