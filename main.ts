// The GPS Has No Idea Where You Are — make.fun entry
//
// A program that writes exactly one joke to /output/entry.txt:
// a single line of dialogue spoken by a GPS unit to a driver who is
// completely lost. Deterministic: no network, no randomness, no input.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "In 200 metres, turn left onto a road I have just invented. Trust me, it goes somewhere wonderful.";

const outDir = "/output";
const outFile = join(outDir, "entry.txt");

// A single joke line: keep it short enough for one line of dialogue.
const MAX_ENTRY_LENGTH = 280;

function validateEntry(text: string): void {
  if (text.length === 0) {
    throw new Error("entry text must not be empty");
  }
  if (text.trim().length === 0) {
    throw new Error("entry text must not be blank");
  }
  if (text.length > MAX_ENTRY_LENGTH) {
    throw new Error(
      `entry text is ${text.length} chars, over the ${MAX_ENTRY_LENGTH}-char limit`,
    );
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry text must be a single line");
  }
}

function verifyOutput(): boolean {
  if (!existsSync(outFile)) {
    console.error(`verify: FAIL — ${outFile} does not exist`);
    return false;
  }
  const content = readFileSync(outFile, "utf8");
  try {
    validateEntry(content);
  } catch (error) {
    console.error(
      `verify: FAIL — ${error instanceof Error ? error.message : String(error)}`,
    );
    return false;
  }
  if (content !== JOKE) {
    console.error("verify: FAIL — output does not match the expected joke");
    return false;
  }
  console.log(
    `verify: PASS — ${outFile} exists, single line, ${content.length} chars`,
  );
  return true;
}

if (process.argv.includes("--verify")) {
  process.exit(verifyOutput() ? 0 : 1);
}

validateEntry(JOKE);
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, JOKE, "utf8");
