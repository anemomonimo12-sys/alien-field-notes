import { mkdirSync, writeFileSync } from "node:fs";

// Alien tourist review of Earth, one line, <=200 chars.
// Structure: a star-rating verdict up front ("Three stars") so it reads
// like a real tourist review; the middle translates ordinary Earth life
// through an alien lens (phones become "glowing rectangles", coffee
// becomes "burnt bean water", hustle culture becomes "productivity");
// the punch lands at the end — the alien would come back, but only
// for the sunsets, which are "unreal" in both senses of the word.
const ENTRY =
  "Three stars: the locals worship glowing rectangles, queue politely for burnt bean water, and call it 'productivity'. Would orbit again — the sunsets are unreal.";

function validate_entry(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry is ${text.length} characters, outside the 1-200 gate`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  // UTF-8 round-trip: encoding then decoding must reproduce the text exactly.
  const roundTrip = new TextDecoder("utf-8", { fatal: true }).decode(
    new TextEncoder().encode(text),
  );
  if (roundTrip !== text) {
    throw new Error("entry is not valid UTF-8 text");
  }
}

validate_entry(ENTRY);

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, ENTRY, "utf8");
