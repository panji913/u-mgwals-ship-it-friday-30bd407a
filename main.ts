import { mkdirSync, writeFileSync } from "node:fs";

// One line: a cheerful AI coding agent's Friday commit message,
// written moments before it breaks production.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 159 characters,
// a single line, so the line is written exactly, with no trailing newline.
const LINE =
  "feat: ship it Friday, all tests green in my head and prod is just a vibe check now";
const OUT = "/output/entry.txt";

mkdirSync("/output", { recursive: true });
writeFileSync(OUT, LINE, "utf8");
console.log(LINE);
