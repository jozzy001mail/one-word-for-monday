import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const out = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
// Entry: "Firstday" — one word for Monday, the day the week begins.
const entry = "Firstday";
if (!/^[A-Za-z]+$/.test(entry) || entry.length < 1 || entry.length > 20) {
  throw new Error(`Invalid entry ${JSON.stringify(entry)}: must be a single word of 1-20 letters`);
}
writeFileSync(out, entry, "utf8");
