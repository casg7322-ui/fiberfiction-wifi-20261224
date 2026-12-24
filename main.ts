import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One word for the Wi-Fi speed right now, backed by a punchy note.
// The invented compound does the first job instantly: the fast
// connection that was sold exists only as a story. The note then
// lands the contrast in a single parallel swing.
const WORD = "Fiberfiction";
const NOTE = "Sold as lightning, delivered as folklore.";
const ENTRY = `${WORD} — ${NOTE}`;

function validate(word: string, note: string, entry: string): void {
  // The word must be exactly one token: no spaces, no punctuation.
  if (!/^[A-Za-z]+$/.test(word)) {
    throw new Error(`word must be one plain token, got "${word}"`);
  }
  // Brief: the note is at most eight words.
  const noteWords = note.trim().split(/\s+/).filter(Boolean);
  if (noteWords.length < 1 || noteWords.length > 8) {
    throw new Error(`note must be 1-8 words, got ${noteWords.length}`);
  }
  // Brief: the note is at most 100 characters.
  if (note.length > 100) {
    throw new Error(`note must be <=100 characters, got ${note.length}`);
  }
  // Brief: everything together stays inside 180 characters.
  if (entry.length > 180) {
    throw new Error(`entry must be <=180 characters, got ${entry.length}`);
  }
  // One clean, shareable line: no line breaks, links, or handles.
  if (/[\r\n]/.test(entry) || /https?:|www\.|@/.test(entry)) {
    throw new Error("entry must be one clean line with no links or handles");
  }
}

validate(WORD, NOTE, ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
