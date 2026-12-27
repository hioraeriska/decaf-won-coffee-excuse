import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const opening = "Sorry, slow Monday drip: at 6:02 the beans held an election, ";
const verdict = "decaf won 41-3, and I have accepted the results.";
const excuse = opening + verdict;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, excuse + "\n", "utf8");
