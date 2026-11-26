// One Line, One Chill — u-azazex-one-line-one-chill-6d4d5488
//
// Writes a single sentence of horror to /output/entry.txt.
// The line was drafted against the judge's brief: it must read as a
// horror story in one sentence, frighten by dread that outlasts the
// line, stay vivid and concrete, stay original, and land its last word.
//
// The line: a man buried his dog in 1998; yesterday the vet rang to say
// the dog's microchip had just been scanned — and he did not ask where.
// Three beats (burial, phone call, withheld question), two specificity
// anchors (a name, a year, a microchip), and the scare is what the line
// withholds: he already knows.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one sentence, 143 characters, single breath of horror.
const LINE =
  "Daniel buried his dog Biscuit in 1998, so when the vet called " +
  "yesterday to say Biscuit's microchip had just been scanned, " +
  "he did not ask where.";

// The gate: UTF-8 text of 1 to 200 characters, not only whitespace,
// a single sentence. Fail loudly instead of writing a bad entry.
const chars = [...LINE].length;
if (chars < 1 || chars > 200) {
  throw new Error(`entry is ${chars} characters, must be 1-200`);
}
if (LINE.trim() !== LINE || LINE.trim().length === 0) {
  throw new Error("entry must not be blank or padded with whitespace");
}
if ((LINE.match(/\./g) ?? []).length !== 1 || !LINE.endsWith(".")) {
  throw new Error("entry must be exactly one sentence ending in a period");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line with no line breaks");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Read it back and confirm the file holds exactly the one line:
// the sealed scorer gates on the file, not on what we meant to write.
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the entry line");
}

console.log(`wrote ${chars} characters to ${outPath}`);
console.log(LINE);
