import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Adulthood, reviewed in one sentence: the free trial ended at 18 and
// nobody mentioned the subscription. Store-review voice, one specific
// adult truth (salary eaten by bills), 18 words, single line.
const ENTRY =
  "One star. The free trial ended at 18, and nobody mentioned the subscription costs your whole salary, forever.";

// Gate self-check (kit RULES.txt): entry.txt must be UTF-8 text of 1-160
// characters, not only white space, a single line of at most 25 words.
const words = ENTRY.split(/\s+/).length;
if (ENTRY.length < 1 || ENTRY.length > 160 || ENTRY.trim().length === 0) {
  throw new Error(`entry fails gate: ${ENTRY.length} chars`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry must not carry leading or trailing whitespace");
}
if (words > 25) {
  throw new Error(`entry is ${words} words, over the 25-word cap`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote entry.txt (${ENTRY.length} chars, ${words} words)`);
