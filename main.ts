import { mkdirSync, writeFileSync } from "node:fs";
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
const setup = "My elevator stopped at every floor to collect compliments,";
const payoff = "and I couldn't be rude and leave mid-applause.";
const line = [setup, payoff].join(" ");
writeFileSync(`${out}/entry.txt`, line);
console.log(line);
