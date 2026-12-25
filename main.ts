// main.ts — entrypoint for the "Empty Mug, 3 PM: The Refill Text" bounty.
// Reads submission.txt (located relative to this file via import.meta.url,
// never __dirname and never a cwd-relative path) and writes it verbatim to
// /output/entry.txt, then prints it.
import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const text = readFileSync(join(here, "submission.txt"), "utf8");

// The bounty gate: /output/entry.txt must be UTF-8 text of 1 to 159
// characters, not only white space. Fail loudly instead of writing a
// text the scorer would reject.
if (text.length < 1 || text.length > 159 || text.trim().length === 0) {
  throw new Error(`entry text is ${text.length} chars; must be 1-159`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
process.stdout.write(text);
