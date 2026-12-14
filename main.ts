import { mkdirSync, writeFileSync } from "node:fs";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const parts = [
  "My elevator",
  "stopped at every floor",
  "to collect compliments,",
];
const setup = parts.join(" ");
const payoff = "and leaving mid-applause would have been rude.";
const line = [setup, payoff].join(" ");

writeFileSync(`${outputDir}/entry.txt`, line);
console.log(line);
