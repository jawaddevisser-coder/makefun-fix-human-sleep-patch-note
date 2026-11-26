// Fix Human Sleep — Funniest Patch Note — make.fun entry
// Writes the one-line patch note to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const NOTE =
  "v2.4.1: Fixed a bug where I woke up at 3 a.m. to 'fix' my sleep schedule. Sleep is now deprecated. Naps are the new feature.";

// Self-check: the gate needs 1-160 chars of non-whitespace UTF-8 text.
const CHARS = [...NOTE].length;
if (NOTE.trim().length === 0 || CHARS > 160) {
  throw new Error(`entry text fails the gate: ${CHARS} chars (limit 160)`);
}
console.log(`entry ok: ${CHARS}/160 chars`);

for (const dir of ["/output", "output"]) {
  try {
    mkdirSync(dir, { recursive: true });
    writeFileSync(`${dir}/entry.txt`, NOTE, "utf8");
  } catch {
    // /output only exists inside the grading sandbox; the relative copy is enough locally.
  }
}
