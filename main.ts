import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const out = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, "Firstday", "utf8");
