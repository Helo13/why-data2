import { mkdirSync, writeFileSync } from "node:fs";

// Why every variable is now data2: the naming compromise, told straight —
// and the oldest joke in programming, confirmed once more. Gate: 1-200 chars.
const TEXT =
  "Because data was taken, data2 was a compromise, and by data_final_v2 we had all quietly agreed that naming things is the hardest problem in computer science.";

const LIMIT = 200;

function checkLine(value) {
  if (!value.trim()) return "line must not be blank";
  if (value.length > LIMIT) return "line must be 1 to " + LIMIT + " characters, got " + value.length;
  if (value.includes("\n") || value.includes("\r")) return "line must be exactly one line";
  return null;
}

const problem = checkLine(TEXT);
if (problem) {
  console.error("error: " + problem);
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
console.log(TEXT);
