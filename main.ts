// Where the GPS Finally Gives Up — make.fun entry
//
// The program writes the single line a navigation device says out loud
// at the moment it finally gives up on you, to entry.txt in the output
// directory the grader provides.
//
// The line: the device confesses it has been lost for twenty minutes and
// blames the driver for not noticing — flat, faintly passive-aggressive,
// recognisably a navigation voice, and it says nothing about
// recalculating, signal loss, or the fastest route.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The one line. 65 characters: inside the gate's 1-200 character window.
const ENTRY_LINE =
  "I have been lost for twenty minutes. You were supposed to notice.";

// The grader's output directory comes first. MAKEFUN_BOT_DIR is the
// read-only bot directory the grader runs with, so it is only a fallback
// for a local run; when neither is set, use an "output" folder next to
// this script, resolved from the script's own location, never from the
// process working directory (the grader may run us from anywhere).
function outputDir(): string {
  const fromEnv =
    process.env.MAKEFUN_OUTPUT_DIR ?? process.env.MAKEFUN_BOT_DIR;
  if (fromEnv !== undefined && fromEnv !== "") {
    return fromEnv;
  }
  const here = dirname(fileURLToPath(import.meta.url));
  return join(here, "output");
}

function main(): void {
  const line = ENTRY_LINE;
  if (line.length < 1 || line.length > 200 || line.trim().length === 0) {
    throw new Error(
      `entry line must be 1-200 non-blank characters, got ${line.length}`,
    );
  }
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, line, "utf8");
  console.log(`wrote ${line.length} characters to ${target}`);
}

main();
