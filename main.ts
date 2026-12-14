import { mkdirSync, writeFileSync } from "node:fs";
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
const line = "My elevator stopped at every floor to collect compliments, and I couldn't be rude and leave mid-applause.";
writeFileSync(`${out}/entry.txt`, line);
console.log(line);
