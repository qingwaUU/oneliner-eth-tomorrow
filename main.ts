// ETH Tomorrow: Sharpest Price Call Wins $3 — make.fun one-line entry.
// Writes the entry line to entry.txt inside the output directory.
// Basis: ETH ~$1,400 on 2026-12-06 after Friday's flush to $1,243; the bounce targets $1,450, dead below $1,330.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "ETH taps $1,450 tomorrow: Friday's flush to $1,243 washed out weak longs and buyers are already defending $1,400 — wrong if it loses $1,330.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outFile = join(outputDir, "entry.txt");
writeFileSync(outFile, `${ENTRY}\n`, "utf8");
console.log(`Wrote entry to ${outFile}`);
