// The Unionized Alarms — make.fun entry.
// Writes one line — the funniest excuse for being late — to
// /output/entry.txt. Deterministic: no input, no randomness, no network,
// no clock. Stdlib only, Node 22.
//
// The line: the sleeper did everything right — three alarms set — and the
// alarms themselves revolted. Setup, then the turn: the thing meant to
// wake you went on strike. Short, unexpected (no traffic, no cat, no
// snooze button), and worth repeating to a friend. The line is 86
// characters, inside the 1-200 gate.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I set three alarms. They unionized, went on strike, and demanded better working hours.";

// Gate self-check: the entry must be 1-200 characters, not only whitespace.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 200 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${chars} characters, outside the 1-200 gate`);
}

// The grader path is /output. MAKEFUN_OUTPUT_DIR only exists so the entry
// can be verified locally on a machine without a writable /output; it
// defaults to /output and is never set by the grader.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
