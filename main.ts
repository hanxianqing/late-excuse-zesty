// The Funniest One-Line Late Excuse: a single sentence, written to entry.txt.
import fs from "node:fs";
import path from "node:path";

const lateLine =
  "My GPS rerouted me through three school zones, a parade, and a goose standoff, and the goose won 40 minutes.";

const folder = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (lateLine.length < 1 || lateLine.length > 160 || lateLine.trim().length === 0) {
  throw new Error(`late excuse must be 1-160 characters, got ${lateLine.length}`);
}
fs.mkdirSync(folder, { recursive: true });
// Single sentence, no trailing newline: the file holds exactly the excuse.
fs.writeFileSync(path.join(folder, "entry.txt"), lateLine, { encoding: "utf8" });
